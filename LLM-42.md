# LLM-42: Enabling Determinism in LLM Inference with Verified Speculation

First public date: 2026-01-25 (arXiv v1). Conference venue: SOSP 2026.

Authors: Raja Gond, Aditya K Kamath, Ramachandran Ramjee, Ashish Panwar.

Classification: Determinism & API Audits (SOSP 2026).

## Method summary

LLM-42 delivers bitwise-deterministic LLM serving without rewriting optimized GPU kernels or paying fixed batch-invariance penalties on non-deterministic traffic:

1. **Speculate-fast, verify-deterministically loop**: Inspired by speculative decoding, decodes tokens on the standard high-throughput non-deterministic fast path and replays candidate tokens periodically under a fixed-shape deterministic schedule.
2. **Rollback only on divergence**: Commits tokens whose deterministic verification matches the speculative draft and rolls back only when floating-point batching actually flips an emitted token.
3. **Pay-as-you-go determinism**: Reuses existing vendor kernels nearly unchanged, charging determinism overhead *only* in proportion to requests requesting verifiable reproducibility.

## Mathematical formulation

Given fast-path candidate sequence $\hat{y}_{t:t+k-1}$ generated under dynamic batch $\mathcal{B}$, the verifier computes fixed-shape deterministic outputs $y^*_{t:t+k-1}$ in a parallel batch check. Accepted prefix length $\ell$ satisfies:

$$
\ell = \max\!\Big\{j \in [0, k] : \hat{y}_{t+i} = y^*_{t+i} \;\forall i < j\Big\}
$$

Because token agreement probability $p_{\text{agree}} \approx 1$ when sequences remain in consistent numerical states, amortized cost approaches $1/k$ parallel verification passes per committed block plus rare rollback cost $(1 - p_{\text{agree}}^{k})$.

## Evaluation and evidence boundary

* **Reported scope**: Published in SOSP 2026 (`pp. 916–931`); open-sourced by Microsoft Research, enabling opt-in bitwise determinism on existing vLLM/GPU kernels with overhead proportional only to deterministic traffic share.
* **Evidence boundary**: When 100% of traffic requires strict token-by-token determinism under extreme near-tie logits, rollback rates increase relative to tuned static-selection engines like [Detent](Detent.md) (which runs batch-invariantly in one pass).

## Sources and artifacts

* Paper: [arXiv:2601.17768](https://arxiv.org/abs/2601.17768)
* Code: [microsoft/llm-42](https://github.com/microsoft/llm-42)
