import { HotelCollection } from "@/features/home/components/hotel-collection";

import "@/features/home/components/featured-banners.css";

export const bookingTitle = "Түркияға 2027 жылға ерте брондау";

export const offers = [
  { slug: "regnum-carya", title: "Regnum Carya 5★", location: "Белек", image: "/assets/images/hotels/regnum-carya.jpg", original: true, position: "53% 50%" },
  { slug: "cullinan-belek", title: "Cullinan Belek 5★", location: "Белек", image: "/assets/images/hotels/cullinan-belek.jpg", original: true, position: "64% 50%" },
  { slug: "maxx-royal-belek", title: "Maxx Royal Belek 5★", location: "Белек", image: "/assets/images/hotels/maxx-royal-belek.webp", original: true, position: "38% 50%" },
  { slug: "regnum-the-crown", title: "Regnum The Crown 5★", location: "Белек · Жаңа премиум кешен", image: "/assets/images/hotels/regnum-the-crown.jpg", original: true, position: "50% 69%" },
  { slug: "ng-phaselis-bay", title: "NG Phaselis Bay 5★", location: "Кемер · Табиғат пен премиум демалыс", image: "/assets/images/hotels/ng-phaselis-bay.png", original: true },
  { slug: "rixos-premium-belek", title: "Rixos Premium Belek 5★", location: "Белек", image: "/assets/images/hotels/rixos-premium-belek.png", original: true },
  { slug: "maxx-royal-kemer", title: "Maxx Royal Kemer 5★", location: "Кемер", image: "/assets/images/hotels/maxx-royal-kemer.webp", original: true },
  { slug: "gloria-serenity-resort", title: "Gloria Serenity Resort 5★", location: "Белек", image: "/assets/images/hotels/gloria-serenity-resort.webp", original: true },
  { slug: "ethno-belek", title: "ETHNO Belek 5★", location: "Белек", image: "/assets/images/hotels/ethno-belek.webp", original: true, position: "50% 24%" },
];

export const advantages: Record<string, string[]> = {
  "regnum-carya": ["Құмды жағажай", "15 сырғанақ"],
  "cullinan-belek": ["9 ашық бассейн", "Екі пирс"],
  "maxx-royal-belek": ["Гольф", "9 теннис корты"],
  "regnum-the-crown": ["Толқынды бассейн", "Спа"],
  "ng-phaselis-bay": ["Екі шығанақ", "7 сырғанақ"],
  "rixos-premium-belek": ["Құмды жағажай", "Rixy клубы"],
  "maxx-royal-kemer": ["Үш жағажай", "Теңіз суы бар бассейн"],
  "gloria-serenity-resort": ["Гольф", "Балалар клубтары"],
  "ethno-belek": ["15 сырғанақ", "Отбасылық люкстер"],
};

export function FeaturedBanners({ standalone = false }: { standalone?: boolean }) {
  const turkey = offers.map(hotel => ({ ...hotel, highlight: advantages[hotel.slug].join(" · ") }));
  return <HotelCollection turkey={turkey} kk={true} standalone={standalone} />;
}
