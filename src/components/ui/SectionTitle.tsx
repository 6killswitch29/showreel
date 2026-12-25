import type { ReactNode } from "react";
import { sectionLabel, type SectionId } from "@/components/layout/sections";

/**
 * 섹션 컨테이너. 제목은 `sections.ts`에서 가져오므로 여기서 따로 넘기지 않는다 —
 * 네비게이션과 항상 같은 값을 쓴다.
 */
export function Section({
  id,
  children,
}: {
  id: SectionId;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-6 pt-20 sm:pt-28">
      <h2 className="mb-8 text-[clamp(1.6rem,3vw,2.1rem)] font-extrabold leading-snug">
        {sectionLabel(id)}
      </h2>
      {children}
    </section>
  );
}
