import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/app/components/page-heading";
import {
  filterSearchRecords,
  getSearchFacets,
  searchIndex,
  searchRecords,
  type SearchFilters,
} from "@/app/lib/search-index";

export const metadata: Metadata = {
  title: "Search the Archive",
  description:
    "Search ARENA research areas, experiment evidence records, publication candidates and planned roadmap phases.",
};

type SearchPageProps = {
  searchParams: Promise<{
    q?: string | string[];
    type?: string | string[];
    area?: string | string[];
    method?: string | string[];
    status?: string | string[];
    reproducibility?: string | string[];
  }>;
};

function firstValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}

function validFacet(value: string, options: string[]): string | undefined {
  return options.includes(value) ? value : undefined;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const facets = getSearchFacets();
  const query = firstValue(params.q);
  const requestedFilters = {
    type: firstValue(params.type),
    area: firstValue(params.area),
    method: firstValue(params.method),
    status: firstValue(params.status),
    reproducibility: firstValue(params.reproducibility),
  };
  const filters: SearchFilters = {
    type: validFacet(requestedFilters.type, facets.types),
    area: validFacet(
      requestedFilters.area,
      facets.areas.map((item) => item.value),
    ),
    method: validFacet(requestedFilters.method, facets.methods),
    status: validFacet(requestedFilters.status, facets.statuses),
    reproducibility: validFacet(
      requestedFilters.reproducibility,
      facets.reproducibilities,
    ),
  };
  const rankedRecords = searchRecords(query);
  const results = filterSearchRecords(rankedRecords, filters);
  const hasActiveFilters = Object.values(filters).some(Boolean);

  return (
    <div className="page-shell subpage search-page">
      <PageHeading
        eyebrow="DISCOVERY / ARCHIVE SEARCH"
        title="Find what the archive knows."
        description="Search across research areas, experiment evidence, publication candidates and planned work. Results stay tied to their original record type and evidence status."
      />

      <section className="search-panel" aria-label="Search and filter the archive">
        <form action="/search" method="get" className="search-form">
          <div className="search-query-row">
            <label className="search-query-field">
              <span className="eyebrow">SEARCH TERMS</span>
              <input
                autoComplete="off"
                autoFocus
                name="q"
                placeholder="Try “learning rate”, “teacher demonstrations” or “Q-learning”"
                type="search"
                defaultValue={query}
              />
            </label>
            <button className="button button-primary search-submit" type="submit">
              Search archive <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="search-filters">
            <label>
              <span>Content type</span>
              <select defaultValue={filters.type ?? ""} name="type">
                <option value="">All content types</option>
                {facets.types.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Research area</span>
              <select defaultValue={filters.area ?? ""} name="area">
                <option value="">All phases</option>
                {facets.areas.map((area) => (
                  <option key={area.value} value={area.value}>{area.label}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Method</span>
              <select defaultValue={filters.method ?? ""} name="method">
                <option value="">All methods</option>
                {facets.methods.map((method) => (
                  <option key={method} value={method}>{method}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Record status</span>
              <select defaultValue={filters.status ?? ""} name="status">
                <option value="">All statuses</option>
                {facets.statuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Reproducibility</span>
              <select
                defaultValue={filters.reproducibility ?? ""}
                name="reproducibility"
              >
                <option value="">All levels</option>
                {facets.reproducibilities.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="search-form-footer">
            <p>Combine terms and filters to narrow the archive.</p>
            {query || hasActiveFilters ? (
              <Link className="inline-link" href="/search">Clear search and filters</Link>
            ) : null}
          </div>
        </form>
      </section>

      <section className="search-results-section" aria-labelledby="search-results-heading">
        <div className="search-results-heading">
          <div>
            <p className="eyebrow">ARCHIVE INDEX</p>
            <h2 id="search-results-heading">
              {query || hasActiveFilters ? "Search results" : "Browse the archive"}
            </h2>
          </div>
          <p className="search-result-count">
            <strong>{results.length.toString().padStart(2, "0")}</strong>
            <span>{results.length === 1 ? "matching record" : "matching records"}</span>
          </p>
        </div>

        {results.length > 0 ? (
          <div className="search-results-list">
            {results.map((record) => (
              <article className="search-result" key={record.id}>
                <div className="search-result-topline">
                  <span className="search-result-type">{record.contentType}</span>
                  <span className="record-id">{record.id}</span>
                </div>
                <h3><Link href={record.href}>{record.title}</Link></h3>
                <p className="search-result-summary">{record.summary}</p>
                <div className="search-result-details">
                  {record.phase ? (
                    <Link href={record.phase.href}>
                      {record.phase.code} · {record.phase.title}
                    </Link>
                  ) : null}
                  {record.milestones ? <span>{record.milestones}</span> : null}
                  {record.methods.map((method) => (
                    <span key={method}>{method}</span>
                  ))}
                  {record.status.map((status) => (
                    <span key={status}>{status}</span>
                  ))}
                  {record.reproducibility ? (
                    <span>{record.reproducibility}</span>
                  ) : null}
                  {record.relatedResearchHref && record.relatedResearchLabel ? (
                    <Link href={record.relatedResearchHref}>
                      Related research: {record.relatedResearchLabel}
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="search-empty-state" role="status">
            <p className="eyebrow">NO MATCHES</p>
            <h3>No archive records match this search.</h3>
            <p>
              Try a broader term, remove one of the filters, or search by a
              milestone ID such as M82 or M84–M86.
            </p>
            <Link className="button button-secondary" href="/search">
              Reset search
            </Link>
          </div>
        )}
      </section>

      <aside className="search-scope-note">
        <strong>WHAT IS INDEXED</strong>
        <p>
          Search covers public record identifiers, titles, summaries, curated
          keywords, methods, research areas and status metadata. It does not
          index full evidence documents, local file paths, private artifacts or
          checkpoints. Planned phases are labelled separately; no standalone
          finding records have been curated yet.
        </p>
      </aside>
    </div>
  );
}
