import { ArchitectureExplorer } from "@/components/interactive/ArchitectureExplorer";
import { RevealOnScroll } from "@/components/interactive/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Conceptual System Architecture section (Server Component wrapper).
 * Passes anonymized, non-proprietary reference workflow data to the
 * ArchitectureExplorer Client Component.
 */
export function ArchitectureSection({ workflows }) {
  return (
    <section
      id="architecture"
      className="scroll-mt-20 border-b border-line bg-surface/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-6 sm:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="02"
            eyebrow="Architecture"
            title="How I structure backend workflows"
            description="Select a workflow and inspect each boundary to see typical REST, gRPC, and integration responsibilities. These diagrams are conceptual and anonymized."
          />
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <ArchitectureExplorer workflows={workflows} />
        </RevealOnScroll>
      </div>
    </section>
  );
}
