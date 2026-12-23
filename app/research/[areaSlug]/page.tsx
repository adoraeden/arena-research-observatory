import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExperimentCard } from "@/app/components/experiment-card";
import { experimentRecords } from "@/app/lib/research-content";
import { researchAreas } from "@/app/lib/research-areas";

type ResearchAreaPageProps = {
  params: Promise<{ areaSlug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return researchAreas.map((area) => ({ areaSlug: area.slug }));
}

export async function generateMetadata({
  params,
}: ResearchAreaPageProps): Promise<Metadata> {
  const { areaSlug } = await params;
  const area = researchAreas.find((item) => item.slug === areaSlug);

  if (!area) {
    return { title: "Research area not found" };
  }

  return {
    title: area.title,
    description: area.summary,
    alternates: { canonical: "/research/" + area.slug },
  };
}

export default async function ResearchAreaPage({ params }: ResearchAreaPageProps) {
  const { areaSlug } = await params;
  const area = researchAreas.find((item) => item.slug === areaSlug);

  if (!area) {
    notFound();
  }

  const relatedRecords = area.recordSlugs.map((slug) => {
    const record = experimentRecords.find((item) => item.slug === slug);
    if (!record) {
      throw new Error(`Research area ${area.slug} references unknown experiment record ${slug}.`);
    }
    if (record.researchAreaSlug !== area.slug) {
      throw new Error(`Experiment record ${record.id} is linked to ${area.slug} but declares ${record.researchAreaSlug}.`);
    }
    return record;
  });

  const invalidAreaRelationships = experimentRecords.filter((record) => {
    const owningArea = researchAreas.find((item) => item.slug === record.researchAreaSlug);
    return !owningArea || !owningArea.recordSlugs.includes(record.slug);
  });
  if (invalidAreaRelationships.length > 0) {
    throw new Error(
      `Experiment records have missing or inconsistent research-area links: ${invalidAreaRelationships.map((record) => record.id).join(", ")}.`,
    );
  }

  return (
    <div className="page-shell subpage research-area-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/research">Explore Research</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{area.phase}</span>
      </nav>

      <header className="research-area-header">
        <p className="eyebrow">{area.phase} / {area.phaseName.toUpperCase()}</p>
        <p className="record-id detail-record-id">{area.milestones}</p>
        <h1>{area.title}</h1>
        <p className="record-detail-summary">{area.summary}</p>
      </header>

      <section className="research-area-overview" aria-labelledby="area-scope-title">
        <div>
          <p className="eyebrow">SYSTEM / RESEARCH SCOPE</p>
          <h2 id="area-scope-title">What this area covers</h2>
          <p>{area.scope}</p>
        </div>
        <dl>
          <div>
            <dt>Roadmap phase</dt>
            <dd>{area.phase} · {area.phaseName}</dd>
          </div>
          <div>
            <dt>Milestone range</dt>
            <dd>{area.milestones}</dd>
          </div>
          <div>
            <dt>Indexed experiment records</dt>
            <dd>{String(relatedRecords.length).padStart(2, "0")}</dd>
          </div>
        </dl>
      </section>

      <section className="subsection" aria-labelledby="area-evidence-title">
        <div className="subsection-heading">
          <h2 id="area-evidence-title">Experiment evidence</h2>
          <span>{relatedRecords.length} indexed records</span>
        </div>
        {relatedRecords.length > 0 ? (
          <div className="experiment-grid">
            {relatedRecords.map((record, index) => (
              <ExperimentCard key={record.id} record={record} index={index} />
            ))}
          </div>
        ) : (
          <div className="research-area-empty">
            <p className="eyebrow">NO STANDALONE EXPERIMENT RECORD CURATED</p>
            <p>
              {area.evidenceNote}
            </p>
            <Link className="text-link" href="/experiments">
              Browse the current experiment archive <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </section>

      <section className="research-area-context" aria-labelledby="area-context-title">
        <p className="eyebrow">HOW TO INTERPRET THIS PAGE</p>
        <h2 id="area-context-title">System history is not the same as experiment evidence.</h2>
        <p>
          The phase and milestone range describe ARENA&apos;s implementation roadmap.
          They do not, by themselves, establish that a separate experiment was
          conducted, that a result was reproduced or that a publication exists.
          Where experiment records are available, inspect their methods,
          provenance and limitations directly.
        </p>
        <div className="research-area-links">
          <Link className="text-link" href="/research">
            All research areas <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link" href="/about">
            Observatory evidence principles <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
