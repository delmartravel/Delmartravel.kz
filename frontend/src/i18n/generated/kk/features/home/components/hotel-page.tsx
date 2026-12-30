import Image from "next/image";
import { hotelTour } from "@/i18n/generated/kk/lib/whatsapp";
import { notFound } from "next/navigation";
import { localizedAlternates } from "@/i18n/metadata";
import { offers as kazakhOffers } from "@/i18n/generated/kk/features/home/components/featured-banners";
import { offers } from "@/i18n/generated/kk/features/home/components/featured-banners";
import "@/features/home/components/hotel-page.css";
import { HotelInformation } from "@/features/home/components/hotel-information";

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
  return offers.map(({ slug }) => ({ slug }));
}

function getHotel(slug: string, language: Language) {
  const hotel = (language === "kk" ? kazakhOffers : offers).find(item => item.slug === slug);
  if (!hotel || !descriptions[slug]) notFound();
  return { ...hotel, description: descriptions[slug][language] };
}

export async function hotelMetadata({ params }: HotelProps, language: Language) {
  const { slug } = await params;
  const hotel = getHotel(slug, language);
  return {
    title: hotel.title,
    description: hotel.description,
    alternates: localizedAlternates(`/kk/pages/hotels/${slug}`, language),
  };
}

export async function HotelPage({ params, language }: HotelProps & { language: Language }) {
  const { slug } = await params;
  const hotel = getHotel(slug, language);
  const kk = language === "kk";

  return (
    <main className="hotel-details">
      <div className="hotel-details__photo">
        <Image src={`/assets/images/hotels/${slug}-hero.webp`} alt={hotel.title} fill priority unoptimized />
      </div>
      <div className="hotel-details__content">
        <a href={kk ? "/kk/pages/hotels" : "/pages/hotels"}>
          {kk ? "← Барлық қонақүйлер" : "← Все отели"}
        </a>
        <p>{hotel.location}</p>
        <h1>{hotel.title}</h1>
        <HotelInformation slug={slug} kk={kk} />
        <a className="hotel-details__booking" href={hotelTour(hotel.title, kk, true)}>
          {kk ? "WhatsApp арқылы тур таңдау" : "Подобрать тур в WhatsApp"}
        </a>
      </div>
    </main>
  );
}
