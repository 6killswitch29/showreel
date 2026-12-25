import { resume } from "@/data/resume";
import { Section } from "@/components/ui/SectionTitle";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { formatPeriod, formatYearMonth } from "@/lib/format";

export function Contact() {
  const { education, languages } = resume;

  return (
    <Section id="contact">
      <dl className="grid items-baseline gap-x-8 gap-y-8 sm:grid-cols-[4rem_minmax(0,1fr)] md:col-start-2">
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

/**
 * 뒤표지. 앞표지(Hero)와 같은 코발트로 문서를 닫고,
 * 다 읽은 사람이 바로 연락할 수 있게 이메일을 크게 둔다.
 */
export function BackCover() {
  const { profile, updatedAt } = resume;

  return (
    <footer className="bg-cover text-white">
      <div className="rail-grid mx-auto w-full max-w-6xl gap-y-6 px-6 py-24 md:items-baseline">
        <h2 className="font-display text-xl font-bold">연락</h2>
        <div>
          <ContactLinks
            email={profile.email}
            links={profile.links}
            scope="footer"
            className="font-display text-[clamp(1.75rem,5vw,3.25rem)] font-semibold leading-tight"
          />
          <p className="mt-20 text-sm text-white/75">
            마지막 수정 {formatYearMonth(updatedAt)}
          </p>
        </div>
      </div>
    </footer>
  );
}
