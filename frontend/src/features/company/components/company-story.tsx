import Image from "next/image";

export function CompanyStory() {
  return (
    <section id="why-us" className="company-story" aria-labelledby="company-story-title">
      <div className="company-story-copy">
        <h2 id="company-story-title">Берём на себя всё, чтобы отдых начался спокойно.</h2>
        <div className="company-story-narrative">
          <p>Мы начинаем с вашего запроса: учитываем состав поездки, привычный уровень отдыха, пожелания и бюджет, чтобы предложить действительно подходящие варианты.</p>
          <p>Проверяем отели и детали поездки, сравниваем варианты и честно говорим, если какое-то решение вам не подходит — даже если оно популярно или хорошо выглядит на первый взгляд.</p>
          <p>После бронирования остаёмся рядом: помогаем подготовиться к поездке, сопровождаем во время отдыха и остаёмся на связи до возвращения домой.</p>
        </div>
      </div>
      <div className="company-story-media">
        <Image
          src="/assets/images/home/delmar-personal-consultation.webp"
          alt="Персональная консультация пары со специалистом"
          width={800}
          height={1000}
          unoptimized
          sizes="(max-width: 760px) 92vw, 480px"
        />
      </div>
    </section>
  );
}
