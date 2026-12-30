import { personalTour } from "@/lib/whatsapp";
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
              href: `/pages/${slug}`,
            }))}
          />
        </div>
      </div>
    </section>
  );
}

export function TravelApproach() {
  return (
    <section className="travel-approach" aria-labelledby="travel-approach-title">
      <h2 id="travel-approach-title">Наш подход к путешествиям</h2>
      <div>
        <article>
          <h3>Персональный подбор</h3>
          <p>Учитываем ваши пожелания, стиль отдыха и бюджет.</p>
        </article>
        <article>
          <h3>Экспертный подход</h3>
          <p>Сравниваем отели и предложения, помогая сделать правильный выбор.</p>
        </article>
        <article>
          <h3>Забота о деталях</h3>
          <p>Сопровождаем вас от планирования до возвращения домой.</p>
        </article>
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
            href={personalTour}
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
