import { createElement, type HTMLAttributes } from "react";

import type { CountryNode } from "../types";

const attributeMap: Record<string, string> = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  fetchpriority: "fetchPriority",
  crossorigin: "crossOrigin",
  referrerpolicy: "referrerPolicy",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
};

const voidElements = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input",
  "link", "meta", "param", "source", "track", "wbr",
]);

function propsFrom(attributes: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(attributes).map(([name, value]) => [attributeMap[name] ?? name, value]),
  ) as HTMLAttributes<HTMLElement>;
}

export function CountryNodeView({ node, nodeKey, tourLink }: { node: CountryNode; nodeKey: string; tourLink: string }) {
  if (node.type === "text") return node.value;

  if (voidElements.has(node.tag)) {
    return createElement(node.tag, { ...propsFrom(node.attributes), key: nodeKey });
  }

  const href = node.attributes.href;
  const countryLink = href?.match(/^\.\.\/([a-z-]+)\/index\.html$/);
  const attributes = href?.includes("/search")
    ? { ...node.attributes, href: tourLink }
    : countryLink
      ? { ...node.attributes, href: `/pages/${countryLink[1]}` }
      : node.attributes;
  return createElement(
    node.tag,
    { ...propsFrom(attributes), key: nodeKey },
    node.children.map((child, index) => (
      <CountryNodeView tourLink={tourLink} key={`${nodeKey}-${index}`} node={child} nodeKey={`${nodeKey}-${index}`} />
    )),
  );
}
