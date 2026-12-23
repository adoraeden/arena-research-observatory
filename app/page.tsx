import type { Metadata } from "next";
import Link from "next/link";
import { ExperimentCard } from "@/app/components/experiment-card";
import { PublicationCard } from "@/app/components/publication-card";
import { SectionHeading } from "@/app/components/section-heading";
import {
  experimentRecords,
  publicationCandidates,
} from "@/app/lib/research-content";

export const metadata: Metadata = {
  title: "ARENA Research Observatory",
  description:
    "A research archive exploring adaptive intelligence, artificial life and learning systems through the ARENA project.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="page-shell home-page">
      <section className="hero-section" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span aria-hidden="true" className="status-dot" />
            ARENA / RESEARCH OBSERVATORY
          </p>
          <h1 id="home-title">
            Studying how agents <em>learn, decide</em> and adapt inside
            artificial-life environments.
          </h1>
          <p className="hero-description">
            An evolving research archive documenting the systems, experiments
            and evidence behind ARENA — with the methods, limitations and open
            questions kept in view.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/research">
              Explore research <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-secondary" href="/experiments">
              Browse experiments
            </Link>
          </div>
          <div className="hero-footnote">
            <span>SIMULATION</span>
            <span className="footnote-divider" />
            <span>LEARNING SYSTEMS</span>
            <span className="footnote-divider" />
            <span>ARTIFICIAL LIFE</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-topline">
            <span>FIELD NOTE / 001</span>
            <span>CONCEPTUAL SCHEMATIC</span>
          </div>
          <svg
            aria-labelledby="hero-diagram-title hero-diagram-description"
            className="orbit-art"
            role="img"
            viewBox="0 0 560 520"
          >
            <title id="hero-diagram-title">Conceptual agent environment diagram</title>
            <desc id="hero-diagram-description">
              An abstract arrangement of connected points and orbital paths,
              used as a visual motif. It is not an experimental result.
            </desc>
            <defs>
              <linearGradient id="orbit-gradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="var(--accent)" />
                <stop offset="1" stopColor="var(--accent-cyan)" />
              </linearGradient>
              <radialGradient id="core-gradient">
                <stop offset="0" stopColor="var(--accent-cyan)" stopOpacity=".9" />
                <stop offset="1" stopColor="var(--accent-cyan)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g className="art-grid-lines">
              {Array.from({ length: 9 }, (_, index) => (
                <line key={`v-${index}`} x1={40 + index * 60} x2={40 + index * 60} y1="18" y2="502" />
              ))}
              {Array.from({ length: 9 }, (_, index) => (
                <line key={`h-${index}`} x1="20" x2="540" y1={20 + index * 60} y2={20 + index * 60} />
              ))}
            </g>
            <g className="art-orbits">
              <ellipse cx="282" cy="258" rx="210" ry="92" transform="rotate(-28 282 258)" />
              <ellipse cx="282" cy="258" rx="160" ry="146" transform="rotate(42 282 258)" />
              <ellipse cx="282" cy="258" rx="222" ry="178" transform="rotate(9 282 258)" />
              <path d="M88 357C166 182 300 89 467 151" />
              <path d="M102 130C218 192 343 315 465 395" />
            </g>
            <circle className="art-core-glow" cx="282" cy="258" r="88" fill="url(#core-gradient)" />
            <g className="art-connections">
              <path d="M112 326L206 177L282 258L397 131L463 292L354 396L206 177" />
              <path d="M112 326L354 396L463 292L397 131" />
              <path d="M206 177L354 396" />
            </g>
            <g className="art-nodes">
              <circle cx="112" cy="326" r="7" />
              <circle cx="206" cy="177" r="9" />
              <circle cx="282" cy="258" r="13" />
              <circle cx="397" cy="131" r="8" />
              <circle cx="463" cy="292" r="6" />
              <circle cx="354" cy="396" r="8" />
            </g>
            <g className="art-labels">
              <text x="78" y="355">ENVIRONMENT</text>
              <text x="179" y="151">AGENT</text>
              <text x="303" y="252">DECISION</text>
              <text x="405" y="111">RESOURCE</text>
              <text x="382" y="425">FEEDBACK</text>
            </g>
          </svg>
          <div className="visual-caption">
            <span>ILLUSTRATIVE SYSTEM MAP</span>
            <span>NOT EXPERIMENTAL DATA</span>
          </div>
        </div>
      </section>

      <div className="archive-meta-strip" aria-label="Archive overview">
        <span><strong>04</strong> experiment evidence records</span>
        <span><strong>03</strong> publication candidates</span>
        <span><strong>00</strong> released publications</span>
      </div>

      <section className="content-section" aria-labelledby="experiments-heading">
        <SectionHeading
          eyebrow="THE EXPERIMENT ARCHIVE / PHASE 08"
          title="Evidence, not just outcomes."
          id="experiments-heading"
          description="Follow the work from a defined question through implementation, experiment records, measured results and the limits of what those results establish."
        />
        <div className="experiment-grid">
          {experimentRecords.map((record, index) => (
            <ExperimentCard index={index} key={record.id} record={record} />
          ))}
        </div>
        <div className="section-end-link">
          <Link className="text-link" href="/experiments">
            Explore the full experiment archive <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="principle-section" aria-labelledby="principle-title">
        <div className="principle-index">01 / RESEARCH PRINCIPLE</div>
        <div className="principle-copy">
          <h2 id="principle-title">
            A result is only as useful as the path back to its evidence.
          </h2>
          <p>
            Each record is designed to make its question, method, source,
            available artifacts, reproducibility level and limitations
            inspectable. Unknown provenance stays unknown; an unfinished
            experiment does not become a discovery because it has a chart.
          </p>
          <Link className="text-link" href="/about">
            How the archive works <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="principle-mark" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="content-section publication-section" aria-labelledby="publications-heading">
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="RESEARCH PUBLICATIONS"
            title="Work in preparation."
            id="publications-heading"
            description="Candidate manuscripts remain distinct from released publications. Their evidence status is shown as recorded."
          />
          <Link className="text-link section-heading-link" href="/publications">
            View publication register <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="publication-grid">
          {publicationCandidates.map((publication) => (
            <PublicationCard key={publication.id} publication={publication} />
          ))}
        </div>
      </section>

      <section className="discovery-section" aria-labelledby="discovery-title">
        <div>
          <p className="eyebrow">DISCOVERIES &amp; EVALUATION</p>
          <h2 id="discovery-title">Keep the open questions visible.</h2>
        </div>
        <div className="discovery-copy">
          <p>
            Standalone finding records have not yet been curated. Rather than
            manufacture a discoveries feed, this section points readers to
            the experiment evidence and its qualifications.
          </p>
          <Link className="button button-secondary" href="/findings">
            About findings and evaluation
          </Link>
        </div>
      </section>
    </div>
  );
}
