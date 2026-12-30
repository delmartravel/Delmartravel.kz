import { hotelDetails } from "./hotel-details";

const privileges: Record<string, [string, string]> = {
  "regnum-carya": [
    "Для Amber Lagoon Suite, Pearl Pool Family и Pearl Pool Suite предусмотрена регистрация в лаунже. В Amber Lagoon Villa, Jade Presidential Suite и старших виллах регистрация на месте. Fast Track и лаунж от 4 ночей. От 7 ночей для Jade Presidential, Emerald, Sapphire, Tiara и Crown доступны CIP, VIP-трансфер и гольф-кар. Для Tiara и Crown возможен вертолёт до 4 человек по погоде.",
    "Amber Lagoon Suite, Pearl Pool Family және Pearl Pool Suite қонақтары лаунжда тіркеледі. Amber Lagoon Villa, Jade Presidential Suite және жоғары санатты виллаларда тіркеу орнында өтеді. Fast Track пен лаунж 4 түннен бастап. Jade Presidential, Emerald, Sapphire, Tiara және Crown үшін 7 түннен бастап CIP, VIP трансфер және гольф-кар бар. Tiara және Crown үшін ауа райына қарай 4 адамға дейін тікұшақпен трансфер мүмкін.",
  ],
  "gloria-serenity-resort": [
    "В King Suite и виллах Deluxe, Serenity, Queen, King, VIP и Presidential есть персональный ассистент, трансфер в обе стороны, Fast Track, круглосуточное обслуживание номера, летний павильон, завтраки и обеды в Route 66. Гостям доступны три отеля сети и один визит в неделю в рестораны по меню, кроме Teppanyaki. На виллах предусмотрены батлер, Bvlgari, быстрый Wi-Fi и багги. В Serenity, Queen, King, VIP и Presidential есть персональная горничная. В VIP и Presidential также личный повар.",
    "King Suite және Deluxe, Serenity, Queen, King, VIP және Presidential виллаларында жеке көмекші, екі жаққа трансфер, Fast Track, тәулік бойы бөлмеге қызмет көрсету, жазғы павильон, Route 66 таңғы және түскі асы бар. Желінің үш қонақүйі және Teppanyaki-ден басқа мәзір бойынша мейрамханаларға аптасына бір рет бару қолжетімді. Виллаларда батлер, Bvlgari, жылдам Wi-Fi және багги бар. Serenity, Queen, King, VIP және Presidential санаттарында жеке бөлме қызметкері бар. VIP және Presidential үшін жеке аспаз да бар.",
  ],
};

export function HotelInformation({ slug, kk }: { slug: string; kk: boolean }) {
  const hotel = hotelDetails[slug];
  const lang = kk ? 1 : 0;
  const labels = kk
    ? ["Жалпы ақпарат", "Жағажай", "Қонақүй аумағы", "Тегін қызметтер", "Ақылы қызметтер", "Қызметтер", "Демалыс пен ойын-сауық", "Балаларға", "Тамақтану", "Тамақтану шарттары", "Бөлмеде", "Бөлме түрлері"]
    : ["Общая информация", "Пляж", "Территория отеля", "Бесплатные услуги", "Платные услуги", "Услуги", "Развлечения в отеле", "Для детей", "Питание", "Концепция питания", "В номере", "Типы номеров"];
  const beach = kk
    ? "Шезлонгтар, қолшатырлар мен жағажай сүлгілері"
    : "Шезлонги, зонтики и пляжные полотенца";
  const included = slug === "rixos-premium-belek" ? "" : kk ? " тегін" : " бесплатно";
  const rows = [
    [hotel.beach[lang], beach + included, slug === "regnum-carya" ? (kk ? "Матрастар тегін" : "Матрасы бесплатно") : ""],
    [hotel.territory[lang]],
    [slug === "regnum-carya" ? "" : ["ng-phaselis-bay", "rixos-premium-belek"].includes(slug) ? "Wi-Fi" : hotel.free[lang]],
    [hotel.paid[lang]],
    [slug === "regnum-carya" || ["ng-phaselis-bay", "rixos-premium-belek"].includes(slug) ? hotel.free[lang] : "", privileges[slug]?.[lang]],
    [hotel.activities[lang]],
    [hotel.children[lang], hotel.baby[lang]],
    [hotel.plan[lang]],
    [hotel.meals[lang], hotel.conditions[lang], hotel.venues],
    [hotel.equipment[lang]],
  ];

  return (
    <section className="hotel-information" aria-label={kk ? "Қонақүй туралы" : "Об отеле"}>
      <div className="hotel-information__row">
        <h2>{labels[0]}</h2>
        <div>
          <p>{hotel.general[lang]}</p>
          <div><strong>{kk ? "Ашылған жылы" : "Год открытия"}</strong> {hotel.year}</div>
          {hotel.renovation > 0 && <div><strong>{kk ? "Жаңартылған жылы" : "Реновация"}</strong> {hotel.renovation}</div>}
          <div><strong>{kk ? "Аумағы" : "Площадь"}</strong> {hotel.area.toLocaleString("ru-RU")} м²</div>
          <div><strong>Телефон</strong> <a href={`tel:${hotel.phone.replaceAll(" ", "")}`}>{hotel.phone}</a></div>
          <div><strong>Сайт</strong> <a href={`https://${hotel.site}`}>{hotel.site}</a></div>
          <div><strong>{kk ? "Мекенжай" : "Адрес"}</strong> {hotel.address}, {kk ? "Түркия" : "Турция"}</div>
        </div>
      </div>
      {rows.map((items, index) => items.some(Boolean) && (
        <div className="hotel-information__row" key={labels[index + 1]}>
          <h2>{labels[index + 1]}</h2>
          <ul>{items.filter(Boolean).map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      ))}
      <div className="hotel-information__row">
        <h2>{labels[11]}</h2>
        <div>
          <p>{hotel.layout[lang]}</p>
          <ul>
            {hotel.rooms.map(([name, area, bedrooms, capacity]) => (
              <li key={name}>
                <strong>{name}</strong> · {area} м² · {kk ? `${bedrooms} жатын бөлме` : `Спален — ${bedrooms}`}
                {capacity && ` · ${kk ? "Сыйымдылығы" : "Вместимость"} — ${capacity}`}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="hotel-information__note">
        {kk ? "Дереккөз" : "Источник"} <a href="https://tourvisor.ru/poisk-otelej">Tourvisor</a>.
      </p>
    </section>
  );
}
