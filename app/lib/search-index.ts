import {
  experimentRecords,
  publicationCandidates,
} from "@/app/lib/research-content";
import {
  plannedRoadmapPhases,
  researchAreas,
} from "@/app/lib/research-areas";

export type SearchContentType =
  | "Research area"
  | "Experiment record"
  | "Publication candidate"
  | "Planned phase";

export type SearchPhase = {
  code: string;
  title: string;
  slug: string;
  href: string;
};

export type SearchRecord = {
  id: string;
  title: string;
  summary: string;
  contentType: SearchContentType;
  href: string;
  tags: string[];
  phase?: SearchPhase;
  milestones?: string;
  methods: string[];
  status: string[];
  reproducibility?: string;
};

const experimentMethods: Record<string, string[]> = {
  "arena-p8-m79-m81": ["Supervised learning"],
  "arena-p8-m82": ["Imitation learning", "Supervised learning"],
  "arena-p8-m83": ["Imitation learning", "Paired simulation evaluation"],
  "arena-p8-m84-m86": ["Tabular reinforcement learning", "Q-learning"],
};

const experimentTags: Record<string, string[]> = {
  "arena-p8-m79-m81": [
    "NumPy",
    "multilayer perceptron",
    "MLP",
    "function approximation",
    "synthetic task",
    "learning rate",
    "gradient descent",
    "seed comparison",
  ],
  "arena-p8-m82": [
    "teacher demonstrations",
    "RuleBasedPolicy",
    "policy network",
    "dataset generation",
    "class imbalance",
    "action classification",
  ],
  "arena-p8-m83": [
    "imitation policy",
    "RuleBasedPolicy",
    "paired scenarios",
    "seed groups",
    "resource collection",
    "agent behaviour",
  ],
  "arena-p8-m84-m86": [
    "Q-table",
    "Q-learning fixed-step",
    "epsilon-greedy",
    "discrete state",
    "reward function",
    "fixed-step simulation",
    "training episodes",
  ],
};

const researchAreaTags: Record<string, string[]> = {
  "p1-simulation-engine": [
    "world model",
    "fixed-step execution",
    "simulation loop",
    "environment",
    "visualisation",
  ],
  "p2-agents-decision-making": [
    "agent",
    "perception",
    "decision",
    "action",
    "policy",
    "autonomous behaviour",
  ],
  "p3-resource-systems": [
    "resource",
    "collection",
    "spawning",
    "regeneration",
    "depletion",
    "competition",
  ],
  "p4-analytics-foundation": [
    "analytics",
    "population metrics",
    "resource statistics",
    "snapshots",
    "measurement",
  ],
  "p5-artificial-life-lifecycle": [
    "artificial life",
    "energy",
    "survival",
    "aging",
    "death",
    "reproduction",
  ],
  "p6-evolutionary-foundations": [
    "evolution",
    "fitness",
    "selection",
    "generations",
    "reproducibility",
    "random seeds",
  ],
  "p7-neuroevolution": [
    "neuroevolution",
    "genome",
    "mutation",
    "inheritance",
    "neural policy",
    "feedforward network",
  ],
  "p8-learning-systems": [
    "neural networks",
    "NumPy",
    "supervised learning",
    "imitation learning",
    "reinforcement learning",
    "Q-learning",
  ],
};

function requiredArea(slug: string) {
  const area = researchAreas.find((item) => item.slug === slug);
  if (!area) {
    throw new Error(`Search index references unknown research area: ${slug}`);
  }
  return area;
}

const areaRecords: SearchRecord[] = researchAreas.map((area) => ({
  id: `ARENA-${area.phase}`,
  title: area.title,
  summary: `${area.summary} ${area.scope}`,
  contentType: "Research area",
  href: `/research/${area.slug}`,
  tags: researchAreaTags[area.slug] ?? [],
  phase: {
    code: area.phase,
    title: area.phaseName,
    slug: area.slug,
    href: `/research/${area.slug}`,
  },
  milestones: area.milestones,
  methods:
    area.phase === "P8"
      ? [
          "Supervised learning",
          "Imitation learning",
          "Tabular reinforcement learning",
          "Q-learning",
        ]
      : [],
  status: ["Current system area"],
}));

const experimentSearchRecords: SearchRecord[] = experimentRecords.map((record) => {
  const area = requiredArea(record.researchAreaSlug);
  return {
    id: record.id,
    title: record.title,
    summary: record.description,
    contentType: "Experiment record",
    href: `/experiments/${record.slug}`,
    tags: experimentTags[record.slug] ?? [],
    phase: {
      code: area.phase,
      title: area.phaseName,
      slug: area.slug,
      href: `/research/${area.slug}`,
    },
    milestones: record.milestones,
    methods: experimentMethods[record.slug] ?? [],
    status: ["Unpublished evidence"],
    reproducibility: record.reproducibility,
  };
});

