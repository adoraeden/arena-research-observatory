import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { MarkdownDocument } from "@/app/components/markdown-document";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "Explore the ARENA Research Observatory roadmap and distinguish it from ARENA's research-engine roadmap.",
  alternates: { canonical: "/roadmap" },
};

export default function RoadmapPage() {
  const content = readFileSync(
    join(process.cwd(), "ROADMAP.md"),
    "utf8",
  );

  return (
    <div className="page-shell document-page">
      <MarkdownDocument content={content} sourcePath="ROADMAP.md" />
    </div>
  );
}
