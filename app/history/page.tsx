import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { MarkdownDocument } from "@/app/components/markdown-document";

export const metadata: Metadata = {
  title: "Research History",
  description:
    "Follow ARENA's development from its simulation foundations through artificial life, evolution and learning systems.",
  alternates: { canonical: "/history" },
};

export default function ResearchHistoryPage() {
  const content = readFileSync(
    join(process.cwd(), "research", "history", "research-history.md"),
    "utf8",
  );

  return (
    <div className="page-shell document-page">
      <MarkdownDocument content={content} sourcePath="research/history/research-history.md" />
    </div>
  );
}