const publicationSearchRecords: SearchRecord[] = publicationCandidates.map((publication) => {
  const relatedExperiments = publication.relatedExperimentSlugs.map((slug) => {
    const record = experimentRecords.find((item) => item.slug === slug);
    if (!record) {
      throw new Error(
        `Search index publication ${publication.id} references unknown experiment ${slug}`,
      );
    }
    return record;
  });
  const areas = [
    ...new Map(
      relatedExperiments.map((record) => {
        const area = requiredArea(record.researchAreaSlug);
        return [area.slug, area] as const;
      }),
    ).values(),
  ];
  const methods = [
    ...new Set(
      relatedExperiments.flatMap((record) => experimentMethods[record.slug] ?? []),
    ),
  ];
  const area = areas.length === 1 ? areas[0] : undefined;

  return {
    id: publication.id,
    title: publication.title,
    summary: `${publication.scope}. ${publication.qualification}`,
    contentType: "Publication candidate",
    href: `/publications/${publication.id}`,
    tags: ["publication candidate", "research manuscript", ...methods],
    ...(area
      ? {
          phase: {
            code: area.phase,
            title: area.phaseName,
            slug: area.slug,
            href: `/research/${area.slug}`,
          },
        }
      : {}),
    methods,
    status: [publication.status, "Not published"],
    reproducibility: publication.reproducibility,
  };
});

const plannedPhaseRecords: SearchRecord[] = plannedRoadmapPhases.map((phase) => ({
  id: `ARENA-${phase.phase}`,
  title: phase.title,
  summary: phase.note,
  contentType: "Planned phase",
  href: `/research#${phase.phase.toLowerCase()}`,
  tags: ["planned roadmap", "future research"],
  phase: {
    code: phase.phase,
    title: phase.title,
    slug: phase.phase.toLowerCase(),
    href: `/research#${phase.phase.toLowerCase()}`,
  },
  methods: [],
  status: ["Planned"],
}));

// This compact index is assembled from the source-controlled metadata
// registries during the Next.js build. Only explicitly selected public fields
// enter the index; evidence paths and Markdown bodies are never imported.
export const searchIndex: SearchRecord[] = [
  ...areaRecords,
  ...experimentSearchRecords,
  ...publicationSearchRecords,
  ...plannedPhaseRecords,
];

export const searchContentTypes: SearchContentType[] = [
  "Research area",
  "Experiment record",
  "Publication candidate",
  "Planned phase",
];

function validateSearchIndex(records: SearchRecord[]): void {
  const ids = new Set<string>();
  for (const record of records) {
    if (ids.has(record.id)) {
      throw new Error(`Duplicate search record ID: ${record.id}`);
    }
    ids.add(record.id);

    if (!record.href.startsWith("/") || record.href.startsWith("//")) {
      throw new Error(`Search record ${record.id} has an invalid local route.`);
    }
    if (
      /(?:^|\/)(?:evidence|checkpoints|results)(?:\/|$)|\.npz\b/i.test(
        [record.href, record.summary, ...record.tags].join(" "),
      )
    ) {
      throw new Error(`Search record ${record.id} contains a restricted path or artifact reference.`);
    }
    if (record.contentType === "Planned phase" && !record.status.includes("Planned")) {
      throw new Error(`Planned phase ${record.id} must retain its Planned status.`);
    }
    if (
      record.contentType === "Publication candidate" &&
      !record.status.includes("Not published")
    ) {
      throw new Error(`Publication candidate ${record.id} must remain labelled Not published.`);
    }
  }
}

validateSearchIndex(searchIndex);

export type SearchFilters = {
  type?: string;
  area?: string;
  method?: string;
  status?: string;
  reproducibility?: string;
};

export type SearchFacets = {
  types: string[];
  areas: Array<{ value: string; label: string }>;
  methods: string[];
  statuses: string[];
  reproducibilities: string[];
};

export function getSearchFacets(records: SearchRecord[] = searchIndex): SearchFacets {
  const areas = new Map<string, string>();
  const methods = new Set<string>();
  const statuses = new Set<string>();
  const reproducibilities = new Set<string>();

  for (const record of records) {
    if (record.phase) {
      areas.set(record.phase.slug, `${record.phase.code} · ${record.phase.title}`);
    }
    record.methods.forEach((method) => methods.add(method));
    record.status.forEach((status) => statuses.add(status));
    if (record.reproducibility) {
      reproducibilities.add(record.reproducibility);
    }
  }

  const sort = (values: string[]) => values.sort((a, b) => a.localeCompare(b, "en"));

  return {
    types: searchContentTypes,
    areas: [...areas.entries()]
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label, "en")),
    methods: sort([...methods]),
    statuses: sort([...statuses]),
    reproducibilities: sort([...reproducibilities]),
  };
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getRecordFields(record: SearchRecord) {
  return {
    id: normalizeSearchText(record.id),
    title: normalizeSearchText(record.title),
    summary: normalizeSearchText(record.summary),
    tags: normalizeSearchText(record.tags.join(" ")),
    methods: normalizeSearchText(record.methods.join(" ")),
    phase: normalizeSearchText(
      [record.phase?.code, record.phase?.title, record.milestones].filter(Boolean).join(" "),
    ),
    status: normalizeSearchText(record.status.join(" ")),
    type: normalizeSearchText(record.contentType),
  };
}

