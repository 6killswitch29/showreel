/**
 * 섹션 목록. 네비게이션과 섹션 머리가 **같은 출처**를 보게 해서
 * 라벨이 한쪽만 바뀌는 일을 막는다.
 *
 * 섹션 번호(01, 02…)는 달지 않는다. 섹션은 순서가 있는 절차가 아니라서
 * 번호가 정보를 주지 않는다.
 */
export const SECTIONS = [
  { id: "about", label: "소개" },
  { id: "career", label: "경력" },
  { id: "skills", label: "기술" },
  { id: "contact", label: "그 밖에" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export function sectionLabel(id: SectionId) {
  return SECTIONS.find((s) => s.id === id)!.label;
}
