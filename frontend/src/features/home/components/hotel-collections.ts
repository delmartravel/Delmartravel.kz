export const destinations = [
  { id: "turkey", name: ["Турция", "Түркия"], heading: ["Раннее бронирование Турции 2027", "Түркияға 2027 жылға ерте брондау"] },
  { id: "egypt", name: ["Египет", "Мысыр"], heading: ["Отели Шарм-эль-Шейха", "Шарм-эш-Шейх қонақүйлері"] },
  { id: "thailand", name: ["Таиланд", "Таиланд"], heading: ["Отели Пхукета", "Пхукет қонақүйлері"] },
  { id: "maldives", name: ["Мальдивы", "Мальдив аралдары"], heading: ["Отели Мальдив", "Мальдив аралдарының қонақүйлері"] },
  { id: "uae", name: ["ОАЭ", "БАӘ"], heading: ["Отели ОАЭ", "БАӘ қонақүйлері"] },
] as const;

const hotelGroupOrder = ["thailand", "maldives", "uae", "egypt"];

export const internationalHotels = [
  { slug: "katathani-phuket-beach-resort", title: "Katathani Phuket Beach Resort", location: ["Ката Ной","Ката Ной"], highlight: ["Семейный отдых у моря","Теңіз жағасында отбасылық демалыс"] },
  { slug: "saii-laguna-phuket", title: "SAii Laguna Phuket", location: ["Банг Тао","Банг Тао"], highlight: ["Между лагуной и морем","Лагуна мен теңіздің арасында"] },
  { slug: "intercontinental-phuket-resort", title: "InterContinental Phuket Resort", location: ["Камала","Камала"], highlight: ["Пляж Камала","Камала жағажайы"] },
  { slug: "le-meridien-phuket-beach-resort", title: "Le Méridien Phuket Beach Resort", location: ["Карон Ной","Карон Ной"], highlight: ["Уединённая бухта","Оңаша шығанақ"] },
  { slug: "angsana-laguna-phuket", title: "Angsana Laguna Phuket", location: ["Банг Тао","Банг Тао"], highlight: ["Курорт у лагуны","Лагуна жағасындағы курорт"] },
  { slug: "centara-grand-beach-resort-phuket", title: "Centara Grand Beach Resort Phuket", location: ["Карон","Карон"], highlight: ["Аквапарк у моря","Теңіз жағасындағы аквапарк"] },
  { slug: "phuket-marriott-resort-spa-merlin-beach", title: "Phuket Marriott Resort & Spa, Merlin Beach", location: ["Три Транг","Три Транг"], highlight: ["Коралловый риф","Маржан рифі"] },
  { slug: "banyan-tree-phuket", title: "Banyan Tree Phuket", location: ["Банг Тао","Банг Тао"], highlight: ["Виллы с личными бассейнами","Жеке бассейні бар виллалар"] },
  { slug: "the-shore-at-katathani", title: "The Shore at Katathani", location: ["Ката Ной","Ката Ной"], highlight: ["Отдых для взрослых","Ересектерге арналған демалыс"] },
  { slug: "hard-rock-hotel-maldives", title: "Hard Rock Hotel Maldives", location: ["Южный Мале","Оңтүстік Мале"], highlight: ["Развлечения для всей семьи","Бүкіл отбасыға арналған ойын-сауық"] },
  { slug: "sun-siyam-olhuveli", title: "Sun Siyam Olhuveli", location: ["Южный Мале","Оңтүстік Мале"], highlight: ["Курорт на трёх островах","Үш аралдағы курорт"] },
  { slug: "emerald-maldives-resort-spa", title: "Emerald Maldives Resort & Spa", location: ["Раа","Раа"], highlight: ["Всё включено Deluxe","Deluxe «Барлығы кіреді»"] },
  { slug: "sheraton-maldives-full-moon-resort-spa", title: "Sheraton Maldives Full Moon Resort & Spa", location: ["Северный Мале","Солтүстік Мале"], highlight: ["Трансфер на катере","Катермен трансфер"] },
  { slug: "niva-kuramathi-maldives", title: "Niva Kuramathi Maldives", location: ["Расду","Расду"], highlight: ["Песчаная коса","Құмды қайраң"] },
  { slug: "ozen-life-maadhoo", title: "OZEN LIFE MAADHOO", location: ["Южный Мале","Оңтүстік Мале"], highlight: ["Виллы над водой","Су үстіндегі виллалар"] },
  { slug: "one-only-reethi-rah", title: "One&Only Reethi Rah", location: ["Северный Мале","Солтүстік Мале"], highlight: ["Пляжи и коралловый риф","Жағажайлар мен маржан рифі"] },
  { slug: "the-ritz-carlton-maldives-fari-islands", title: "The Ritz-Carlton Maldives, Fari Islands", location: ["Северный Мале","Солтүстік Мале"], highlight: ["Острова Фари","Фари аралдары"] },
  { slug: "soneva-jani", title: "Soneva Jani", location: ["Ноону","Ноону"], highlight: ["Виллы с водными горками","Су сырғанағы бар виллалар"] },
  { slug: "atlantis-the-palm", title: "Atlantis, The Palm", location: ["Дубай","Дубай"], highlight: ["Пальма Джумейра","Пальма Джумейра"] },
  { slug: "rixos-premium-saadiyat-island", title: "Rixos Premium Saadiyat Island", location: ["Абу-Даби","Әбу-Даби"], highlight: ["Всё включено","Барлығы кіреді"] },
  { slug: "address-beach-resort", title: "Address Beach Resort", location: ["Дубай","Дубай"], highlight: ["Виды на JBR","JBR көрінісі"] },
  { slug: "jumeirah-beach-hotel", title: "Jumeirah Beach Hotel", location: ["Дубай","Дубай"], highlight: ["Аквапарк Wild Wadi","Wild Wadi аквапаркі"] },
  { slug: "rixos-bab-al-bahr", title: "Rixos Bab Al Bahr", location: ["Рас-эль-Хайма","Рас әл-Хайма"], highlight: ["Ультра всё включено","Ультра барлығы кіреді"] },
  { slug: "saadiyat-rotana-resort-villas", title: "Saadiyat Rotana Resort & Villas", location: ["Абу-Даби","Әбу-Даби"], highlight: ["Пляж Саадията","Саадият жағажайы"] },
  { slug: "hilton-dubai-palm-jumeirah", title: "Hilton Dubai Palm Jumeirah", location: ["Дубай","Дубай"], highlight: ["Набережная West Beach","West Beach жағалауы"] },
  { slug: "intercontinental-ras-al-khaimah-resort-spa", title: "InterContinental Ras Al Khaimah Resort & Spa", location: ["Рас-эль-Хайма","Рас әл-Хайма"], highlight: ["Побережье острова Хаят","Хаят аралының жағалауы"] },
  { slug: "hilton-abu-dhabi-yas-island", title: "Hilton Abu Dhabi Yas Island", location: ["Абу-Даби","Әбу-Даби"], highlight: ["Парки острова Яс","Яс аралының саябақтары"] },
  { slug: "rixos-radamis-sharm-el-sheikh", title: "Rixos Radamis Sharm El Sheikh", location: ["Набк","Набк"], highlight: ["Семейный курорт","Отбасылық курорт"] },
  { slug: "white-hills-resort", title: "White Hills Resort", location: ["Шаркс-Бей","Шаркс-Бей"], highlight: ["Побережье Шаркс-Бей","Шаркс-Бей жағалауы"] },
  { slug: "sultan-gardens-resort", title: "Sultan Gardens Resort", location: ["Шаркс-Бей","Шаркс-Бей"], highlight: ["Зелёная территория и риф","Жасыл аумақ пен риф"] },
  { slug: "rixos-premium-seagate", title: "Rixos Premium Seagate", location: ["Набк","Набк"], highlight: ["Ультра всё включено","Ультра барлығы кіреді"] },
  { slug: "sunrise-arabian-beach-resort", title: "SUNRISE Arabian Beach Resort", location: ["Шаркс-Бей","Шаркс-Бей"], highlight: ["Пляж Шаркс-Бей","Шаркс-Бей жағажайы"] },
  { slug: "reef-oasis-beach-resort", title: "Reef Oasis Beach Resort", location: ["Хадаба","Хадаба"], highlight: ["Бухта и коралловый риф","Шығанақ пен маржан рифі"] },
  { slug: "swissotel-sharm-el-sheikh", title: "Swissôtel Sharm El Sheikh", location: ["Наама-Бей","Наама-Бей"], highlight: ["Бухта Наама-Бей","Наама-Бей шығанағы"] },
  { slug: "pickalbatros-palace-sharm-el-sheikh", title: "Pickalbatros Palace Sharm El Sheikh", location: ["Рас-Насрани","Рас-Насрани"], highlight: ["Побережье Рас-Насрани","Рас-Насрани жағалауы"] },
  { slug: "rixos-sharm-el-sheikh", title: "Rixos Sharm El Sheikh", location: ["Набк","Набк"], highlight: ["Только для взрослых 18+","Тек ересектерге 18+"] },
].map((hotel, index) => ({
  ...hotel,
  destination: destinations.find(item => item.id === hotelGroupOrder[Math.floor(index / 9)])!,
  image: `/assets/images/hotels/${hotel.slug}.webp`,
}));

export type HotelCard = {
  slug: string;
  title: string;
  location: string;
  image: string;
  highlight: string;
  position?: string;
};
