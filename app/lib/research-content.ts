export type ExperimentRecord = {
  id: string;
  slug: string;
  title: string;
  milestones: string;
  description: string;
  reproducibility: "R1 — Configured";
  evidencePath: string;
  researchAreaSlug: string;
  relatedRecordSlugs: string[];
};

export const experimentRecords: ExperimentRecord[] = [
  {
    id: "ARENA-P8-M79-M81",
    slug: "arena-p8-m79-m81",
    title: "Supervised Learning Curves and Learning-Rate Studies",
    milestones: "M79–M81",
    description:
      "A controlled 2–16–1 NumPy network study on a synthetic nested-tanh function, covering learning curves, a one-seed learning-rate comparison and a five-seed comparison.",
    reproducibility: "R1 — Configured",
    evidencePath: "evidence/experiments/ARENA-P8-M79-M81.md",
    researchAreaSlug: "p8-learning-systems",
    relatedRecordSlugs: [],
  },
  {
    id: "ARENA-P8-M82",
    slug: "arena-p8-m82",
    title: "Learning from Demonstrations",
    milestones: "M82",
    description:
      "A RuleBasedPolicy demonstration dataset and supervised 11–16–4 policy network. The primary target is teacher-label agreement. The M82 training/evaluation split uses variations of the same controlled scenario templates.",
    reproducibility: "R1 — Configured",
    evidencePath: "evidence/experiments/ARENA-P8-M82.md",
    researchAreaSlug: "p8-learning-systems",
    relatedRecordSlugs: ["arena-p8-m83"],
  },
  {
    id: "ARENA-P8-M83",
    slug: "arena-p8-m83",
    title: "Imitation Policy Simulation Evaluation",
    milestones: "M83",
    description:
      "A paired simulation evaluation of an imitation-trained policy against RuleBasedPolicy across five seed groups. The evidence is limited to one scenario family and short episodes, with no independent rerun.",
    reproducibility: "R1 — Configured",
    evidencePath: "evidence/experiments/ARENA-P8-M83.md",
    researchAreaSlug: "p8-learning-systems",
    relatedRecordSlugs: ["arena-p8-m82"],
  },
  {
    id: "ARENA-P8-M84-M86",
    slug: "arena-p8-m84-m86",
    title: "Tabular Reinforcement Learning in Simulation",
    milestones: "M84–M86",
    description:
      "Tabular Q-learning connected to fixed-step simulation. Recovered training outputs across 500 episodes were numerically reconciled; exploration remained active and no frozen greedy-policy evaluation was conducted.",
    reproducibility: "R1 — Configured",
    evidencePath: "evidence/experiments/ARENA-P8-M84-M86.md",
    researchAreaSlug: "p8-learning-systems",
    relatedRecordSlugs: [],
  },
];

export type PublicationCandidate = {
  id: string;
  title: string;
  scope: string;
  status: string;
  qualification: string;
  reproducibility: "R1 — Configured";
  relatedExperimentSlugs: string[];
};

export const publicationCandidates: PublicationCandidate[] = [
  {
    id: "ARENA-RP-01",
    title: "Learning Dynamics in a NumPy MLP: Controlled Supervised Experiments",
    scope: "M68–M81, focused on M79–M81",
    status: "Evidence gathering",
    qualification:
      "A narrow synthetic task and small seed sample. It is not a benchmark of general AI capability or agent behaviour.",
    reproducibility: "R1 — Configured",
    relatedExperimentSlugs: ["arena-p8-m79-m81"],
  },
  {
    id: "ARENA-RP-02",
    title: "Imitation Learning in ARENA: From Demonstrations to Behaviour",
    scope: "M82–M83",
    status: "Draftable — qualified preliminary study",
    qualification:
      "Checkpoint-to-run provenance is not independently established; evaluation uses one scenario family and short episodes.",
    reproducibility: "R1 — Configured",
    relatedExperimentSlugs: ["arena-p8-m82", "arena-p8-m83"],
  },
  {
    id: "ARENA-RP-03",
    title: "Tabular Reinforcement Learning in a Fixed-Step Artificial-Life Simulation",
    scope: "M84–M86",
    status: "Evidence gathering",
    qualification:
      "Recovered training outputs were internally reconciled, not independently rerun. No frozen greedy-policy evaluation or matched baseline exists.",
    reproducibility: "R1 — Configured",
    relatedExperimentSlugs: ["arena-p8-m84-m86"],
  },
];

export const systemFoundations = [
  {
    title: "Simulation and world foundations",
    scope: "P1 · Simulation Engine",
    note: "The environment and fixed-step simulation context in which agent behaviour is studied.",
  },
  {
    title: "Agents, perception and decision-making",
    scope: "P2 · Agents & Decision-Making",
    note: "Agent state, perception, actions and interchangeable decision policies.",
  },
  {
    title: "Resources and artificial-life lifecycle",
    scope: "P3–P5",
    note: "Resource systems, survival, energy, aging, death and reproduction foundations.",
  },
  {
    title: "Evolution and neuroevolution",
    scope: "P6–P7",
    note: "Fitness, selection, generations, genomes, mutation and neural policies.",
  },
];
