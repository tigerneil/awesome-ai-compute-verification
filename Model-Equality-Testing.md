# Model Equality Testing: Which Model Is This API Serving?

First public date: 2024-10-26 (arXiv v1). Conference venue: ICLR 2025.

Authors: Irena Gao, Percy Liang, Carlos Guestrin.

Classification: Determinism & API Audits (ICLR 2025).

## Method summary

Model Equality Testing formalizes auditing black-box LLM inference APIs (which may silently quantize, watermark, or substitute models) as a rigorous statistical two-sample test:

1. **Black-box output distribution testing**: Compares text samples drawn from an audited API endpoint $\mathbb{Q}$ against samples from a known reference model distribution $\mathbb{P}$ without needing weights, activations, or hardware access.
2. **String-kernel Maximum Mean Discrepancy (MMD)**: Constructs a powerful non-parametric MMD test over text strings that detects subtle behavioral distortions from INT4/FP8 quantization, fine-tuning, or model substitution.
3. **Commercial endpoint audit**: Audited 31 commercial API endpoints serving four Llama models in Summer 2024, uncovering significant silent deviations.

## Mathematical formulation

Given reference outputs $X_1, \dots, X_m \sim \mathbb{P}$ and API outputs $Y_1, \dots, Y_n \sim \mathbb{Q}$ with positive-definite string kernel $k(u, v)$, the unbiased squared Maximum Mean Discrepancy statistic is:

$$
\widehat{\mathrm{MMD}}^2(X, Y) = \frac{1}{m(m-1)}\sum_{i\neq j} k(X_i, X_j) + \frac{1}{n(n-1)}\sum_{i\neq j} k(Y_i, Y_j) - \frac{2}{mn}\sum_{i,j} k(X_i, Y_j)
$$

The null hypothesis $H_0 : \mathbb{P} = \mathbb{Q}$ is rejected via permutation p-value below significance level $\alpha$.

## Evaluation and evidence boundary

* **Reported scope**: ICLR 2025; median 77.4% detection power across quantization/watermark/finetune distortions using an average of just 10 samples per prompt; found 11 of 31 commercial Llama API endpoints differed statistically from Meta reference weights.
* **Evidence boundary**: Assumes single-reference null $\mathbb{P}$; legitimate undocumented serving variations (temperature tweaks, default system prompts, repetition penalties) can trigger false alarms under a point null—directly addressed by [API-TAIL](API-TAIL.md).

## Sources and artifacts

* Paper: [arXiv:2410.20247](https://arxiv.org/abs/2410.20247)
