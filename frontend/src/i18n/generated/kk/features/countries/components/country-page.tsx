import countryPagesJson from "@/i18n/generated/kk/features/countries/data/country-pages.json";
import type { CountryPageData } from "@/features/countries/types";
import { Footer } from "@/i18n/generated/kk/features/home/components/footer";
import { Header } from "@/i18n/generated/kk/features/home/components/header";
import { language, countryTour } from "@/i18n/generated/kk/lib/whatsapp";
import { CountryNodeView } from "@/features/countries/components/country-node";
import { TurkeyPhotoCredits } from "@/features/countries/components/turkey-photo-credits";

export const countryPages = countryPagesJson as Record<string, CountryPageData>;
export const countrySlugs = Object.keys(countryPages);

export function CountryPage({ country }: { country: string }) {
  const page = countryPages[country];
  const tourLink = countryTour(page.title.split(" | ")[0], language === "kk");

  return (
    <div className="country-page-body country-page-shell">
      <Header />
      <CountryNodeView tourLink={tourLink} node={page.tree} nodeKey={`${country}-main`} />
      {country === "turkey" && <TurkeyPhotoCredits kk />}
      <Footer />
    </div>
  );
}
