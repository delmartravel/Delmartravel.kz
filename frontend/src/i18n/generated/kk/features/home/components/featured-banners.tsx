import Image from "next/image";

import "@/features/home/components/featured-banners.css";

export const bookingTitle = "Түркияға 2027 жылға ерте брондау";

const offers = [
  { title: "Regnum Carya 5★", location: "Белек", image: "/assets/images/hotels/regnum-carya.jpg", original: true, position: "53% 50%" },
  { title: "Cullinan Belek 5★", location: "Белек", image: "/assets/images/hotels/cullinan-belek.jpg", original: true, position: "64% 50%" },
  { title: "Maxx Royal Belek 5★", location: "Белек", image: "/assets/images/hotels/maxx-royal-belek.webp", original: true, position: "38% 50%" },
  { title: "Regnum The Crown 5★", location: "Белек · Жаңа премиум кешен", image: "/assets/images/hotels/regnum-the-crown.jpg", original: true, position: "50% 69%" },
  { title: "NG Phaselis Bay 5★", location: "Кемер · Табиғат пен премиум демалыс", image: "/assets/images/countries/turkey/regions/turkey-region-kemer.webp" },
  { title: "Rixos Premium Belek 5★", location: "Белек", image: "/assets/images/countries/turkey/regions/turkey-region-alanya.webp" },
  { title: "Maxx Royal Kemer 5★", location: "Кемер", image: "/assets/images/hotels/maxx-royal-kemer.webp", original: true },
  { title: "Gloria Serenity Resort 5★", location: "Белек", image: "/assets/images/hotels/gloria-serenity-resort.webp", original: true },
  { title: "ETHNO Belek 5★", location: "Белек", image: "/assets/images/hotels/ethno-belek.webp", original: true, position: "50% 24%" },
];

function HotelPicker() {
  return (
    <>
      <div id="hotel-results" className="excursion-grid" role="region" aria-label={"Түркия қонақүйлері"}>
        {offers.map(({ title, image, location, original, position }) => (
          <article key={title} className="hotel-preview">
            <div className={`hotel-preview__image${image.endsWith("/regnum-carya.jpg") ? " hotel-preview__image--regnum-carya" : ""}`}>
              <Image src={image} alt="" fill unoptimized={original} style={{ objectPosition: position }} sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw" />
            </div>
            <div className="hotel-preview__body">
              <h3>{title}</h3>
              {location && <p>{location}</p>}
              <a href={`https://wa.me/77770316653?text=${encodeURIComponent(`Сәлеметсіз бе! 2027 жылға ${title} (Түркия) қонақүйін ерте брондау туралы білгім келеді.`)}`} aria-label={`WhatsApp арқылы ${title} қонақүйіне тур таңдау`}>{"Тур таңдау "}</a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function FeaturedBanners({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="featured" className="featured-banners" aria-labelledby="featured-offers-title">
      <div className="featured-banners__inner">
        <Heading id="featured-offers-title">{bookingTitle}</Heading>
        <HotelPicker />
      </div>
    </section>
  );
}
