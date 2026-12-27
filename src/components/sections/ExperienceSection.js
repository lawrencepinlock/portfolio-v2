import { Briefcase, ChevronRight } from "lucide-react";
import { RevealOnScroll } from "@/components/interactive/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/**
 * Chronological work experience timeline (Server Component).
 * Designed for quick scanning by engineering leads and recruiters.
 */
export function ExperienceSection({ items = [] }) {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-line bg-surface/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-6 sm:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="04"
            eyebrow="Experience"
            title="Professional Journey"
            description="Roles across financial services, application development, and backend API engineering."
          />
        </RevealOnScroll>

        <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-line sm:before:left-[15px]">
          {items.map((role, index) => {
            const isCurrent = index === 0;

            return (
              <li key={role.id} className="relative pl-9 sm:pl-12">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-6 left-[5px] h-3.5 w-3.5 rounded-full border-2 border-canvas sm:left-[9px]",
                    isCurrent
                      ? "bg-accent-cyan ring-4 ring-accent-cyan/15"
                      : "bg-fg-muted"
                  )}
                />

                <RevealOnScroll delay={index * 90}>
                  <Card interactive className="p-6 sm:p-7">
                  <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-fg">
                        {role.role}
                      </h3>
                      <p className="flex flex-wrap items-center gap-2 text-sm text-fg-secondary">
                        <Briefcase
                          className="h-3.5 w-3.5 text-accent-cyan"
                          aria-hidden="true"
                        />
                        <span className="font-medium text-fg">
                          {role.company}
                        </span>
                        <span aria-hidden="true" className="text-line-strong">
                          ·
                        </span>
                        <span>{role.sector}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <span className="font-mono text-xs text-accent-cyan">
                        {role.period}
                      </span>
                      <Badge variant="default" className="text-[11px]">
                        {role.type}
                      </Badge>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {role.highlights.map((bullet, bulletIdx) => (
                      <li
                        key={bullet}
                        className="stagger-child flex items-start gap-2 text-sm leading-relaxed text-fg-secondary"
                        style={{ "--stagger-index": bulletIdx }}
                      >
                        <ChevronRight
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {role.technologies?.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {role.technologies.map((tech) => (
                        <li key={tech}>
                          <Badge variant="backend">{tech}</Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                  </Card>
                </RevealOnScroll>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
