import Link from "next/link";
import type { ExperimentRecord } from "@/app/lib/research-content";

type ExperimentCardProps = {
  record: ExperimentRecord;
  index?: number;
};

export function ExperimentCard({ record, index }: ExperimentCardProps) {
  return (
    <article className="experiment-card" id={record.slug}>
      <div className="experiment-card-top">
        <span className="record-index">
          {typeof index === "number" ? String(index + 1).padStart(2, "0") : "REC"}
        </span>
        <span className="record-id">{record.id}</span>
      </div>
      <p className="record-milestones">{record.milestones} · PHASE 8</p>
      <h3>
        <Link href={`/experiments/${record.slug}`}>{record.title}</Link>
      </h3>
      <p className="record-description">{record.description}</p>
      <div className="record-card-footer">
        <span className="reproducibility-label">
          <span className="status-dot" aria-hidden="true" />
          {record.reproducibility}
        </span>
        <Link className="text-link" href={`/experiments#${record.slug}`}>
          View record <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
