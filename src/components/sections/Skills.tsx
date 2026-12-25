import { resume } from "@/data/resume";
import { Section } from "@/components/ui/SectionTitle";

export function Skills() {
  return (
    <Section id="skills">
      <dl className="grid gap-x-8 text-body sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-y-4">
        {resume.skills.map((group) => (
          <div key={group.id} className="py-2 sm:col-span-2 sm:grid sm:grid-cols-subgrid sm:py-0">
            <dt className="font-semibold">{group.category}</dt>
            <dd className="text-muted">{group.skills.map((s) => s.name).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
