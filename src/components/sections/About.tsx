import { resume } from "@/data/resume";
import { Section } from "@/components/ui/SectionTitle";

/** 일하는 방식. 원칙과 이유는 늘 보이고, 근거와 자주 받는 질문은 눌러서 펼친다. */
export function About() {
  const { principles, sections } = resume.about;

  return (
    <Section id="about">
      <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
        {principles?.map((p) => (
          <article key={p.title}>
            <h3 className="text-xl font-bold leading-snug text-pretty">{p.title}</h3>
            <p className="mt-2 text-body text-muted">{p.body}</p>
            {p.evidence && (
              <details className="mt-2">
                <summary className="w-fit cursor-pointer py-1.5 font-semibold">
                  실제로 한 일<span className="sr-only">: {p.title}</span>
                </summary>
                <p className="mt-1 text-body">{p.evidence}</p>
              </details>
            )}
          </article>
        ))}
      </div>

      <div className="mt-14 divide-y divide-rule border-y border-rule">
        {sections.map((s) => (
          <details key={s.id} className="py-3">
            <summary className="cursor-pointer py-2 text-lg font-bold">{s.title}</summary>
            <div className="max-w-[44rem] space-y-3 pb-4 pt-2 text-body text-muted">
              {s.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
