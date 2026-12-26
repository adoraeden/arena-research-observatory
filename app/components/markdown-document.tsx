import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

type MarkdownDocumentProps = {
  content: string;
  sourcePath: string;
};

function resolveRepositoryPath(sourcePath: string, href: string): string {
  const pathPart = href.split(/[?#]/, 1)[0];
  const segments = [...sourcePath.split("/").slice(0, -1), ...pathPart.split("/")];

  const resolved: string[] = [];
  for (const segment of segments) {
    if (!segment || segment === ".") continue;
    if (segment === "..") resolved.pop();
    else resolved.push(segment);
  }
  return resolved.join("/");
}

function resolveDocumentLink(href: string | undefined, sourcePath: string): string {
  if (!href) return "#";
  if (/^(https?:|mailto:|tel:|#|\/)/i.test(href)) return href;

  const repositoryPath = resolveRepositoryPath(sourcePath, href);
  const fragment = href.includes("#") ? `#${href.split("#").slice(1).join("#")}` : "";
  const query = href.includes("?") ? `?${href.split("?").slice(1).join("?").split("#")[0]}` : "";

  if (repositoryPath === "ROADMAP.md") return `/roadmap${fragment}`;

  return `https://github.com/adoraeden/arena-research-observatory/blob/main/${repositoryPath}${query}${fragment}`;
}

export function MarkdownDocument({ content, sourcePath }: MarkdownDocumentProps) {
  return (
    <article className="markdown-document">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          a({ href, children }) {
            const resolvedHref = resolveDocumentLink(href, sourcePath);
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
