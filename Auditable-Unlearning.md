# On the Necessity of Auditable Algorithmic Definitions for Machine Unlearning

First public date: 2021-10-22 (arXiv v1). Conference venue: USENIX Security 2022.

Authors: Anvith Thudi, Hengrui Jia, Ilia Shumailov, Nicolas Papernot.

Classification: Proof-of-Learning & Audits (USENIX Security 2022).

## Method summary

This USENIX Security 2022 paper establishes a fundamental impossibility result for verifying "right-to-be-forgotten" machine unlearning strictly from model parameters:

1. **Counterexample to approximate unlearning definitions**: Proves that parameter-closeness between an unlearned model and an exactly retrained model is ill-defined because two distinct datasets (one containing the forbidden point $z$) can produce identical final weights $W^*$.
2. **Trajectory-level forging**: Demonstrates that even inspecting a training trajectory cannot formally prove the absence of a specific data sample unless the algorithm itself is auditable.
3. **Shift to algorithmic auditability**: Concludes that unlearning verification must certify execution of a designated, externally auditable unlearning algorithm (e.g., via [Proof-of-Learning](Proof-of-Learning.md) logs or zkPoU circuits).

## Mathematical formulation

Let $\mathcal{D}$ be a training set containing sample $z$ and $\mathcal{D}' = \mathcal{D} \setminus \{z\}$. Non-uniqueness of empirical risk minimizers / SGD maps yields "forging" subsets $\mathcal{B}_t \subseteq \mathcal{D}'$ matching gradients computed on $z$:

$$
\exists \, \mathcal{B}' \subseteq \mathcal{D}' : \quad \big\|\nabla_W \ell(W_t; \mathcal{B}) - \nabla_W \ell(W_t; \mathcal{B}')\big\| \le \delta
$$

Consequently, parameter distribution tests cannot distinguish unlearning from doing nothing, so compliance requires verifiable proof of the *algorithm* $\mathcal{A}$ rather than solely its output weight state $W^*$.

## Evaluation and evidence boundary

* **Reported scope**: USENIX Security 2022 theoretical and empirical impossibility proofs showing forged trajectories matching target SGD updates without removing data point influence.
* **Evidence boundary**: Demonstrates the limits of output-only audits; practical cryptographic enforcement via ZKP of unlearning (see [End-to-End Verifiable AI](End-to-End-Verifiable-AI.md)) still faces heavy proving costs and update-monitoring burdens.

## Sources and artifacts

* Paper: [arXiv:2110.11891](https://arxiv.org/abs/2110.11891)
