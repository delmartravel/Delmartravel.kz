import Link from "next/link";
import { Footer } from "@/features/home/components/footer";
import { Header } from "@/features/home/components/header";
import "@/features/company/components/company-page.css";
import { agencyNotice, companyDetails, legalCopy, legalDocuments, legalLinks } from "./content";
import "./legal-page.css";

type LegalSlug = keyof typeof legalDocuments | "company-details";
export type LegalPageProps = { searchParams: Promise<{ lang?: string | string[] }> };

export async function LegalPage({ slug, searchParams }: LegalPageProps & { slug: LegalSlug }) {
  const language = (await searchParams).lang === "kk" ? "kk" : "ru";
  const copy = legalCopy[language];
  const document = slug === "company-details" ? null : legalDocuments[slug][language];
  const title = document?.title ?? companyDetails.title[language];
  const pathname = `/${slug}`;

  return (
    <div className="company-page-shell">
      <div className="company-page-header"><Header /></div>
      <main className="legal-page" lang={language}>
        <nav className="legal-language" aria-label={copy.language}>
          <Link href={pathname} lang="ru" hrefLang="ru" aria-current={language === "ru" ? "page" : undefined}>Русский</Link>
          <Link href={`${pathname}?lang=kk`} lang="kk" hrefLang="kk" aria-current={language === "kk" ? "page" : undefined}>Қазақша</Link>
        </nav>
        <h1>{title}</h1>
        {document ? (
          <article>
            <p><strong>{document.company}</strong></p>
            <p>{language === "kk" ? "Жоба · бекітуге ұсынылған" : "Черновик · на согласовании"}</p>
            <dl className="legal-version">
              <div><dt>{copy.revision}</dt><dd>{document.revision ?? copy.pending}</dd></div>
              <div><dt>{copy.effectiveDate}</dt><dd>{document.effectiveDate ? <time dateTime={document.effectiveDate}>{document.effectiveDate}</time> : copy.pending}</dd></div>
            </dl>
            {document.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph, index) => {
                  if (paragraph.startsWith("- ")) {
                    return <ul key={index}>{paragraph.split("\n").map((item) => <li key={item}>{item.slice(2)}</li>)}</ul>;
                  }
                  if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                    return <p key={index}><strong>{paragraph.slice(2, -2)}</strong></p>;
                  }
                  return <p key={index}>{paragraph}</p>;
                })}
              </section>
            ))}
          </article>
        ) : (
          <>
          <dl className="legal-details">
            {companyDetails.fields.map((field) => (
              <div key={field.label.ru}>
                <dt>{field.label[language]}</dt>
                <dd>{"values" in field
                  ? field.values.map(({ href, text }) => <a key={href} href={href}>{text}</a>)
                  : typeof field.text === "string" ? field.text : field.text[language]}</dd>
              </div>
            ))}
          </dl>
          <p>{agencyNotice[language]}</p>
          </>
        )}
        <nav className="legal-related" aria-label={language === "kk" ? "Заңдық ақпарат" : "Юридическая информация"}>
          {legalLinks.filter(({ href }) => href !== pathname).map(({ href, label }) => (
            <Link key={href} href={language === "kk" ? `${href}?lang=kk` : href}>
              {language === "ru" ? label : href === "/company-details" ? companyDetails.title.kk : legalDocuments[href === "/terms" ? "terms" : "privacy-policy"].kk.title}
            </Link>
          ))}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
