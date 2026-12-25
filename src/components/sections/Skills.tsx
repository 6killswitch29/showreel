import { resume } from "@/data/resume";
import { Section } from "@/components/ui/SectionTitle";

/** 한 줄에 하나씩. 채용 담당자는 키워드를 훑으므로 알약 모양보다 목록이 빨리 읽힌다. */
export function Skills() {
  return (
    <Section id="skills">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 md:col-start-2 lg:grid-cols-3">
        {resume.skills.map((group) => (
          <div key={group.id}>
            <h3 className="font-semibold">{group.category}</h3>
            <ul className="mt-3 space-y-1.5 text-body leading-normal text-muted">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  {skill.name}
                  {skill.note && <span className="ml-2 text-sm">{skill.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
