export function whatsapp(message: string) {
  return `https://wa.me/77770316653?text=${encodeURIComponent(message)}`;
}

export const language: "ru" | "kk" = "ru";
export const personalTour = whatsapp("Здравствуйте! Хочу получить персональную подборку тура.");

const destinations: Record<string, string> = {
  Турция: "Турцию",
  Мальдивы: "Мальдивы",
  "Шри-Ланка": "Шри-Ланку",
  Грузия: "Грузию",
};

export function countryTour(country: string, kk: boolean) {
  const destination = destinations[country] ?? country;
  return whatsapp(kk
    ? `Сәлеметсіз бе! ${country} бағытына тур таңдауға көмектесіңізші.`
    : `Здравствуйте! Интересует подбор тура ${country === "Мальдивы" ? "на" : "в"} ${destination}.`);
}

export function hotelTour(title: string, kk: boolean, earlyBooking = false) {
  if (earlyBooking) {
    return whatsapp(kk
      ? `Сәлеметсіз бе! ${title} қонақүйін 2027 жылға ерте брондау туралы білгім келеді.`
      : `Здравствуйте! Интересует раннее бронирование 2027 в отеле ${title}.`);
  }
  return whatsapp(kk
    ? `Сәлеметсіз бе! ${title} қонақүйіне турдың құнын есептеп беріңізші.`
    : `Здравствуйте! Интересует расчёт тура в отеле ${title}.`);
}
