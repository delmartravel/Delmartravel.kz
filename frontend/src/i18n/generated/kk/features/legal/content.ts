import revisions from "@/features/legal/documents/revisions.json";

export type LegalLanguage = "ru" | "kk";

type DocumentVersion = {
  title: string;
  company: string;
  revision: string | null;
  effectiveDate: string | null;
  sections: { title: string; paragraphs: string[] }[];
};

export const legalLinks = [
  { href: "/kk/privacy-policy", label: "Құпиялылық саясаты" },
  { href: "/kk/terms", label: "Пайдаланушы келісімі" },
  { href: "/kk/company-details", label: "Компания деректемелері" },
];

export const legalDocuments: Record<"privacy-policy" | "terms", Record<LegalLanguage, DocumentVersion>> = revisions;

export const legalCopy = {
  ru: { language: "Құжат тілі", empty: "Құжат бекітілгеннен кейін қолжетімді болады.", revision: "Редакция", effectiveDate: "Күшіне ену күні", pending: "Бекітілгеннен кейін көрсетіледі" },
  kk: { language: "Құжат тілі", empty: "Құжат бекітілгеннен кейін қолжетімді болады.", revision: "Редакция", effectiveDate: "Күшіне ену күні", pending: "Бекітілгеннен кейін көрсетіледі" },
};

const sharedDetails = [
  { label: { ru: "Телефондар", kk: "Телефондар" }, values: [
    { text: "+7 707 718 66 99", href: "tel:+77077186699" },
    { text: "+7 777 031 66 53", href: "tel:+77770316653" },
  ] },
  { label: { ru: "Электрондық пошта", kk: "Электрондық пошта" }, values: [
    { text: "delmartravel888@gmail.com", href: "mailto:delmartravel888@gmail.com" },
  ] },
];
export const agencyNotice = {
  ru: "Уведомление о начале турагентской деятельности № KZ25UWG00006176 от 19.08.2022.",
  kk: "Турагенттік қызметті бастау туралы хабарлама № KZ25UWG00006176, 19.08.2022 ж.",
};

export const companyDetails = {
  title: { ru: "Компания деректемелері", kk: "Компания деректемелері" },
  fields: [
    { label: { ru: "Атауы", kk: "Атауы" }, text: { ru: "«DEL MAR TRAVEL» ЖШС", kk: "«DEL MAR TRAVEL» ЖШС" } },
    { label: { ru: "БСН", kk: "БСН" }, text: "220740028941" },
    { label: { ru: "Заңды мекенжайы", kk: "Заңды мекенжайы" }, text: { ru: "Қазақстан Республикасы, Астана қ., Қабанбай батыр даңғылы, 13-үй, 28-тұрғын емес үй-жай.", kk: "Қазақстан Республикасы, Астана қ., Қабанбай батыр даңғылы, 13-үй, 28-тұрғын емес үй-жай." } },
    { label: { ru: "Нақты мекенжайы", kk: "Нақты мекенжайы" }, text: { ru: "Қазақстан Республикасы, Астана қ., Сығанақ көшесі, 47-үй, 8-кеңсе.", kk: "Қазақстан Республикасы, Астана қ., Сығанақ көшесі, 47-үй, 8-кеңсе." } },
    ...sharedDetails,
    { label: { ru: "Банк", kk: "Банк" }, text: "Kaspi Bank" },
    { label: { ru: "Есеп айырысу шоты", kk: "Есеп айырысу шоты" }, text: "KZ43722S000018027876" },
    { label: { ru: "БСК", kk: "БСК" }, text: "CASPKZKA" },
  ],
};
