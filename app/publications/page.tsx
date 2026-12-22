import type { Metadata } from "next";
import { PageHeading } from "@/app/components/page-heading";
import { PublicationCard } from "@/app/components/publication-card";
import { publicationCandidates } from "@/app/lib/research-content";

export const metadata: Metadata = {
  title: "Research Publications",
  description:
    "Browse ARENA research publication candidates and their current evidence and release status.",
};

export default function PublicationsPage() {
  return (
    <div className="page-shell subpage">
      <PageHeading
        eyebrow="PUBLICATIONS / REGISTER"
        title="Research, in preparation."
        description="This register separates potential manuscripts from actual releases. Candidate status, reproducibility and release status are independent: a draftable manuscript is not a published paper."
      />

      <div className="archive-note archive-note-top">
        <strong>RELEASE STATUS</strong>
        <p>
          No entry in the current publication register is marked Published.
          All three candidates remain at R1 — Configured in the reproducibility
          audit. No DOI, external review or public release is implied.
        </p>
      </div>

      <section className="subsection" aria-label="Publication candidates">
        <div className="subsection-heading">
          <h2>Publication candidates</h2>
          <span>{String(publicationCandidates.length).padStart(2, "0")} records</span>
        </div>
        <div className="publication-list">
          {publicationCandidates.map((publication) => (
            <PublicationCard
              fullWidth
              key={publication.id}
              publication={publication}
            />
          ))}
        </div>
      </section>

      <aside className="archive-note">
        <strong>PUBLICATION POLICY</strong>
        <p>
          A manuscript may be labelled Published only after a stable release
          exists and the register records its location, release type, date and
          version. Read the{" "}
          <a
            className="inline-link"
            href="https://github.com/adoraeden/arena-research-observatory/blob/main/publications/standards.md"
            rel="noreferrer"
            target="_blank"
          >
            publication standards
          </a>{" "}
          for the evidence and review requirements.
        </p>
      </aside>
    </div>
  );
}
