import Image from "next/image";

import { CompanyPageShell } from "@/i18n/generated/kk/features/company/components/company-page-shell";

const teamSlots: Array<{ number: number; name: string | null; role?: string; description?: string }> = [
  {
    number: 1,
    name: "Серик",
    role: "Туризм маманы",
    description: "Туризм саласында 6 жыл жұмыс істейді. Клиенттің бюджеті мен тілегіне сай тур мен қонақүй таңдайды. Сапар алдында және сапар кезінде қолдау көрсетеді.",
  },
  {
    number: 2,
    name: "Анара",
    role: "Туризм және виза жөніндегі маман",
    description: "10 жылдан астам тәжірибесі бар. Шенген аймағына, БАӘ, Таиланд және басқа елдерге тур таңдап, виза рәсімдейді. Құжаттарды тез әрі дұрыс жинауға көмектеседі.",
  },
  {
    number: 3,
    name: "Ольга",
    role: "Туризм маманы",
    description: "8 жылдық тәжірибесі бар. Негізгі бағыттары — Түркия, Мысыр, БАӘ және Азия елдері. Бюджетіңіз бен тілегіңізді ескеріп, демалысты толық ұйымдастырады.",
  },
  {
    number: 4,
    name: "Шухрат",
    role: "Туризм маманы",
    description: "15 жылдан астам тәжірибесі бар. Дүниежүзі бойынша бағыттар мен әуе билеттерін таңдайды. Күрделі сапарларға да оңтайлы рейстер табады.",
  },
  {
    number: 5,
    name: "Денис",
    role: "Жүйелік әкімші",
    description: "Жүйелерді басқару және техникалық қолдау саласында 9 жылдан астам тәжірибесі бар. Серверлер мен сайттың үздіксіз жұмысын, деректердің қауіпсіздігін және онлайн қызметтердің тұрақтылығын қамтамасыз етеді.",
  },
  {
    number: 6,
    name: "Александра",
    role: "Туризм маманы",
    description: "Туризм саласында 7 жылдан астам жұмыс істейді. Сапар алдында және демалыс кезінде қолдау көрсетеді. Тәулік бойы байланыста.",
  },
  {
    number: 7,
    name: null,
    role: "Веб-әзірлеуші",
    description: "Del Mar Travel сайтын әзірлеп, жетілдіреді. Беттердің безендірілуіне, қажетті ақпаратты оңай табуға және сайттың компьютер мен телефонда дұрыс жұмыс істеуіне жауап береді.",
  },
];

export function TeamPage() {
  return (
    <CompanyPageShell current="team">
      <ol className="company-team-list" aria-label={"Команда фотосуреттері"}>
        {teamSlots.map(({ number, name, role, description }) => (
          <li key={number} className="company-team-member">
            <figure>
              {number < 7 ? (
                <div className={`company-team-portrait company-team-portrait--${number}`}>
                  <Image
                    className="company-team-photo"
                    src={`/assets/images/team/${String(number).padStart(2, "0")}.png`}
                    alt={name ?? `Команда мүшесі №${number}`}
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
                    alt={"Веб-әзірлеушінің аватарындағы мысық"}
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
