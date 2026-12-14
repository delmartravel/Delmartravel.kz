import ScrollableCardStack from "@/components/smoothui/scrollable-card-stack";
import { ArrowUpRight, MessageCircle } from "lucide-react";


import { countries } from "../data";

export function Destinations() {
  return (
    <section id="formats" className="travel-moods">
      <div className="directions-scene">
        <div className="directions-scene__heading">
          <p className="section-label directions-scene__eyebrow">Направления</p>
          <h2>Выберите направление</h2>
          <span aria-hidden="true">10 стран</span>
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
              href: `/pages/${slug}/index.html`,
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
        <h2>Не знаете,<br />куда отправиться?</h2>
        <div className="final-cta__aside">
          <p>Напишите нам — подберём несколько вариантов под ваши даты, бюджет и стиль отдыха.</p>
          <a
            href="https://wa.me/77770316653"
            target="_blank"
            rel="noopener noreferrer"
            className="final-cta__action"
          >
            <MessageCircle aria-hidden="true" />
            <span>Написать в <span className="whatsapp-name">WhatsApp</span></span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
