import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="footer-brand" href="/">
            ARENA <span>RESEARCH OBSERVATORY</span>
          </Link>
          <p>
            A research archive for experiments in adaptive intelligence,
            artificial life and learning systems.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/research">Research</Link>
          <Link href="/experiments">Experiments</Link>
          <Link href="/publications">Publications</Link>
          <Link href="/history">Research history</Link>
          <Link href="/mathematics">Mathematics</Link>
          <Link href="/roadmap">Roadmap</Link>
          <Link href="/about">Research principles</Link>
        </div>
        <div className="footer-note">
          <span>METHOD · EVIDENCE · INTERPRETATION</span>
          <span>ARENA RESEARCH OBSERVATORY</span>
        </div>
      </div>
    </footer>
  );
}
