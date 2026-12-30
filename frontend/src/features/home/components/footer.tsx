import Link from "next/link";
import { legalLinks } from "@/features/legal/content";
import "./footer.css";

export const officeAddress = "РК, г.Астана, ул. Сыганак, 47, офис 8, БЦ Zhambyl Tower";

export function Footer() {
  return (
    <footer id="footer-contacts" className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h3>Del Mar Travel</h3>
          <p>Премиальный подбор путешествий, отелей и индивидуальных маршрутов по всему миру.</p>
          <div className="footer-socials" role="group" aria-label="Соцсети">
            {socialLinks.map(({ label, icon, href }) => (
              <a key={icon} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <i className={`bi bi-${icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Связь</h4>
          <a href="tel:+77770316653">+7 777 031 66 53</a>
          <a href="tel:+77077186699">+7 707 718 66 99</a>
          <a href="mailto:delmartravel888@gmail.com">delmartravel888@gmail.com</a>
        </div>
        <div className="footer-col">
          <h4>Фактический адрес</h4>
          <a className="footer-address-link" href="https://2gis.kz/astana/firm/70000001082442688" target="_blank" rel="noopener noreferrer">
            {officeAddress}
          </a>
          <h4 className="footer-legal-address-title">Юридический адрес</h4>
          <p>РК, г. Астана, пр. Кабанбай Батыра, д. 13, ВП 28</p>
        </div>
        <div className="footer-col footer-requisites"><h4>Реквизиты</h4><p>ТОО «DEL MAR TRAVEL»</p><p>БИН: 220740028941</p><p>АО «Kaspi Bank»</p><p>ИИК: KZ43722S000018027876 KZT</p><p>БИК: CASPKZKA</p><p>Уведомление № KZ25UWG00006176</p></div>
      </div>
      <nav className="footer-legal-links" aria-label="Юридическая информация">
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


