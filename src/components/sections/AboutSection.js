import Image from "next/image";
import { Briefcase, Code2, Layers, Mail, MapPin } from "lucide-react";
import { RevealOnScroll } from "@/components/interactive/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * About section grounded in real work history and engineering philosophy.
 * Server Component — renders zero client JavaScript.
 */
export function AboutSection({ profile, currentRole }) {
  const quickFacts = [
    {
      icon: Briefcase,
      label: "Current Role",
      value: currentRole
        ? `${currentRole.role} · ${currentRole.company}`
        : profile.role,
    },
    {
      icon: Layers,
      label: "Core Focus",
      value: "REST APIs, gRPC services, remittance & loan workflows",
    },
    {
      icon: Code2,
      label: "Frontend Experience",
      value: "Vue.js, Nuxt.js, Next.js, React, Tailwind CSS",
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.location,
    },
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-line bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-6 sm:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Engineering reliable systems behind the interface"
            description="Focused on maintainable APIs, predictable service boundaries, and practical web delivery."
          />
        </RevealOnScroll>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <RevealOnScroll
            delay={60}
            direction="left"
            className="space-y-4 text-base leading-relaxed text-fg-secondary lg:col-span-7"
          >
            <p>
              I&apos;m a Backend Developer and API Engineer building and
              maintaining production systems for financial platforms. My daily
              work centers on{" "}
              <span className="font-medium text-fg">REST APIs</span>,{" "}
              <span className="font-medium text-fg">gRPC microservices</span>,
              and backend integrations using{" "}
              <span className="font-medium text-fg">Laravel Lumen</span>,{" "}
              <span className="font-medium text-fg">Node.js</span>,{" "}
              <span className="font-medium text-fg">NestJS</span>, and{" "}
              <span className="font-medium text-fg">Ruby on Rails</span>.
            </p>
            <p>
              At{" "}
              <span className="font-medium text-fg">Petnet Inc.</span>, I work
              on digital remittance platform integrations, loan services
              workflows, API testing, and legacy migration automation. Before
              that, I built and maintained Ruby on Rails applications, integrated
              the Maya payment gateway, and developed an internal Hardware
              Inventory Management System at{" "}
              <span className="font-medium text-fg">
                Directories Philippines Corp.
              </span>
            </p>
            <p>
              While backend engineering is my primary strength, I also work with{" "}
              <span className="font-medium text-fg">Vue.js</span>,{" "}
              <span className="font-medium text-fg">Nuxt.js</span>, and{" "}
              <span className="font-medium text-fg">Next.js</span> so I can
              collaborate smoothly across the full stack and turn API contracts
              into clean, responsive user interfaces.
            </p>
            <p className="border-l-2 border-accent/60 pl-4 font-mono text-sm text-fg-muted">
              &ldquo;Great backend engineering is invisible — you only notice it
              when it&apos;s wrong.&rdquo;
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={140} direction="right" className="lg:col-span-5">
            <Card className="p-6">
              {profile.avatar && (
                <div className="mb-5 flex flex-col items-center gap-4 border-b border-line pb-5 text-center sm:flex-row sm:items-center sm:text-left">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-line-strong bg-surface-elevated sm:h-32 sm:w-32">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      fill
                      sizes="(max-width: 640px) 112px, 128px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-lg font-semibold text-fg">
                      {profile.name}
                    </h3>
                    <p className="font-mono text-xs text-accent-cyan">
                      {profile.role}
                    </p>
                    {profile.availability?.openToWork && (
                      <Badge variant="status" dot className="text-[11px]">
                        {profile.availability.status}
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              <h3 className="mb-4 font-mono text-xs font-medium tracking-wider text-fg-muted uppercase">
                Profile Snapshot
              </h3>
            <dl className="divide-y divide-line">
              {quickFacts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.label} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dt className="font-mono text-[11px] tracking-wide text-fg-muted uppercase">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 break-words text-sm text-fg">
                        {fact.href ? (
                          <a
                            href={fact.href}
                            className="transition-colors hover:text-accent-cyan"
                          >
                            {fact.value}
                          </a>
                        ) : (
                          fact.value
                        )}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
            </Card>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
