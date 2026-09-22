import type { ReactNode } from "react";
import { sectionLabel, type SectionId } from "@/components/layout/sections";

/**
 * 섹션 컨테이너. 제목은 `sections.ts`에서 가져오므로 여기서 따로 넘기지 않는다 —
 * 네비게이션과 항상 같은 값을 쓴다.
 *
 * `rail-grid`의 왼쪽 칸에 제목이 앉고, 자식은 스스로 자리를 정한다.
 * - 본문: `md:col-start-2` — 오른쪽 칸. 첫 자식은 제목과 같은 줄에 기준선을 맞춘다.
 * - 왼쪽 칸까지 쓰는 행(경력의 성과 한 건): `md:col-span-2 md:grid md:grid-cols-subgrid`
 *   — 같은 격자를 이어받아 왼쪽 칸에 메타를 둔다.
 */
export function Section({
  id,
  children,
}: {
  id: SectionId;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="rail-grid mx-auto w-full max-w-6xl gap-y-10 px-6 py-24 sm:py-32 md:items-baseline"
    >
      <h2 className="font-display text-xl font-bold md:col-start-1 md:row-start-1">
        {sectionLabel(id)}
      </h2>
      {children}
    </section>
  );
}
