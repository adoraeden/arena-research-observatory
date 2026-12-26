# The Mathematics Behind ARENA — Explained in Plain English

You do not need to be comfortable with advanced mathematics to follow ARENA's research. This guide introduces the main ideas in everyday language first, then shows the small amount of notation used to describe each one.

This is a companion to the [full Mathematical Foundations reference](mathematical-foundations.md). The full reference is more precise and implementation-focused; this guide is designed to make the ideas understandable before you read the equations.

> **A note about evidence:** an equation explains how a method works. It does not, by itself, prove that a method performed well. When this guide mentions an ARENA implementation or experiment, follow the linked evidence record for the actual configuration, measurements and limitations.

## 1. How an agent moves

ARENA represents an agent's position and velocity using two-dimensional coordinates.

Imagine an agent at position (10, 5), moving horizontally at 2 units per second. If the simulation advances by half a second, its horizontal position changes by 1 unit:

`new position = old position + velocity × elapsed time`

For the example:

`10 + (2 × 0.5) = 11`

So the new position is (11, 5), assuming no other movement rule changes it.

This is the basic idea behind **fixed-step movement**: the simulation updates an agent using its velocity and the duration of the update. If an agent reaches its lifespan boundary during an update, ARENA limits the active duration to the time it had left.

### Measuring distance

To work out how far apart two points are, ARENA uses ordinary straight-line (Euclidean) distance.

For example, the points (1, 2) and (4, 6) are 3 units apart horizontally and 4 vertically. Their straight-line distance is 5 units.

The calculation is the familiar Pythagorean relationship:

`distance = √(horizontal difference² + vertical difference²)`

Distance is useful for identifying nearby resources, agents and boundaries. A direction vector tells the agent which way a target lies.

## 2. What an agent can perceive

The agent policy receives an **11-number observation vector**. It is a compact description of the agent's current situation, not a picture of the world.

Those 11 values describe:

- the agent's energy as a proportion of its maximum energy;
- the normalized distance and direction to the nearest available resource;
- the normalized distance and direction to the nearest other living agent; and
- normalized distances to the left, right, top and bottom world boundaries.

Why normalize values? Distances and energy can have different scales. Converting them into comparable ranges makes the inputs more consistent for a neural network.

This observation is hand-designed. It is not a representation that the network discovered by itself.

## 3. Resources: harvesting and regeneration

A resource has a quantity that can be harvested and replenished.

Two simple rules keep the simulation within valid limits:

- An agent cannot harvest more than the resource currently contains.
- Regeneration cannot make the resource exceed its configured maximum capacity.

For example, suppose a resource contains 20 units, regenerates at 3 units per second, and the simulation advances by 4 seconds. The attempted increase is 12 units. If the resource's maximum capacity is 30, its new quantity is 30, not 32.

In short:

`new quantity = the smaller of (maximum capacity) and (current quantity + regenerated amount)`

This describes resource accounting. It does not, by itself, establish that an environment is sustainable or ecologically stable.

## 4. Energy, lifespan and survival

Agents have energy and an age. Energy consumption is limited by the energy available: an agent cannot spend more energy than it has. Energy restoration is capped at the agent's maximum energy.

In the lifecycle implementation, an agent dies when its energy reaches zero or its age reaches its maximum lifespan. Restoring energy does not revive an agent that has already died.

There is deliberately no single universal energy-cost equation in this guide. The exact cost depends on the relevant simulation update path and configuration, so a research claim about a particular action must point to that implementation and its evidence.

## 5. Fitness: what does “doing well” mean?

Evolutionary selection needs a score to compare agents. ARENA's fitness evaluator combines two quantities:

- how many resources an agent collected; and
- how long it survived.

The general rule is:

`fitness = (resource weight × resources collected) + (survival weight × survival time)`

With the default weights of 1, an agent that collected 8 resource units and survived for 12 time units would receive a score of 20.

That score only describes the objective chosen by this fitness function. It is **not** a direct measure of intelligence, adaptability or welfare. Changing the weights changes what the selection process rewards.

## 6. Selection and reproduction

Once agents have fitness scores, a selection strategy chooses candidates.

### Ranked selection

Ranked selection sorts living agents from highest fitness to lowest. With the default selection ratio of 0.5, it selects the top half, rounding the selected count up when necessary.

For example, if there are 9 living agents, half is 4.5, so the selector chooses 5.

### Tournament selection

Tournament selection repeatedly samples a small group of remaining candidates and chooses the highest-fitness member of that group. ARENA's default tournament size is 3. Winners are removed from the candidate pool, so the same agent is not selected twice in one pass.

These are two different selection procedures. Tournament selection is not simply a formula that assigns each agent a probability proportional to its fitness.

