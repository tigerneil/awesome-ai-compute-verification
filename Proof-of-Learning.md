# Proof-of-Learning: Definitions and Practice

First public date: 2021-03-09 (arXiv v1). Conference venue: IEEE S&P 2021.

Authors: Hengrui Jia, Mohammad Yaghini, Christopher A. Choquette-Choo, Natalie Dullerud, Anvith Thudi, Varun Chandrasekaran, Nicolas Papernot.

Classification: Proof-of-Learning & Audits (IEEE S&P 2021).

## Method summary

Proof-of-Learning (PoL) introduced a non-cryptographic audit log proving that an entity expended the SGD computation required to obtain a released model:

1. **SGD trajectory logging**: Records model weights $W_t$, mini-batch data indices $I_t$, and optimizer hyperparameters every $k$ iterations as proof certificate $\mathcal{P} = (\mathbb{W}, \mathbb{I}, \mathbb{H}, \mathbb{A})$.
2. **Tolerance-based partial replay**: A verifier replays only the largest-update steps (top-$q$ by $\|\Delta W_t\|$) and checks whether the recomputed weights match logged checkpoints within hardware-noise tolerance $\delta$.
3. **Model ownership & Byzantine training**: Targets resolving IP ownership disputes over stolen weights and catching lazy workers in distributed training.

## Mathematical formulation

For logged checkpoint interval $[t, t+k]$ and deterministic/hardware-noisy SGD operator $g$, PoL verifies step distance against threshold $\delta$ (and flags spoofing when cumulative step cost diverges):

$$
d\Big(W_{t+k},\; g^k(W_t, \mathcal{B}_{t:t+k-1}, h_t)\Big) \le \delta \qquad \forall t \in \mathcal{S}_{\text{top-}q}
$$

The authors conjectured $(\epsilon, \delta)$-unforgeability: generating a valid $\mathcal{P}$ without executing honest SGD costs at least as much compute as training honestly.

## Evaluation and evidence boundary

* **Reported scope**: IEEE S&P 2021; empirically tested on vision models (CIFAR-10/ImageNet variants) demonstrating tolerance to benign GPU/software variance across accelerators.
* **Evidence boundary**: Later falsified for worst-case Byzantine adversaries by [PoL is Currently More Broken Than You Think](PoL-Broken.md), which constructs reproducible low-cost spoofing trajectories passing threshold $\delta$ without honest training.

## Sources and artifacts

* Paper: [arXiv:2103.05633](https://arxiv.org/abs/2103.05633)
