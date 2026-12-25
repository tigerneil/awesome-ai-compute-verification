# Engineering Trustworthy Machine-Learning Operations with Zero-Knowledge Proofs (ZKMLOps)

First public date: 2025-05-26 (arXiv v1).

Authors: Filippo Scaramuzza, Giovanni Quattrocchi, Damian A. Tamburri.

Classification: ZKML & Proof Systems (2025 survey).

## Method summary

Applies a software-engineering lens to ZKP-enhanced ML across the adapted Team Data Science Process (TDSP) lifecycle to define *ZKMLOps*:

1. **Five protocol selection criteria**: Identifies non-interactivity, transparent setup, standard representations, succinctness, and post-quantum security as the core engineering axes for regulated AI verification.
2. **TDSP lifecycle coverage audit**: Maps existing ZKML systems across *Data & Preprocessing*, *Training & Offline Metrics*, *Inference*, and *Online Metrics*.
3. **Imbalance discovery**: Shows the literature heavily concentrates on inference verification while data preprocessing, feature engineering, and online monitoring remain severely underexplored.

## Mathematical formulation

Scores candidate ZKP protocols $p \in \mathcal{P}$ against regulated lifecycle requirements $R_{\mathrm{EU\text{-}AI}}$ across the 5-dimensional suitability vector:

$$
\mathbf{u}(p) = \big(u_{\text{NI}},\; u_{\text{transp}},\; u_{\text{std}},\; u_{\text{succ}},\; u_{\text{PQ}}\big) \in [0, 1]^5
$$

Balanced ZKMLOps requires covering every pipeline stage $s \in \{\text{data}, \text{train}, \text{infer}, \text{monitor}\}$, not merely minimizing latency on $s = \text{infer}$.

## Evaluation and evidence boundary

* **Reported scope**: Two-phase systematic literature review categorizing ZKP backends and ML operations verification targets against EU AI Act / Trustworthy AI compliance objectives.
* **Evidence boundary**: Survey/framework synthesis rather than a runnable ZKMLOps orchestrator; identifies practical gaps around standard circuit serialization and continuous online drift verification.

## Sources and artifacts

* Paper: [arXiv:2505.20136](https://arxiv.org/abs/2505.20136)
