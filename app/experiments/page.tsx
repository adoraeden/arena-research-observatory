import type { Metadata } from "next";
import { ExperimentCard } from "@/app/components/experiment-card";
import { PageHeading } from "@/app/components/page-heading";
import { experimentRecords } from "@/app/lib/research-content";

export const metadata: Metadata = {
  title: "Experiment Archive",
  description:
    "Browse ARENA experiment evidence records, methods, results and reproducibility qualifications.",
  alternates: { canonical: "/experiments" },
};

export default function ExperimentsPage() {
  return (
    <div className="page-shell subpage">
      <PageHeading
        eyebrow="EXPERIMENT ARCHIVE / PHASE 08"
        title="Experiments, with their context."
        description="Each record connects an investigation to its methods, available results and evidence limitations. Reproducibility labels reflect the current conservative audit, not a promise of independent rerunning."
      />

      <div className="archive-note archive-note-top">
        <strong>REPRODUCIBILITY</strong>
        <p>
          All four current Phase 8 investigation groups are assessed at{" "}
          <strong>R1 — Configured</strong>. This means configuration is
          documented at the level established by the audit; it does not mean
          the experiment has been independently rerun or that a complete
          artifact bundle has been verified.
        </p>
      </div>

      <section className="subsection" aria-label="Phase 8 experiment records">
        <div className="subsection-heading">
          <h2>Phase 8 / Learning systems</h2>
          <span>{String(experimentRecords.length).padStart(2, "0")} evidence records</span>
        </div>
        <div className="experiment-grid">
          {experimentRecords.map((record, index) => (
            <ExperimentCard index={index} key={record.id} record={record} />
          ))}
        </div>
      </section>

      <aside className="archive-note">
        <strong>RECORD VS RUN</strong>
        <p>
          An experiment record describes an investigation. A run is one
          particular execution with its own source state, command, environment,
          configuration, seeds and outputs. A separate run page will only be
          added when a distinct run record and evidence actually exist.
        </p>
      </aside>
    </div>
  );
}
