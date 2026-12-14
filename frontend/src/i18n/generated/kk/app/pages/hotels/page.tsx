import { bookingTitle, FeaturedBanners } from "@/i18n/generated/kk/features/home/components/featured-banners";
import { Footer } from "@/i18n/generated/kk/features/home/components/footer";
import { Header } from "@/i18n/generated/kk/features/home/components/header";

import "@/features/company/components/company-page.css";

export const metadata = { title: bookingTitle, alternates: localizedAlternates("/pages/hotels", "ru") };

export default function HotelsPage() {
  return (
    <div className="company-page-shell hotels-page-shell">
      <div className="company-page-header"><Header /></div>
      <main className="legacy-home">
        <FeaturedBanners standalone />
      </main>
      <Footer />
    </div>
  );
}

import { localizedAlternates } from "@/i18n/metadata";
