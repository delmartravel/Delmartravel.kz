import Image from "next/image";

export function CompanyStory() {
  return (
    <section id="why-us" className="company-story" aria-labelledby="company-story-title">
      <div className="company-story-copy">
        <h2 id="company-story-title">{"Демалысыңыз алаңсыз басталуы үшін бәрін өзіміз ұйымдастырамыз."}</h2>
        <div className="company-story-narrative">
          <p>{"Алдымен кіммен саяхаттайтыныңызды, қандай жайлылыққа үйренгеніңізді, тілегіңіз бен бюджетіңізді біліп, соған сай нұсқалар ұсынамыз."}</p>
          <p>{"Қонақүйлер мен сапарға қатысты мәліметтерді тексеріп, нұсқаларды салыстырамыз. Ұсыныс танымал әрі тартымды көрінсе де, сізге сәйкес келмесе, ашық айтамыз."}</p>
          <p>{"Брондағаннан кейін сапарға дайындалуға көмектесіп, демалыс кезінде қолдау көрсетеміз. Үйге оралғанша байланыста боламыз."}</p>
        </div>
      </div>
      <div className="company-story-media">
        <Image
          src="/assets/images/home/delmar-personal-consultation.webp"
          alt={"Маман жұпқа жеке кеңес беріп отыр"}
          width={800}
          height={1000}
          unoptimized
          sizes="(max-width: 760px) 92vw, 480px"
        />
      </div>
    </section>
  );
}
