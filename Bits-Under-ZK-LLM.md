# Bits Under ZK-LLM: Evaluating Zero-Knowledge-Friendly Quantization for Verifiable Private LLM Inference

First public date: 2026-09-29 (arXiv v1).

Authors: Taeung Yoon, Yupeng Zhang, Xiaojing Liao.

Classification: ZKML & Proof Systems (2026 preprint).

## Method summary

Delivers the first systematic empirical study of how weight, activation, and lookup-table quantization affect both accuracy and proving cost in ZK-LLMs:

1. **Formalized ZK-friendly quantization**: Captures finite-field arithmetic constraints, range checks, nonlinear lookup sizes, and rescaling costs—unlike standard GPU quantization heuristics that optimize only VRAM/INT4 latency.
2. **9-model evaluation up to 30B MoE**: Benchmarks Qwen2.5-14B, MoE model Qwen3-30B-A3B, and seven additional LLMs across the full `(W, A, LUT)` precision space.
3. **Key empirical surprises**: Proves activation precision matters far more than weight precision, pinpoints **RMSNorm inverse-square-root lookups** as a dominant bottleneck, and reveals that shrinking bit-width/table size does *not* automatically yield proportional end-to-end proving speedups.

## Mathematical formulation

Quantizing real tensors into fixed-point integers with scale $s$ and bit-width $b$ induces both model perplexity loss $\Delta \mathrm{PPL}(b_W, b_A, b_L)$ and circuit constraint cost $C_{\text{ZK}}$:

$$
C_{\text{ZK}}(b_W, b_A, b_L) = c_{\text{lin}} N_{\text{MAC}} + c_{\text{range}}(b_A) N_{\text{act}} + c_{\text{LUT}}(b_L) N_{\text{nl}}
$$

For RMSNorm $\mathrm{RMS}(x) = x \cdot \left(\frac{1}{d}\sum_j x_j^2 + \epsilon\right)^{-1/2}$, selectively increasing lookup precision $b_L^{\text{inv\text{-}sqrt}}$ recovers near-baseline utility at minimal global proving penalty.

## Evaluation and evidence boundary

* **Reported scope**: Systematic evaluation across 9 LLMs (up to Qwen2.5-14B and Qwen3-30B-A3B MoE), providing operator-aware precision selection guidance for private verifiable LLM governance.
* **Evidence boundary**: Quantifies accuracy-vs-ZK-cost trade-offs across quantization schemes rather than introducing a new cryptographic proof system; exact runtime constants shift across GKR, lookup, and SNARK backends (compare [Verifiable AI Infra](Verifiable-AI-Infra.md)).

## Sources and artifacts

* Paper: [arXiv:2609.36437](https://arxiv.org/abs/2609.36437)
