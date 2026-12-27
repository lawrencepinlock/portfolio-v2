"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { cn } from "@/lib/utils";

/**
 * Interactive category filter for the Projects section.
 * Syncs the selected category with the `?category=` query parameter using
 * history.replaceState so filtered views are shareable without scrolling jumps.
 */
export function ProjectFilter({ projects = [], categories = [] }) {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category") ?? "all";
  const isValidParam = categories.some((cat) => cat.id === initialParam);
  const [activeCategory, setActiveCategory] = useState(
    isValidParam ? initialParam : "all"
  );

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const gridLayoutClass =
    filteredProjects.length === 1
      ? "mx-auto grid w-full max-w-md grid-cols-1 gap-5"
      : filteredProjects.length === 2
        ? "mx-auto grid w-full max-w-3xl gap-5 sm:grid-cols-2"
        : "grid gap-5 lg:grid-cols-3";

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);

    if (typeof window === "undefined") {
      return;
    }

    const url = new URL(window.location.href);
    if (categoryId === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", categoryId);
    }
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap gap-1.5 rounded-lg border border-line bg-surface p-1"
        >
          {categories.map((category) => {
            const count =
              category.id === "all"
                ? projects.length
                : projects.filter((item) => item.category === category.id).length;
            const isSelected = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="projects-grid-panel"
                onClick={() => handleSelectCategory(category.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors",
                  isSelected
                    ? "bg-accent-soft text-accent-cyan ring-1 ring-accent-border"
                    : "text-fg-secondary hover:bg-white/5 hover:text-fg"
                )}
              >
                <span>{category.label}</span>
                <span className="text-[10px] text-fg-muted">{count}</span>
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="font-mono text-xs text-fg-muted"
        >
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
      </div>

      <div
        id="projects-grid-panel"
        role="tabpanel"
        className={gridLayoutClass}
      >
        {filteredProjects.map((project, idx) => (
          <div
            key={`${activeCategory}-${project.slug}`}
            className="animate-filter-in h-full"
            style={{ animationDelay: `${idx * 45}ms` }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
