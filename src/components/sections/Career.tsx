import { resume } from "@/data/resume";
import type { Achievement } from "@/data/resume.types";
import { Counter } from "@/components/motion";
import { Section } from "@/components/ui/SectionTitle";
import { formatDuration, formatPeriod } from "@/lib/format";

function Metrics({ items }: { items: NonNullable<Achievement["metrics"]> }) {
  return (
    <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
      {items.map((m) => (
        <div key={m.label} className="flex flex-col">
          <dt className="order-2 mt-1 text-sm text-muted">
            {m.label}
            {m.note && <span className="block">{m.note}</span>}
          </dt>
          <dd className="order-1 text-4xl font-semibold tracking-tight">
            <Counter value={m.value} prefix={m.prefix} />
            {m.unit && <span className="ml-0.5 text-lg">{m.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Bullets({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className={`list-disc space-y-2 pl-5 marker:text-muted ${className}`}>
      {items.map((text, i) => (
        <li key={i}>{text}</li>
      ))}
    </ul>
  );
}

/**
 * 성과 한 건. 섹션 격자를 이어받아(subgrid) 왼쪽 칸에 기간 · 기여도를 둔다.
 *
 * 제목과 수치는 늘 보이고, 상황 · 행동 · 결과만 `<details>`로 접는다.
 * 대표작(`featured`)은 펼친 채로 시작하고 제목도 한 단계 크다.
 *
 * `<details>`를 쓰는 이유: 자바스크립트 없이 동작하고, 키보드로 열고 닫히며,
 * 접힌 내용도 DOM에 있어서 브라우저 검색(Ctrl+F)과 크롤러가 찾는다.
 * 제목을 `<summary>` 밖에 두는 이유: summary는 버튼이라 안에 든 제목이
 * 스크린리더의 제목 목록에서 빠진다.
 */
function AchievementRow({ item }: { item: Achievement }) {
  return (
    <article className="border-t border-rule pt-12 md:col-span-2 md:grid md:grid-cols-subgrid">
      <p className="text-sm leading-relaxed text-muted">
        {item.period && (
          <span className="block text-ink">{formatPeriod(item.period)}</span>
        )}
        {item.contribution}
      </p>

      <div className="mt-4 md:mt-0">
        <h4
          className={`font-display font-semibold leading-snug text-balance ${
            item.featured ? "text-2xl sm:text-[1.75rem]" : "text-xl"
          }`}
        >
          {item.title}
        </h4>

        {item.metrics && <Metrics items={item.metrics} />}

        <details open={item.featured} className="group mt-8">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">상황, 행동, 결과 보기</span>
            <span className="hidden group-open:inline">접기</span>
            <span aria-hidden className="transition-transform group-open:rotate-45">
              +
            </span>
          </summary>

          <dl className="mt-8 grid max-w-[44rem] items-baseline gap-x-8 gap-y-6 sm:grid-cols-[4rem_minmax(0,1fr)]">
            <dt className="text-sm font-semibold">상황</dt>
            <dd className="text-body text-muted">{item.situation}</dd>

            <dt className="text-sm font-semibold">행동</dt>
            <dd>
              <Bullets items={item.actions} className="text-body text-muted" />
            </dd>

            <dt className="text-sm font-semibold">결과</dt>
            <dd>
              <Bullets items={item.results} className="text-body" />
            </dd>

            {item.stack && (
              <>
                <dt className="text-sm font-semibold">기술</dt>
                <dd className="text-sm leading-relaxed text-muted">
                  {item.stack.join(", ")}
                </dd>
              </>
            )}
          </dl>
        </details>
      </div>
    </article>
  );
}

export function Career() {
  return (
    <Section id="career">
      {resume.experiences.map((exp) => [
        <header key={exp.id} className="pb-6 md:col-start-2">
          <h3 className="font-display text-4xl font-bold">{exp.company}</h3>
          <p className="mt-4 text-body">
            {exp.role}, {formatPeriod(exp.period)}
            <span className="text-muted"> ({formatDuration(exp.period)})</span>
          </p>
          {exp.companyNote && <p className="text-body text-muted">{exp.companyNote}</p>}
          {exp.summary && (
            <p className="mt-6 max-w-[40rem] text-body text-muted">{exp.summary}</p>
          )}
        </header>,
        ...exp.achievements.map((a) => <AchievementRow key={a.id} item={a} />),
      ])}
    </Section>
  );
}
