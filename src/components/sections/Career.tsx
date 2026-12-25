import { Fragment } from "react";
import { resume } from "@/data/resume";
import type { Achievement, FlowStep } from "@/data/resume.types";
import { formatDuration, formatMetric, formatPeriod } from "@/lib/format";

/** `**강조**`만 파랑으로 바꾼다. 마크다운의 나머지는 다루지 않는다. */
function Emphasized({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-bold text-accent">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** 구조도. 데이터가 흐르는 순서대로 상자를 잇는다. 좁은 화면에서는 세로로 선다. */
function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol
      aria-label="구조"
      className="mt-5 flex flex-col gap-5 text-[0.9375rem] leading-snug md:flex-row md:gap-7"
    >
      {steps.map((step) => (
        <li
          key={step.label}
          className={`relative rounded-md px-3.5 py-3.5 font-semibold not-first:before:absolute not-first:before:bg-muted not-first:before:content-[''] max-md:not-first:before:-top-5 max-md:not-first:before:left-6 max-md:not-first:before:h-5 max-md:not-first:before:w-0.5 md:flex-1 md:not-first:before:right-full md:not-first:before:top-1/2 md:not-first:before:h-0.5 md:not-first:before:w-7 ${
            step.key ? "bg-accent text-paper" : "bg-soft"
          }`}
        >
          {step.label}
          <span className={`block text-sm font-normal ${step.key ? "" : "text-muted"}`}>
            {step.note}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-muted">
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
}

/**
 * 자세한 내용. `<details>`를 쓰는 이유: 자바스크립트 없이 동작하고, 키보드로 열고 닫히며,
 * 접힌 내용도 DOM에 있어서 브라우저 검색(Ctrl+F)과 크롤러가 찾는다.
 */
function Details({ item }: { item: Achievement }) {
  return (
    <details>
      <summary className="w-fit cursor-pointer py-2 font-semibold">
        자세히 보기<span className="sr-only">: {item.shortTitle}</span>
      </summary>
      <dl className="mt-4 grid max-w-[48rem] items-baseline gap-x-8 gap-y-3 text-body text-muted sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-y-6 [&>dt]:text-sm [&>dt]:font-semibold [&>dt]:text-ink">
        {item.contribution && (
          <>
            <dt>역할</dt>
            <dd>{item.contribution}</dd>
          </>
        )}
        <dt>상황</dt>
        <dd>{item.situation}</dd>
        <dt>행동</dt>
        <dd>
          <Bullets items={item.actions} />
        </dd>
        <dt>결과</dt>
        <dd className="text-ink">
          <Bullets items={item.results} />
        </dd>
        {item.metrics && (
          <>
            <dt>수치</dt>
            <dd>
              <Bullets items={item.metrics.map(formatMetric)} />
            </dd>
          </>
        )}
        {item.stack && (
          <>
            <dt>기술</dt>
            <dd>{item.stack.join(", ")}</dd>
          </>
        )}
      </dl>
    </details>
  );
}

/** 대표작(`featured`). 설명과 구조도는 왼쪽, 결과는 오른쪽. */
function FeaturedRow({ item }: { item: Achievement }) {
  return (
    <article className="grid gap-x-16 gap-y-7 border-t border-rule py-11 lg:grid-cols-[minmax(0,1fr)_25rem]">
      <div>
        <h3 className="text-[clamp(1.3rem,2.2vw,1.6rem)] font-bold leading-snug text-pretty">
          {item.shortTitle}
        </h3>
        {item.period && (
          <p className="mt-2 text-[0.9375rem] text-muted">{formatPeriod(item.period)}</p>
        )}
        <p className="mt-2 text-body text-muted text-pretty">{item.brief}</p>
        {item.flow && <Flow steps={item.flow} />}
      </div>
      {item.highlights && (
        <ul className="divide-y divide-rule text-body leading-relaxed">
          {item.highlights.map((text) => (
            <li key={text} className="py-3">
              <Emphasized text={text} />
            </li>
          ))}
        </ul>
      )}
      <div className="lg:col-span-2">
        <Details item={item} />
      </div>
    </article>
  );
}

function CompactRow({ item }: { item: Achievement }) {
  return (
    <article className="border-t border-rule py-6">
      <h3 className="text-lg font-bold">{item.shortTitle}</h3>
      <p className="mt-1 text-body text-muted">
        {item.period && `${formatPeriod(item.period)}, `}
        {item.brief}
      </p>
      <div className="mt-1">
        <Details item={item} />
      </div>
    </article>
  );
}

/** 회사 이름이 곧 제목이라 `Section`을 쓰지 않는다. */
export function Career() {
  return (
    <section
      id="career"
      aria-label="경력"
      className="mx-auto w-full max-w-6xl space-y-20 px-6 pt-20 sm:pt-28"
    >
      {resume.experiences.map((exp) => (
        <div key={exp.id}>
          <header className="mb-9">
            <h2 className="text-[clamp(1.6rem,3vw,2.1rem)] font-extrabold leading-snug">
              {exp.company}
            </h2>
            <p className="mt-1.5 text-body text-muted">
              {exp.role}, {formatPeriod(exp.period)} ({formatDuration(exp.period)})
              {exp.companyNote && <span className="block">{exp.companyNote}</span>}
            </p>
          </header>
          {exp.achievements.map((item) =>
            item.featured ? (
              <FeaturedRow key={item.id} item={item} />
            ) : (
              <CompactRow key={item.id} item={item} />
            ),
          )}
        </div>
      ))}
    </section>
  );
}
