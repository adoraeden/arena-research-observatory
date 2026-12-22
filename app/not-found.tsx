import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-shell subpage">
      <section className="empty-state" aria-labelledby="not-found-title">
        <p className="eyebrow">404 / RECORD NOT FOUND</p>
        <h1 id="not-found-title">This page is not in the archive.</h1>
        <p>
          The address may have changed, or the record may not have been
          published. Return to the Observatory homepage or explore the current
          research records.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/">Return home</Link>
          <Link className="button button-secondary" href="/experiments">Browse experiments</Link>
        </div>
      </section>
    </div>
  );
}
