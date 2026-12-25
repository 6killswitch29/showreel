import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { displayPath } from "@/components/ui/ContactLinks";
import { resume } from "@/data/resume";
import type { Achievement, Metric } from "@/data/resume.types";
import { formatDuration, formatPeriod, formatYearMonth } from "@/lib/format";
import { PrintButton } from "./PrintButton";
import "./print.css";

const { profile, about, experiences, skills, education, languages, updatedAt } = resume;

/** 브라우저가 PDF 파일 이름으로 쓰는 값이라 짧게 둔다. */
export const metadata: Metadata = { title: `${profile.name} 이력서` };

function formatMetric({ label, prefix = "", value, unit = "", note }: Metric) {
  return `${label} ${prefix}${value}${unit}${note ? ` (${note})` : ""}`;
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-5 border-b border-ink pb-1.5 font-display text-lg font-bold">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="font-semibold">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-0.5 pl-4 marker:text-muted">
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
}

function AchievementItem({ item }: { item: Achievement }) {
  const meta = [item.period && formatPeriod(item.period), item.contribution];

  return (
    <article className="mt-7">
      <h4 className="font-display text-base font-semibold leading-snug">{item.title}</h4>
      <p className="mt-1 break-after-avoid text-muted">{meta.filter(Boolean).join(", ")}</p>
      <dl className="mt-2 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 gap-y-1.5">
        <Row label="상황">
          <p>{item.situation}</p>
        </Row>
        <Row label="행동">
          <Bullets items={item.actions} />
        </Row>
        <Row label="결과">
          <Bullets items={item.results} />
        </Row>
        {item.metrics && (
          <Row label="수치">
            <Bullets items={item.metrics.map(formatMetric)} />
          </Row>
        )}
        {item.stack && (
          <Row label="기술">
            <p className="text-muted">{item.stack.join(", ")}</p>
          </Row>
        )}
      </dl>
    </article>
  );
}

/**
 * 인쇄용 이력서. 메인과 같은 `resume.ts`를 접기 · 애니메이션 없이 한 단으로 편다.
 * 일하는 방식(`about.principles` · `about.sections`)은 자기소개라 여기에는 싣지 않는다.
 */
export default function ResumePage() {
  return (
    <main className="resume mx-auto w-full max-w-[52rem] px-6 py-10 text-sm leading-relaxed print:max-w-none print:p-0">
      <div className="mb-14 flex items-center justify-between gap-4 print:hidden">
        <Link href="/" className="underline decoration-current/40 underline-offset-4">
          포트폴리오로 돌아가기
        </Link>
        <PrintButton />
      </div>

      <header>
        <h1 className="font-display text-5xl font-bold tracking-tight">{profile.name}</h1>
        <p className="mt-4 text-base font-semibold">{profile.headline}</p>
        <p lang="en" className="text-muted">
          {[profile.nameEn, profile.specialty].filter(Boolean).join(", ")}
        </p>
        <p className="mt-2 flex flex-wrap gap-x-5 text-accent">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.links.map((link) => (
            <a key={link.href} href={link.href}>
              {displayPath(link.href)}
            </a>
          ))}
        </p>
      </header>

      <Block title="소개">
        <div className="space-y-1.5">
          {about.lead.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Block>

      <Block title="경력">
        <div className="space-y-10">
          {experiences.map((exp) => (
            <div key={exp.id}>
              <h3 className="font-display text-xl font-bold">{exp.company}</h3>
              <p className="mt-1 font-semibold">
                {exp.role}, {formatPeriod(exp.period)} ({formatDuration(exp.period)})
              </p>
              {exp.companyNote && <p className="text-muted">{exp.companyNote}</p>}
              {exp.summary && <p className="mt-2">{exp.summary}</p>}
              {exp.achievements.map((item) => (
                <AchievementItem key={item.id} item={item} />
              ))}
            </div>
          ))}
        </div>
      </Block>

      <Block title="기술">
        <dl className="space-y-2">
          {skills.map((group) => (
            <div key={group.id} className="keep sm:grid sm:grid-cols-[12rem_minmax(0,1fr)]">
              <dt className="font-semibold">{group.category}</dt>
              <dd>{group.skills.map((skill) => skill.name).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="학력 · 어학">
        {education.map((e) => (
          <div key={e.school} className="keep">
            <p className="font-semibold">{e.school}</p>
            <p>
              {[e.major, e.degree].filter(Boolean).join(", ")}, {formatPeriod(e.period)}
            </p>
          </div>
        ))}
        {languages && (
          <p className="mt-3">
            {languages.map((l) => `${l.name} (${l.level})`).join(", ")}
          </p>
        )}
      </Block>

      <p className="mt-10 text-muted">마지막 수정 {formatYearMonth(updatedAt)}</p>
    </main>
  );
}
