type Language = "ru" | "kk";
const site = "https://delmartravel.kz";

export function localizedAlternates(path: string, language: Language) {
  const russian = site + path;
  const kazakh = site + "/kk" + (path === "/" ? "" : path);
  return {
    canonical: language === "ru" ? russian : kazakh,
    languages: { ru: russian, kk: kazakh, "x-default": russian },
  };
}
