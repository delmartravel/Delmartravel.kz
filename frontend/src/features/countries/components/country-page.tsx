import countryPagesJson from "../data/country-pages.json";
import type { CountryPageData } from "../types";
import { Footer } from "@/features/home/components/footer";
import { Header } from "@/features/home/components/header";
import { language, countryTour } from "@/lib/whatsapp";
import { CountryNodeView } from "./country-node";
import { TurkeyPhotoCredits } from "./turkey-photo-credits";

export const countryPages = countryPagesJson as Record<string, CountryPageData>;
export const countrySlugs = Object.keys(countryPages);

export function CountryPage({ country }: { country: string }) {
  const page = countryPages[country];
  const tourLink = countryTour(page.title.split(" | ")[0], language === "kk");

  return (
    <div className="country-page-body country-page-shell">
      <Header />
      <CountryNodeView tourLink={tourLink} node={page.tree} nodeKey={`${country}-main`} />
      {country === "turkey" && <TurkeyPhotoCredits />}
      <Footer />
    </div>
  );
}
