import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/app/components/page-heading";
import { plannedRoadmapPhases } from "@/app/lib/research-areas";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ARENA, the Research Observatory and the principles behind its evidence archive.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Evidence before claims",
    description:
      "Every substantive result should link to an experiment record, source, output or analysis that supports it.",
  },
  {
    title: "Unknown means unknown",
    description:
      "Missing artifacts, incomplete provenance and unavailable execution details are shown explicitly, never inferred.",
  },
  {
    title: "Methods stay inspectable",
    description:
      "Research pages should explain how an investigation was configured, evaluated and interpreted, not only display a conclusion.",
  },
  {
    title: "Progress is not publication",
    description:
      "Implementation, testing, experiment execution, reproducibility and release status remain separate dimensions.",
  },
];

export default function AboutPage() {
  return (
    <div className="page-shell subpage">
      <PageHeading
        eyebrow="ABOUT THE OBSERVATORY"
        title="A record of how the research develops."
        description="ARENA is a long-term research project exploring adaptive agents, learning, decision-making and artificial-life environments. The Research Observatory makes that work navigable and inspectable."
      />

      <div className="about-grid">
        <div className="about-prose">
          <h2>The engine and the archive.</h2>
          <p>
            ARENA is the simulation and research engine. Its 2D world is an
            experimental environment and visualisation: a place to study how
            agents perceive, decide, learn, compete, cooperate and adapt. The
            simulation is a research instrument, not the entire research goal.
          </p>
          <p>
            The Research Observatory is a separate presentation and archive
            layer. It organises research questions, experiment records, source
            references, results, limitations and publications so readers can
            follow how a claim connects to the work that supports it.
          </p>
          <p>
            The Observatory does not run simulations or control the ARENA
            engine. Its first release is built around reviewed, repository-held
            evidence and carefully qualified research content.
          </p>
          <p>
            Explore the <Link className="inline-link" href="/research">research index</Link>,
            inspect the <Link className="inline-link" href="/experiments">experiment archive</Link>,
            or read the <Link className="inline-link" href="/publications">publication register</Link>.
          </p>
        </div>

        <aside className="about-principles" aria-label="Research principles">
          {principles.map((principle, index) => (
            <div className="about-principle" key={principle.title}>
              <p className="record-milestones">0{index + 1} / PRINCIPLE</p>
              <strong>{principle.title}</strong>
              <p>{principle.description}</p>
            </div>
          ))}
        </aside>
      </div>

      <section className="research-foundations" aria-labelledby="research-foundations-title">
        <p className="eyebrow">RESEARCH FOUNDATIONS</p>
        <h2 id="research-foundations-title">Understand the work behind the evidence.</h2>
        <p>
          Explore how ARENA developed, the mathematics behind its systems, and
          the separate roadmaps that guide the engine and the Observatory.
        </p>
        <div className="research-foundations-grid">
          <Link className="foundation-link-card" href="/history">
            <span className="record-milestones">01 / CHRONOLOGY</span>
            <strong>Research history</strong>
            <span>From the simulation foundations through artificial life, evolution and learning systems.</span>
            <span className="foundation-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link className="foundation-link-card" href="/mathematics">
            <span className="record-milestones">02 / METHODS</span>
            <strong>Mathematical foundations</strong>
            <span>Understand the equations behind perception, fitness, neural learning and Q-learning.</span>
            <span className="foundation-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link className="foundation-link-card" href="/roadmap">
            <span className="record-milestones">03 / DIRECTION</span>
            <strong>Research roadmap</strong>
            <span>Track completed work, open evidence gaps and the Observatory&apos;s next development stages.</span>
            <span className="foundation-arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="research-area-context about-roadmap" aria-labelledby="about-roadmap-title">
        <p className="eyebrow">ARENA / RESEARCH ROADMAP</p>
        <h2 id="about-roadmap-title">A growing research programme, with its current boundaries visible.</h2>
        <p>
          The authoritative ARENA roadmap records completed implementation work
          through Phase 8 (M86). The Observatory currently indexes four Phase 8
          experiment evidence groups; earlier phases are presented as system
          foundations unless a separate experiment record has been curated.
          The distinction keeps implementation history from being mistaken
          for experimental evidence.
        </p>
        <p>
          The next roadmap phases—multi-agent intelligence, swarm intelligence,
          advanced artificial-life environments and the research/experimentation
          platform—remain planned. They are not presented as implemented
          capabilities or completed studies.
        </p>
        <Link className="text-link" href="/research">
          Explore the phase index <span aria-hidden="true">↗</span>
        </Link>
        <div className="planned-roadmap-grid about-planned-roadmap">
          {plannedRoadmapPhases.map((phase) => (
            <article className="planned-roadmap-item" key={phase.phase}>
              <p className="record-milestones">{phase.phase} / PLANNED</p>
              <h3>{phase.title}</h3>
              <p>{phase.note}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
