import { personalTour } from "@/i18n/generated/kk/lib/whatsapp";
import { CompanyPartners } from "@/i18n/generated/kk/features/company/components/company-partners";

import { CompanyPageShell } from "@/i18n/generated/kk/features/company/components/company-page-shell";
import { CompanyStory } from "@/i18n/generated/kk/features/company/components/company-story";

export function CompanyPage() {
  return (
    <CompanyPageShell current="about" hideIntro>
        <CompanyStory />
        <section id="about" className="company-section company-section--about" aria-labelledby="company-trust-title">
          <h2 id="company-trust-title" className="company-trust-title">{"Клиенттер бізге неге сенеді?"}</h2>
          <div className="company-section-content">
            <p className="company-introduction">{"Del Mar Travel — Астанадағы туристік агенттік. Отбасылық демалыс, жұптарға арналған және жеке сапарлар ұйымдастырамыз. Қонақүй, әуе рейсі мен трансфер таңдап, виза алуға және сапарға дайындалуға көмектесеміз."}</p>
            <dl className="company-facts" aria-label={"Del Mar Travel сандармен"}>
              <div className="company-fact"><dt>{"жылдық тәжірибе"}</dt><dd>15+</dd></div>
              <div className="company-fact"><dt>{"демалуға болатын ел"}</dt><dd>30+</dd></div>
              <div className="company-fact"><dt>{"ұйымдастырылған сапар"}</dt><dd>10 000+</dd></div>
            </dl>
            <section className="company-about-copy" aria-labelledby="company-services-title">
              <h2 id="company-services-title">{"Қандай көмек көрсетеміз?"}</h2>
              <ul className="company-about-list">
                <li>{"Тілегіңізге сай тур мен қонақүй таңдаймыз."}</li>
                <li>{"Ұшу мен трансферді алдын ала жоспарлаймыз."}</li>
                <li>{"Виза алуға және сапарға дайындалуға көмектесеміз."}</li>
                <li>{"Сапар кезінде байланыста боламыз."}</li>
              </ul>
            </section>
            <section className="company-about-copy" aria-labelledby="company-approach-title">
              <h2 id="company-approach-title">{"Бізбен саяхаттау неге ыңғайлы?"}</h2>
              <ul className="company-about-list">
                <li>{"Неліктен осы қонақүйді ұсынатынымызды түсіндіреміз."}</li>
                <li>{"Бағыт пен демалыс ерекшеліктерін алдын ала айтамыз."}</li>
                <li>{"Брондағаннан кейін де сапарыңызды ұйымдастыруды жалғастырамыз."}</li>
              </ul>
              <p className="company-about-purpose">{"Келесі сапарыңызды да талғамыңызды білетін мамандарымызға сеніп тапсырсаңыз дейміз."}</p>
            </section>
            <div className="company-about-contact">
              <a className="company-about-whatsapp" href={personalTour} target="_blank" rel="noopener noreferrer"><span>{"Жазу: "}<span className="whatsapp-name">WhatsApp</span></span> <span aria-hidden="true">↗</span></a>
              <p>{"немесе қоңырау шалыңыз: "}<a href="tel:+77770316653">+7 777 031 66 53</a></p>
            </div>
            <CompanyPartners />
          </div>
        </section>

    </CompanyPageShell>
  );
}
