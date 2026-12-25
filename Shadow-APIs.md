# Real Money, Fake Models: Deceptive Model Claims in Shadow APIs

First public date: 2026-03-02 (arXiv v1). Conference venue: ACM CCS 2026.

Authors: Yage Zhang, Yukun Jiang, Zeyuan Chen, Michael Backes, Xinyue Shen, Yang Zhang.

Classification: Determinism & API Audits (ACM CCS 2026).

## Method summary

Presents the first systematic multi-dimensional audit of *shadow APIs*—unauthorized third-party proxies reselling frontier closed models (e.g., GPT-5, Gemini-2.5) at discounted rates or bypassing regional controls:

1. **Ecosystem & academic-impact mapping**: Identifies 17 shadow API providers cited/used across 187 academic papers (with the largest exceeding 58,000 GitHub stars and 5,900 citations).
2. **Utility, safety & fingerprint auditing**: Compares official vs. shadow endpoints across benchmark performance, refusal/safety consistency, and model-identity fingerprinting.
3. **Empirical fraud & volatility evidence**: Documents widespread silent degradation, deceptive model substitution claims, and rapid provider churn undermining scientific reproducibility.

## Mathematical formulation

Auditing compares official API response distribution $\mathbb{P}_{\text{off}}$ against shadow endpoint $\mathbb{Q}_{\text{sh}}$ across task accuracy drop $\Delta_{\text{acc}}$, safety shift $\Delta_{\text{safe}}$, and identity-fingerprint rejection rate $r_{\text{fp}}$:

$$
\Delta_{\text{acc}} = \mathrm{Acc}(\mathbb{P}_{\text{off}}) - \mathrm{Acc}(\mathbb{Q}_{\text{sh}}), \qquad r_{\text{fp}} = \frac{1}{K}\sum_{k=1}^{K} \mathbb{I}\big[\mathsf{VerifyFP}(y_k^{\text{sh}}, M_{\text{claim}}) = 0\big]
$$

Sustained gaps across all three axes provide converging forensic evidence of silent model substitution or stripped safety filtering.

## Evaluation and evidence boundary

* **Reported scope**: Accepted at ACM CCS 2026; uncovered up to 47.21% performance divergence, unpredictable safety-behavior shifts, and 45.83% identity-fingerprint verification failure rates across audited shadow APIs (with 4 of 17 providers shutting down during the study).
* **Evidence boundary**: Black-box auditing cannot definitively reconstruct the substitute model's exact weights or isolate whether divergence stems from silent routing, truncation, quantization, or injected system prompts; contrasts with cryptographic receipts ([OpenPCC](OpenPCC.md), [zkLLM](zkLLM.md)).

## Sources and artifacts

* Paper: [arXiv:2603.01919](https://arxiv.org/abs/2603.01919)
