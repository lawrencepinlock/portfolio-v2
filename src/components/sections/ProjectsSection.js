import { Suspense } from "react";
import { ProjectFilter } from "@/components/interactive/ProjectFilter";
import { RevealOnScroll } from "@/components/interactive/RevealOnScroll";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ProjectsGridFallback({ projects }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}

/**
 * Selected projects section (Server Component).
 * Wraps the URL-synced ProjectFilter inside <Suspense> so the full
 * unfiltered grid stays prerendered in the initial static HTML shell.
 */
export function ProjectsSection({ projects = [], categories = [] }) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-line bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-6 sm:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="05"
            eyebrow="Projects"
            title="Selected Work"
            description="Academic and personal systems spanning backend APIs, real-time IoT ingestion, and responsive web platforms. Filter by focus area or open a case study."
          />
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <Suspense fallback={<ProjectsGridFallback projects={projects} />}>
            <ProjectFilter projects={projects} categories={categories} />
          </Suspense>
        </RevealOnScroll>
      </div>
    </section>
  );
}
