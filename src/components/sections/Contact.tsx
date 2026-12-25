import { resume } from "@/data/resume";
import { Section } from "@/components/ui/SectionTitle";
import { formatPeriod } from "@/lib/format";

export function Contact() {
  const { education, languages } = resume;

  return (
    <Section id="contact">
      <dl className="grid items-baseline gap-x-8 gap-y-8 sm:grid-cols-[4rem_minmax(0,1fr)]">
        <dt className="text-sm font-semibold">학력</dt>
        <dd className="space-y-4">
          {education.map((e) => (
            <p key={e.school} className="text-body text-muted">
              <span className="block text-ink">{e.school}</span>
              {e.major && `${e.major}, `}
              {e.degree}
              <span className="block text-sm">{formatPeriod(e.period)}</span>
            </p>
          ))}
        </dd>

        {languages && (
          <>
            <dt className="text-sm font-semibold">어학</dt>
            <dd className="text-body text-muted">
              {languages.map((l) => `${l.name} (${l.level})`).join(", ")}
            </dd>
          </>
        )}
      </dl>
    </Section>
  );
}
