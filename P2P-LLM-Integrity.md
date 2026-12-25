# Integrity of Peer-to-Peer Distributed LLM Inference under Malicious Nodes

First public date: 2026-07-21 (arXiv v1).

Authors: Mert Cihangiroglu, Antonino Nocera.

Classification: Optimistic & Sampling (2026 preprint).

## Method summary

This study detects malicious layer tampering in pipeline-parallel peer-to-peer LLM inference without recomputing forward passes or setting brittle absolute thresholds:

1. **Secret canary injection**: A client mixes a small set of secret canary prompts (whose reference intermediate activations are known in advance) indistinguishably into live user traffic routed across pooled consumer GPUs.
2. **One-pass activation drift scoring**: Reads each shard's output activation once without recomputation, measuring continuous drift distance from the canary reference rather than demanding exact hash equality.
3. **Threshold-free statistical ranking**: Separates benign hardware-induced floating-point noise distributions from malicious layer tampering as a two-distribution ranking test.

## Mathematical formulation

For canary input $c$ and shard $s$ producing activation $h_s(c)$ against precomputed benign reference $h_s^*(c)$, the node's drift score is measured as:

$$
d_s(c) = \big\|h_s(c) - h_s^*(c)\big\| \quad \text{testing} \quad H_0 : d_s \sim \mathcal{D}_{\text{benign}} \;\text{vs.}\; H_1 : d_s \sim \mathcal{D}_{\text{malicious}}
$$

Because real and canary inputs are indistinguishable, a malicious node attempting to corrupt probability $p$ of queries is detected with probability $\ge 1 - (1-p)^m$ across $m$ injected canaries.

## Evaluation and evidence boundary

* **Reported scope**: Pre-registered evaluation across 408 configurations achieves AUROC 1.0, ranking the malicious shard above every benign shard on every canary across all tested setups.
* **Evidence boundary**: Assumes canaries remain indistinguishable from ordinary queries and requires precomputing/obtaining trusted reference canary activations; provides continuous suspicion ranking rather than non-repudiable cryptographic fraud proofs for permissionless slashing.

## Sources and artifacts

* Paper: [arXiv:2607.19490](https://arxiv.org/abs/2607.19490)
