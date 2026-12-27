import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { GithubIcon } from "@/components/ui/SocialIcons";

/**
 * Reusable project card (Server-compatible).
 * Used by both the static Suspense fallback and the interactive ProjectFilter.
 */
export function ProjectCard({ project }) {
  const detailHref = `/projects/${project.slug}`;

  return (
    <Card
      as="article"
      interactive
      className="flex h-full flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-line bg-surface-elevated/60 px-5 py-3">
        <span className="font-mono text-xs font-semibold text-accent-cyan">
          {project.index}
        </span>
        <span className="font-mono text-[11px] tracking-wide text-fg-muted uppercase">
          {project.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-fg">
            <Link
              href={detailHref}
              className="transition-colors hover:text-accent-cyan"
            >
              {project.title}
            </Link>
          </h3>
          <p className="font-mono text-xs text-accent-cyan">
            {project.subtitle}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-fg-secondary">
          {project.summary}
        </p>

        <ul className="space-y-1.5 text-xs leading-relaxed text-fg-muted">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <li key={tag.label}>
              <Badge variant={tag.variant}>{tag.label}</Badge>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-2 border-t border-line p-4">
        <Button href={detailHref} variant="primary" size="sm" className="flex-1">
          <span>Case Study</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
        <Button
          href={project.repoUrl}
          external
          variant="secondary"
          size="sm"
          aria-label={`View ${project.title} on GitHub`}
          title="View on GitHub"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </Card>
  );
}
