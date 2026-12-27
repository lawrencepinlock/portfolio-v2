import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const SOCIAL_ICON_MAP = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

/**
 * Semantic site footer (Server Component — zero client JavaScript).
 * Driven entirely by props passed from the root layout.
 */
export function Footer({ profile, navItems = [] }) {
  return (
    <footer className="mt-auto border-t border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & short positioning */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-block font-mono text-sm font-semibold tracking-tight text-fg transition-colors hover:text-accent-cyan"
            >
              {profile.brand}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-fg-secondary">
              {profile.shortBio}
            </p>
            <div className="flex flex-col gap-2 pt-1 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex w-fit items-center gap-2 transition-colors hover:text-fg"
              >
                <Mail className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                {profile.email}
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h2 className="mb-3 font-mono text-xs font-medium tracking-wider text-fg-muted uppercase">
              Navigation
            </h2>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-fg-secondary transition-colors hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles & resume slot */}
          <div className="space-y-4 md:col-span-4">
            <h2 className="font-mono text-xs font-medium tracking-wider text-fg-muted uppercase">
              Connect
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {profile.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (${social.handle})`}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-elevated px-3 py-2 text-xs font-medium text-fg-secondary transition-colors hover:border-accent-border hover:text-fg"
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" />}
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>

            {profile.resume?.available && (
              <div className="pt-1">
                <ResumeButton resume={profile.resume} variant="terminal" size="sm" />
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">
            &copy; {profile.copyrightYear} {profile.brand}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with Next.js, React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
