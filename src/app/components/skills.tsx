import { Section } from "@/components/ui/section";
import { SECTION_TITLES } from "@/data/resume-data";
import type { SkillGroup } from "@/lib/types";

interface SkillsProps {
  skills: readonly SkillGroup[];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <Section title={SECTION_TITLES.skills} titleId="skills-section">
      <ul className="space-y-2 text-pretty text-sm text-body print:space-y-0.5 print:text-[12px] print:leading-tight">
        {skills.map(({ category, items }) => (
          <li key={category}>
            <span className="font-medium text-foreground">{category}:</span>{" "}
            {items.join(", ")}
          </li>
        ))}
      </ul>
    </Section>
  );
}
