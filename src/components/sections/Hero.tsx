import Link from "next/link";
import { resume } from "@/data/resume";
import { ContactLinks, linkClass } from "@/components/ui/ContactLinks";

/**
 * 첫 화면. 이름 → 하는 일 → 핵심 숫자 순서로, 스크롤 없이 "누구고 뭘 잘하는지"가 끝나야 한다.
 * 숫자는 `resume.ts`에서 `headline: true`를 단 수치만 가져온다.
 */
export function Hero() {
  const { profile, about, experiences } = resume;
  const numbers = experiences
    .flatMap((exp) => exp.achievements)
    .flatMap((item) => item.metrics ?? [])
    .filter((metric) => metric.headline);

  return (
    <section id="top" className="mx-auto w-full max-w-6xl px-6 pt-14 sm:pt-24">
      <h1 className="-ml-[0.05em] text-[clamp(3.5rem,10.5vw,7.5rem)] font-extrabold leading-none tracking-[-0.06em]">
        {profile.name}
      </h1>
      <p className="mt-5 text-[clamp(1.25rem,2.6vw,1.75rem)] font-bold tracking-tight">
        {profile.headline}
      </p>
      <ContactLinks
        email={profile.email}
        links={profile.links}
        scope="hero"
        className="mt-6 font-semibold"
      >
        <Link href="/resume" prefetch={false} className={linkClass}>
          인쇄용 이력서
        </Link>
      </ContactLinks>
      <p className="mt-9 max-w-[38rem] text-body text-muted">{about.intro}</p>

      <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-b border-t-[3px] border-b-rule border-t-ink py-8 md:grid-cols-4">
        {numbers.map((m) => (
          <div key={m.label} className="flex flex-col">
            <dt className="order-2 mt-1.5 text-[0.9375rem] leading-normal text-muted">
              {m.label}
            </dt>
            <dd className="order-1 whitespace-nowrap text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-tight tracking-tight text-accent">
              {m.prefix}
              {m.value.toLocaleString("ko-KR")}
              {m.unit && <span className="ml-[0.12em] text-[0.42em]">{m.unit}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
