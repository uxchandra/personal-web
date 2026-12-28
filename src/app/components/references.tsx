import { Section } from "@/components/ui/section";
import { SECTION_TITLES } from "@/data/resume-data";

interface ReferencesProps {
  references: string;
}

export function References({ references }: ReferencesProps) {
  return (
    <Section title={SECTION_TITLES.references} titleId="references-section">
      <p className="text-sm text-body print:text-[12px] print:leading-tight">
        {references}
      </p>
    </Section>
  );
}
