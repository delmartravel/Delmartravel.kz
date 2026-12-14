"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { companyNavigation } from "@/i18n/generated/kk/features/company/navigation";
import { WhatsAppIcon } from "@/features/home/components/whatsapp-icon";
import { TourSearchNotice } from "@/i18n/generated/kk/features/home/components/tour-search-notice";

const languages = ["RU", "KZ", "EN"] as const;

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<(typeof languages)[number]>("RU");
  const isMounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector(".tour-search-notice[open]")) return;
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "Tab") {
        const drawer = document.getElementById("home-mobile-drawer");
        const focusable = drawer ? Array.from(drawer.querySelectorAll<HTMLElement>('a[href], button, summary')).filter((element) => element.getClientRects().length > 0 && !element.hasAttribute("disabled")) : [];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`home-mobile-menu-trigger${isOpen ? " is-open" : ""}`}
        aria-label={"Мәзірді ашу"}
        aria-expanded={isOpen}
        aria-controls="home-mobile-drawer"
        onClick={() => setIsOpen(true)}
      >
        <span /><span />
      </button>

      {isMounted && createPortal(
        <div className={`home-mobile-menu${isOpen ? " is-open" : ""}`} aria-hidden={!isOpen} inert={!isOpen}>
          <button className="home-mobile-menu__overlay" type="button" aria-label={"Мәзірді жабу"} onClick={close} />
          <aside id="home-mobile-drawer" className="home-mobile-menu__drawer" role="dialog" aria-modal="true" aria-label="Навигация">
            <div className="home-mobile-menu__top">
              <span>{"Мәзір"}</span>
              <button ref={closeButtonRef} type="button" className="home-mobile-menu__close" aria-label={"Мәзірді жабу"} onClick={close}>
                <span /><span />
              </button>
            </div>

            <nav className="home-mobile-menu__nav" aria-label={"Мобильді навигация"}>
              <Link href="/kk" onClick={close}>{"Басты бет"}</Link>
              <Link href="/kk#formats" prefetch={false} onClick={close}>{"Бағыттар"}</Link>
              <TourSearchNotice mobile />
              <TourSearchNotice mobile label="Экскурсии" />
              <details className="home-mobile-menu__company">
                <summary>{"Біз туралы"}</summary>
                <div className="home-mobile-menu__company-links">
                  {companyNavigation.map(({ id, label, href }) => (
                    <Link key={id} href={href} prefetch={false} onClick={close}>
                      {label}
                    </Link>
                  ))}
                </div>
              </details>
              <a href="https://wa.me/77770316653" target="_blank" rel="noopener noreferrer" onClick={close}>
                <WhatsAppIcon />
                <span>WhatsApp</span>
              </a>
            </nav>

            <div className="home-mobile-menu__footer">
              <div className="home-mobile-menu__languages" aria-label={"Тілді таңдау"}>
                {languages.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={language === item ? "active" : ""}
                    aria-pressed={language === item}
                    onClick={() => setLanguage(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <LanguageSwitch />
            </div>
          </aside>
        </div>,
        document.body,
      )}
    </>
  );
}
import { LanguageSwitch } from "@/i18n/language-switch";
