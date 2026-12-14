"use client";

import { usePathname } from "next/navigation";
import { transferSearchEvent } from "./use-search-language-transfer";
import "./language-switch.css";

export function LanguageSwitch() {
  const pathname = usePathname();
  const isKazakh = pathname === "/kk" || pathname.startsWith("/kk/");
  const russian = (isKazakh ? pathname.slice(3) : pathname) || "/";
  const kazakh = russian === "/" ? "/kk" : "/kk" + russian.replace(/\/index\.html$/, "");

  function switchLanguage(event: React.MouseEvent<HTMLAnchorElement>, destination: string) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(destination, window.location.origin);
    url.search = window.location.search;
    url.searchParams.delete("lang");
    url.hash = window.location.hash;
    window.dispatchEvent(new Event(transferSearchEvent));
    window.location.assign(url);
  }

  return (
    <nav className="delmar-language-switch" aria-label={isKazakh ? "Сайт тілі" : "Язык сайта"}>
      <a href={russian} lang="ru" hrefLang="ru" aria-current={!isKazakh ? "page" : undefined} onClick={(event) => switchLanguage(event, russian)}>RU</a>
      <a href={kazakh} lang="kk" hrefLang="kk" aria-label="Қазақша" aria-current={isKazakh ? "page" : undefined} onClick={(event) => switchLanguage(event, kazakh)}>KZ</a>
    </nav>
  );
}
