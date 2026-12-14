import ScrollableCardStack from "@/i18n/generated/kk/components/smoothui/scrollable-card-stack/index";
import { ArrowUpRight, MessageCircle } from "lucide-react";


import { countries } from "@/i18n/generated/kk/features/home/data";

export function Destinations() {
  return (
    <section id="formats" className="travel-moods">
      <div className="directions-scene">
        <div className="directions-scene__heading">
          <p className="section-label directions-scene__eyebrow">{"Бағыттар"}</p>
          <h2>{"Бағытты таңдаңыз"}</h2>
          <span aria-hidden="true">{"10 ел"}</span>
        </div>
        <div className="directions-scene__stage">
          <ScrollableCardStack
            className="directions-stack"
            cardHeight={430}
            showControls
            items={countries.map(([slug, name]) => ({
              id: slug,
              name,
              image: `/assets/images/directions/${slug}.webp`,
              href: `/kk/pages/${slug}`,
            }))}
          />
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="contacts" className="final-cta">
      <div className="final-cta__inner">
        <h2>{"Қайда барарыңызды"}<br />{"білмей жүрсіз бе?"}</h2>
        <div className="final-cta__aside">
          <p>{"Бізге жазыңыз — сапар күндеріңізге, бюджетіңізге және демалыс стиліңізге сай бірнеше нұсқа ұсынамыз."}</p>
          <a
            href="https://wa.me/77770316653"
            target="_blank"
            rel="noopener noreferrer"
            className="final-cta__action"
          >
            <MessageCircle aria-hidden="true" />
            <span>{"Хабарласу: "}<span className="whatsapp-name">WhatsApp</span></span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
