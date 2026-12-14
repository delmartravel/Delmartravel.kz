import type { ReactNode } from "react";

import { Footer } from "@/features/home/components/footer";
import { Header } from "@/features/home/components/header";
import { companyNavigation, type CompanyPageId } from "../navigation";

import "./company-page.css";

export function CompanyPageShell({ current, title, hideIntro = false, children }: { current: CompanyPageId; title?: string; hideIntro?: boolean; children?: ReactNode }) {
  const page = companyNavigation.find(({ id }) => id === current)!;

  return (
    <div className={`company-page-shell company-page-shell--${current}`}>
      <div className="company-page-header"><Header /></div>
      <main className="company-page">
        {hideIntro ? <h1 className="sr-only">{title ?? page.label}</h1> : <header className="company-page-intro">
          <p className="section-label">Del Mar Travel</p>
          <h1>{title ?? page.label}</h1>
        </header>}
        {children}
      </main>
      <Footer />
    </div>
  );
}
