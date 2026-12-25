import { resume } from "@/data/resume";
import { Section } from "@/components/ui/SectionTitle";

/**
 * 일하는 방식과 자주 받는 질문. 소개 문단(`about.lead`)은 표지(Hero)에 있다.
 *
 * 원칙 하나 = 제목 · 이유 · 근거. 근거에만 코발트 선을 둬서
 * "표어가 아니라 실제로 한 일"이라는 점을 구분한다.
 */
export function About() {
  const { principles, sections } = resume.about;

  return (
    <Section id="about">
      {principles && (
        <div className="max-w-[40rem] space-y-20 md:col-start-2">
          {principles.map((p) => (
            <article key={p.title}>
              <h3 className="font-display text-2xl font-semibold sm:text-[1.75rem] leading-snug text-balance">
                {p.title}
              </h3>
              <p className="mt-5 text-body text-muted">{p.body}</p>
              {p.evidence && (
                <p className="mt-6 border-l-2 border-accent pl-5 text-body">
                  {p.evidence}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      <div className="mt-14 max-w-[40rem] space-y-16 border-t border-rule pt-20 md:col-start-2">
        {sections.map((s) => (
          <article key={s.id}>
            <h3 className="font-display text-2xl font-semibold leading-snug text-balance">
              {s.title}
            </h3>
            {s.body.map((paragraph, i) => (
              <p key={i} className="mt-4 text-body text-muted">
                {paragraph}
              </p>
            ))}
          </article>
        ))}
      </div>
    </Section>
  );
}
