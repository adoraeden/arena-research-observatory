# Mathematical Foundations of ARENA

**Purpose:** explain the mathematical models and metrics used by the inspected ARENA implementation and documented Phase 8 investigations.  
**Start here:** if the notation feels unfamiliar, read the [Mathematics Behind ARENA — Explained in Plain English](mathematics-explained.md) guide first. It introduces the same ideas with everyday language and worked examples.  
**Implementation reference:** adoraeden/ARENA at commit 57d62f3468de01b2077986f042fef8b4356a9282.  
**Evidence boundary:** equations below are either direct mathematical descriptions of inspected source or clearly labelled standard definitions used to explain a method. They do not imply that every phase has a standalone empirical study.

## 1. Notation and evidence labels

| Symbol | Meaning |
|---|---|
| \(t\) | Simulation time or discrete update index, depending on context |
| \(\Delta t\) | Fixed simulation timestep |
| \(\mathbf{x}_t\) | Agent position vector |
| \(\mathbf{v}_t\) | Agent velocity vector |
| \(E_t, E_{\max}\) | Agent energy and maximum energy |
| \(Q_t, Q_{\max}\) | Resource quantity and maximum quantity |
| \(s,a,r,s'\) | Current state, action, reward and next state in reinforcement learning |
| \(\alpha\) | Learning rate |
| \(\gamma\) | Discount factor |
| \(\epsilon\) | Probability of choosing an exploratory action |
| \(N\) | Number of observations in a stated aggregation |

A **code-backed equation** describes behaviour visible in inspected source. A **standard definition** supplies conventional notation for an algorithm. A **reported metric** describes a quantity in an existing experiment record. Do not infer a missing implementation parameter from a standard equation.

## 2. Simulation and spatial representation

### 2.1 Fixed-step movement

The agent update advances position by velocity multiplied by the active update duration:

\[
\mathbf{x}_{t+\Delta t}=\mathbf{x}_t+\mathbf{v}_t\Delta t
\]

For a lifespan boundary, the implementation caps the active duration to the remaining lifespan:

\[
\Delta t_{\mathrm{active}}=
\min(\Delta t,\;T_{\max}-T_{\mathrm{age}})
\]

The position and survival-time updates use this active duration. The simulation loop may execute zero or more fixed-size updates to catch up with elapsed wall-clock time. Rendering is separate from the simulation update.

### 2.2 Euclidean distance and normalized direction

For positions \(\mathbf{x}=(x_1,x_2)\) and \(\mathbf{y}=(y_1,y_2)\), Euclidean distance is:

\[
d(\mathbf{x},\mathbf{y})=
\sqrt{(x_1-y_1)^2+(x_2-y_2)^2}
\]

For a non-zero displacement \(\Delta\mathbf{x}=\mathbf{y}-\mathbf{x}\), the unit direction is:

\[
\hat{\mathbf{d}}=
\frac{\Delta\mathbf{x}}{\|\Delta\mathbf{x}\|_2}
\]

ARENA normalizes target distance against the world diagonal \(D_{\max}=\sqrt{W^2+H^2}\) and clips the result to \([0,1]\):

\[
d_{\mathrm{norm}}=
\min\left(1,\frac{d}{D_{\max}}\right)
\]

Boundary distances are normalized by the corresponding world dimension and clipped to \([0,1]\). When no target exists, the perception representation uses distance 1 and a zero direction vector.

### 2.3 The 11-dimensional perception vector

The agent-policy input is ordered as:

\[
\mathbf{o}_t=[
e,\ d_r,\ u_{rx},u_{ry},\
d_a,\ u_{ax},u_{ay},\
b_l,b_r,b_t,b_b
]
\]

where:

- \(e=E_t/E_{\max}\) is the clipped energy ratio;
- \(d_r\) and \((u_{rx},u_{ry})\) describe the nearest available resource;
- \(d_a\) and \((u_{ax},u_{ay})\) describe the nearest other living agent;
- \(b_l,b_r,b_t,b_b\) are normalized distances to the four world boundaries.

This is a hand-designed observation vector, not a learned state representation.

## 3. Resource and artificial-life quantities

### 3.1 Resource harvesting

For requested harvest amount \(h\geq0\) and available resource quantity \(Q_t\), the implementation removes no more than is available:

\[
h_{\mathrm{actual}}=\min(h,Q_t)
\]

\[
Q_{t+1}=Q_t-h_{\mathrm{actual}}
\]

### 3.2 Resource regeneration

For regeneration rate \(\rho\geq0\), maximum quantity \(Q_{\max}\) and elapsed duration \(\Delta t\), the source implements a capped regeneration rule:

\[
Q_{t+\Delta t}=
\min(Q_{\max},\;Q_t+\rho\Delta t)
\]

The time required to fill the remaining capacity, when \(\rho>0\), is:

\[
T_{\mathrm{recovery}}=
\frac{Q_{\max}-Q_t}{\rho}
\]

If the resource is full, recovery time is zero. If the rate is zero while quantity remains below capacity, the estimate is unavailable (None).

### 3.3 Lifecycle and energy

The agent model records energy, maximum energy, age, maximum lifespan, survival time and collected resources. Energy consumption is capped by available energy:

\[
c_{\mathrm{actual}}=\min(c,E_t)
\]

\[
E_{t+1}=E_t-c_{\mathrm{actual}}
\]

An agent dies when energy reaches zero or its age reaches its maximum lifespan. Energy restoration is capped at maximum energy and does not revive a dead agent.

The lifecycle source contains the update rules; this document does **not** impose a single universal energy-consumption equation across every action or simulation condition. Where a study requires the exact per-step energy cost, it must cite the relevant simulation implementation and configuration.

### 3.4 Fitness

The implemented fitness evaluator combines resources collected and survival time:

\[
F_i=w_rR_i+w_sT_i
\]

where \(R_i\) is the agent's collected-resource amount, \(T_i\) is its survival time, and \(w_r,w_s\) are configurable non-negative weights. Both defaults are 1.0:

\[
F_i=R_i+T_i
\]

Fitness is an objective-specific score. It is not a direct measurement of general intelligence, adaptability or welfare.

### 3.5 Population and resource analytics

The population snapshot calculates living-agent fitness separately from full-generation fitness:

\[
\bar F_{\mathrm{living}}=
\frac{1}{N_{\mathrm{living}}}
\sum_{i\in\mathrm{living}}F_i
\]

\[
\bar F_{\mathrm{generation}}=
\frac{1}{N_{\mathrm{all}}}
\sum_{i\in\mathrm{all}}F_i
\]

The implementation returns zero when the corresponding population is empty. The best-fitness fields are maxima over the same respective groups.

For neural genomes with the same architecture, the recorded diversity is the mean pairwise Euclidean distance, normalized by the square root of the number of genome parameters:

\[
D_{\mathrm{genome}}=
\frac{1}{\binom{n}{2}}
\sum_{i<j}
\frac{\lVert\theta_i-\theta_j\rVert_2}{\sqrt{d}}
\]

where \(d\) is the number of parameters. Diversity is zero when fewer than two living agents have genomes. This is a particular parameter-space diversity measure, not behavioural diversity.

Resource analytics calculate the depleted-resource ratio:

\[
r_{\mathrm{depleted}}=
\begin{cases}
N_{\mathrm{depleted}}/N_{\mathrm{resources}}, & N_{\mathrm{resources}}>0 \\
0, & \text{otherwise}
\end{cases}
\]

Cumulative activity rates are measured against elapsed simulation time \(T\):

\[
\text{consumption rate}=H/T,\quad
\text{regeneration rate}=G/T,\quad
\text{spawn rate}=S/T
\]

where \(H\), \(G\) and \(S\) are cumulative harvested, regenerated and spawned quantities. The recorded net resource change is:

\[
\Delta Q_{\mathrm{net}}=G+S-H
\]

When elapsed simulation time is zero, the implementation reports zero for these rates. These are descriptive environmental measurements; they do not alone establish sustainability or ecological stability.

## 4. Evolutionary selection and mutation

### 4.1 Ranked selection

The ranked selector considers living agents, sorts them by fitness in descending order and selects:

\[
n_{\mathrm{selected}}=
\left\lceil rN_{\mathrm{living}}\right\rceil
\]

where \(r\in(0,1]\) is the configured selection ratio. The default ratio is 0.5.

### 4.2 Tournament selection

Tournament selection repeatedly samples up to \(k\) remaining living agents and selects the highest-fitness contestant. Winners are removed from the remaining candidate list, so the returned winners are unique. The default tournament size is 3. This is a procedural selection rule, not a probability-proportional-to-fitness formula.

### 4.3 Reproduction energy transfer

The current reproduction manager uses a threshold of 60 energy and transfers a cost of 30 energy from parent to offspring. For an eligible parent:

\[
E_{\mathrm{parent}}'=
E_{\mathrm{parent}}-C_r,\qquad
E_{\mathrm{offspring}}=C_r
\]

with \(C_r=30\) by default. A neural genome is inherited through mutation only when the parent has a genome. The lifecycle and evolutionary history should not be described as genetic inheritance before the genome-bearing neuroevolution integration.

### 4.4 Gaussian genome mutation

Let \(\theta\) be the flattened genome parameter vector. Each parameter is independently selected for mutation with probability \(p\). A Gaussian perturbation is sampled:

\[
m_j\sim\operatorname{Bernoulli}(p)
\]

\[
\eta_j\sim\mathcal{N}(0,\sigma^2)
\]

\[
\theta_j'=\theta_j+m_j\eta_j
\]

The implementation defaults are mutation rate \(p=0.1\) and mutation strength \(\sigma=0.1\). The random generator can be seeded.

## 5. Feedforward neural networks

### 5.1 Network structure

For input \(\mathbf{x}\), input-to-hidden weights \(W_1\), hidden bias \(\mathbf{b}_1\), hidden-to-output weights \(W_2\) and output bias \(\mathbf{b}_2\), the implementation uses \(\tanh\) at both layers:

\[
\mathbf{h}=\tanh(W_1\mathbf{x}+\mathbf{b}_1)
\]

\[
\hat{\mathbf{y}}=\tanh(W_2\mathbf{h}+\mathbf{b}_2)
\]

The derivative used in backpropagation is:

\[
\frac{d}{dz}\tanh(z)=1-\tanh^2(z)
\]

Thus, when an activation \(a=\tanh(z)\) is already available:

\[
\frac{da}{dz}=1-a^2
\]

### 5.2 Two different ARENA networks

| Property | Numerical supervised MLP | Agent-policy MLP |
|---|---:|---:|
| Architecture | 2–16–1 | 11–16–4 |
| Parameter count | 65 | 260 |
| Input | Two synthetic numerical features | Eleven normalized perception features |
| Output | One numerical prediction | Four action scores |
| Purpose | Controlled learning-mechanics experiments | Agent decision policy |
| Research records | M79–M81 | M82–M83 |

For a fully connected layer with biases, parameter count is:

\[
N_{\mathrm{params}}=n_{\mathrm{in}}n_{\mathrm{out}}+n_{\mathrm{out}}
\]

Therefore:

\[
N_{2-16-1}=(2\cdot16+16)+(16\cdot1+1)=65
\]

\[
N_{11-16-4}=(11\cdot16+16)+(16\cdot4+4)=260
\]

These networks are not interchangeable. M79–M81 learning-rate curves belong to the 2–16–1 numerical network, not the agent-policy network.

### 5.3 Xavier uniform initialization

For a layer with fan-in \(n_{\mathrm{in}}\) and fan-out \(n_{\mathrm{out}}\), ARENA uses the Xavier uniform limit:

\[
a=\sqrt{\frac{6}{n_{\mathrm{in}}+n_{\mathrm{out}}}}
\]

\[
W_{ij}\sim\mathcal{U}(-a,a)
\]

Biases are initialized to zero. For the 11–16–4 network, the layer limits are approximately 0.471 for 11→16 and 0.548 for 16→4.

The motivation is to control initial activation scale and reduce severe saturation. It does not guarantee good learning or prove that initialization is the only cause of a training outcome.

## 6. Supervised learning and backpropagation

### 6.1 Mean squared error

For \(N\) prediction elements, predictions \(\hat y_i\) and targets \(y_i\), the implementation computes:

\[
\mathcal{L}_{\mathrm{MSE}}=
\frac{1}{N}\sum_{i=1}^{N}(\hat y_i-y_i)^2
\]

The derivative with respect to each prediction is:

\[
\frac{\partial\mathcal{L}_{\mathrm{MSE}}}{\partial\hat y_i}
=
\frac{2(\hat y_i-y_i)}{N}
\]

### 6.2 Backpropagation

For the output layer, let \(\mathbf{g}_{out}\) be the gradient arriving from the loss and \(\mathbf{y}_{out}\) the output activation. The output delta is:

\[
\boldsymbol{\delta}_{out}
=
\mathbf{g}_{out}\odot(1-\mathbf{y}_{out}^2)
\]

For hidden activation \(\mathbf{h}\), input \(\mathbf{x}\) and output weights \(W_2\):

\[
\boldsymbol{\delta}_{hidden}
=
(W_2^\top\boldsymbol{\delta}_{out})
\odot(1-\mathbf{h}^2)
\]

The corresponding layer gradients are outer products:

\[
\nabla_{W_2}\mathcal{L}
=
\boldsymbol{\delta}_{out}\mathbf{h}^{\top},
\qquad
\nabla_{\mathbf{b}_2}\mathcal{L}
=
\boldsymbol{\delta}_{out}
\]

\[
\nabla_{W_1}\mathcal{L}
=
\boldsymbol{\delta}_{hidden}\mathbf{x}^{\top},
\qquad
\nabla_{\mathbf{b}_1}\mathcal{L}
=
\boldsymbol{\delta}_{hidden}
\]

These expressions describe the single-example gradient calculation implemented in the backpropagation module.

### 6.3 Gradient descent

For parameter \(\theta\), gradient \(\nabla_\theta\mathcal{L}\) and learning rate \(\alpha>0\):

\[
\theta\leftarrow
\theta-\alpha\nabla_\theta\mathcal{L}
\]

ARENA's GradientDescent.step applies this update to both weight matrices and both bias vectors.

### 6.4 Per-example sample weighting

The training code multiplies an individual example's MSE and its prediction gradient by a non-negative sample weight \(w_i\). At epoch reporting time, it calculates a weighted average:

\[
\mathcal{L}_{w}=
\frac{\sum_i w_i\mathcal{L}_i}{\sum_i w_i}
\]

This is the implementation-level description of the sample-weight mechanism. It should not be casually relabelled as cross-entropy loss: the current training code uses MSE.

## 7. Imitation learning

### 7.1 Teacher demonstrations

The teacher policy supplies an action label for each recorded perception vector:

\[
(\mathbf{o}_i,a_i^{teacher})
\]

The supervised policy learns a mapping from the 11-feature observation to four action scores. Teacher-label agreement is a measure of imitation, not automatically a measure of task success.

The four output coordinates follow the fixed order SEEK_RESOURCE, AVOID_AGENT, AVOID_BOUNDARY, IDLE. The target is bipolar: the selected action receives (+1) and each of the other three coordinates receives (-1). For example, a SEEK_RESOURCE label is:

\[
\mathbf{y}_{\mathrm{seek}}=[+1,-1,-1,-1]
\]

The policy uses the tanh output layer and MSE training described above; it is not a softmax/cross-entropy classifier.

### 7.2 Class imbalance and recall

For action class \(c\), recall is:

\[
\operatorname{Recall}_c=
\frac{TP_c}{TP_c+FN_c}
\]

Raw predictions are evaluated before ARENA's action-availability mask is applied. A post-network mask can prevent an unavailable action from being executed, but it does not mean the network itself predicted the correct teacher action.

M82 compared baseline training, inverse-frequency class weighting, an additional multiplier for the IDLE class and Xavier uniform initialization. The documented results show that class weighting improved some minority-action recalls but did not resolve raw IDLE recall; the Xavier run reached 100% raw IDLE recall in the recorded held-out split. The exact metrics and qualifications remain in the M82 evidence record.

## 8. Tabular reinforcement learning

### 8.1 Discrete state abstraction

M84 encodes perception into a hand-designed state with four components:

- energy: LOW, MEDIUM or HIGH;
- resource: ABSENT, NEARBY or FAR;
- nearby-agent flag;
- boundary-danger flag.

The representation is an abstraction chosen by thresholds. It is not a learned embedding and discards information from the original continuous perception vector.

The default thresholds are:

| Component | Classification rule |
|---|---|
| Energy LOW | e ≤ 1/3 |
| Energy MEDIUM | 1/3 < e ≤ 2/3 |
| Energy HIGH | e > 2/3 |
| Resource NEARBY | normalized resource distance ≤ 0.25, unless the resource-absent sentinel applies |
| Nearby agent | normalized agent distance ≤ 0.1 and a non-zero direction vector |
| Boundary danger | minimum of the four normalized boundary distances ≤ 0.1 |

The energy ratio is already normalized to [0, 1]. The resource-absent sentinel is distance 1.0 with a zero direction vector. The four state components yield at most 3 × 3 × 2 × 2 = 36 theoretical state combinations before considering reachability. Available-action filtering further constrains which actions can be selected in a particular state.

### 8.2 Reward

The transition reward is implemented as:

\[
r_t=
w_r(R_{t+1}-R_t)
+w_s(T_{t+1}-T_t)
-d\,\mathbb{1}[\text{alive}_t\land\neg\text{alive}_{t+1}]
\]

where \(w_r=1\), \(w_s=1\) and death penalty \(d=10\) by default. The reward is based on changes in collected resources and survival time, with a penalty when an agent transitions from alive to dead.

### 8.3 Q-learning update

For a non-terminal transition, the implementation calculates:

\[
Q(s,a)\leftarrow Q(s,a)+
\alpha\left[
r+\gamma\max_{a'\in A(s')}Q(s',a')-Q(s,a)
\right]
\]

