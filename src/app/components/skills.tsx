import { Section } from "@/components/ui/section";
import { SECTION_TITLES } from "@/data/resume-data";
import type { SkillGroup } from "@/lib/types";

interface SkillsProps {
  skills: readonly SkillGroup[];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <Section title={SECTION_TITLES.skills} titleId="skills-section">
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 print:grid-cols-2 print:gap-y-1">
        {skills.map(({ category, items }) => (
          <div key={category} className="print:break-inside-avoid">
            <h3 className="text-sm font-medium leading-snug print:text-[12px] print:leading-tight">
              {category}
            </h3>
            <ul className="mt-1.5 list-outside list-disc space-y-0.5 text-pretty pl-4 text-xs text-body max-sm:text-sm print:mt-0.5 print:space-y-0 print:text-[10px] print:leading-tight">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
