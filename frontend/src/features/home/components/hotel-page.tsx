import Image from "next/image";
import { hotelTour } from "@/lib/whatsapp";
import { notFound } from "next/navigation";
import { localizedAlternates } from "@/i18n/metadata";
import { offers as kazakhOffers } from "@/i18n/generated/kk/features/home/components/featured-banners";
import { offers, advantages } from "./featured-banners";
import { advantages as kazakhAdvantages } from "@/i18n/generated/kk/features/home/components/featured-banners";
import { HotelPreview } from "./hotel-preview";
import "./hotel-page.css";
import { HotelInformation } from "./hotel-information";
import { internationalHotels } from "./hotel-collections";
import { egyptDetails } from "./egypt-details";
import { uaeDetails } from "./uae-details";

const descriptions: Record<string, { ru: string; kk: string }> = {
  "regnum-carya": {
    ru: "В Белеке, рядом с полем Carya Golf Club. На территории есть песчаный пляж, аквапарк и спа-центр. Для отдыха с семьёй можно выбрать просторный номер или виллу.",
    kk: "Белекте, Carya Golf Club алаңының жанында орналасқан. Қонақүйде құмды жағажай, аквапарк және спа-орталық бар. Отбасымен демалу үшін кең бөлме немесе вилла таңдауға болады.",
  },
  "cullinan-belek": {
    ru: "Курорт на побережье Белека с собственным пляжем и полями для гольфа. Для семей есть детский клуб и водные горки. В некоторых номерах предусмотрен прямой выход к бассейну.",
    kk: "Белек жағалауындағы курорттың жеке жағажайы мен гольф алаңдары бар. Балаларға арналған клуб пен су сырғанақтары жұмыс істейді. Кейбір бөлмелерден бассейнге тікелей шығуға болады.",
  },
  "maxx-royal-belek": {
    ru: "Отель на берегу Средиземного моря в Белеке. Здесь можно остановиться в люксе или вилле, провести день на пляже и сыграть в гольф в клубе Montgomerie Maxx Royal.",
    kk: "Белекте, Жерорта теңізінің жағасында орналасқан. Люкс бөлмеде немесе виллада тұрып, жағажайда демалуға және Montgomerie Maxx Royal клубында гольф ойнауға болады.",
  },
  "regnum-the-crown": {
    ru: "Курорт в Белеке с просторными люксами, виллами и бассейнами. Рядом находятся два гольф-клуба — Carya и National. Для отдыха у моря есть пляж и пирс.",
    kk: "Белектегі курортта кең люкс бөлмелер, виллалар мен бассейндер бар. Жақын жерде Carya және National гольф клубтары орналасқан. Теңіз жағасында жағажай мен пирс бар.",
  },
  "ng-phaselis-bay": {
    ru: "Курорт в Гёйнюке, недалеко от Кемера, среди сосен у подножия Таврских гор. На побережье расположены бухты Beluga и Secret Bay. Для семей есть детский клуб и бассейны.",
    kk: "Курорт Кемерге жақын Гөйнүк ауылында, Тавр тауларының етегіндегі қарағайлы орманда орналасқан. Жағалауда Beluga және Secret Bay шығанақтары бар. Отбасыларға балалар клубы мен бассейндер ұсынылады.",
  },
  "rixos-premium-belek": {
    ru: "Отель на песчаном побережье Белека с длинным пляжем, бассейнами и спа-центром. Для детей работает клуб Rixy, а взрослые могут выбрать занятия спортом или отдых в хаммаме.",
    kk: "Белектің құмды жағалауындағы қонақүйде ұзын жағажай, бассейндер және спа-орталық бар. Балаларға Rixy клубы жұмыс істейді. Ересектер спортпен айналысып немесе хаммамда демала алады.",
  },
  "maxx-royal-kemer": {
    ru: "Курорт в Кирише недалеко от Кемера. Сосновый лес окружает бухты с пляжами. Для проживания доступны люксы и виллы, для детей — клуб Maxxi Land и водные горки.",
    kk: "Курорт Кемерге жақын Кириште орналасқан. Жағажайлары бар шығанақтарды қарағайлы орман қоршап тұр. Люкс бөлмелер мен виллалар, балаларға Maxxi Land клубы мен су сырғанақтары бар.",
  },
  "gloria-serenity-resort": {
    ru: "Отель в Белеке у реки Аджису. К пляжу ведёт мост через реку. На территории есть спа-центр, бассейны и виллы с собственными террасами. Поблизости расположен Gloria Golf Club.",
    kk: "Қонақүй Белекте, Аджису өзенінің жағасында орналасқан. Жағажайға өзен үстіндегі көпір арқылы өтеді. Мұнда спа-орталық, бассейндер және жеке террасалары бар виллалар бар. Жақын жерде Gloria Golf Club орналасқан.",
  },
  "ethno-belek": {
    ru: "Курорт на побережье Белека с песчаным пляжем, открытыми бассейнами и спа-центром. Среди вариантов размещения есть номера с выходом к бассейну и отдельные виллы.",
    kk: "Белек жағалауындағы курортта құмды жағажай, ашық бассейндер және спа-орталық бар. Бассейнге тікелей шығатын бөлмелер мен жеке виллаларды таңдауға болады.",
  },
};

