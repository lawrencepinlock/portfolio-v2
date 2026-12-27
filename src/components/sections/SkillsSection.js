import { Database, Monitor, Server, Wrench } from "lucide-react";
import { RevealOnScroll } from "@/components/interactive/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORY_ICONS = {
  backend: Server,
  "apis-data": Database,
  frontend: Monitor,
  "tools-cloud": Wrench,
};

/**
 * Categorized tech stack section (Server Component).
 * Prioritizes backend and API engineering while presenting frontend experience.
 */
export function SkillsSection({ categories = [] }) {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-line bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-6 sm:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="03"
            eyebrow="Skills"
            title="Technical Stack"
            description="Technologies and tools I have worked with across backend services, APIs, databases, and modern web interfaces."
          />
        </RevealOnScroll>

        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Server;
            const isCore = category.tier === "core";

            return (
              <RevealOnScroll key={category.id} delay={idx * 70} className="h-full">
                <Card
                  interactive
                  className={`flex h-full flex-col justify-between gap-5 p-6 ${
                    isCore ? "border-accent-border/50" : ""
                  }`}
                >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isCore
                            ? "border-accent-border bg-accent-soft text-accent-cyan"
                            : "border-line bg-surface-elevated text-fg-secondary"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-fg">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-fg-muted uppercase">
                      {isCore ? "Core Focus" : "Supporting"}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-fg-secondary">
                    {category.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIdx) => (
                    <li
                      key={skill}
                      className="stagger-child"
                      style={{ "--stagger-index": skillIdx }}
                    >
                      <Badge variant={category.badgeVariant}>{skill}</Badge>
                    </li>
                  ))}
                </ul>
                </Card>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
