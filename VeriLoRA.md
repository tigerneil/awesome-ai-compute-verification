# VeriLoRA: Fine-Tuning Large Language Models with Verifiable Security via Zero-Knowledge Proofs

First public date: 2025-08-29 (arXiv v1). Conference venue: NDSS 2026.

Authors: Guofu Liao, Taotao Wang, Shengli Zhang, Jiqun Zhang, Shi Long, Dacheng Tao.

Classification: ZKML & Proof Systems (NDSS 2026).

## Method summary

VeriLoRA extends zero-knowledge proof of training to Parameter-Efficient Fine-Tuning (LoRA) on modern multi-billion-parameter LLMs:

1. **Frozen-base + low-rank decomposition**: Exploits the fact that base weight $W_0$ stays frozen during LoRA fine-tuning, fixing its polynomial commitment once while proving updates only on compact low-rank adapters $(A, B)$.
2. **End-to-end Transformer fine-tuning proofs**: Combines lookup arguments, sumcheck protocols, and polynomial commitments to prove forward propagation, backward gradients, and adapter updates privately on untrusted GPUs.
3. **13B-scale GPU implementation**: Demonstrates that adapter-scoped zkPoT brings verifiable LLM specialization down from infeasible full-weight proving to tractable single-GPU workloads.

## Mathematical formulation

For frozen pretrained weight matrix $W_0 \in \mathbb{R}^{d \times k}$ and trainable low-rank factors $B \in \mathbb{R}^{d \times r}$, $A \in \mathbb{R}^{r \times k}$ with $r \ll \min(d, k)$, the forward activation and gradient update satisfy:

$$
h = W_0 x + \frac{\alpha}{r} B(Ax), \qquad \Delta B = -\eta\,\frac{\alpha}{r}\,(g_h x^\top) A^\top, \qquad \Delta A = -\eta\,\frac{\alpha}{r}\,B^\top (g_h x^\top)
$$

Because $W_0$ is invariant, $\mathrm{com}(\widetilde{W}_0)$ is computed once offline and reused across all steps; proving cost is dominated by opening commitments and rank-$r$ adapter arithmetic (profiled in [Verifiable AI Infra](Verifiable-AI-Infra.md)).

## Evaluation and evidence boundary

* **Reported scope**: Accepted at NDSS 2026; validated on CUDA GPUs across open-source LLMs up to LLaMA-13B, certifying forward, backward, and parameter update steps while protecting private training data and weights.
* **Evidence boundary**: Applies to LoRA fine-tuning rather than full-parameter pre-training; as noted in [Verifiable AI Infra](Verifiable-AI-Infra.md), fixed-weight commitment openings remain significant and 13B configurations require 80 GB GPUs rather than 40 GB cards.

## Sources and artifacts

* Paper: [arXiv:2508.21393](https://arxiv.org/abs/2508.21393)
