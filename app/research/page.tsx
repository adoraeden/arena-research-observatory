import type { Metadata } from "next";
import Link from "next/link";
import { ExperimentCard } from "@/app/components/experiment-card";
import { PageHeading } from "@/app/components/page-heading";
import { SectionHeading } from "@/app/components/section-heading";
import { experimentRecords } from "@/app/lib/research-content";
import { plannedRoadmapPhases, researchAreas } from "@/app/lib/research-areas";
import { ResearchAreaCard } from "@/app/components/research-area-card";

export const metadata: Metadata = {
  title: "Explore Research",
  description:
    "Explore ARENA research areas, system foundations and existing experiment evidence records.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <div className="page-shell subpage">
      <PageHeading
        eyebrow="RESEARCH / INDEX"
        title="Explore the research."
        description="Browse the systems and investigations that make up ARENA. The archive distinguishes system implementation history from separately documented experiments and their evidence."
      />

      <section aria-labelledby="research-strands-title">
        <SectionHeading
          eyebrow="CURRENT EXPERIMENT EVIDENCE"
          title="Learning systems."
          id="research-strands-title"
          description="The current experiment collection is concentrated in Phase 8. These four evidence records cover distinct learning approaches and should not be treated as one comparable benchmark."
        />
        <div className="experiment-grid research-record-grid">
          {experimentRecords.map((record, index) => (
            <ExperimentCard index={index} key={record.id} record={record} />
          ))}
        </div>
      </section>

      <section className="subsection" aria-labelledby="research-areas-title">
        <div className="subsection-heading">
          <h2 id="research-areas-title">Research and system areas</h2>
          <span>{String(researchAreas.length).padStart(2, "0")} phase pages</span>
        </div>
        <div className="system-foundation-grid">
          {researchAreas.map((area) => (
            <ResearchAreaCard area={area} key={area.slug} />
          ))}
        </div>
      </section>

      <section
        className="subsection planned-roadmap"
        id="planned-roadmap"
        aria-labelledby="planned-roadmap-title"
      >
        <div className="subsection-heading">
          <h2 id="planned-roadmap-title">Planned roadmap</h2>
          <span>P9–P12 · not yet implemented</span>
        </div>
        <div className="planned-roadmap-grid">
          {plannedRoadmapPhases.map((phase) => (
            <article
              className="planned-roadmap-item"
              id={phase.phase.toLowerCase()}
              key={phase.phase}
            >
              <p className="record-milestones">{phase.phase} / PLANNED</p>
              <h3>{phase.title}</h3>
              <p>{phase.note}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="archive-note">
        <strong>HOW TO READ THIS INDEX</strong>
        <p>
          System foundations describe the capabilities and history of the
          ARENA engine. They are not automatically standalone experiments,
          findings or publications. For detailed methods and measured evidence,
          start with the experiment records above or visit the{" "}
          <Link className="inline-link" href="/experiments">Experiment Archive</Link>.
        </p>
      </aside>
    </div>
  );
}
