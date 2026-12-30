import Image from "next/image";
import type { HotelCard } from "./hotel-collections";

const shortNames: Record<string, string> = {
  "gloria-serenity-resort": "Gloria Serenity",
  "rixos-radamis-sharm-el-sheikh": "Rixos Radamis Египет",
  "sunrise-arabian-beach-resort": "Sunrise Arabian",
  "reef-oasis-beach-resort": "Reef Oasis",
  "swissotel-sharm-el-sheikh": "Swissotel Sharm",
  "pickalbatros-palace-sharm-el-sheikh": "Pickalbatros Palace",
  "katathani-phuket-beach-resort": "Katathani Phuket",
  "intercontinental-phuket-resort": "Intercontinental Phuket",
  "le-meridien-phuket-beach-resort": "La meridien phuket",
  "angsana-laguna-phuket": "Angsana Phuket",
  "centara-grand-beach-resort-phuket": "Centara Grand Phuket",
  "phuket-marriott-resort-spa-merlin-beach": "Phuket Marriott",
  "hard-rock-hotel-maldives": "Hard Rock Maldives",
  "emerald-maldives-resort-spa": "Emerald Maldives",
  "sheraton-maldives-full-moon-resort-spa": "Sheraton Maldives",
  "niva-kuramathi-maldives": "Niva Kuramathi",
  "the-ritz-carlton-maldives-fari-islands": "Ritz Carlton Maldives",
  "rixos-premium-saadiyat-island": "Rixos Premium Saadiyat",
  "saadiyat-rotana-resort-villas": "Saadiyat Rotana",
  "hilton-dubai-palm-jumeirah": "Hilton Dubai Palm",
  "intercontinental-ras-al-khaimah-resort-spa": "Intercontinental R.A.K",
  "hilton-abu-dhabi-yas-island": "Hilton A.D Yas Island",
};

export function HotelPreview({ hotel, kk }: { hotel: HotelCard; kk: boolean }) {
  const { slug, title, image, location, position } = hotel;
  const displayTitle = shortNames[slug] ?? title.replace(/\b[A-Z]{3,}\b/g, word => word[0] + word.slice(1).toLowerCase());
  return (
    <article className="hotel-preview">
  <div className={`hotel-preview__image${slug === "regnum-carya" ? " hotel-preview__image--regnum-carya" : ""}`}>
    <Image src={image} alt="" fill unoptimized style={{ objectPosition: position }} sizes="(max-width: 900px) 50vw, 33vw" />
  </div>
  <div className="hotel-preview__body">
    <h3 style={{ fontSize: `clamp(8px, ${180 / displayTitle.length}cqi, 26px)` }}><a className="hotel-preview__details" href={`${kk ? "/kk" : ""}/pages/hotels/${slug}`}>{displayTitle}</a></h3>
    <p>{location}</p>
    <a className="hotel-preview__booking" href={`${kk ? "/kk" : ""}/pages/hotels/${slug}`}
      aria-label={kk ? `${title} қонақүйіне тур таңдау` : `Подобрать тур в ${title}`}>
      {kk ? "Тур таңдау" : "Подобрать тур"}
    </a>
  </div>
</article>
  );
}
