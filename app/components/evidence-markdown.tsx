import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { experimentRecords } from "@/app/lib/research-content";

type EvidenceMarkdownProps = {
  source: string;
};

const components: Components = {
  a({ href, children }) {
    if (!href) {
      return <span>{children}</span>;
    }

    if (href.startsWith("#")) {
      return <a href={href}>{children}</a>;
    }

    if (href.startsWith("https://") || href.startsWith("http://")) {
      return (
        <a href={href} rel="noreferrer noopener" target="_blank">
          {children}
        </a>
      );
    }

    const filename = href.split(/[/?#]/).pop()?.replace(/\.md$/i, "");
    const linkedRecord = experimentRecords.find(
      (record) => record.id === filename,
    );

    if (linkedRecord) {
      return <Link href={`/experiments/${linkedRecord.slug}`}>{children}</Link>;
    }

    // Source documents not yet represented by a public page remain visible
    // as references, but are not turned into broken private-repository URLs.
    return (
      <span
        className="unpublished-source-reference"
        title="This source document is referenced by the evidence record but is not a separate Observatory page."
      >
        {children}
      </span>
    );
  },
  table({ children }) {
    return (
      <div className="markdown-table-scroll" role="region" aria-label="Evidence table" tabIndex={0}>
        <table>{children}</table>
      </div>
    );
  },
};

export function EvidenceMarkdown({ source }: EvidenceMarkdownProps) {
  return (
    <div className="evidence-prose">
      <ReactMarkdown components={components} remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}>
        {source}
      </ReactMarkdown>
    </div>
  );
}
