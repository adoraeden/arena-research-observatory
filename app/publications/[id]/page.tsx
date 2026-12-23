import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/app/components/page-heading";
import { experimentRecords, publicationCandidates } from "@/app/lib/research-content";
import { researchAreas } from "@/app/lib/research-areas";

type PublicationPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return publicationCandidates.map((publication) => ({ id: publication.id }));
}

export async function generateMetadata({
  params,
}: PublicationPageProps): Promise<Metadata> {
  const { id } = await params;
  const publication = publicationCandidates.find((item) => item.id === id);

  if (!publication) {
    return { title: "Publication candidate not found" };
  }

  return {
    title: publication.title,
    description: publication.qualification,
    alternates: { canonical: "/publications/" + publication.id },
  };
}

export default async function PublicationDetailPage({ params }: PublicationPageProps) {
  const { id } = await params;
  const publication = publicationCandidates.find((item) => item.id === id);

  if (!publication) {
    notFound();
  }

  const relatedExperiments = publication.relatedExperimentSlugs.map((slug) => {
    const record = experimentRecords.find((item) => item.slug === slug);
    if (!record) {
      throw new Error(`Publication candidate ${publication.id} references unknown experiment record ${slug}.`);
    }
    return record;
  });
  const relatedResearchAreas = [...new Set(relatedExperiments.map((record) => record.researchAreaSlug))]
    .map((slug) => {
      const area = researchAreas.find((item) => item.slug === slug);
      if (!area) {
        throw new Error(`Publication candidate ${publication.id} references unknown research area ${slug}.`);
      }
      return area;
    });

  return (
    <div className="page-shell subpage publication-detail-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/publications">Research Publications</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{publication.id}</span>
      </nav>

      <PageHeading
        eyebrow="PUBLICATION REGISTER / CANDIDATE"
        title={publication.title}
        description={publication.qualification}
      />

      <section className="publication-candidate-status" aria-label="Publication status">
        <div>
          <span className="eyebrow">CURRENT STATUS</span>
          <strong>{publication.status}</strong>
        </div>
        <div>
          <span className="eyebrow">REPRODUCIBILITY</span>
          <strong>{publication.reproducibility}</strong>
        </div>
        <div>
          <span className="eyebrow">RELEASE</span>
          <strong>Not published</strong>
        </div>
      </section>

      <div className="publication-detail-grid">
        <article className="publication-candidate-article">
          <p className="eyebrow">CANDIDATE SCOPE</p>
          <h2>{publication.scope}</h2>
          <p>
            This page is a candidate record from the Observatory publication
            register. It is not a full manuscript, preprint or peer-reviewed
            paper. No author list, DOI, journal, external review or release
            date is asserted here.
          </p>

          <div className="candidate-qualification">
            <p className="eyebrow">EVIDENCE QUALIFICATION</p>
            <p>{publication.qualification}</p>
            <p>
              R1 — Configured indicates that the investigation&apos;s configuration
              is documented at the level established by the current audit. It
              does not imply complete artifact verification or independent
              reproduction.
            </p>
          </div>

          <div className="candidate-next-step">
            <p className="eyebrow">RELATED RESEARCH AREAS</p>
            <ul className="publication-related-list">
              {relatedResearchAreas.map((area) => (
                <li key={area.slug}>
                  <Link href={`/research/${area.slug}`}>
                    <span>{area.phase} · {area.milestones}</span>
                    <strong>{area.title}</strong>
                    <span className="text-link">Explore research area <span aria-hidden="true">↗</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="candidate-next-step">
            <p className="eyebrow">RESEARCH RECORDS</p>
            <h2>Evidence linked to this candidate.</h2>
            <p>
              The records below are the current evidence base listed for this
              candidate. Their original methods, results and limitations are
              preserved on their own detail pages.
            </p>
            <ul className="publication-related-list">
              {relatedExperiments.map((record) => (
                <li key={record.id}>
                  <Link href={`/experiments/${record.slug}`}>
                    <span>{record.id} · {record.milestones}</span>
                    <strong>{record.title}</strong>
                    <span className="text-link">Inspect evidence <span aria-hidden="true">↗</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <aside className="publication-detail-sidebar">
          <p className="eyebrow">REGISTER METADATA</p>
          <dl>
            <div>
              <dt>Publication ID</dt>
              <dd>{publication.id}</dd>
            </div>
            <div>
              <dt>Research scope</dt>
              <dd>{publication.scope}</dd>
            </div>
            <div>
              <dt>Register status</dt>
              <dd>{publication.status}</dd>
            </div>
            <div>
              <dt>Release status</dt>
              <dd>Not published</dd>
            </div>
          </dl>
          <p className="sidebar-muted">
            The publication register is the source for this candidate&apos;s current
            status. It will change only through a reviewed content update.
          </p>
        </aside>
      </div>
    </div>
  );
}
