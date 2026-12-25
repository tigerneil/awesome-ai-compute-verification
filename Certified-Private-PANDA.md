# PANDA: Certified but Private — Scalable Zero-Knowledge Proofs for Neural Network Guarantees

First public date: 2026-08-17 (arXiv v1). Conference venue: NeurIPS 2026.

Authors: Youwei Zhong, Ben Merbaum, Timos Antonopoulos, Ning Luo, Charalampos Papamanthou, Katerina Sotiraki, Ruzica Piskac.

Classification: ZKML & Proof Systems (NeurIPS 2026).

## Method summary

PANDA moves beyond proving single-input inference to proving global model properties (local adversarial robustness and fairness) in zero knowledge without exposing proprietary parameters:

1. **Zero-knowledge CROWN certification**: Encodes CROWN linear-relaxation bound propagation inside a polynomial-time ZKP circuit rather than exponential-time SMT/MILP verification.
2. **Case-free linear relaxation soundness**: Eliminates branching case-work on nonlinear tangency points (which would otherwise leak intermediate interval bounds $[l, u]$ derived from secret weights).
3. **4-order-of-magnitude scale leap**: Proves certified local robustness on networks exceeding 2.9M parameters in minutes.

## Mathematical formulation

For an activation $\sigma$ over neuron interval $[l, u]$ with tangency points $z_1 \le 0 \le z_2$ satisfying $\sigma'(z_1) = \sigma'(z_2) = a$, PANDA replaces secret-leaking branching with **case-free four-point soundness** criteria for linear upper bound $h_U(x) = a x + b$:

$$
\sigma(l) \le h_U(l), \quad \sigma(u) \le h_U(u), \quad \sigma(z_1) \le h_U(z_1), \quad 0 \le (u - z_2)\big(h_U(z_2) - \sigma(z_2)\big)
$$

Propagating $(h_L, h_U)$ backward yields a certified output margin $\underline{y}_{c} - \overline{y}_{j} > 0$ for all $j \neq c$ over the entire $\ell_p$ perturbation ball $\|x' - x\|_p \le \epsilon$.

## Evaluation and evidence boundary

* **Reported scope**: Accepted at NeurIPS 2026; generates zero-knowledge proofs of local robustness for neural networks with > 2.9M parameters in ~5 minutes and verifies them in ~10 seconds (scaling polynomially in neuron count).
* **Evidence boundary**: Inherits CROWN's completeness gap (linear relaxations are sound but conservative); focuses on robustness/fairness certification of feedforward/CNN models rather than LLM training-trajectory verification or token generation.

## Sources and artifacts

* Paper: [arXiv:2608.17070](https://arxiv.org/abs/2608.17070)
* Code: [youweizhong/PANDA](https://github.com/youweizhong/PANDA)
