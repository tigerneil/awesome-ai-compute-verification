# opML: Optimistic Machine Learning on Blockchain

First public date: 2024-01-31 (arXiv v1).

Authors: KD Conway, Cathie So, Xiaohang Yu, Kartin Wong.

Classification: Optimistic & Sampling (2024 preprint).

## Method summary

opML replaces heavyweight zero-knowledge proof generation with an interactive fraud-proof dispute game inspired by optimistic rollups:

1. **Optimistic execution + staking**: A submitter posts the ML inference output $y$ and a financial bond without computing a cryptographic proof up front; validators accept $y$ unless challenged within a dispute window.
2. **Bisection interactive fraud proof**: If a challenger disputes $y$, both parties iteratively bisect the deterministic Fraud Proof Virtual Machine (FPVM) execution trace over a binary tree until pinpointing a single divergent instruction.
3. **Single-step on-chain arbitration**: Only one primitive opcode is re-executed by the L1 smart contract (or multi-phase state transition), slashing the dishonest party's stake.

## Mathematical formulation

Let $\tau = (s_0, s_1, \dots, s_T)$ denote the Merkle-committed execution trace of deterministic program $M(x)$ of length $T$, where $s_t = \delta(s_{t-1})$. During bisection over interval $[L, R]$ with midpoint $m = \lfloor (L + R)/2 \rfloor$, the dispute shrinks logarithmically per round:

$$
(L', R') = \begin{cases} [L, m] & \text{if } H(s_m^{\mathcal{P}}) \neq H(s_m^{\mathcal{C}}) \\ [m, R] & \text{otherwise} \end{cases}, \qquad R_{\text{rounds}} = \lceil \log_2 T \rceil
$$

Honest behavior is Nash-incentivized whenever bond/slashing penalty $S$ exceeds the cost of honest execution plus challenge fee $c_v$: $S > c_v + \Delta_{\text{profit}}$.

## Evaluation and evidence boundary

* **Reported scope**: Demonstrates executing and optimistically verifying large models—including 7B-LLaMA—on commodity PCs without GPUs using multi-phase FPVM execution.
* **Evidence boundary**: Assumes at least one honest active watcher/challenger (any-trust assumption), introduces delayed finality during the challenge window, and offers *no* input or weight privacy on its own (addressed via hybrid [opp/ai](opp-ai.md)). Also requires deterministic software/floating-point execution across heterogeneous hardware (compare [Verde](Verde.md)).

## Sources and artifacts

* Paper: [arXiv:2401.17555](https://arxiv.org/abs/2401.17555)
