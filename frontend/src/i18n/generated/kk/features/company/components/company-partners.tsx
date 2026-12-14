import Image from "next/image";
import "@/features/company/components/company-page.css";

const partners = [
  { name: "PEGAS Touristik", image: "pegas.png", href: "https://kz.pegast.asia/" },
  { name: "Anex", image: "anex.svg", href: "https://www.anextour.kz/" },
  { name: "KOMPAS", image: "kompas.svg", href: "https://kompastour.com/kz/rus/" },
  { name: "iTour", image: "itour.png", href: "https://itour.travel/" },
  { name: "Crystal Bay Kazakhstan", image: "crystal-bay.svg", href: "https://crystalbay.kz/" },
  { name: "Online Express", image: "online-express.svg", href: "https://online-express.kz/index.html" },
  { name: "PAC Group", image: "pac.png", href: "https://www.pac.ru/ALM/contacts/" },
  { name: "Join UP!", image: "join-up.svg", href: "https://joinup.kz/" },
  { name: "Selfie Travel", image: "selfie.gif", href: "https://www.selfietravel.kz/" },
  { name: "Kazunion", image: "kazunion.png", href: "https://kazunion.com/" },
  { name: "Русский Экспресс", image: "r-express.svg", href: "https://r-express.ru/" },
  { name: "АБК Туризм", image: "abk.png", href: "https://abktourism.kz/" },
  { name: "EasyBooking", image: "easybooking.svg", href: "https://b2b.easybooking.kz/" },
  { name: "Asialuxe Travel", image: "asialuxe.svg", href: "https://asialuxe.kz/" },
  { name: "RateHawk", image: "ratehawk.svg", href: "https://www.ratehawk.com/" },
];

export function CompanyPartners({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <section className="company-partners" aria-labelledby="company-partners-title">
      <Heading id="company-partners-title">{"Серіктестеріміз"}</Heading>
      <p>{"Сапарыңызды бірге ұйымдастыратын туроператорлар."}</p>
      <ul className="company-partner-grid">
        {partners.map((partner) => (
          <li key={partner.name}>
            <a className="company-partner-card" href={partner.href} target="_blank" rel="noopener noreferrer" aria-label={`${partner.name} сайтын ашу (жаңа қойындыда)`}>
              <span className={`company-partner-logo${partner.image === "online-express.svg" ? " company-partner-logo--teal" : ""}`}>
                <Image src={`/assets/images/partners/${partner.image}?v=2`} alt={partner.name} width={180} height={88} unoptimized />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
