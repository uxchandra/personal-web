import { ExternalArrow } from "@/components/ui/external-arrow";
import { Section } from "@/components/ui/section";
import { SECTION_TITLES } from "@/data/resume-data";
import type { Certification } from "@/lib/types";

interface CertificationsProps {
  certifications: readonly Certification[];
}

export function Certifications({ certifications }: CertificationsProps) {
  return (
    <Section
      title={SECTION_TITLES.certifications}
      titleId="certifications-section"
    >
      <div className="space-y-4 print:space-y-1">
        {certifications.map(({ title, issuer, date, description, link }) => (
          <article key={title} className="print:break-inside-avoid">
            <div className="flex items-baseline justify-between gap-x-2">
              <h3 className="text-sm font-medium leading-snug print:leading-tight">
                {link ? (
                  <a
                    className="hover:underline"
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {title}
                    <ExternalArrow />
                  </a>
                ) : (
                  title
                )}
              </h3>
              <div className="shrink-0 text-[13px] tabular-nums text-muted-foreground print:leading-none">
                {date}
              </div>
            </div>
            <div className="print:mt-0.5 print:flex print:gap-x-2">
              <p className="text-xs text-muted-foreground print:text-[10px] print:leading-tight">
                {issuer}
              </p>
              <p className="mt-1 text-pretty text-xs text-body print:mt-0 print:text-[10px] print:leading-tight">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
