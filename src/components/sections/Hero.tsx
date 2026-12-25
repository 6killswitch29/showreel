import Link from "next/link";
import { resume } from "@/data/resume";
import { ContactLinks, linkClass } from "@/components/ui/ContactLinks";

/**
 * 첫 화면. 이름 → 하는 일 → 짧은 소개. 성과는 바로 아래 경력에서 맥락과 함께 보여준다.
 */
export function Hero() {
  const { profile, about } = resume;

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
    </section>
  );
}
