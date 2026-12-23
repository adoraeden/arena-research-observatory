import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/app/components/page-heading";

export const metadata: Metadata = {
  title: "Discoveries & Evaluation",
  description:
    "Explore evidence-backed findings, interpretations, limitations and open questions in ARENA research.",
  alternates: { canonical: "/findings" },
};

export default function FindingsPage() {
  return (
    <div className="page-shell subpage">
      <PageHeading
        eyebrow="DISCOVERIES & EVALUATION"
        title="Claims should lead back to evidence."
        description="This section will curate bounded findings, comparisons and interpretations from the experiment archive. It will include inconclusive and contradictory evidence, not only positive outcomes."
      />

      <section className="empty-state" aria-labelledby="findings-empty-title">
        <span className="empty-state-mark" aria-hidden="true">∴</span>
        <p className="eyebrow">CURATION IN PROGRESS</p>
        <h2 id="findings-empty-title">No standalone finding records yet.</h2>
        <p>
          The current Observatory contains experiment evidence records and
          publication candidates, but no separate finding records have been
          approved for this index. Rather than turn every result paragraph
          into a discovery, the archive keeps the observations with their
          original experiment context until each claim has been explicitly
          curated and linked to its supporting evidence.
        </p>
        <Link className="button button-secondary" href="/experiments">
          Browse experiment evidence <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
