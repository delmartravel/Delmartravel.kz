"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { companyNavigation } from "@/i18n/generated/kk/features/company/navigation";

export function CompanyMenu() {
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
      className={`menu-destinations company-menu${isOpen ? " is-open" : ""}`}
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
        aria-controls="company-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >{"Біз туралы "}</button>
      <div id="company-navigation" className="menu-destinations__list" aria-hidden={!isOpen} inert={!isOpen}>
        {companyNavigation.map(({ id, label, href }) => (
          <Link key={id} href={href} prefetch={false} onClick={() => setIsOpen(false)}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
