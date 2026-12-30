import { personalTour } from "@/lib/whatsapp";
import { officeAddress } from "@/features/home/components/footer";
import { CompanyPageShell } from "./company-page-shell";

const officeMapOptions = encodeURIComponent(JSON.stringify({
  pos: { lat: 51.123185, lon: 71.434374, zoom: 16 },
  opt: { city: "68" },
  org: "70000001082442688",
}));

const socials = [
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/delmar_kz" },
  { name: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@delmar_kz" },
  { name: "Telegram", icon: "telegram", href: "https://t.me/+77077186699" },
  { name: "WhatsApp", icon: "whatsapp", href: personalTour },
];

export function ContactsPage() {
  return (
    <CompanyPageShell current="contacts">
      <div className="company-contact-layout">
      <section className="company-office-map" aria-labelledby="office-map-title">
        <div className="company-office-map__heading">
          <h2 id="office-map-title">Наш офис на карте</h2>
          <a href="https://2gis.kz/astana/firm/70000001082442688" target="_blank" rel="noopener noreferrer">Открыть в 2ГИС <span aria-hidden="true">↗</span></a>
        </div>
        <iframe
          title="Расположение офиса Del Mar Travel в Астане"
          src={`https://widgets.2gis.com/widget?type=firmsonmap&options=${officeMapOptions}`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </section>
      <section className="company-contact-socials" aria-labelledby="contact-socials-title">
        <h2 id="contact-socials-title">Мы на связи</h2>
        <div className="company-contact-details">
          <a href="https://2gis.kz/astana/firm/70000001082442688" target="_blank" rel="noopener noreferrer">{officeAddress}</a>
          <a href="tel:+77770316653">+7 777 031 66 53</a>
          <a href="tel:+77077186699">+7 707 718 66 99</a>
          <a href="mailto:delmartravel888@gmail.com">delmartravel888@gmail.com</a>
        </div>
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
