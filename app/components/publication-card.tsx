import type { PublicationCandidate } from "@/app/lib/research-content";

type PublicationCardProps = {
  publication: PublicationCandidate;
};

export function PublicationCard({ publication }: PublicationCardProps) {
  return (
    <article className="publication-card" id={publication.id}>
      <div className="publication-card-top">
        <span className="record-id">{publication.id}</span>
        <span className="reproducibility-label">{publication.reproducibility}</span>
      </div>
      <h3>{publication.title}</h3>
      <p className="publication-scope">{publication.scope}</p>
      <p className="record-description">{publication.qualification}</p>
      <div className="publication-card-footer">
        <span className="publication-status">{publication.status}</span>
        <span className="publication-release">Not published</span>
      </div>
    </article>
  );
}
