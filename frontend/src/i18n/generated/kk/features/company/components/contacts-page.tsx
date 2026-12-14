import { CompanyPageShell } from "@/i18n/generated/kk/features/company/components/company-page-shell";

const officeMapOptions = encodeURIComponent(JSON.stringify({
  pos: { lat: 51.123185, lon: 71.434374, zoom: 16 },
  opt: { city: "68" },
  org: "70000001082442688",
}));

const socials = [
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/delmar_kz" },
  { name: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@delmar_kz" },
  { name: "Telegram", icon: "telegram", href: "https://t.me/+77077186699" },
  { name: "WhatsApp", icon: "whatsapp", href: "https://wa.me/77770316653" },
];

export function ContactsPage() {
  return (
    <CompanyPageShell current="contacts">
      <div className="company-contact-layout">
      <section className="company-office-map" aria-labelledby="office-map-title">
        <div className="company-office-map__heading">
          <h2 id="office-map-title">{"Кеңсеміз картада"}</h2>
          <a href="https://2gis.kz/astana/firm/70000001082442688" target="_blank" rel="noopener noreferrer">{"2GIS картасында ашу "}<span aria-hidden="true">↗</span></a>
        </div>
        <iframe
          title={"Астанадағы Del Mar Travel кеңсесінің орналасқан жері"}
          src={`https://widgets.2gis.com/widget?type=firmsonmap&options=${officeMapOptions}`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </section>
      <section className="company-contact-socials" aria-labelledby="contact-socials-title">
        <h2 id="contact-socials-title">{"Бізбен байланысыңыз"}</h2>
        <div className="company-contact-socials__links">
          {socials.map(({ name, icon, href }) => (
            <a className={`company-social-button company-social-button--${icon}`} key={icon} href={href} target="_blank" rel="noopener noreferrer">
              <i className={`bi bi-${icon}`} aria-hidden="true" />
              <span>{name}</span>
            </a>
          ))}
        </div>
      </section>
      </div>
    </CompanyPageShell>
  );
}
