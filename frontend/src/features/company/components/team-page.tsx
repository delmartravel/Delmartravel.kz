import Image from "next/image";

import { CompanyPageShell } from "./company-page-shell";

const teamSlots: Array<{ number: number; name: string | null; role?: string; description?: string }> = [
  {
    number: 1,
    name: "Серик",
    role: "Специалист по туризму",
    description: "6 лет в туризме. Подбирает туры и отели с учётом бюджета и пожеланий клиента. Сопровождает до и во время поездки.",
  },
  {
    number: 2,
    name: "Анара",
    role: "Специалист по туризму и визам",
    description: "Более 10 лет опыта. Подбор туров и оформление виз для Шенгена, ОАЭ, Таиланда и других стран. Помогает собрать документы быстро и грамотно.",
  },
  {
    number: 3,
    name: "Ольга",
    role: "Специалист по туризму",
    description: "8 лет опыта. Специализация — Турция, Египет, ОАЭ, Азия. Подбирает отдых «под ключ», учитывая бюджет и пожелания клиента.",
  },
  {
    number: 4,
    name: "Шухрат",
    role: "Специалист по туризму",
    description: "Более 15 лет опыта. Эксперт в подборе маршрутов и авиабилетов по всему миру. Находит оптимальные решения даже для сложных перелётов.",
  },
  {
    number: 5,
    name: "Денис",
    role: "Системный администратор",
    description: "Более 9 лет опыта в администрировании и технической поддержке. Обеспечивает бесперебойную работу серверов и сайта, отвечает за безопасность данных и стабильность онлайн-сервисов.",
  },
  {
    number: 6,
    name: "Александра",
    role: "Специалист по туризму",
    description: "Более 7 лет в туризме. Сопровождает клиентов до и во время поездки. Всегда на связи 24/7 для спокойного отдыха.",
  },
  {
    number: 7,
    name: null,
    role: "Веб-разработчик",
    description: "Разрабатывает и развивает сайт Del Mar Travel. Отвечает за оформление страниц, удобство навигации и работу сайта на компьютерах и телефонах.",
  },
];

export function TeamPage() {
  return (
    <CompanyPageShell current="team">
      <ol className="company-team-list" aria-label="Фотографии команды">
        {teamSlots.map(({ number, name, role, description }) => (
          <li key={number} className="company-team-member">
            <figure>
              {number < 7 ? (
                <div className={`company-team-portrait company-team-portrait--${number}`}>
                  <Image
                    className="company-team-photo"
                    src={`/assets/images/team/${String(number).padStart(2, "0")}.png`}
                    alt={name ?? `Участник команды ${number}`}
                    width={400}
                    height={400}
                    sizes="(max-width: 700px) 50vw, 216px"
                  />
                </div>
              ) : (
                <div className="company-team-portrait">
                  <Image
                    className="company-team-photo"
                    src="/assets/images/team/07.jpg"
                    alt="Кот на аватарке веб-разработчика"
                    width={1920}
                    height={2560}
                    sizes="180px"
                  />
                </div>
              )}
              <figcaption>
                <strong className="company-team-name">{name ?? number}</strong>
                {role && <span className="company-team-role">{role}</span>}
                {description && <p className="company-team-description">{description}</p>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </CompanyPageShell>
  );
}
