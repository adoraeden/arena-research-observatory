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

function headingAnchors(markdown) {
  const anchors = new Set();
  const counts = new Map();
  const headingPattern = /^ {0,3}#{1,6}\\s+(.+?)\\s*#*\\s*$/gm;
  let match;

  while ((match = headingPattern.exec(markdown)) !== null) {
    const title = match[1]
      .replace(/<[^>]*>/g, "")
      .replace(/\\[([^\\]]+)\\]\\([^)]+\\)/g, "$1")
      .replace(/[`*_~]/g, "")
      .toLowerCase()
      .replace(/[^\\p{L}\\p{N}\\s_-]/gu, "")
      .trim()
      .replace(/\\s+/g, "-");

    const count = counts.get(title) ?? 0;
    counts.set(title, count + 1);
    anchors.add(count === 0 ? title : title + "-" + count);
  }

  for (const id of markdown.matchAll(/\\bid=[\"']([^\"']+)[\"']/g)) {
    anchors.add(id[1]);
  }

  return anchors;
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
      destination.startsWith("/")
    ) {
      continue;
    }

    const hashIndex = destination.indexOf("#");
    const targetPath = (hashIndex === -1 ? destination : destination.slice(0, hashIndex))
      .split("?", 1)[0];
    const fragment = hashIndex === -1 ? "" : destination.slice(hashIndex + 1).split("?")[0];

    checkedLinks += 1;
    const resolved = targetPath
      ? await resolveLocalTarget(sourceFile, targetPath)
      : sourceFile;

    if (!resolved) {
      const relativeSource = path.relative(root, sourceFile);
      broken.push({ source: relativeSource, link: destination });
      continue;
    }

    if (fragment && resolved.toLowerCase().endsWith(".md")) {
      const targetMarkdown = stripFencedCode(await readFile(resolved, "utf8"));
      const anchors = headingAnchors(targetMarkdown);
      let decodedFragment = fragment;
      try {
        decodedFragment = decodeURIComponent(fragment);
      } catch {
        // Keep the literal fragment when it is not valid URI encoding.
      }

      if (!anchors.has(decodedFragment)) {
        const relativeSource = path.relative(root, sourceFile);
        const relativeTarget = path.relative(root, resolved);
        broken.push({
          source: relativeSource,
          link: destination,
          detail: "heading anchor not found in " + relativeTarget,
        });
      }
    }
  }
}

if (broken.length > 0) {
  console.error(`Found ${broken.length} broken local Markdown link(s):`);
  for (const item of broken) {
    console.error("- " + item.source + " -> " + item.link + (item.detail ? " (" + item.detail + ")" : ""));
  }
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${markdownFiles.length} Markdown files and ${checkedLinks} local links; no broken paths found.`,
  );
}
