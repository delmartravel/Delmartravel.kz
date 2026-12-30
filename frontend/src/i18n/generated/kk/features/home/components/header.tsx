/* eslint-disable @next/next/no-img-element */

import { personalTour } from "@/i18n/generated/kk/lib/whatsapp";
import "@/features/home/components/header.css";

import Link from "next/link";

import { CompanyMenu } from "@/i18n/generated/kk/features/home/components/company-menu";
import { DestinationsMenu } from "@/i18n/generated/kk/features/home/components/destinations-menu";
import { MobileMenu } from "@/i18n/generated/kk/features/home/components/mobile-menu";
import { WhatsAppIcon } from "@/features/home/components/whatsapp-icon";
import { Wordmark } from "@/i18n/generated/kk/features/home/components/wordmark";
import { TourSearchNotice } from "@/i18n/generated/kk/features/home/components/tour-search-notice";


export function Header({ variant = "default" }: { variant?: "default" | "home" }) {
  return (
    <header className={`header delmar-header${variant === "home" ? " home-header delmar-header--home" : " delmar-header--surface"}`}>
      <div className="logo-orb"><img src="/assets/logos/logo.jpg" alt="Del Mar Travel" /></div>
      <div className="header-glass">
        <Link className="logo" href="/kk" aria-label="Del Mar Travel"><Wordmark /></Link>
        <nav className="menu" aria-label={"Негізгі навигация"}>
          <Link href="/kk">{"Басты бет"}</Link>
          <DestinationsMenu />
          <TourSearchNotice />
          <TourSearchNotice label={"Экскурсиялар"} />
          <CompanyMenu />
        </nav>
        <div className="header-actions">
          <LanguageSwitch />


          <a href={personalTour} target="_blank" rel="noopener noreferrer" className="header-button">
            <WhatsAppIcon />WhatsApp
          </a>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
import { LanguageSwitch } from "@/i18n/language-switch";