function scoreRecord(record: SearchRecord, query: string): number {
  const tokens = query.split(" ").filter(Boolean);
  if (tokens.length === 0) return 0;

  const fields = getRecordFields(record);
  const weightedFields: Array<[string, number]> = [
    [fields.id, 80],
    [fields.title, 35],
    [fields.methods, 24],
    [fields.tags, 20],
    [fields.phase, 18],
    [fields.summary, 8],
    [fields.status, 5],
    [fields.type, 3],
  ];

  let score = 0;
  for (const token of tokens) {
    const matches = weightedFields.filter(([value]) => value.includes(token));
    if (matches.length === 0) return 0;
    score += Math.max(...matches.map(([, weight]) => weight));
  }

  if (fields.id === query) score += 220;
  else if (fields.id.includes(query)) score += 110;
  if (fields.title === query) score += 180;
  else if (fields.title.includes(query)) score += 90;
  if (fields.methods.includes(query)) score += 45;
  // A complete curated phrase is a stronger relevance signal than separate
  // token matches scattered across unrelated fields such as a candidate title.
  if (fields.tags.includes(query)) score += 80;

  return score;
}

export function searchRecords(
  query: string,
  records: SearchRecord[] = searchIndex,
): SearchRecord[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [...records];

  return records
    .map((record) => ({ record, score: scoreRecord(record, normalizedQuery) }))
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.record.title.localeCompare(b.record.title, "en") ||
        a.record.id.localeCompare(b.record.id, "en"),
    )
    .map((item) => item.record);
}

export function filterSearchRecords(
  records: SearchRecord[],
  filters: SearchFilters,
): SearchRecord[] {
  return records.filter((record) => {
    if (filters.type && record.contentType !== filters.type) return false;
    if (filters.area && record.phase?.slug !== filters.area) return false;
    if (filters.method && !record.methods.includes(filters.method)) return false;
    if (filters.status && !record.status.includes(filters.status)) return false;
    if (
      filters.reproducibility &&
      record.reproducibility !== filters.reproducibility
    ) {
      return false;
    }
    return true;
  });
}


function validateRepresentativeSearchQueries(): void {
  const expectedLeaders = [
    ["learning rate", "ARENA-P8-M79-M81"],
    ["teacher demonstrations", "ARENA-P8-M82"],
    ["imitation policy simulation", "ARENA-P8-M83"],
    ["Q-learning fixed-step", "ARENA-P8-M84-M86"],
    ["P6 selection generations", "ARENA-P6"],
    ["genome mutation inheritance", "ARENA-P7"],
    ["swarm intelligence", "ARENA-P10"],
    ["M84-M86", "ARENA-P8-M84-M86"],
  ] as const;

  for (const [query, expectedId] of expectedLeaders) {
    const actualId = searchRecords(query)[0]?.id;
    if (actualId !== expectedId) {
      throw new Error(
        `Search quality check failed for "${query}": expected ${expectedId}, received ${actualId ?? "no result"}.`,
      );
    }
  }

  if (searchRecords("published paper DOI").length !== 0) {
    throw new Error("Search quality check failed: unpublished candidates must not appear as published DOI records.");
  }

  const phaseEightExperiments = filterSearchRecords(searchIndex, {
    type: "Experiment record",
    area: "p8-learning-systems",
    reproducibility: "R1 — Configured",
  });
  if (phaseEightExperiments.length !== 4) {
    throw new Error(
      `Search facet check failed: expected four R1 Phase 8 experiment records, received ${phaseEightExperiments.length}.`,
    );
  }

  const plannedPhases = filterSearchRecords(searchIndex, {
    type: "Planned phase",
  });
  if (
    plannedPhases.length !== 4 ||
    plannedPhases.some((record) => !record.status.includes("Planned"))
  ) {
    throw new Error("Search facet check failed: planned roadmap phases must remain separate and labelled Planned.");
  }

  const unpublishedCandidates = filterSearchRecords(searchIndex, {
    type: "Publication candidate",
    status: "Not published",
  });
  if (unpublishedCandidates.length !== 3) {
    throw new Error(
      `Search facet check failed: expected three unpublished candidates, received ${unpublishedCandidates.length}.`,
    );
  }
}

validateRepresentativeSearchQueries();
