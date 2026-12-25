import Link from "next/link";
import { resume } from "@/data/resume";
import { Reveal } from "@/components/motion";
import { ContactLinks, linkClass } from "@/components/ui/ContactLinks";
import { DURATION } from "@/components/motion/config";

/**
 * 표지. 첫 화면 하나로 "누구고, 뭘 했고, 뭘 잘하는지"가 끝나야 해서
 * 이력서의 Profile 문단(`about.lead`)을 여기에 싣는다.
 *
 * 사이트에서 유일하게 스스로 움직이는 곳이다 — 이름, 메타, 본문 순서로 한 번 들어온다.
 * 표지 아래로 안쪽 페이지가 조금 보이도록 화면을 다 채우지 않는다. 그게 스크롤 안내다.
 */
export function Hero() {
  const { profile, about } = resume;

  return (
    <section id="top" className="bg-cover text-white">
      <div className="rail-grid mx-auto min-h-[85svh] w-full max-w-6xl content-end gap-y-10 px-6 pb-20 pt-32 md:items-baseline">
        <Reveal duration={DURATION.hero} className="md:col-span-2">
          <h1 className="font-display text-[clamp(4.5rem,15vw,11rem)] font-bold leading-[0.9] tracking-[-0.03em]">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={0.25} duration={DURATION.hero}>
          <p className="font-semibold">{profile.headline}</p>
          {profile.nameEn && (
            <p lang="en" className="mt-1 text-sm text-white/75">
              {profile.nameEn}
            </p>
          )}
          {profile.specialty && (
            <p lang="en" className="text-sm text-white/75">
              {profile.specialty}
            </p>
          )}
        </Reveal>

        <Reveal delay={0.35} duration={DURATION.hero}>
          <div className="max-w-[40rem] space-y-4">
            {about.lead.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0 ? "text-xl leading-relaxed" : "text-body text-white/85"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
          <ContactLinks
            email={profile.email}
            links={profile.links}
            scope="hero"
            className="mt-10 font-semibold"
          >
            <Link href="/resume" prefetch={false} className={linkClass}>
              인쇄용 이력서
            </Link>
          </ContactLinks>
        </Reveal>
      </div>
    </section>
  );
}