For terminal transitions, the future-value term is zero:

\[
Q(s,a)\leftarrow Q(s,a)+
\alpha\left[r-Q(s,a)\right]
\]

The M86 analysis reports \(\alpha=0.1\) and \(\gamma=0.99\).

### 8.4 Epsilon-greedy action selection

With probability \(\epsilon\), the learner chooses a random available action; otherwise it chooses an available action with the largest current Q-value. Ties among best actions are broken randomly.

The scheduler applies multiplicative decay with a lower bound:

\[
\epsilon_{k+1}=
\max(\epsilon_{\min},\epsilon_k\lambda)
\]

The M86 runner specifies \(\epsilon_0=1.0\), \(\epsilon_{\min}=0.05\) and \(\lambda=0.99\). The final reported epsilon was approximately 0.366032, so exploration had not reached its minimum during the recorded training.

### 8.5 What M86 does and does not measure

The recovered M86 training analysis reports reward, resources collected, survival time, survival rate, termination and final epsilon across five seed-level runs. It compares early, middle and late training windows.

The observed increase in late-window mean resource collection is a training-time descriptive result while exploration remained active. Without a separate evaluation using a frozen greedy policy and a suitable baseline, it does not isolate learned-policy performance.

## 9. Statistical summaries used in the reports

### 9.1 Arithmetic mean

