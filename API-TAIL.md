# API-TAIL: Detecting Model Substitution in LLM APIs through Temperature-Aligned Likelihood Tails

First public date: 2026-10-27 (arXiv v1).

Authors: Haocheng Mei, Yuchuan Tian, Ye Yuan, Chao Xu, Allen Chen, Kai Han, Yunhe Wang.

Classification: Determinism & API Audits (2026 preprint).

## Method summary

API-TAIL solves the harder *partial-substitution* black-box API audit problem under realistic undocumented provider decoding settings:

1. **Composite-null formulation**: Accounts for honest providers tweaking temperature, top-$p$/top-$k$, repetition penalties, or default system prompts—preventing false positives that plague point-null MMD tests ([Model Equality Testing](Model-Equality-Testing.md)).
2. **Batch-level effective temperature alignment**: Absorbs benign global serving shifts by fitting a single effective temperature parameter $\hat{T}$ that centers standardized surprisal scores across the audited batch.
3. **Anomalous likelihood tail test**: Flags partial silent routing whenever the count of remaining extreme-surprisal tail responses exceeds a threshold calibrated across legitimate configurations.

## Mathematical formulation

For prompt–response pair $(x_i, y_i)$ evaluated under the claimed reference model logits $z_t(x_i, y_{<t})$ at effective temperature $T$, let $S_T(x_i, y_i)$ be the standardized sequence surprisal score (negative log-likelihood minus its entropy-scaled expectation). API-TAIL first aligns batch temperature $\hat{T}$ to absorb global shifts, then counts tail outliers:

$$
\hat{T} = \arg\min_T \; \left|\mathrm{median}_i\, Z_T(x_i, y_i)\right|, \qquad \Lambda_{\text{TAIL}} = \sum_{i=1}^{n} \mathbb{I}\big[Z_{\hat{T}}(x_i, y_i) > \tau\big]
$$

The endpoint is flagged iff $\Lambda_{\text{TAIL}} > c_\alpha$, where $c_\alpha$ is calibrated against the worst-case legitimate serving configuration under the composite null $\mathcal{H}_0$.

## Evaluation and evidence boundary

* **Reported scope**: Evaluated on real-world commercial API responses and constructed partial-substitution mixtures; controls false alarms across diverse honest providers and detects low-rate substitution with smaller query budgets than adapted rank- and MMD-based baselines.
* **Evidence boundary**: Requires white-box/logit access to the *claimed reference model* (e.g., open-weight or auditor-held reference) to score surprisal; statistical black-box detection rather than per-query cryptographic soundness.

## Sources and artifacts

* Paper: [arXiv:2610.36801](https://arxiv.org/abs/2610.36801)
* Code: [TokenRhythm/API-TAIL](https://github.com/TokenRhythm/API-TAIL)
