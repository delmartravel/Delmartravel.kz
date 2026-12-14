export interface TravelReview {
  destination: string;
  image?: string;
  name: string;
  sourceUrl: string;
  text: string;
}

const twoGisReviewsUrl = "https://2gis.kz/astana/firm/70000001082442688/tab/reviews";

export const travelReviews: TravelReview[] = [
  {
    name: "Айгерим Садвакасова",
    destination: "Түркия · Вьетнам",
    text: "Менеджермен тұрақты байланыста болғанын, тиімді бағаларды, қонақүйлердің сәтті таңдалғанын және сапар барысында көрсетілген қолдауды атап өтеді.",
    sourceUrl: twoGisReviewsUrl,
  },
  {
    name: "Ирина А",
    destination: "Мысыр",
    text: "Менеджер Шухратқа турды кәсіби таңдағаны және сапарды жақсы ұйымдастырғаны үшін алғыс білдіреді.",
    sourceUrl: twoGisReviewsUrl,
  },
  {
    name: "Rid Dik",
    destination: "Түркия · Кемер · Swandor",
    text: "Отбасылық демалыс кезінде турдың кәсіби таңдалуын, қонақүй қызметін, тамақтану сапасын және жағажайды жоғары бағалайды.",
    sourceUrl: twoGisReviewsUrl,
  },
  {
    name: "Жанат Кушерова",
    destination: "Түркия · Анталия · Ozkaymak",
    text: "Анараға отбасымен алаңсыз демалғаны, бюджетке сай қонақүй мен экскурсиялық бағдарлама таңдауға көмектескені үшін алғыс білдіреді.",
    sourceUrl: twoGisReviewsUrl,
  },
  {
    name: "Абылай Мухангали",
    destination: "Вьетнам",
    text: "Асельдің алғашқы кеңестен бастап сапар барысында қолдау көрсетуге дейінгі мұқият жұмысын және пайдалы ұсыныстарын атап өтеді.",
    sourceUrl: twoGisReviewsUrl,
  },
  {
    name: "Manatova Almira",
    destination: "Вьетнам · Нячанг · Red Sun",
    text: "Демалыстың жақсы ұйымдастырылғанын, қонақүйдің ыңғайлы орналасқанын, бюджеттің ескерілгенін және жағымсыз тосын жағдайлар болмағанын айтады.",
    sourceUrl: twoGisReviewsUrl,
  },
  {
    name: "Зарина Сабитова",
    destination: "Катар · Доха",
    text: "Тиімді бағамен сәтті нұсқа таңдалғанын атап өтіп, Анараға демалысты ұйымдастырғаны үшін алғыс білдіреді.",
    sourceUrl: twoGisReviewsUrl,
  },
  {
    name: "Татьяна Лаудина",
    destination: "Түркия",
    text: "Қонақүйдің мұқият таңдалғанын, барлық ерекшеліктің түсінікті түсіндірілгенін және брондаудан үйге оралғанға дейін қолдау көрсетілгенін атап өтеді.",
    sourceUrl: twoGisReviewsUrl,
  },
];