type Language = "ru" | "kk";
export type HotelProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...offers, ...internationalHotels].map(({ slug }) => ({ slug }));
}

function getHotel(slug: string, language: Language) {
  const international = internationalHotels.find(item => item.slug === slug);
  if (international) {
    const lang = language === "kk" ? 1 : 0;
    const location = international.location[lang] + ", " + international.destination.name[lang];
    return {
      ...international,
      location,
      description: international.highlight[lang],
      country: international.destination.id,
    };
  }
  const hotel = (language === "kk" ? kazakhOffers : offers).find(item => item.slug === slug);
  if (!hotel || !descriptions[slug]) notFound();
  return { ...hotel, description: descriptions[slug][language], country: "turkey" };
}

export async function hotelMetadata({ params }: HotelProps, language: Language) {
  const { slug } = await params;
  const hotel = getHotel(slug, language);
  return {
    title: hotel.title,
    description: hotel.description,
    alternates: localizedAlternates(`/pages/hotels/${slug}`, language),
  };
}

export async function HotelPage({ params, language }: HotelProps & { language: Language }) {
  const { slug } = await params;
  const hotel = getHotel(slug, language);
  const kk = language === "kk";
  const details = egyptDetails[slug] ?? uaeDetails[slug];
  const lang = kk ? 1 : 0;
  const related = hotel.country === "turkey"
    ? (kk ? kazakhOffers : offers).map(item => ({
        ...item,
        highlight: (kk ? kazakhAdvantages : advantages)[item.slug].join(" · "),
      }))
    : internationalHotels.filter(item => item.destination.id === hotel.country)
        .map(item => ({ ...item, location: item.location[lang], highlight: item.highlight[lang] }));
  const suggestions = related.filter(item => item.slug !== slug).slice(0, 3);

  return (
    <main className="hotel-details">
      <div className="hotel-details__photo">
        <Image src={hotel.country === "turkey" ? `/assets/images/hotels/${slug}-hero.webp` : hotel.image} alt={hotel.title} fill priority unoptimized />
      </div>
      <div className="hotel-details__content">
        <a href={`${kk ? "/kk" : ""}/pages/hotels?hotels=${hotel.country}#featured`}>
          {kk ? "← Барлық қонақүйлер" : "← Все отели"}
        </a>
        <p>{hotel.location}</p>
        <h1>{hotel.title}</h1>
        {hotel.country === "turkey" ? <HotelInformation slug={slug} kk={kk} /> : details ? (
          <section className="hotel-information">
            <div className="hotel-information__row">
              <h2>{kk ? "Жалпы ақпарат" : "Общая информация"}</h2>
              <div>
                <p>{details.general[lang]}</p>
                {details.fields.map(([ru, kz, value]) => (
                  <div key={ru}><strong>{kk ? kz : ru}</strong> {value}</div>
                ))}
              </div>
            </div>
            {details.sections.map(([ru, kz, items]) => (
              <div className="hotel-information__row" key={ru}>
                <h2>{kk ? kz : ru}</h2>
                <ul>{items.map(item => <li key={item[0]}>{item[lang]}</li>)}</ul>
              </div>
            ))}
            <p className="hotel-information__note">
              {kk ? "Дереккөз" : "Источник"} <a href="https://tourvisor.ru/poisk-otelej">Tourvisor</a>.
            </p>
          </section>
        ) : <p>{hotel.description}</p>}
        <a className="hotel-details__booking" href={hotelTour(hotel.title, kk, hotel.country === "turkey")}>
          {kk ? "WhatsApp арқылы тур таңдау" : "Подобрать тур в WhatsApp"}
        </a>
        <section className="hotel-related legacy-home">
          <h2>{kk ? "Осы бағыттағы басқа қонақүйлер" : "Другие отели направления"}</h2>
          <div>
            {suggestions.map(item => <HotelPreview key={item.slug} hotel={item} kk={kk} />)}
          </div>
        </section>
      </div>
    </main>
  );
}
