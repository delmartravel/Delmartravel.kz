import type { Metadata } from "next";

type Language = "ru" | "kk";
const site = "https://delmartravel.kz";

export function localizedAlternates(path: string, language: Language): Metadata["alternates"] {
  const russian = site + path;
  const kazakh = site + "/kk" + (path === "/" ? "" : path);
  return {
    canonical: language === "ru" ? russian : kazakh,
    languages: { ru: russian, kk: kazakh, "x-default": russian },
  };
}