For values \(x_1,\ldots,x_n\):

\[
\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i
\]

### 9.2 Sample standard deviation

For a sample of \(n\) observations:

\[
s=
\sqrt{
\frac{1}{n-1}
\sum_{i=1}^{n}(x_i-\bar{x})^2
}
\]

The M81 report uses sample standard deviation across seed-level losses. M83 reports mean and sample standard deviation across five seed-level means. M86 stage summaries first calculate within-seed window means and then calculate the mean and sample standard deviation across the five seed-level values.

These standard deviations describe observed spread in the stated sample. They are not confidence intervals, standard errors, statistical significance tests or proof of population-level generalisation.

### 9.3 Aggregation level matters

A chart or table must say whether its observations are individual examples, episodes, seed-level means or independent experiment executions. For example:

- M83 has 50 episodes per policy, but the reported ± standard deviation is across five seed-level means.
- M86 has 100 episodes per seed, but the early/middle/late summary is aggregated across five seed-level window means.
- M81 compares 20 configured runs (four learning rates × five seeds), with the reported sample SD calculated across seed results for each learning rate.

Do not treat episodes nested within the same seed as independent random seeds.

## 10. Contrast ratio used in the Observatory's light-theme correction

The Observatory's R1.6 source-level colour check uses the WCAG relative-luminance contrast ratio:

