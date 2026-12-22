import type { Metadata } from "next";
import Link from "next/link";
import { ExperimentCard } from "@/app/components/experiment-card";
import { PageHeading } from "@/app/components/page-heading";
import { SectionHeading } from "@/app/components/section-heading";
import { experimentRecords, systemFoundations } from "@/app/lib/research-content";

export const metadata: Metadata = {
  title: "Explore Research",
  description:
    "Explore ARENA research areas, system foundations and existing experiment evidence records.",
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

      <section className="subsection" aria-labelledby="system-foundations-title">
        <div className="subsection-heading">
          <h2 id="system-foundations-title">System foundations</h2>
          <span>Roadmap context · P1–P7</span>
        </div>
        <div className="system-foundation-grid">
          {systemFoundations.map((area) => (
            <article className="system-foundation-card" key={area.title}>
              <p className="record-milestones">{area.scope}</p>
              <h3>{area.title}</h3>
              <p>{area.note}</p>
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
