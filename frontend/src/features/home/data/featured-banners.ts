export type FeaturedBanner = {
  id: string;
  image: string | null;
  alt: string;
  background: string;
};

export const featuredBanners: FeaturedBanner[] = [
  { id: "01", image: null, alt: "", background: "#89988e" },
  { id: "02", image: null, alt: "", background: "#a38c72" },
  { id: "03", image: null, alt: "", background: "#87979c" },
  { id: "04", image: null, alt: "", background: "#a69b83" },
];