\[
\operatorname{CR}=
\frac{L_{\mathrm{lighter}}+0.05}
{L_{\mathrm{darker}}+0.05}
\]

where \(L\) is relative luminance after converting sRGB channels to linear-light values. The normal-text AA target is 4.5:1. The merged light-theme muted and cyan tokens calculate to 4.76:1 and 5.70:1 against the page background. This is a source-token calculation only; all rendered text, surfaces, focus indicators and chart colours still require browser verification.

## 11. What is deliberately not claimed

- No single universal energy-consumption formula is asserted without tying it to the exact simulation update path.
- No general-intelligence metric is inferred from fitness.
- No DQN, recurrent network, Transformer or world model is described as implemented by M84–M86.
- No cross-study ranking is claimed merely because experiments share the ARENA repository.
- No confidence interval or statistical significance is inferred from sample standard deviation.
- No independent reproduction is inferred from matching local aggregate files.
- No formula in this reference turns an implementation or test into an empirical research finding.

## 12. Primary implementation and evidence references

**ARENA implementation**
- [src/arena/agents/agent.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/agents/agent.py)
- [src/arena/agents/perception.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/agents/perception.py)
- [src/arena/resources/resource.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/resources/resource.py)
- [src/arena/evolution/fitness.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/evolution/fitness.py)
- [src/arena/evolution/selection.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/evolution/selection.py)
- [src/arena/evolution/reproduction.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/evolution/reproduction.py)
- [src/arena/analytics/population.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/analytics/population.py)
- [src/arena/analytics/resources.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/analytics/resources.py)
- [src/arena/experiments/imitation_dataset.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/experiments/imitation_dataset.py)
- [src/arena/intelligence/network.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/intelligence/network.py)
- [src/arena/intelligence/loss.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/intelligence/loss.py)
- [src/arena/intelligence/backpropagation.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/intelligence/backpropagation.py)
- [src/arena/intelligence/optimizer.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/intelligence/optimizer.py)
- [src/arena/intelligence/training.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/intelligence/training.py)
- [src/arena/intelligence/reinforcement_learning.py](https://github.com/adoraeden/ARENA/blob/57d62f3468de01b2077986f042fef8b4356a9282/src/arena/intelligence/reinforcement_learning.py)

**Observatory evidence**
- [ARENA Research Inventory](../../evidence/arena-research-inventory.md)
- [ARENA Milestone Catalogue](../../evidence/arena-milestone-catalogue.md)
- [Phase 8 Research Audit](../../evidence/phase-8-audit.md)
- [M79–M81 supervised learning](../../evidence/experiments/ARENA-P8-M79-M81.md)
- [M82 imitation learning](../../evidence/experiments/ARENA-P8-M82.md)
- [M83 simulation evaluation](../../evidence/experiments/ARENA-P8-M83.md)
- [M84–M86 tabular reinforcement learning](../../evidence/experiments/ARENA-P8-M84-M86.md)
