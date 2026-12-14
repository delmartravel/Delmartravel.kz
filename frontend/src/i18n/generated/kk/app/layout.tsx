/* eslint-disable @next/next/no-css-tags */

import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";

import { RippleProvider } from "@/components/ui/ripple-button";
import { FloatingMessenger } from "@/i18n/generated/kk/components/floating-messenger";

import "@/app/globals.css";
import "@/styles/legacy-home.css";
import "@/styles/legacy-country-decor.css";
import "@/styles/legacy-turkey-decor.css";
import "@/styles/legacy-search.css";
import "@/styles/theme-overrides.css";
import "@/styles/country-modern.css";
import "@/styles/search-modern.css";
import "@/styles/alternate-theme.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Del Mar Travel — премиум санатындағы саяхаттар",
    template: "%s | Del Mar Travel",
  },
  description: "Del Mar Travel ұсынатын премиум турларды таңдау",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="kk"
      className={`dark ${inter.variable} ${playfair.variable} ${geistMono.variable}`}
      data-theme="dark"
      style={{ colorScheme: "light" }}
    >
      <head>
        <link rel="stylesheet" href="/assets/vendor/bootstrap-icons/bootstrap-icons.min.css" />
      </head>
      <body><RippleProvider />{children}<FloatingMessenger /></body>
    </html>
  );
}
