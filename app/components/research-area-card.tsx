import Link from "next/link";
import type { ResearchArea } from "@/app/lib/research-areas";

type ResearchAreaCardProps = {
  area: ResearchArea;
};

export function ResearchAreaCard({ area }: ResearchAreaCardProps) {
  return (
    <article className="system-foundation-card research-area-card">
      <Link href={`/research/${area.slug}`}>
        <div className="research-area-card-top">
          <span className="record-milestones">{area.phase} · {area.milestones}</span>
          <span className="research-area-arrow" aria-hidden="true">↗</span>
        </div>
        <h3>{area.title}</h3>
        <p>{area.summary}</p>
        <span className="text-link">Explore research area</span>
      </Link>
    </article>
  );
}
