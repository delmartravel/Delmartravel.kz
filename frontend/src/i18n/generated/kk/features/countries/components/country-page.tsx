import countryPagesJson from "@/i18n/generated/kk/features/countries/data/country-pages.json";
import type { CountryPageData } from "@/features/countries/types";
import { Footer } from "@/i18n/generated/kk/features/home/components/footer";
import { Header } from "@/i18n/generated/kk/features/home/components/header";
import { CountryInteractions } from "@/features/countries/components/country-interactions";
import { CountryNodeView } from "@/features/countries/components/country-node";

export const countryPages = countryPagesJson as Record<string, CountryPageData>;
export const countrySlugs = Object.keys(countryPages);

export function CountryPage({ country }: { country: string }) {
  const page = countryPages[country];

  return (
    <div className="country-page-body country-page-shell">
      <Header />
      <CountryNodeView node={page.tree} nodeKey={`${country}-main`} />
      <Footer />
      <CountryInteractions />
    </div>
  );
}
