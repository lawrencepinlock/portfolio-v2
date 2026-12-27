import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HeroTerminal } from "@/components/interactive/HeroTerminal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const SOCIAL_ICON_MAP = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

/**
 * Primary above-the-fold Hero section (Server Component wrapper).
 * Pairs backend/API/fintech positioning with the interactive HeroTerminal leaf.
 */
export function HeroSection({
  profile,
  skillCategories = [],
  experiences = [],
  projects = [],
}) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line bg-canvas"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dev-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-accent-glow"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-28">
        {/* Left: Core positioning & CTAs */}
        <div className="animate-hero-in space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            {profile.availability?.openToWork && (
              <Badge variant="status" dot>
                {profile.availability.status}
              </Badge>
            )}
            <Badge variant="api">REST &amp; gRPC · Financial Systems</Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {profile.name}
            </h1>
            <p className="font-mono text-sm font-medium text-accent-cyan sm:text-base">
              {profile.role}
            </p>
          </div>

          <p className="max-w-[60ch] text-base leading-relaxed text-fg-secondary sm:text-lg">
            Backend engineer designing{" "}
            <span className="font-medium text-fg">REST APIs</span>,{" "}
            <span className="font-medium text-fg">gRPC microservices</span>, and{" "}
            <span className="font-medium text-fg">API integrations</span> with{" "}
            <span className="font-medium text-fg">Node.js</span>,{" "}
            <span className="font-medium text-fg">NestJS</span>, and{" "}
            <span className="font-medium text-fg">Laravel</span>—supporting
            financial remittance and loan platforms alongside modern web UIs.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href="#projects" variant="primary" size="lg">
              View My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Contact Me
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <ResumeButton resume={profile.resume} variant="terminal" size="lg" />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-fg-muted">
            {profile.socials.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.id];
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-fg"
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  <span>{social.label}</span>
                </a>
              );
            })}
            <span aria-hidden="true" className="text-line-strong">
              ·
            </span>
            <span className="font-mono">{profile.location}</span>
          </div>
        </div>

        {/* Right: Lightweight interactive developer terminal */}
        <div className="animate-hero-in-delayed lg:col-span-5">
          <HeroTerminal
            profile={profile}
            skillCategories={skillCategories}
            experiences={experiences}
            projects={projects}
          />
        </div>
      </div>
    </section>
  );
}
