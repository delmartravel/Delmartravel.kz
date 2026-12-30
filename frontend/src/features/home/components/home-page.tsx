import "./home-first-screen.css";

import { CompanyPartners } from "@/features/company/components/company-partners";
import { Footer } from "./footer";
import { FloatingHomeHeader } from "./floating-home-header";
import { Hero } from "./hero";
import { Reviews } from "./reviews-section";
import { FeaturedBanners } from "./featured-banners";
import { Destinations, TravelApproach } from "./sections";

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
