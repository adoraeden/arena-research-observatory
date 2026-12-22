export type ResearchArea = {
  slug: string;
  phase: string;
  phaseName: string;
  milestones: string;
  title: string;
  summary: string;
  scope: string;
  evidenceNote: string;
  recordSlugs: string[];
};

export const researchAreas: ResearchArea[] = [
  {
    slug: "p1-simulation-engine",
    phase: "P1",
    phaseName: "Simulation Engine",
    milestones: "M01–M20",
    title: "Simulation and world foundations",
    summary:
      "The environment, world model and fixed-step simulation foundations in which ARENA agents operate.",
    scope:
      "Vector foundations, world and simulation-engine structure, fixed-step execution, application integration and visualisation.",
    evidenceNote:
      "The Observatory inventory maps the simulation and world implementation and its test families. It does not currently curate a standalone P1 experiment record; source or test presence is not presented as a measured research result.",
    recordSlugs: [],
  },
  {
    slug: "p2-agents-decision-making",
    phase: "P2",
    phaseName: "Agents & Decision-Making",
    milestones: "M21–M30",
    title: "Agents, perception and decision-making",
    summary:
      "How agents represent their state, perceive nearby conditions, select actions and express autonomous behaviour.",
    scope:
      "Agent state, perception, decisions, actions, policies and integration with the simulation loop.",
    evidenceNote:
      "The current inventory identifies agent and policy modules with related tests. No standalone P2 experiment record is currently curated in the Observatory.",
    recordSlugs: [],
  },
  {
    slug: "p3-resource-systems",
    phase: "P3",
    phaseName: "Resource Systems",
    milestones: "M31–M40",
    title: "Resources and environmental dynamics",
    summary:
      "The resource layer that shapes agent opportunities and competition inside the simulated world.",
    scope:
      "Resource representation, placement, spawning, collection, regeneration, depletion and recovery.",
    evidenceNote:
      "Resource implementation and test families are mapped in the repository inventory. Those implementation records are system context, not a separately evaluated P3 experiment.",
    recordSlugs: [],
  },
  {
    slug: "p4-analytics-foundation",
    phase: "P4",
    phaseName: "Analytics Foundation",
    milestones: "M41–M43",
    title: "Population and resource analytics",
    summary:
      "The measurement foundations used to describe populations, resources and changing simulation conditions.",
    scope:
      "Population measurements, resource statistics, snapshots and environmental analytics.",
    evidenceNote:
      "The source map identifies analytics modules and related tests. Metric definitions and their interpretation must be inspected in their owning records; this page does not claim a standalone P4 experiment.",
    recordSlugs: [],
  },
  {
    slug: "p5-artificial-life-lifecycle",
    phase: "P5",
    phaseName: "Artificial-Life Lifecycle",
    milestones: "M44–M50",
    title: "Survival and artificial-life lifecycle",
    summary:
      "The lifecycle mechanics that govern energy, aging, survival, death, population updates and reproduction.",
    scope:
      "Energy-limited survival, energy accounting, aging and lifespan, death, population updates, reproduction and lifecycle integration.",
    evidenceNote:
      "Lifecycle and reproduction implementation/test paths are mapped in the inventory. The Observatory does not currently list a standalone P5 experiment record.",
    recordSlugs: [],
  },
  {
    slug: "p6-evolutionary-foundations",
    phase: "P6",
    phaseName: "Evolutionary Foundations",
    milestones: "M51–M57",
    title: "Fitness, selection and generations",
    summary:
      "The evolutionary foundations for evaluating agents and changing populations across generations.",
    scope:
      "Fitness measurement, selection methods, reproduction across generations, generation statistics, seeded experiments and selection-strategy comparisons.",
    evidenceNote:
      "The current system inventory identifies the evolution modules, selection-comparison experiment path and tests. This page describes the roadmap/system domain; it is not a substitute for a separately curated experiment evidence record.",
    recordSlugs: [],
  },
  {
    slug: "p7-neuroevolution",
    phase: "P7",
    phaseName: "Neuroevolution",
    milestones: "M58–M67",
    title: "Genomes and neuroevolution",
    summary:
      "The evolutionary representation and modification of neural decision policies for adaptive agents.",
    scope:
      "Feedforward network foundations, genome encoding, mutation, neural policies, inheritance and agent-approach comparisons.",
    evidenceNote:
      "Network, genome, mutation and policy source/test families are mapped in the repository inventory. No standalone P7 experiment record is currently curated here.",
    recordSlugs: [],
  },
  {
    slug: "p8-learning-systems",
    phase: "P8",
    phaseName: "Neural Networks & Learning Systems",
    milestones: "M68–M86",
    title: "Neural networks and learning systems",
    summary:
      "Supervised numerical learning, imitation learning and tabular reinforcement learning—three distinct investigation strands with their own methods and evidence limits.",
    scope:
      "NumPy supervised function approximation (M79–M81), teacher-demonstration and policy learning (M82–M83), and tabular Q-learning in fixed-step simulation (M84–M86).",
    evidenceNote:
      "Four Phase 8 evidence records are currently indexed. They are conservatively assessed at R1 — Configured; the records retain their individual provenance, evaluation and generalisation limitations.",
    recordSlugs: [
      "arena-p8-m79-m81",
      "arena-p8-m82",
      "arena-p8-m83",
      "arena-p8-m84-m86",
    ],
  },
];

export const plannedRoadmapPhases = [
  {
    phase: "P9",
    title: "Multi-Agent Intelligence",
    note: "Planned roadmap phase; no implementation is claimed in the current inventory.",
  },
  {
    phase: "P10",
    title: "Swarm Intelligence",
    note: "Planned roadmap phase; no implementation is claimed in the current inventory.",
  },
  {
    phase: "P11",
    title: "Advanced Artificial-Life Environments",
    note: "Planned roadmap phase; no implementation is claimed in the current inventory.",
  },
  {
    phase: "P12",
    title: "Research & Experimentation Platform",
    note: "Planned ARENA roadmap phase; distinct from this Research Observatory application.",
  },
];