### Reproduction energy transfer

The current reproduction manager uses a default threshold of 60 energy and transfers 30 energy from an eligible parent to its offspring. The parent's energy decreases by the amount the offspring receives.

Genome inheritance through mutation applies when the parent has a neural genome. The earlier lifecycle stages should not be described as genetic inheritance before that genome-bearing integration.

## 7. Mutation: introducing variation

A neural genome is a collection of numerical parameters. Mutation introduces small random changes to some of those parameters.

For each parameter:

1. ARENA decides whether it will be mutated. The default probability is 0.1, or 10%.
2. If selected, a random adjustment is drawn from a Gaussian (normal) distribution centred on zero.
3. The adjustment is added to the original parameter.

The default mutation strength, which controls the spread of those random adjustments, is 0.1. The random generator can be seeded so a run can be repeated under the same conditions.

Mutation creates variation; it does not guarantee that the variation will improve fitness.

## 8. Neural networks: turning inputs into outputs

ARENA implements feedforward neural networks with a hidden layer. In plain terms:

1. The network receives numerical inputs.
2. The hidden layer combines those inputs using weights and biases.
3. A `tanh` activation transforms the hidden values.
4. The output layer combines the hidden values and produces predictions or action scores.

There are two different networks in the documented Phase 8 work:

| Network | Inputs | Hidden units | Outputs | Purpose |
|---|---:|---:|---:|---|
| 2–16–1 | 2 | 16 | 1 | Controlled numerical prediction experiments (M79–M81) |
| 11–16–4 | 11 | 16 | 4 | Agent action policy and imitation learning (M82–M83) |

The 2–16–1 network has 65 trainable parameters. The 11–16–4 network has 260. They serve different purposes, so results from one should not be presented as results from the other.

### What are weights and biases?

Weights determine how strongly one value influences another. Biases shift the value before the activation function is applied. Training changes these parameters so the network's predictions can better match its targets.

### How does the network learn?

ARENA's supervised-learning code uses **mean squared error (MSE)**. It measures the average squared difference between predictions and target values.

For example, if a model predicts 4 when the target is 5, the squared error for that prediction is 1. Larger errors receive a larger penalty because the difference is squared.

**Backpropagation** works backwards through the network to calculate how each weight and bias contributed to the error. It uses the chain rule from calculus to calculate gradients.

**Gradient descent** then adjusts the parameters in the direction that reduces the loss:

`new parameter = old parameter − (learning rate × gradient)`

The learning rate controls the size of each update. A rate that is too large can make training unstable; a rate that is too small can make learning slow. The M79–M81 records investigate learning-rate behaviour in the 2–16–1 numerical network.

**A small MSE example:** suppose the targets are `[3, 5]` and the predictions are `[2, 7]`. The errors are `−1` and `+2`; squaring gives `1` and `4`. Their mean is `(1 + 4) / 2 = 2.5`. This is an arithmetic teaching example, not an ARENA experiment result.

### Xavier initialization

Before training, network weights need starting values. ARENA uses Xavier uniform initialization: weights are drawn from a range whose size depends on the number of inputs and outputs in the layer. Biases start at zero.

The purpose is to help control the scale of activations at the beginning of training. It does not guarantee successful learning.

## 9. Imitation learning: learning from demonstrations

In imitation learning, a teacher policy supplies an example observation and the action it would choose. The neural policy learns to reproduce those choices.

ARENA's agent policy has four action outputs in this fixed order:

1. SEEK_RESOURCE
2. AVOID_AGENT
3. AVOID_BOUNDARY
4. IDLE

The training target uses a bipolar encoding. The teacher-selected action receives +1 and the other three actions receive −1.

For example, if the teacher chooses SEEK_RESOURCE, the target is:

`[+1, −1, −1, −1]`

The network is trained with MSE. It is not a softmax/cross-entropy classifier.

A useful evaluation measure is **recall**: among the examples that truly belong to an action class, what fraction did the model identify correctly? Raw network predictions and actions after the availability mask are different things. A mask can prevent an unavailable action from being executed, but it does not retroactively make the network's raw prediction correct.

See the [M82 imitation-learning record](../../evidence/experiments/ARENA-P8-M82.md) and [M83 simulation evaluation](../../evidence/experiments/ARENA-P8-M83.md) for the actual comparisons and their limitations.

## 10. Reinforcement learning: learning from consequences

M84–M86 implement **tabular Q-learning**. The agent observes a discrete state, takes an action, receives a reward and observes the next state.

A Q-value is an estimate of how useful an action is in a particular state. The update moves the current estimate towards:

- the reward just received; plus
- the best estimated future value from the next state, discounted by how far into the future it is.

