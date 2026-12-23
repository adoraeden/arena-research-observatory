import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EvidenceMarkdown } from "@/app/components/evidence-markdown";
import { ResearchFigures } from "@/app/components/research-figures";
import { getExperimentEvidenceBySlug, getExperimentSlugs } from "@/app/lib/experiment-content";
import { experimentRecords } from "@/app/lib/research-content";
import { researchAreas } from "@/app/lib/research-areas";

type ExperimentPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getExperimentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ExperimentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const record = experimentRecords.find((item) => item.slug === slug);

  if (!record) {
    return { title: "Experiment record not found" };
  }

  return {
    title: record.title,
    description: record.description,
    alternates: { canonical: "/experiments/" + record.slug },
  };
}

export default async function ExperimentDetailPage({ params }: ExperimentPageProps) {
  const { slug } = await params;
  const evidence = await getExperimentEvidenceBySlug(slug);

  if (!evidence) {
    notFound();
  }

  const { record } = evidence;
  const researchArea = researchAreas.find((area) => area.slug === record.researchAreaSlug);
  if (!researchArea) {
    throw new Error(`Experiment record ${record.id} references unknown research area ${record.researchAreaSlug}.`);
  }
  const relatedRecords = record.relatedRecordSlugs
    .map((relatedSlug) => experimentRecords.find((item) => item.slug === relatedSlug))
    .filter((item) => item !== undefined);

  return (
    <div className="page-shell subpage record-detail-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/experiments">Experiment Archive</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{record.id}</span>
      </nav>

      <header className="record-detail-header">
        <p className="eyebrow">PHASE 8 / CANONICAL EXPERIMENT EVIDENCE</p>
        <p className="record-id detail-record-id">{record.id}</p>
        <h1>{record.title}</h1>
        <p className="record-detail-summary">{record.description}</p>
        <div className="detail-metadata-row">
          <span>{record.milestones}</span>
          <Link href={`/research/${researchArea.slug}`}>
            {researchArea.phase} · {researchArea.title} ↗
          </Link>
          <span>{record.reproducibility}</span>
        </div>
      </header>

      <section className="evidence-qualification" aria-label="Reproducibility qualification">
        <span className="eyebrow">EVIDENCE QUALIFICATION</span>
        <strong>R1 — Configured</strong>
        <p>
          The reproducibility audit records a configured investigation. This
          label does not mean that the complete artifact bundle is verified or
          that an independent rerun has been conducted.
        </p>
      </section>

      <ResearchFigures recordSlug={record.slug} />

      <div className="record-detail-layout">
        <article className="evidence-article" aria-label="Canonical experiment evidence record">
          <div className="evidence-source-label">
            CANONICAL EVIDENCE RECORD <code>{evidence.sourceFilename}</code>
          </div>
          <EvidenceMarkdown source={evidence.markdown} />
        </article>

        <aside className="record-sidebar">
          <div className="record-sidebar-block">
            <p className="eyebrow">RECORD AT A GLANCE</p>
            <dl>
              <div>
                <dt>Record ID</dt>
                <dd>{record.id}</dd>
              </div>
              <div>
                <dt>Milestones</dt>
                <dd>{record.milestones}</dd>
              </div>
              <div>
                <dt>Reproducibility</dt>
                <dd>{record.reproducibility}</dd>
              </div>
              <div>
                <dt>Evidence source</dt>
                <dd>{evidence.sourceFilename}</dd>
              </div>
            </dl>
          </div>

          <div className="record-sidebar-block">
            <p className="eyebrow">RELATED RECORDS</p>
            {relatedRecords.length > 0 ? (
              <ul className="related-record-list">
                {relatedRecords.map((related) => (
                  <li key={related.id}>
                    <Link href={`/experiments/${related.slug}`}>
                      <span>{related.id}</span>
                      <strong>{related.title}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="sidebar-muted">
                No separately linked experiment record is currently registered.
              </p>
            )}
          </div>

          <div className="record-sidebar-block sidebar-note">
            <p className="eyebrow">READING NOTE</p>
            <p>
              The evidence below is rendered from the existing repository
              record. Its contents are not rewritten into a second copy.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
