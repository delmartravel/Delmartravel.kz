import revisions from "./documents/revisions.json";

export type LegalLanguage = "ru" | "kk";

type DocumentVersion = {
  title: string;
  company: string;
  revision: string | null;
  effectiveDate: string | null;
  sections: { title: string; paragraphs: string[] }[];
};

export const legalLinks = [
  { href: "/privacy-policy", label: "Политика конфиденциальности" },
  { href: "/terms", label: "Пользовательское соглашение" },
  { href: "/company-details", label: "Реквизиты компании" },
];

export const legalDocuments: Record<"privacy-policy" | "terms", Record<LegalLanguage, DocumentVersion>> = revisions;

export const legalCopy = {
  ru: { language: "Язык документа", empty: "Документ будет доступен после утверждения.", revision: "Редакция", effectiveDate: "Дата вступления в силу", pending: "Будет указано после утверждения" },
  kk: { language: "Құжат тілі", empty: "Құжат бекітілгеннен кейін қолжетімді болады.", revision: "Редакция", effectiveDate: "Күшіне ену күні", pending: "Бекітілгеннен кейін көрсетіледі" },
};

const sharedDetails = [
  { label: { ru: "Телефоны", kk: "Телефондар" }, values: [
    { text: "+7 707 718 66 99", href: "tel:+77077186699" },
    { text: "+7 777 031 66 53", href: "tel:+77770316653" },
  ] },
  { label: { ru: "Электронная почта", kk: "Электрондық пошта" }, values: [
    { text: "delmartravel888@gmail.com", href: "mailto:delmartravel888@gmail.com" },
  ] },
];
export const agencyNotice = {
  ru: "Уведомление о начале турагентской деятельности № KZ25UWG00006176 от 19.08.2022.",
  kk: "Турагенттік қызметті бастау туралы хабарлама № KZ25UWG00006176, 19.08.2022 ж.",
};

export const companyDetails = {
  title: { ru: "Реквизиты компании", kk: "Компания деректемелері" },
  fields: [
    { label: { ru: "Наименование", kk: "Атауы" }, text: { ru: "ТОО «DEL MAR TRAVEL»", kk: "«DEL MAR TRAVEL» ЖШС" } },
    { label: { ru: "БИН", kk: "БСН" }, text: "220740028941" },
    { label: { ru: "Юридический адрес", kk: "Заңды мекенжайы" }, text: { ru: "Республика Казахстан, г. Астана, пр. Кабанбай Батыра, д. 13, ВП 28.", kk: "Қазақстан Республикасы, Астана қ., Қабанбай батыр даңғылы, 13-үй, 28-тұрғын емес үй-жай." } },
    { label: { ru: "Фактический адрес", kk: "Нақты мекенжайы" }, text: { ru: "Республика Казахстан, г. Астана, ул. Сыганак, д. 47, офис 8.", kk: "Қазақстан Республикасы, Астана қ., Сығанақ көшесі, 47-үй, 8-кеңсе." } },
    ...sharedDetails,
    { label: { ru: "Банк", kk: "Банк" }, text: "Kaspi Bank" },
    { label: { ru: "Расчётный счёт", kk: "Есеп айырысу шоты" }, text: "KZ43722S000018027876" },
    { label: { ru: "БИК", kk: "БСК" }, text: "CASPKZKA" },
  ],
};