The learning rate controls how strongly the estimate changes. The discount factor controls how much future rewards matter.

In shorthand:

`updated Q-value = old Q-value + learning rate × (new target − old Q-value)`

The target is the observed reward plus the discounted best next-state value. A terminal transition has no future-state value to add.

**A small Q-learning example:** imagine the current Q-value is `2`, the reward is `1`, the learning rate is `0.1`, the discount factor is `0.9`, and the best next-state Q-value is `4`. The target is `1 + (0.9 × 4) = 4.6`. The update moves 10% of the way from `2` towards `4.6`, giving `2 + 0.1 × (4.6 − 2) = 2.26`. These numbers only demonstrate the arithmetic; they are not measurements from M84–M86.

### Exploration and epsilon

An epsilon-greedy policy usually chooses a random action with probability epsilon; otherwise, it chooses the best-known action. This lets the agent explore instead of always repeating what it currently believes is best.

ARENA decays epsilon over training but does not allow it to fall below a configured minimum. In M86, exploration was still active at the end of the recorded training period.

### What “tabular” means

The Q-values are stored in a table indexed by a hand-designed discrete state and action. ARENA converts continuous perception values into categories such as LOW, MEDIUM and HIGH energy, and nearby or distant resource conditions.

This is **not** a deep Q-network (DQN). The documented M86 setup used five seeds with 100 training episodes per seed. Those records describe training behaviour; they do not, on their own, prove generalisation to unseen environments or conditions.

See the [M84–M86 evidence record](../../evidence/experiments/ARENA-P8-M84-M86.md) for the configuration and measured results.

## 11. Understanding averages and variation

Experiments often repeat a run with different random seeds. A **mean** is the arithmetic average of the observations being summarized.

A **sample standard deviation** describes how spread out those observations are around their mean. A larger value means the observations varied more in that sample.

These quantities must be interpreted at the correct level. An observation might be an individual episode, a mean calculated for one seed, or a separate experiment execution. Episodes produced under the same seed are not additional independent seeds.

Standard deviation is not the same as a confidence interval, standard error or statistical significance test. A mean and standard deviation alone do not establish that one method is statistically better than another.

**A small summary example:** for the three values `2`, `4` and `6`, the mean is `4`. Their sample standard deviation is `2`. In a real experiment, the report must also explain what each value represents and whether the observations are independent. A seed is a starting value for a pseudo-random number generator; repeating an experiment with different seeds helps reveal sensitivity to random choices, but several episodes from one seed are not several independent seeds.

## 12. A short glossary

| Term | Plain-English meaning |
|---|---|
| **Observation** | The numerical information an agent receives about its current surroundings. |
| **State** | The representation used by a decision method to describe the situation in which it must act. ARENA's tabular learner uses a hand-designed, discrete state. |
| **Action** | A choice available to the agent, such as seeking a resource or avoiding a boundary. |
| **Reward** | A numerical signal assigned to a transition to encourage or discourage particular outcomes. It is not automatically the same thing as fitness. |
| **Fitness** | The score used by an evolutionary selection procedure to rank agents against a chosen objective. |
| **Parameter** | A numerical value the model can adjust, such as a neural-network weight or bias. |
| **Loss** | A numerical measure of prediction error that supervised training attempts to reduce. |
| **Gradient** | Information about how a small change to a parameter would change the loss. |
| **Learning rate** | A multiplier controlling the size of a gradient-based parameter update. |
| **Q-value** | The learner's current estimate of the long-term value of taking a particular action in a particular state. |
| **Terminal transition** | A transition after which the episode has ended; there is no next-state value to add to its Q-learning target. |
| **Seed** | A value used to initialise a pseudo-random number generator so random choices can be controlled and repeated under a specified setup. |
| **Reproducibility** | The ability to repeat an experiment under sufficiently specified conditions and assess whether its results are consistent. A complete configuration alone does not prove that a historical run can be reproduced. |

## 13. Where to go next

- [Full Mathematical Foundations](mathematical-foundations.md) — complete notation, implementation-level equations and source references.
- [Research History](../history/research-history.md) — how ARENA developed across its phases.
- [ARENA Milestone Catalogue](../../evidence/arena-milestone-catalogue.md) — the detailed milestone chronology.
- [Phase 8 Research Audit](../../evidence/phase-8-audit.md) — research strands and evidence boundaries.
- [Experiment Archive](../../evidence/experiments/) — configurations, measurements and limitations for the documented experiments.

**Keep this distinction in mind:** implementation tells us what the system does; tests tell us whether specified behaviour is checked; experiments tell us what happened under particular conditions. Those are related, but they are not interchangeable.
