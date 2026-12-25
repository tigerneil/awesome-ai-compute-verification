# Proof-of-Machine-Learning-Inference: Mining Knowledge, Not Hashes

First public date: 2026-10-19 (arXiv v1).

Authors: Wan Ki Wong, Michele Ciampi, Rik Sarkar.

Classification: Proof-of-Learning & Audits (2026 preprint).

## Method summary

Proof-of-ML-Inference (PoML) replaces wasteful SHA-256 Proof-of-Work mining with useful user-requested LLM and diffusion inference:

1. **Formalized ML-inference-as-PoW assumptions**: Identifies exact computational properties (unpredictability, non-amortizability, fast verifiability/cost asymmetry) required for ML inference outputs to act as valid consensus puzzles.
2. **Bitcoin Backbone reduction**: Formally reduces consensus safety and liveness of PoML to the canonical Bitcoin Backbone protocol model.
3. **Calibrated block-time stability**: Demonstrates how difficulty adjustment adapts to heterogeneous inference workloads (LLMs and diffusion models) to maintain stable block-production intervals.

## Mathematical formulation

A miner solves block candidate $B$ by executing assigned inference query $q$ on committed model $M$ producing verifiable output $y$ whose cryptographic digest satisfies target difficulty $T$:

$$
H\big(\mathrm{prev\_hash} \| \mathrm{txs} \| q \| y \| \mathrm{nonce}\big) < T, \qquad \text{valid}(M, q, y) = 1
$$

To prevent precomputation and grinding, $q$ must be drawn freshly from the mempool/challenge beacon and verified at cost $C_V \ll C_P$ before accepting the mined block into the canonical chain.

## Evaluation and evidence boundary

* **Reported scope**: Formal security reduction to the Bitcoin Backbone model plus empirical simulation demonstrating stable block-time rates calibrated across LLM and diffusion inference workloads.
* **Evidence boundary**: Requires a lightweight, sound inference-validity check (`valid(M, q, y)`)—itself bounded by the overhead and assumptions of ZKML, [TOPLOC](TOPLOC.md), or optimistic schemes—and evaluates block-time dynamics in simulation rather than a live mainnet.

## Sources and artifacts

* Paper: [arXiv:2610.26713](https://arxiv.org/abs/2610.26713)
