import { ArrowUpRight, Mail, MapPin, Terminal } from "lucide-react";
import { ContactForm } from "@/components/interactive/ContactForm";
import { CopyEmailButton } from "@/components/interactive/CopyEmailButton";
import { RevealOnScroll } from "@/components/interactive/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const SOCIAL_ICON_MAP = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

/**
 * Contact section (Server Component).
 * Pairs verified direct channels with the validated ContactForm backed by POST /api/contact.
 */
export function ContactSection({ profile }) {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-surface/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-6 sm:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title="Let's Connect"
            description="Open to discussing backend engineering roles, API design, microservices, and web development collaborations."
          />
        </RevealOnScroll>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct channels */}
          <RevealOnScroll delay={60} direction="left" className="lg:col-span-5">
            <Card className="flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
            <div className="space-y-5">
              {profile.availability?.openToWork && (
                <Badge variant="status" dot>
                  {profile.availability.status}
                </Badge>
              )}

              <p className="text-sm leading-relaxed text-fg-secondary">
                The quickest way to reach me is via the form, email, or
                LinkedIn. Whether it&apos;s about a backend engineering role,
                API integration work, or web collaboration, feel free to reach
                out.
              </p>

              <div className="space-y-3 pt-1 text-sm">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex w-fit items-center gap-2.5 text-fg transition-colors hover:text-accent-cyan"
                  >
                    <Mail
                      className="h-4 w-4 text-accent-cyan"
                      aria-hidden="true"
                    />
                    <span>{profile.email}</span>
                  </a>
                  <CopyEmailButton email={profile.email} />
                </div>
                <p className="flex items-center gap-2.5 text-fg-secondary">
                  <MapPin
                    className="h-4 w-4 text-accent-cyan"
                    aria-hidden="true"
                  />
                  <span>{profile.location}</span>
                </p>
              </div>

              <div className="grid gap-2.5 pt-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {profile.socials.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2.5 rounded-lg border border-line bg-surface-elevated p-3 transition-colors hover:border-accent-border"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {Icon && (
                          <Icon className="h-4 w-4 shrink-0 text-accent-cyan" />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-fg">
                            {social.label}
                          </p>
                          <p className="truncate font-mono text-[11px] text-fg-muted">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-fg-muted transition-colors group-hover:text-accent-cyan"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <Button href={`mailto:${profile.email}`} variant="secondary" size="sm">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Open Mail App
              </Button>
              <ResumeButton
                resume={profile.resume}
                variant="terminal"
                size="sm"
              />
            </div>
            </Card>
          </RevealOnScroll>

          {/* Validated contact form */}
          <RevealOnScroll delay={140} direction="right" className="lg:col-span-7">
            <Card
              variant="terminal"
              title="POST /api/contact"
              headerRight={
                <Terminal
                  className="ml-auto h-3.5 w-3.5 text-fg-muted"
                  aria-hidden="true"
                />
              }
              className="h-full"
            >
              <div className="p-6 sm:p-7">
                <ContactForm fallbackEmail={profile.email} />
              </div>
            </Card>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
