import { AboutSection } from "@/components/sections/AboutSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { architectureWorkflows } from "@/data/architecture";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projectCategories, projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

/**
 * Portfolio home page (Server Component).
 * Composes all primary landing sections and passes centralized data as props.
 */
export default function Home() {
  const currentRole = experiences[0] ?? null;

  return (
    <main id="main-content" className="flex-1 bg-canvas">
      <HeroSection
        profile={profile}
        skillCategories={skillCategories}
        experiences={experiences}
        projects={projects}
      />
      <AboutSection profile={profile} currentRole={currentRole} />
      <ArchitectureSection workflows={architectureWorkflows} />
      <SkillsSection categories={skillCategories} />
      <ExperienceSection items={experiences} />
      <ProjectsSection projects={projects} categories={projectCategories} />
      <ContactSection profile={profile} />
    </main>
  );
}
