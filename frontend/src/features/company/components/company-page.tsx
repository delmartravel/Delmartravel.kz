import { personalTour } from "@/lib/whatsapp";
import { CompanyPartners } from "./company-partners";

import { CompanyPageShell } from "./company-page-shell";
import { CompanyStory } from "./company-story";

export function CompanyPage() {
  return (
    <CompanyPageShell current="about" hideIntro>
        <CompanyStory />
        <section id="about" className="company-section company-section--about" aria-labelledby="company-trust-title">
          <h2 id="company-trust-title" className="company-trust-title">Почему наши клиенты доверяют нам</h2>
          <div className="company-section-content">
            <p className="company-introduction">Del Mar Travel — туристическое агентство в Астане. Мы организуем семейный отдых, поездки вдвоём и индивидуальные путешествия. Подбираем отели, перелёты и трансферы, помогаем с визами и подготовкой к поездке.</p>
            <dl className="company-facts" aria-label="Del Mar Travel в цифрах">
              <div className="company-fact"><dt>лет опыта</dt><dd>15+</dd></div>
              <div className="company-fact"><dt>стран для отдыха</dt><dd>30+</dd></div>
              <div className="company-fact"><dt>организованных поездок</dt><dd>10 000+</dd></div>
            </dl>
            <section className="company-about-copy" aria-labelledby="company-services-title">
              <h2 id="company-services-title">Чем мы помогаем</h2>
              <ul className="company-about-list">
                <li>Подбираем туры и отели с учётом ваших пожеланий.</li>
                <li>Продумываем перелёты и трансферы.</li>
                <li>Помогаем с визами и подготовкой к поездке.</li>
                <li>Остаёмся на связи во время путешествия.</li>
              </ul>
            </section>
            <section className="company-about-copy" aria-labelledby="company-approach-title">
              <h2 id="company-approach-title">Почему с нами удобно</h2>
              <ul className="company-about-list">
                <li>Объясняем, почему рекомендуем именно этот отель.</li>
                <li>Заранее рассказываем об особенностях маршрута и отдыха.</li>
                <li>Продолжаем заниматься вашей поездкой после бронирования.</li>
              </ul>
              <p className="company-about-purpose">Мы хотим, чтобы за следующим путешествием вы возвращались к людям, которые уже знают ваши предпочтения.</p>
            </section>
            <div className="company-about-contact">
              <a className="company-about-whatsapp" href={personalTour} target="_blank" rel="noopener noreferrer"><span>Написать в <span className="whatsapp-name">WhatsApp</span></span> <span aria-hidden="true">↗</span></a>
              <p>или позвоните: <a href="tel:+77770316653">+7 777 031 66 53</a></p>
            </div>
            <CompanyPartners />
          </div>
        </section>

    </CompanyPageShell>
  );
}
