import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Image as ImageIcon,
  MapPin,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { GithubIcon } from "@/components/ui/SocialIcons";

/**
 * Reusable case-study layout for /projects/[slug] (Server Component).
 * Clearly separates Overview, Problem, Implementation, Contributions, Learnings,
 * and optional API / visual asset slots without fabricating screenshots or metrics.
 */
export function CaseStudyLayout({ project, prevProject, nextProject }) {
  const study = project.caseStudy;

  return (
    <main id="main-content" className="relative flex-1 bg-canvas">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-dev-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-accent-glow"
      />

      <article className="relative mx-auto max-w-4xl space-y-10 px-6 py-16 sm:px-8 sm:py-20">
        {/* Back link */}
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-fg-secondary transition-colors hover:text-accent-cyan"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Projects
          </Link>
        </div>

        {/* Case study header */}
        <header className="space-y-5 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="api">
              {project.index} / {project.type}
            </Badge>
            {project.locationContext && (
              <Badge variant="default">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {project.locationContext}
              </Badge>
            )}
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">
              {project.title}
            </h1>
            <p className="font-mono text-sm text-accent-cyan sm:text-base">
              {project.subtitle}
            </p>
          </div>

          <p className="max-w-[65ch] text-base leading-relaxed text-fg-secondary">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href={project.repoUrl} external variant="primary" size="md">
              <GithubIcon className="h-4 w-4" />
              View Repository
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/#contact" variant="secondary" size="md">
              Discuss This Project
            </Button>
          </div>
        </header>

        {/* Technologies */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs font-medium tracking-wider text-fg-muted uppercase">
            Technologies &amp; Focus Areas
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag.label}>
                <Badge variant={tag.variant}>{tag.label}</Badge>
              </li>
            ))}
          </ul>
        </section>

        {/* 01 / Overview */}
        {study?.overview && (
          <Card as="section" className="space-y-3 p-6 sm:p-7">
            <h2 className="font-mono text-xs font-medium tracking-wider text-accent-cyan uppercase">
              01 / Overview
            </h2>
            <p className="text-sm leading-relaxed text-fg-secondary sm:text-base">
              {study.overview}
            </p>
          </Card>
        )}

        {/* 02 / Problem */}
        {study?.problem && (
          <Card as="section" className="space-y-3 p-6 sm:p-7">
            <h2 className="font-mono text-xs font-medium tracking-wider text-accent-cyan uppercase">
              02 / Problem Statement
            </h2>
            <p className="text-sm leading-relaxed text-fg-secondary sm:text-base">
              {study.problem}
            </p>
          </Card>
        )}

        {/* Structured data flow */}
        {project.dataFlow?.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-medium tracking-wider text-fg-muted uppercase">
              System Data Flow
            </h2>
            <div className="grid gap-3 md:grid-cols-3">
              {project.dataFlow.map((stage, idx) => (
                <Card key={stage.step} className="relative space-y-2 p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-accent-cyan">
                      {stage.step}
                    </span>
                    {idx < project.dataFlow.length - 1 && (
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 text-fg-muted md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-fg">
                    {stage.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-fg-secondary">
                    {stage.detail}
                  </p>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* 03 / Implementation details */}
        {study?.implementation?.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-mono text-xs font-medium tracking-wider text-accent-cyan uppercase">
              03 / Implementation Details
            </h2>
            <Card className="p-6 sm:p-7">
              <ul className="space-y-3">
                {study.implementation.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-status-ok"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </section>
        )}

        {/* 04 / My contributions & 05 / Key learnings */}
        <div className="grid gap-5 md:grid-cols-2">
          {study?.contributions?.length > 0 && (
            <Card as="section" className="space-y-4 p-6">
              <h2 className="font-mono text-xs font-medium tracking-wider text-accent-cyan uppercase">
                04 / My Contributions
              </h2>
              <ul className="space-y-2.5">
                {study.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {study?.learnings?.length > 0 && (
            <Card as="section" className="space-y-4 p-6">
              <h2 className="font-mono text-xs font-medium tracking-wider text-accent-cyan uppercase">
                05 / Key Learnings
              </h2>
              <ul className="space-y-2.5">
                {study.learnings.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>

        {/* API contract example (when applicable) */}
        {study?.apiExample && (
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-medium tracking-wider text-fg-muted uppercase">
              {study.apiExample.title}
            </h2>
            <Card
              variant="terminal"
              title={`${project.slug}.contract.json`}
              headerRight={
                <Terminal
                  className="ml-auto h-3.5 w-3.5 text-fg-muted"
                  aria-hidden="true"
                />
              }
            >
              <div className="space-y-3 p-5 sm:p-6">
                <p className="font-mono text-xs text-fg-muted">
                  {study.apiExample.note}
                </p>
                <pre className="overflow-x-auto rounded-lg border border-line bg-canvas/70 p-4 font-mono text-xs leading-relaxed text-fg-secondary">
                  <code>{study.apiExample.snippet}</code>
                </pre>
              </div>
            </Card>
          </section>
        )}

        {/* Reusable visual asset slot */}
        {study?.mediaPlaceholder && (
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-medium tracking-wider text-fg-muted uppercase">
              Project Visuals
            </h2>
            <Card className="flex flex-col items-center justify-center gap-2 border-dashed p-8 text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface-elevated text-fg-muted">
                <ImageIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-sm font-medium text-fg">
                {study.mediaPlaceholder.title}
              </p>
              <p className="max-w-md text-xs text-fg-muted">
                {study.mediaPlaceholder.caption}
              </p>
            </Card>
          </section>
        )}

        {/* Previous / Next navigation */}
        <nav
          aria-label="Project pagination"
          className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col gap-1 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent-border"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                Previous Project
              </span>
              <span className="text-sm font-semibold text-fg transition-colors group-hover:text-accent-cyan">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end gap-1 rounded-xl border border-line bg-surface p-5 text-right transition-colors hover:border-accent-border"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
                Next Project
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-fg transition-colors group-hover:text-accent-cyan">
                {nextProject.title}
              </span>
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
