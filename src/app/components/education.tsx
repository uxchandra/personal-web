import { DateRange } from "@/components/ui/date-range";
import { ExternalArrow } from "@/components/ui/external-arrow";
import { Section } from "@/components/ui/section";
import { SECTION_TITLES } from "@/data/resume-data";
import type { EducationEntry } from "@/lib/types";

interface EducationItemProps {
  education: EducationEntry;
}

function EducationItem({ education }: EducationItemProps) {
  const { school, location, link, start, end, degree, gpa } = education;

  return (
    <>
      <div className="flex items-baseline justify-between gap-x-2">
        <h3 className="text-sm font-medium leading-snug print:leading-none">
          {link ? (
            <a
              className="hover:underline"
              href={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {school}
              <ExternalArrow />
            </a>
          ) : (
            school
          )}
          {location && (
            <span className="font-normal text-muted-foreground">
              {" - "}
              {location}
            </span>
          )}
        </h3>
        <DateRange start={start} end={end} label="Period" />
      </div>
      <div className="mt-1.5 text-sm text-body print:mt-1 print:text-[12px] print:leading-tight">
        {degree}
      </div>
      {gpa && (
        <div className="mt-1 text-sm text-body print:mt-0.5 print:text-[12px] print:leading-tight">
          GPA: {gpa}
        </div>
      )}
    </>
  );
}

interface EducationListProps {
  education: readonly EducationEntry[];
}

export function Education({ education }: EducationListProps) {
  return (
    <Section title={SECTION_TITLES.education} titleId="education-section">
      <div className="space-y-4 print:space-y-1">
        {education.map((item) => (
          <article key={item.school} className="print:break-inside-avoid">
            <EducationItem education={item} />
          </article>
        ))}
      </div>
    </Section>
  );
}
