"use client";

import { personalTour } from "@/i18n/generated/kk/lib/whatsapp";
import { useEffect, useId, useRef, useState } from "react";

import "@/components/floating-messenger.css";

const contactLinks = [
  { name: "WhatsApp", href: personalTour, icon: "whatsapp" },
  { name: "Telegram", href: "https://t.me/+77077186699", icon: "telegram" },
  { name: "Instagram", href: "https://www.instagram.com/delmar_kz", icon: "instagram" },
  { name: "TikTok", href: "https://www.tiktok.com/@delmar_kz", icon: "tiktok" },
  { name: "2ГИС", href: "https://2gis.kz/astana/firm/70000001082442688", icon: "geo-alt" },
] as const;

export function FloatingMessenger() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="floating-messenger" ref={rootRef}>
      <button ref={buttonRef} className="floating-messenger__trigger" type="button" aria-label={"Бізбен байланысу"} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        <i className="bi bi-chat-dots" aria-hidden="true" />
      </button>
      <div id={panelId} className="floating-messenger__panel" data-open={open} inert={!open} aria-hidden={!open}>
        {contactLinks.map(({ name, href, icon }) => (
          <a key={icon} href={href} target="_blank" rel="noopener noreferrer" onClick={() => {
            setOpen(false);
            buttonRef.current?.focus();
          }}>
            <i className={`bi bi-${icon}`} aria-hidden="true" />
            {name}
          </a>
        ))}
      </div>
    </div>
  );
}
