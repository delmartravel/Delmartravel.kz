import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const output = "src/i18n/generated/kk";
const records = JSON.parse(fs.readFileSync("src/i18n/ru-kk.json", "utf8"));
const read = (file) => fs.readFileSync(file, "utf8");
const write = (file, value) => {
  fs.mkdirSync(path.posix.dirname(file), { recursive: true });
  fs.writeFileSync(file, value);
};
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true })
  .flatMap((entry) => entry.isDirectory() ? walk(dir + "/" + entry.name) : [dir + "/" + entry.name]);
const actual = (file) => {
  if (fs.existsSync(file)) return file;
  if (file.startsWith("src/app/")) return file.replace("src/app/", "src/app/(ru)/");
  return file;
};
const sourceRouteRoot = fs.existsSync("src/app/(ru)") ? "src/app/(ru)" : "src/app";
const entries = walk(sourceRouteRoot)
  .filter((file) => /\/(?:page|layout)\.tsx$/.test(file) && !file.includes("/kk/"))
  .map((file) => file.replace("src/app/(ru)/", "src/app/"));
const knownRoutes = new Set(["/pages/about", "/pages/team", "/pages/contacts", "/pages/hotels", "/pages/search", "/privacy-policy", "/terms", "/company-details"]);
const localPath = (value) => {
  if (value === "/") return "/kk";
  if (value === "/#formats") return "/kk#formats";
  if (knownRoutes.has(value) || /^\/pages\/(?:turkey|egypt|uae|maldives|thailand|vietnam|sri-lanka|qatar|china|georgia)(?:\/index\.html)?$/.test(value)) {
    return "/kk" + value.replace(/\/index\.html$/, "");
  }
  return value;
};
const countryFile = "src/features/countries/data/country-pages.json";
const countries = JSON.parse(read(countryFile));
const countryRecords = records.filter((row) => Object.hasOwn(countries, row.id.split(".")[0]));
for (const row of countryRecords) {
  const match = row.id.match(/^([a-z-]+)\.(title|description|tree)((?:\.children\[\d+\])*)(?:\.@([a-z-]+))?$/);
  if (!match) throw Error(row.id);
  const [, slug, field, descendants, attr] = match;
  const country = countries[slug];
  if (field !== "tree") {
    if (country[field] !== row.ru) throw Error(row.id);
    country[field] = row.kk;
    continue;
  }
  let node = country.tree;
  for (const index of descendants.matchAll(/children\[(\d+)\]/g)) node = node.children[Number(index[1])];
  if (attr) {
    if (node.attributes[attr].trim() !== row.ru) throw Error(row.id);
    node.attributes[attr] = row.kk;
  } else {
    if (node.value.trim() !== row.ru) throw Error(row.id);
    node.value = node.value.replace(node.value.trim(), () => row.kk);
  }
}
function localizeCountryLinks(node, slug) {
  if (node.attributes?.href) {
    const href = node.attributes.href;
    const relative = href.match(/^\.\.\/([a-z-]+)\/index\.html$/);
    if (relative && countries[relative[1]]) node.attributes.href = "/kk/pages/" + relative[1];
    else if (href === "../../index.html") node.attributes.href = "/kk";
    else if (href === "../search/index.html") node.attributes.href = "/kk/pages/search";
    else if (href.startsWith("../../")) node.attributes.href = localPath("/" + href.slice(6));
    else node.attributes.href = localPath(href);
  }
  for (const attr of ["src", "poster", "srcset"]) {
    if (node.attributes?.[attr]) node.attributes[attr] = node.attributes[attr].replaceAll("../../assets/", "/assets/");
  }
  node.children?.forEach((child) => localizeCountryLinks(child, slug));
}
for (const [slug, country] of Object.entries(countries)) localizeCountryLinks(country.tree, slug);
const byFile = new Map();
for (const row of records) {
  const match = row.id.match(/^frontend\/(.+):(\d+):(\d+)$/);
  if (!match) continue;
  const list = byFile.get(match[1]) ?? [];
  list.push({ ...row, line: Number(match[2]) - 1, col: Number(match[3]) - 1 });
  byFile.set(match[1], list);
}
const originals = new Map();
function source(file) {
  if (!originals.has(file)) originals.set(file, ts.createSourceFile(file, read(actual(file)), ts.ScriptTarget.Latest, true));
  return originals.get(file);
}
function resolve(file, specifier) {
  const base = specifier.startsWith("@/") ? "src/" + specifier.slice(2)
    : specifier.startsWith(".") ? path.posix.normalize(path.posix.join(path.posix.dirname(file), specifier)) : null;
  if (!base) return null;
  return [base, base + ".ts", base + ".tsx", base + "/index.ts", base + "/index.tsx"]
    .find((candidate) => fs.statSync(actual(candidate), { throwIfNoEntry: false })?.isFile());
}
function deps(file) {
  return source(file).statements.flatMap((node) => {
    const value = node.moduleSpecifier;
    if (!value || !ts.isStringLiteral(value)) return [];
    return [{ value, target: resolve(file, value.text) }];
  });
}
const toVisit = [...entries, ...walk("src/app/api").filter((file) => file.endsWith("/route.ts"))];
const graph = new Map();
while (toVisit.length) {
  const file = toVisit.pop();
  if (graph.has(file) || !/\.tsx?$/.test(file)) continue;
  const imports = deps(file);
  graph.set(file, imports);
  for (const { target } of imports) if (target) toVisit.push(target);
}
const generated = new Set([countryFile, ...entries, ...byFile.keys()]);
for (let changed = true; changed;) {
  changed = false;
  for (const [file, imports] of graph) if (!generated.has(file) && imports.some(({ target }) => generated.has(target))) {
    generated.add(file);
    changed = true;
  }
}
const modulePath = (file) => "@/" + file.replace(/^src\//, "").replace(/\.tsx?$/, "");
const targetPath = (file) => output + "/" + file.slice(4);
const quote = (value) => JSON.stringify(value);
function translatedTemplate(node, row, fileSource) {
  const parsed = ts.createSourceFile("example.ts", "const value = " + "\x60" + row.kk + "\x60", ts.ScriptTarget.Latest, true);
  const declaration = parsed.statements[0]?.declarationList?.declarations?.[0];
  const translation = declaration?.initializer;
  if (parsed.parseDiagnostics.length || parsed.statements.length !== 1 || !translation || !ts.isTemplateExpression(translation)) {
    throw Error("Invalid translated template " + row.id);
  }
  const spans = (template, owner) => template.templateSpans.map((span) => span.expression.getText(owner)).sort();
  if (JSON.stringify(spans(node, fileSource)) !== JSON.stringify(spans(translation, parsed))) throw Error("Placeholder mismatch " + row.id);
  return translation.getText(parsed);
}
let matched = 0;
for (const [file, rows] of byFile) {
  if (!graph.has(file)) throw Error("Unmapped source " + file);
  const a = source(file);
  const positions = new Map();
  function visit(n) {
    if (ts.isJsxText(n) || ts.isStringLiteralLike(n) || ts.isTemplateExpression(n)) {
      const start = a.getLineAndCharacterOfPosition(n.getStart(a));
      positions.set(start.line + ":" + start.character, n);
    }
    ts.forEachChild(n, visit);
  }
  visit(a);
  for (const row of rows) {
    const n = positions.get(row.line + ":" + row.col);
    if (!n) throw Error("Unmapped coordinate " + row.id);
    const value = ts.isJsxText(n) ? n.getText(a).replace(/\r?\n[ \t]*/g, " ").trim()
      : ts.isTemplateExpression(n) ? n.getText(a).slice(1, -1) : n.text;
    if (value !== row.ru) throw Error("Russian source changed " + row.id + " " + value);
    row.node = n;
    matched++;
  }
}
for (const [file, imports] of graph) {
  if (!generated.has(file) || /^(src\/server\/|src\/app\/api\/)/.test(file)) continue;
  const a = source(file), edits = new Map();
  const set = (node, value, start = node.getStart(a)) => edits.set(start, { start, end: node.end, value });
  for (const { value, target } of imports) if (target) set(value, quote(modulePath(generated.has(target) ? targetPath(target) : target)));
  for (const row of byFile.get(file) ?? []) {
    if (row.kk === row.ru) continue;
    const n = row.node;
    if (ts.isJsxText(n)) {
      const raw = n.getFullText(a);
      const left = /^[ \t]/.test(raw) ? " " : "";
      const right = /[ \t]$/.test(raw) ? " " : "";
      set(n, "{" + quote(left + row.kk + right) + "}", n.pos);
    } else if (ts.isTemplateExpression(n)) {
      // The WhatsApp URL wraps a separately mapped message. Preserve the existing encoder.
      if (!row.ru.startsWith("https://wa.me/")) set(n, translatedTemplate(n, row, a));
    } else {
      set(n, ts.isJsxAttribute(n.parent) ? "{" + quote(row.kk) + "}" : quote(row.kk));
    }
  }
  function visit(n) {
    if (ts.isStringLiteral(n)) {
      const localized = localPath(n.text);
      if (localized !== n.text && (n.parent.name?.text === "href" || ts.isJsxAttribute(n.parent))) {
        set(n, quote(localized));
      }
      if (/^(ru-RU|ru-KZ)$/.test(n.text)) set(n, quote("kk-KZ"));
    }
    if (ts.isTemplateExpression(n) && n.getText(a).startsWith("\x60/pages/")) {
      set(n, n.getText(a).replace("/pages/", "/kk/pages/").replace("/index.html", ""));
    }
    ts.forEachChild(n, visit);
  }
  visit(a);
  let translated = a.text;
  for (const edit of [...edits.values()].sort((x, y) => y.start - x.start)) {
    translated = translated.slice(0, edit.start) + edit.value + translated.slice(edit.end);
  }
  if (file === "src/lib/whatsapp.ts") translated = translated.replace('= "ru";', '= "kk";');
  if (file === "src/features/home/components/footer.tsx") translated = translated.replace("agencyNotice.ru", "agencyNotice.kk");
  if (file.endsWith("/legal-page.tsx")) {
    translated = translated
      .replace('href={`${pathname}?lang=kk`}', 'href={`/kk${pathname}`}')
      .replace('href !== pathname', 'href !== `/kk${pathname}`')
      .replace('href={language === "kk" ? `${href}?lang=kk` : href}', 'href={href}')
      .replace('href === "/company-details"', 'href === "/kk/company-details"')
      .replace('href === "/terms"', 'href === "/kk/terms"');
  }
  if (file === "src/app/layout.tsx") translated = translated.replace('lang="ru"', 'lang="kk"');
  write(targetPath(file), translated);
}
write(targetPath(countryFile), JSON.stringify(countries, null, 2) + "\n");
console.log({ matched, countryRecords: countryRecords.length, legalRecords: records.length - matched - countryRecords.length, generatedFiles: [...graph.keys()].filter((f) => generated.has(f)).length + 1 });
