import { resume } from "@/data/resume";
import { Section } from "@/components/ui/SectionTitle";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { formatPeriod, formatYearMonth } from "@/lib/format";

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

/** 꼬리말. 다 읽은 사람이 바로 연락할 수 있게 이메일을 크게 둔다. */
export function BackCover() {
  const { profile, updatedAt } = resume;

  return (
    <footer className="mx-auto w-full max-w-6xl px-6 pb-16 pt-24">
      <div className="border-t-[3px] border-ink pt-8">
        <h2 className="text-xl font-bold">연락</h2>
          <ContactLinks
            email={profile.email}
            links={profile.links}
            scope="footer"
            className="mt-4 text-[clamp(1.5rem,4vw,2.5rem)] font-bold leading-tight tracking-tight"
          />
          <p className="mt-14 text-sm text-muted">
            마지막 수정 {formatYearMonth(updatedAt)}
          </p>
      </div>
    </footer>
  );
}
