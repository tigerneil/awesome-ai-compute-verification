# Proof-of-Learning is Currently More Broken Than You Think

First public date: 2022-08-06 (arXiv v1). Conference venue: IEEE EuroS&P 2023.

Authors: Congyu Fang, Hengrui Jia, Anvith Thudi, Mohammad Yaghini, Christopher A. Choquette-Choo, Natalie Dullerud, Varun Chandrasekaran, Nicolas Papernot.

Classification: Proof-of-Learning & Audits (IEEE EuroS&P 2023).

## Method summary

This follow-up by the original [Proof-of-Learning](Proof-of-Learning.md) authors systematically dismantles the security assumptions of threshold-based PoL verification:

1. **Reproducible low-cost spoofing**: Constructs adversarial PoL forging algorithms that succeed reproducibly across varied verification hyperparameters at a fraction of honest training cost.
2. **Vulnerability taxonomy**: Pinpoints how non-zero reproduction tolerance $\delta$, step-selection heuristics (checking only top-$q$ updates), and floating-point variance allow spoofers to craft synthetic trajectories bridging stolen weights $W^*$.
3. **Reduction to open learning-theory problems**: Demonstrates that making PoL provably robust requires characterizing stochastic optimization landscapes and gradient uniqueness in deep networks.

## Mathematical formulation

To forge a valid transition from arbitrary starting point $W_0$ to stolen weights $W^*$, an adversary synthesizes small-step or cancellation trajectories satisfying the replay tolerance $\delta$ at each audited index $t$:

$$
\mathcal{P}_{\text{fake}} = \big\{(W_t, \mathcal{B}_t)\big\}_{t=0}^T : \quad W_T = W^*, \quad \max_{t \in \mathcal{S}_{\text{audit}}} \big\|W_{t+k} - g^k(W_t, \mathcal{B}_t)\big\| \le \delta
$$

Because honest GPU rounding noise enforces a lower bound $\delta \ge \delta_{\text{noise}} > 0$, tightening $\delta$ rejects honest provers while keeping $\delta$ loose leaves a persistent spoofing gap.

## Evaluation and evidence boundary

* **Reported scope**: IEEE EuroS&P 2023; demonstrates reproducible PoL spoofing across diverse configurations and verification parameters, establishing that heuristic threshold-PoL is unsafe under Byzantine adversaries.
* **Evidence boundary**: Applies to *non-cryptographic, zero-incentive* PoL; motivates either cryptographic proofs ([zkDL](zkDL.md), [Kaizen](Kaizen.md)), hardware roots of trust ([FlexHEG](FlexHEG.md)), or game-theoretic incentive-secure designs ([Incentive PoL](Incentive-PoL.md), [OVIG](OVIG.md)).

## Sources and artifacts

* Paper: [arXiv:2208.03567](https://arxiv.org/abs/2208.03567)
