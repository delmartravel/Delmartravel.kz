import { HotelCollection } from "@/features/home/components/hotel-collection";

import "./featured-banners.css";

export const bookingTitle = "Раннее бронирование Турции 2027";

export const offers = [
  { slug: "regnum-carya", title: "Regnum Carya 5★", location: "Белек", image: "/assets/images/hotels/regnum-carya.jpg", original: true, position: "53% 50%" },
  { slug: "cullinan-belek", title: "Cullinan Belek 5★", location: "Белек", image: "/assets/images/hotels/cullinan-belek.jpg", original: true, position: "64% 50%" },
  { slug: "maxx-royal-belek", title: "Maxx Royal Belek 5★", location: "Белек", image: "/assets/images/hotels/maxx-royal-belek.webp", original: true, position: "38% 50%" },
  { slug: "regnum-the-crown", title: "Regnum The Crown 5★", location: "Белек · Новый премиальный комплекс", image: "/assets/images/hotels/regnum-the-crown.jpg", original: true, position: "50% 69%" },
  { slug: "ng-phaselis-bay", title: "NG Phaselis Bay 5★", location: "Кемер · Природа и премиум", image: "/assets/images/hotels/ng-phaselis-bay.png", original: true },
  { slug: "rixos-premium-belek", title: "Rixos Premium Belek 5★", location: "Белек", image: "/assets/images/hotels/rixos-premium-belek.png", original: true },
  { slug: "maxx-royal-kemer", title: "Maxx Royal Kemer 5★", location: "Кемер", image: "/assets/images/hotels/maxx-royal-kemer.webp", original: true },
  { slug: "gloria-serenity-resort", title: "Gloria Serenity Resort 5★", location: "Белек", image: "/assets/images/hotels/gloria-serenity-resort.webp", original: true },
  { slug: "ethno-belek", title: "ETHNO Belek 5★", location: "Белек", image: "/assets/images/hotels/ethno-belek.webp", original: true, position: "50% 24%" },
];

export const advantages: Record<string, string[]> = {
  "regnum-carya": ["Песчаный пляж", "15 горок"],
  "cullinan-belek": ["9 открытых бассейнов", "Два пирса"],
  "maxx-royal-belek": ["Гольф", "9 теннисных кортов"],
  "regnum-the-crown": ["Бассейн с волнами", "Спа"],
  "ng-phaselis-bay": ["Две бухты", "7 горок"],
  "rixos-premium-belek": ["Песчаный пляж", "Клуб Rixy"],
  "maxx-royal-kemer": ["Три пляжа", "Бассейн с морской водой"],
  "gloria-serenity-resort": ["Гольф", "Детские клубы"],
  "ethno-belek": ["15 горок", "Семейные люксы"],
};

export function FeaturedBanners({ standalone = false }: { standalone?: boolean }) {
  const turkey = offers.map(hotel => ({ ...hotel, highlight: advantages[hotel.slug].join(" · ") }));
  return <HotelCollection turkey={turkey} kk={false} standalone={standalone} />;
}
