import Link from "next/link";
import { legalLinks } from "@/i18n/generated/kk/features/legal/content";
import "@/features/home/components/footer.css";

export const officeAddress = "ҚР, Астана қ., Сығанақ көшесі, 47, 8-кеңсе, Zhambyl Tower БО";

export function Footer() {
  return (
    <footer id="footer-contacts" className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h3>Del Mar Travel</h3>
          <p>{"Әлемнің түкпір-түкпіріне премиум деңгейдегі саяхаттар, қонақүйлер мен жеке бағыттар таңдаймыз."}</p>
          <div className="footer-socials" role="group" aria-label={"Әлеуметтік желілер"}>
            {socialLinks.map(({ label, icon, href }) => (
              <a key={icon} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <i className={`bi bi-${icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>{"Байланыс"}</h4>
          <a href="tel:+77770316653">+7 777 031 66 53</a>
          <a href="tel:+77077186699">+7 707 718 66 99</a>
          <a href="mailto:delmartravel888@gmail.com">delmartravel888@gmail.com</a>
        </div>
        <div className="footer-col">
          <h4>{"Нақты мекенжай"}</h4>
          <a className="footer-address-link" href="https://2gis.kz/astana/firm/70000001082442688" target="_blank" rel="noopener noreferrer">
            {officeAddress}
          </a>
          <h4 className="footer-legal-address-title">{"Заңды мекенжай"}</h4>
          <p>{"ҚР, Астана қ., Қабанбай батыр даңғылы, 13-үй, ВП 28"}</p>
        </div>
        <div className="footer-col footer-requisites"><h4>{"Деректемелер"}</h4><p>{"«DEL MAR TRAVEL» ЖШС"}</p><p>{"БСН: 220740028941"}</p><p>{"«Kaspi Bank» АҚ"}</p><p>{"ЖСК: KZ43722S000018027876 KZT"}</p><p>{"БСК: CASPKZKA"}</p><p>Хабарлама № KZ25UWG00006176</p></div>
      </div>
      <nav className="footer-legal-links" aria-label={"Заңдық ақпарат"}>
        {legalLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <div className="footer-bottom">
        <p>© Del Mar Travel</p>
      </div>
    </footer>
  );
}
const socialLinks = [
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/delmar_kz" },
  { label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@delmar_kz" },
  { label: "Telegram", icon: "telegram", href: "https://t.me/+77077186699" },
];


