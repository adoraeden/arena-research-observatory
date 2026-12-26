import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

type MarkdownDocumentProps = {
  content: string;
};

function resolveDocumentLink(href?: string): string {
  if (!href) return "#";

  const evidencePrefix = "../evidence/";
  const publicationPrefix = "../publications/";

  if (href.startsWith(evidencePrefix)) {
    return `https://github.com/adoraeden/arena-research-observatory/blob/main/evidence/${href.slice(evidencePrefix.length)}`;
  }

  if (href.startsWith(publicationPrefix)) {
    return `https://github.com/adoraeden/arena-research-observatory/blob/main/publications/${href.slice(publicationPrefix.length)}`;
  }

  if (href.startsWith("evidence/")) {
    return `https://github.com/adoraeden/arena-research-observatory/blob/main/${href}`;
  }

  if (href === "../ROADMAP.md") return "/roadmap";

  return href;
}

export function MarkdownDocument({ content }: MarkdownDocumentProps) {
  return (
    <article className="markdown-document">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          a({ href, children }) {
            const resolvedHref = resolveDocumentLink(href);
            const external = resolvedHref.startsWith("https://");

            return (
              <a
                href={resolvedHref}
                rel={external ? "noreferrer" : undefined}
                target={external ? "_blank" : undefined}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
