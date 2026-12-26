import type { Metadata } from "next";
import Link from "next/link";
import katex from "katex";
import { PageHeading } from "@/app/components/page-heading";

export const metadata: Metadata = {
  title: "Mathematical Foundations",
  description:
    "Understand the equations behind ARENA's simulation, artificial life, evolution, neural learning and tabular reinforcement learning.",
  alternates: { canonical: "/mathematics" },
};

type FormulaProps = {
  title: string;
  expression: string;
  spoken: string;
  explanation: string;
  label: string;
};

function Formula({ title, expression, spoken, explanation, label }: FormulaProps) {
  const renderedExpression = katex.renderToString(expression, {
    displayMode: true,
    output: "htmlAndMathml",
  });

  return (
    <article className="formula-card">
      <p className="eyebrow">{label}</p>
      <h3>{title}</h3>
      <div
        className="formula-expression"
        role="math"
        aria-label={spoken}
        dangerouslySetInnerHTML={{ __html: renderedExpression }}
      />
      <p>{explanation}</p>
    </article>
  );
}

export default function MathematicsPage() {
  return (
    <div className="page-shell subpage mathematics-page">
      <PageHeading
        eyebrow="METHODS / MATHEMATICAL REFERENCE"
        title="The mathematics behind the system."
        description="A guided entry into the models ARENA actually implements: from fixed-step movement and artificial-life measurements to neural-network training and tabular reinforcement learning."
      />

      <div className="math-intro">
        <p className="eyebrow">HOW TO READ THIS PAGE</p>
        <p>
          These equations describe inspected implementation or standard
          mathematical definitions used to explain it. They are not evidence
          that every method was independently validated or that every phase
          produced a standalone experiment. Each topic links back to its
          implementation or evidence record.
        </p>
        <Link className="text-link" href="https://github.com/adoraeden/arena-research-observatory/blob/main/research/foundations/mathematics-explained.md" target="_blank" rel="noreferrer">
          New to the maths? Start with the plain-English guide <span aria-hidden="true">↗</span>
        </Link>
        <Link className="text-link" href="https://github.com/adoraeden/arena-research-observatory/blob/main/research/foundations/mathematical-foundations.md" target="_blank" rel="noreferrer">
          Read the complete mathematical reference <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <section className="math-section" aria-labelledby="simulation-math-title">
        <div className="math-section-heading">
          <p className="eyebrow">01 / SIMULATION</p>
          <h2 id="simulation-math-title">Space, movement and perception.</h2>
          <p>
            The world advances in fixed simulation steps. Agents receive a
            normalized numerical view of nearby resources, other agents,
            energy and world boundaries.
          </p>
        </div>
        <div className="formula-grid">
          <Formula
            label="KINEMATICS"
            title="Fixed-step movement"
            expression={String.raw`\\mathbf{x}_{t+\\Delta t}=\\mathbf{x}_t+\\mathbf{v}_t\\Delta t`}
            spoken="Position at the next step equals current position plus velocity multiplied by the time step."
            explanation="Position changes by velocity multiplied by the active simulation duration. At a lifespan boundary, the active duration is capped to the remaining lifespan."
          />
          <Formula
            label="SPATIAL GEOMETRY"
            title="Euclidean distance"
            expression={String.raw`d(\\mathbf{x},\\mathbf{y})=\\sqrt{(x_1-y_1)^2+(x_2-y_2)^2}`}
            spoken="Euclidean distance is the square root of the sum of squared coordinate differences."
            explanation="The nearest-target calculation uses Euclidean distance. Direction is represented as a normalized displacement vector when the target is not at the same position."
          />
        </div>
        <p className="math-source">
          Implementation: ARENA perception and agent update modules.
        </p>
      </section>

      <section className="math-section" aria-labelledby="life-math-title">
        <div className="math-section-heading">
          <p className="eyebrow">02 / ARTIFICIAL LIFE & EVOLUTION</p>
          <h2 id="life-math-title">Measuring survival and selection.</h2>
          <p>
            Resource collection and survival time contribute to a chosen
            fitness objective. Selection then determines which living agents
            become reproduction candidates.
          </p>
        </div>
        <div className="formula-grid">
          <Formula
            label="RESOURCE DYNAMICS"
            title="Capped regeneration"
            expression={String.raw`Q_{t+\\Delta t}=\\min(Q_{\\max},Q_t+\\rho\\Delta t)`}
            spoken="Next resource quantity is the smaller of maximum capacity and current quantity plus regeneration."
            explanation="A resource regenerates at rate ρ but cannot exceed its configured maximum quantity. Harvesting is also capped by the quantity currently available."
          />
          <Formula
            label="FITNESS FUNCTION"
            title="Resource and survival fitness"
            expression={String.raw`F_i=w_rR_i+w_sT_i`}
            spoken="Fitness is resource weight times collected resources plus survival weight times survival time."
            explanation="R is collected resources and T is survival time. The default weights are both 1. Fitness is an objective-specific score, not a direct measure of general intelligence."
          />
          <Formula
            label="GENETIC VARIATION"
            title="Gaussian genome mutation"
            expression={String.raw`\\theta_j'=\\theta_j+m_j\\eta_j`}
            spoken="A mutated parameter equals its original value plus a selected Gaussian perturbation."
            explanation="Each parameter is selected for mutation with probability p. The perturbation η is sampled from a zero-mean Gaussian distribution with configured standard deviation σ."
          />
          <Formula
            label="POPULATION ANALYTICS"
            title="Genome diversity"
            expression={String.raw`D=\\frac{1}{\\binom{n}{2}}\\sum_{i<j}\\frac{\\lVert\\theta_i-\\theta_j\\rVert_2}{\\sqrt{d}}`}
            spoken="Genome diversity is the mean normalized pairwise Euclidean distance between parameter vectors."
            explanation="For living agents with compatible neural genomes, ARENA averages normalized pairwise Euclidean distances in parameter space. It is not a measure of behavioural diversity."
          />
          <Formula
            label="RESOURCE ANALYTICS"
            title="Net resource change"
            expression={String.raw`\\Delta Q_{\\mathrm{net}}=G+S-H`}
            spoken="Net resource change equals regenerated plus spawned quantity minus harvested quantity."
            explanation="The resource snapshot tracks cumulative harvesting, regeneration and spawning, along with depletion ratio and activity rates over simulation time."
          />
        </div>
        <p className="math-source">
          Implementation: resource, fitness, selection, reproduction and genome
          mutation modules.
        </p>
      </section>

      <section className="math-section" aria-labelledby="network-math-title">
        <div className="math-section-heading">
          <p className="eyebrow">03 / NEURAL NETWORKS</p>
          <h2 id="network-math-title">From inputs to learned predictions.</h2>
          <p>
            ARENA implements the feedforward pass, loss, backpropagation and
            gradient-descent update directly in NumPy. The two network
            architectures serve different research purposes.
          </p>
        </div>
        <div className="network-comparison">
          <article>
            <p className="eyebrow">NUMERICAL EXPERIMENT</p>
            <h3>2–16–1</h3>
            <p>65 trainable parameters · M79–M81</p>
            <p>Two synthetic numerical inputs and one prediction output.</p>
          </article>
          <article>
            <p className="eyebrow">AGENT POLICY</p>
            <h3>11–16–4</h3>
            <p>260 trainable parameters · M82–M83</p>
            <p>Eleven perception features and four action scores.</p>
          </article>
        </div>
        <div className="formula-grid">
          <Formula
            label="FORWARD PASS"
            title="Two-layer tanh network"
            expression={String.raw`\\mathbf{h}=\\tanh(W_1\\mathbf{x}+\\mathbf{b}_1),\\quad\\hat{\\mathbf{y}}=\\tanh(W_2\\mathbf{h}+\\mathbf{b}_2)`}
            spoken="The hidden activation is tanh of the first affine layer; the prediction is tanh of the second affine layer."
            explanation="The hidden layer transforms the input; the output layer maps hidden activations to predictions or action scores. Both layers use tanh."
          />
          <Formula
            label="LOSS FUNCTION"
            title="Mean squared error"
            expression={String.raw`\\mathrm{MSE}=\\frac{1}{N}\\sum_{i=1}^{N}(\\hat{y}_i-y_i)^2`}
            spoken="Mean squared error is the average of squared differences between predictions and targets."
            explanation="The implementation averages squared prediction errors. Its gradient with respect to each prediction is 2(ŷᵢ − yᵢ) / N."
          />
          <Formula
            label="OPTIMISATION"
            title="Gradient descent"
            expression={String.raw`\\theta\\leftarrow\\theta-\\alpha\\nabla_{\\theta}\\mathcal{L}`}
            spoken="Gradient descent subtracts the learning rate times the loss gradient from each parameter."
            explanation="Each weight and bias is updated by subtracting the learning rate multiplied by its loss gradient."
          />
          <Formula
            label="INITIALISATION"
            title="Xavier uniform range"
            expression={String.raw`a=\\sqrt{\\frac{6}{n_{\\mathrm{in}}+n_{\\mathrm{out}}}}`}
            spoken="The Xavier uniform limit is the square root of six divided by fan-in plus fan-out."
            explanation="Weights are sampled uniformly from −a to +a, with zero biases. The aim is to control initial activation scale, not to guarantee successful training."
          />
          <Formula
            label="IMITATION TARGETS"
            title="Bipolar action encoding"
            expression={String.raw`\\mathbf{y}=[+1,-1,-1,-1]`}
            spoken="The selected action target is positive one and the other three action targets are negative one."
            explanation="The target vector uses the fixed order SEEK_RESOURCE, AVOID_AGENT, AVOID_BOUNDARY, IDLE. The teacher-selected action receives +1; the other three receive −1."
          />
        </div>
        <p className="math-source">
          Implementation: network, loss, backpropagation, optimizer and training
          modules. Experiment records: <Link className="inline-link" href="/experiments">M79–M83</Link>.
        </p>
      </section>

      <section className="math-section" aria-labelledby="rl-math-title">
        <div className="math-section-heading">
          <p className="eyebrow">04 / REINFORCEMENT LEARNING</p>
          <h2 id="rl-math-title">Learning from state transitions.</h2>
          <p>
            M84–M86 implement tabular Q-learning over a hand-designed discrete
            state representation. This is not a deep Q-network.
          </p>
        </div>
        <div className="formula-grid">
          <Formula
            label="TRANSITION REWARD"
            title="Reward from measured changes"
            expression={String.raw`r_t=w_r(R_{t+1}-R_t)+w_s(T_{t+1}-T_t)-d\\,\\mathbb{1}[\\mathrm{death}]`}
            spoken="Reward combines resource and survival changes, then subtracts the death penalty when death occurs."
            explanation="Reward combines the change in collected resources and survival time, then subtracts the death penalty when an agent transitions from alive to dead."
          />
          <Formula
            label="Q-LEARNING"
            title="Temporal-difference update"
            expression={String.raw`Q(s,a)\\leftarrow Q(s,a)+\\alpha\\left[r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)\\right]`}
            spoken="The Q-learning update moves the current action value towards reward plus discounted best next-state value."
            explanation="The current action value moves toward the observed reward plus the discounted best available next-state value. Terminal transitions use no future-value term."
          />
          <Formula
            label="EXPLORATION"
            title="Epsilon decay"
            expression={String.raw`\\epsilon_{k+1}=\\max(\\epsilon_{\\min},\\epsilon_k\\lambda)`}
            spoken="The next exploration rate is the larger of the minimum rate and the current rate multiplied by the decay factor."
            explanation="Exploration probability is multiplied by a decay factor but never falls below the configured minimum. In M86, exploration remained active at the end of training."
          />
          <Formula
            label="STATE ABSTRACTION"
            title="Continuous perception to discrete state"
            expression={String.raw`e\\leq\\frac{1}{3}:\\mathrm{LOW};\\quad\\frac{1}{3}<e\\leq\\frac{2}{3}:\\mathrm{MEDIUM};\\quad e>\\frac{2}{3}:\\mathrm{HIGH}`}
            spoken="Energy is low at or below one third, medium above one third through two thirds, and high above two thirds; resource, agent and boundary use separate distance thresholds."
            explanation="M84 uses thresholds to encode energy into LOW/MEDIUM/HIGH, resource proximity into ABSENT/NEARBY/FAR, plus nearby-agent and boundary-danger flags. The four components define up to 36 theoretical state combinations."
          />
        </div>
        <p className="math-source">
          Implementation and results: <Link className="inline-link" href="/experiments">M84–M86 evidence record</Link>.
        </p>
      </section>

      <section className="math-section" aria-labelledby="statistics-math-title">
        <div className="math-section-heading">
          <p className="eyebrow">05 / EXPERIMENTAL ANALYSIS</p>
          <h2 id="statistics-math-title">Summaries, variation and sample size.</h2>
          <p>
            ARENA&apos;s Phase 8 reports summarize results across seeds. The
            aggregation level matters: episodes within one seed are not
            independent random seeds.
          </p>
        </div>
        <div className="formula-grid">
          <Formula
            label="CENTRAL TENDENCY"
            title="Arithmetic mean"
            expression={String.raw`\\bar{x}=\\frac{1}{n}\\sum_{i=1}^{n}x_i`}
            spoken="The arithmetic mean is the sum of observations divided by the number of observations."
            explanation="The average of the stated observations. Reports must say whether those observations are episodes, seed-level means or another unit."
          />
          <Formula
            label="SPREAD"
            title="Sample standard deviation"
            expression={String.raw`s=\\sqrt{\\frac{1}{n-1}\\sum_{i=1}^{n}(x_i-\\bar{x})^2}`}
            spoken="The sample standard deviation is the square root of squared deviations from the mean divided by sample size minus one."
            explanation="The sample standard deviation describes observed spread. It is not a confidence interval, standard error or statistical significance test."
          />
        </div>
      </section>

      <aside className="math-integrity-note">
        <p className="eyebrow">INTERPRETATION BOUNDARY</p>
        <h2>An equation explains a method. It does not prove a result.</h2>
        <p>
          The full reference identifies which equations are directly backed by
          source code, which are standard mathematical definitions, and which
          reported metrics come from existing evidence. It deliberately avoids
          inventing a universal energy-consumption formula, treating fitness
          as intelligence, or describing tabular Q-learning as DQN.
        </p>
        <Link className="text-link" href="https://github.com/adoraeden/arena-research-observatory/blob/main/research/foundations/mathematical-foundations.md" target="_blank" rel="noreferrer">
          Open implementation references and full derivations <span aria-hidden="true">↗</span>
        </Link>
      </aside>
    </div>
  );
}
