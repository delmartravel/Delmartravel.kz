"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { navigationCountries } from "@/i18n/generated/kk/features/home/data";

export function DestinationsMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isOpen]);

  return (
    <div
      ref={menuRef}
      className={`menu-destinations destinations-menu${isOpen ? " is-open" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="menu-destinations__toggle company-menu__toggle"
        aria-expanded={isOpen}
        aria-controls="destinations-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >{"Бағыттар "}</button>
      <div id="destinations-navigation" className="menu-destinations__list" aria-label={"Елдер"} aria-hidden={!isOpen} inert={!isOpen}>
        {navigationCountries.map(([slug, name]) => (
          <Link key={slug} href={`/kk/pages/${slug}`} onClick={() => setIsOpen(false)}>{name}</Link>
        ))}
      </div>
    </div>
  );
}
