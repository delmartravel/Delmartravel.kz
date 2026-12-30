import "@/features/home/components/home-first-screen.css";

import { CompanyPartners } from "@/i18n/generated/kk/features/company/components/company-partners";
import { Footer } from "@/i18n/generated/kk/features/home/components/footer";
import { FloatingHomeHeader } from "@/i18n/generated/kk/features/home/components/floating-home-header";
import { Hero } from "@/i18n/generated/kk/features/home/components/hero";
import { Reviews } from "@/i18n/generated/kk/features/home/components/reviews-section";
import { FeaturedBanners } from "@/i18n/generated/kk/features/home/components/featured-banners";
import { Destinations, TravelApproach } from "@/i18n/generated/kk/features/home/components/sections";

export function HomePage() {
  return (
    <main className="legacy-home">
      <FloatingHomeHeader />
      <Hero />
      <Destinations />
      <FeaturedBanners />
      <TravelApproach />
      <Reviews />
      <div className="home-partners">
        <CompanyPartners headingLevel="h2" />
      </div>
      <Footer />
    </main>
  );
}
