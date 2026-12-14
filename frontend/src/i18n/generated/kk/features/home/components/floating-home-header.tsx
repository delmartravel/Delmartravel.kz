"use client";

import { useEffect, useRef, useState } from "react";

import { Header } from "@/i18n/generated/kk/features/home/components/header";

function surfaceBehindHeader(header: HTMLDivElement): "light" | "dark" {
  const hero = header.parentElement?.querySelector(".home-hero");
  const bounds = hero?.getBoundingClientRect();
  const top = Number.parseFloat(getComputedStyle(header).top) || 0;
  const bottom = top + header.offsetHeight;
  return bounds && top >= bounds.top && bottom <= bounds.bottom ? "dark" : "light";
}

export function FloatingHomeHeader() {
  const [isScrolling, setIsScrolling] = useState(false);
  const [surface, setSurface] = useState<"light" | "dark">("light");
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let idleTimer: number | undefined;
    const updateSurface = () => {
      if (headerRef.current) setSurface(surfaceBehindHeader(headerRef.current));
    };
    updateSurface();
    const onScroll = () => {
      setIsScrolling(true);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        updateSurface();
        setIsScrolling(false);
      }, 240);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateSurface);
    window.addEventListener("pageshow", updateSurface);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateSurface);
      window.removeEventListener("pageshow", updateSurface);
      window.clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div
      ref={headerRef}
      className="home-header-float"
      data-scrolling={isScrolling}
      data-surface={surface}
      aria-hidden={isScrolling}
      inert={isScrolling}
    >
      <Header variant="home" />
    </div>
  );
}
