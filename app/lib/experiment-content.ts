import { readFile } from "node:fs/promises";
import { basename, isAbsolute, join, relative, resolve } from "node:path";
import { experimentRecords, type ExperimentRecord } from "@/app/lib/research-content";

export type LoadedExperimentEvidence = {
  record: ExperimentRecord;
  sourceTitle: string;
  sourceFilename: string;
  markdown: string;
};

const evidenceRoot = resolve(process.cwd(), "evidence", "experiments");

export async function getExperimentEvidenceBySlug(
  slug: string,
): Promise<LoadedExperimentEvidence | null> {
  const record = experimentRecords.find((item) => item.slug === slug);

  if (!record) {
    return null;
  }

  const evidencePrefix = "evidence/experiments/";
  const sourceFilename = basename(record.evidencePath);

  // Require a single filename under the approved evidence directory. This
  // keeps registry-controlled reads scoped to evidence/experiments and rejects
  // absolute paths, traversal segments and nested paths.
  if (
    !record.evidencePath.startsWith(evidencePrefix) ||
    record.evidencePath !== `${evidencePrefix}${sourceFilename}` ||
    sourceFilename === "." ||
    sourceFilename === ".."
  ) {
    throw new Error(`Evidence path is outside the approved directory for ${record.id}.`);
  }

  const filePath = join(process.cwd(), "evidence", "experiments", sourceFilename);
  const relativePath = relative(evidenceRoot, filePath);

  if (
    relativePath.startsWith("..") ||
    isAbsolute(relativePath) ||
    relativePath.length === 0
  ) {
    throw new Error(`Evidence path is outside the approved directory for ${record.id}.`);
  }

  let source: string;

  try {
    source = await readFile(filePath, "utf8");
  } catch {
    throw new Error(`Unable to load the canonical evidence record for ${record.id}.`);
  }

  const firstLine = source.split(/\r?\n/, 1)[0];
  if (!firstLine?.startsWith("# ") || !firstLine.includes(record.id)) {
    throw new Error(`The evidence record heading does not match ${record.id}.`);
  }

  const headingLine = `${firstLine}\n`;
  const markdown = source.slice(headingLine.length).trimStart();

  if (!markdown) {
    throw new Error(`The evidence record for ${record.id} is empty.`);
  }

  return {
    record,
    sourceTitle: firstLine.slice(2).trim(),
    sourceFilename: basename(record.evidencePath),
    markdown,
  };
}

export function getExperimentSlugs(): string[] {
  return experimentRecords.map((record) => record.slug);
}
