# INTELLECT-2: A Reasoning Model Trained Through Globally Decentralized RL

First public date: 2025-05-12 (arXiv v1).

Authors: Prime Intellect Team, Sami Jaghouar, Justus Mattern, Jack Min Ong, Jannik Straube, Manveer Basra, Aaron Pazdera, Kushal Thaman, Matthew Di Ferrante, Felix Gabriel, Fares Obeid, Kemal Erdem, Michael Keiblinger, Johannes Hagemann.

Classification: Compute Governance & Agents (2025 systems milestone).

## Method summary

INTELLECT-2 is the first globally distributed reinforcement learning (GRPO) training run of a 32B-parameter reasoning model across permissionless, untrusted community GPUs:

1. **PRIME-RL asynchronous decentralized stack**: Decouples rollout generation (performed on dynamic heterogeneous volunteer GPUs) from centralized/coordinated gradient updates with stability modifications to GRPO.
2. **TOPLOC verifiable rollouts**: Verifies every untrusted inference worker's rollout activations using [TOPLOC](TOPLOC.md) LSH polynomial commitments so malicious or degraded nodes cannot poison RL rewards.
3. **SHARDCAST weight broadcasting**: Efficiently disseminates updated 32B policy checkpoints across high-latency public-internet links.

## Mathematical formulation

Each RL batch aggregates rollout groups $\{y_i\}_{i=1}^G$ returned by untrusted workers accompanied by [TOPLOC](TOPLOC.md) activation digests $\pi_i^{\text{TOPLOC}}$. Only verified rollouts enter the asynchronous GRPO policy objective:

$$
\mathcal{V}_{\text{batch}} = \big\{(x, y_i) : \mathsf{VerifyTOPLOC}(x, y_i, \pi_i, \theta_{t-\Delta}) = 1\big\}, \qquad \hat{A}_i = \frac{R_i - \mu_R}{\sigma_R + \delta}
$$

By rejecting forged/quantized rollouts *before* advantage normalization, decentralized asynchronous RL preserves training integrity over untrusted internet peers.

## Evaluation and evidence boundary

* **Reported scope**: Open-sourced 32B reasoning model, code (`prime-rl`), and data; surpasses `QwQ-32B` on mathematics and coding reasoning benchmarks via globally permissionless RL rollouts.
* **Evidence boundary**: Verifies *inference rollouts* via TOPLOC rather than cryptographically proving the backward gradient update itself; asynchronous staleness and verifier capacity still bound scaling across fully Byzantine training participants (see [Decentralized AI Gov](Decentralized-AI-Gov.md)).

## Sources and artifacts

* Paper: [arXiv:2505.07291](https://arxiv.org/abs/2505.07291)
* Code: [PrimeIntellect-ai/prime-rl](https://github.com/PrimeIntellect-ai/prime-rl)
