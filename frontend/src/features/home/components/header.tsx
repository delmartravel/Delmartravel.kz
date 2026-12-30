/* eslint-disable @next/next/no-img-element */

import { personalTour } from "@/lib/whatsapp";
import "./header.css";

import Link from "next/link";

import { CompanyMenu } from "./company-menu";
import { DestinationsMenu } from "./destinations-menu";
import { MobileMenu } from "./mobile-menu";
import { WhatsAppIcon } from "./whatsapp-icon";
import { Wordmark } from "./wordmark";
import { TourSearchNotice } from "./tour-search-notice";


export function Header({ variant = "default" }: { variant?: "default" | "home" }) {
  return (
    <header className={`header delmar-header${variant === "home" ? " home-header delmar-header--home" : " delmar-header--surface"}`}>
      <div className="logo-orb"><img src="/assets/logos/logo.jpg" alt="Del Mar Travel" /></div>
      <div className="header-glass">
        <Link className="logo" href="/" aria-label="Del Mar Travel"><Wordmark /></Link>
        <nav className="menu" aria-label="Главная навигация">
          <Link href="/">Главная</Link>
          <DestinationsMenu />
          <TourSearchNotice />
          <TourSearchNotice label="Экскурсии" />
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
