import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const ignoredDirectories = new Set([".git", ".next", "node_modules", "out", "build", "coverage"]);
const markdownFiles = [];

async function collectMarkdown(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        await collectMarkdown(path.join(directory, entry.name));
      }
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      markdownFiles.push(path.join(directory, entry.name));
    }
  }
}

function stripFencedCode(markdown) {
  return markdown.replace(
    /(^|\n)(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\2[ \t]*(?=\n|$)/g,
    "$1",
  );
}

async function exists(candidate) {
  try {
    await stat(candidate);
    return true;
  } catch {
    return false;
  }
}

async function resolveLocalTarget(sourceFile, rawTarget) {
  let decoded;
  try {
    decoded = decodeURIComponent(rawTarget);
  } catch {
    decoded = rawTarget;
  }

  const base = path.resolve(path.dirname(sourceFile), decoded);
  const candidates = [base];

  if (!path.extname(base)) {
    candidates.push(
      `${base}.md`,
      path.join(base, "README.md"),
      path.join(base, "index.md"),
    );
  }

  for (const candidate of candidates) {
    if (await exists(candidate)) return candidate;
  }
  return null;
}

await collectMarkdown(root);
markdownFiles.sort();

const broken = [];
let checkedLinks = 0;
const markdownLink = /!?\[[^\]]*\]\((<[^>]+>|[^)]+)\)/g;

for (const sourceFile of markdownFiles) {
  const markdown = stripFencedCode(await readFile(sourceFile, "utf8"));
  let match;

  while ((match = markdownLink.exec(markdown)) !== null) {
    let destination = match[1].trim();
    if (destination.startsWith("<") && destination.endsWith(">")) {
      destination = destination.slice(1, -1);
    } else {
      destination = destination.split(/\s+/)[0];
    }

    if (
      !destination ||
      /^(https?:|mailto:|tel:|data:)/i.test(destination) ||
      destination.startsWith("#") ||
      destination.startsWith("/")
    ) {
      continue;
    }

    const targetPath = destination.split(/[?#]/, 1)[0];
    if (!targetPath) continue;

    checkedLinks += 1;
    const resolved = await resolveLocalTarget(sourceFile, targetPath);
    if (!resolved) {
      const relativeSource = path.relative(root, sourceFile);
      broken.push({ source: relativeSource, link: destination });
    }
  }
}

if (broken.length > 0) {
  console.error(`Found ${broken.length} broken local Markdown link(s):`);
  for (const item of broken) {
    console.error(`- ${item.source} -> ${item.link}`);
  }
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${markdownFiles.length} Markdown files and ${checkedLinks} local links; no broken paths found.`,
  );
}
