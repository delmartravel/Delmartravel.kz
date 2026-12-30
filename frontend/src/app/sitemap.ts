import type { MetadataRoute } from "next";
import { countrySlugs } from "@/features/countries/components/country-page";
import { offers } from "@/features/home/components/featured-banners";
import { internationalHotels } from "@/features/home/components/hotel-collections";
import { localizedAlternates } from "@/i18n/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/pages/about", "/pages/team", "/pages/contacts", "/pages/hotels",
    ...countrySlugs.map(slug => `/pages/${slug}`),
    ...[...offers, ...internationalHotels].map(({ slug }) => `/pages/hotels/${slug}`),
  ];
  return paths.flatMap(path => (["ru", "kk"] as const).map(language => {
    const { canonical, languages } = localizedAlternates(path, language);
    return { url: canonical, alternates: { languages } };
  }));
}
