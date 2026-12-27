import Image from "next/image";
import { Briefcase, Code2, Layers, Mail, MapPin } from "lucide-react";
import { CopyEmailButton } from "@/components/interactive/CopyEmailButton";
import { RevealOnScroll } from "@/components/interactive/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ResumeButton } from "@/components/ui/ResumeButton";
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
            className="space-y-4 text-base leading-relaxed text-fg-secondary lg:col-span-6"
          >
            <p>
              I enjoy the quiet side of software engineering—making sure
              requests validate cleanly, services talk to each other reliably,
              and data lands where it should. Most of my day-to-day work
              revolves around{" "}
              <span className="font-medium text-fg">REST APIs</span>,{" "}
              <span className="font-medium text-fg">gRPC microservices</span>,
              and third-party integrations built with{" "}
              <span className="font-medium text-fg">Node.js</span>,{" "}
              <span className="font-medium text-fg">NestJS</span>,{" "}
              <span className="font-medium text-fg">Laravel Lumen</span>, and{" "}
              <span className="font-medium text-fg">Ruby on Rails</span>.
            </p>
            <p>
              Currently at{" "}
              <span className="font-medium text-fg">Petnet Inc.</span>, I work
              on digital remittance integrations, loan services workflows, API
              testing, and automated migrations off legacy systems. Earlier at{" "}
              <span className="font-medium text-fg">
                Directories Philippines Corp.
              </span>
              , I maintained Ruby on Rails applications, integrated the Maya
              payment gateway, and built an internal Hardware Inventory
              Management System.
            </p>
            <p>
              Even though backend architecture is where I spend most of my
              time, having hands-on experience with{" "}
              <span className="font-medium text-fg">Vue.js</span>,{" "}
              <span className="font-medium text-fg">Nuxt.js</span>, and{" "}
              <span className="font-medium text-fg">Next.js</span> helps me
              design APIs that are genuinely ergonomic for frontend teams to
              consume.
            </p>
            <p className="border-l-2 border-accent/60 pl-4 font-mono text-sm text-fg-muted">
              &ldquo;Great backend engineering is invisible — you only notice it
              when it&apos;s wrong.&rdquo;
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={140} direction="right" className="lg:col-span-6">
            <Card
              variant="terminal"
              title="profile.snapshot"
              headerRight={
                profile.availability?.openToWork ? (
                  <span className="font-mono text-[11px] text-status-ok">
                    online
                  </span>
                ) : null
              }
            >
              <div className="space-y-6 p-6 sm:p-7">
                {profile.avatar && (
                  <div className="flex flex-col items-center gap-5 border-b border-line pb-6 text-center sm:flex-row sm:items-center sm:text-left">
                    <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl border border-accent-border/60 bg-surface-elevated shadow-[var(--shadow-card)] sm:h-44 sm:w-44">
                      <Image
                        src={profile.avatar}
                        alt={profile.name}
                        fill
                        sizes="(max-width: 640px) 160px, 176px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 space-y-2">
                      <h3 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                        {profile.name}
                      </h3>
                      <p className="font-mono text-xs font-medium text-accent-cyan sm:text-sm">
                        {profile.role}
                      </p>
                      {profile.availability?.openToWork && (
                        <div className="pt-0.5">
                          <Badge variant="status" dot className="text-xs">
                            {profile.availability.status}
                          </Badge>
                        </div>
                      )}
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-2 sm:justify-start">
                        <ResumeButton
                          resume={profile.resume}
                          variant="terminal"
                          size="sm"
                        />
                        <CopyEmailButton email={profile.email} />
                      </div>
                    </div>
                  </div>
                )}

                <dl className="divide-y divide-line">
                  {quickFacts.map((fact) => {
                    const Icon = fact.icon;
                    return (
                      <div
                        key={fact.label}
                        className="flex gap-3 py-3.5 first:pt-0 last:pb-0"
                      >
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
              </div>
            </Card>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
