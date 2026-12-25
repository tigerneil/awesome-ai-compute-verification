# SafetyNets: Verifiable Execution of Deep Neural Networks on an Untrusted Cloud

First public date: 2017-06-30 (arXiv v1). Conference venue: NeurIPS 2017.

Authors: Zahra Ghodsi, Tianyu Gu, Siddharth Garg.

Classification: ZKML & Proof Systems (NeurIPS 2017).

## Method summary

SafetyNets is the pioneering interactive-proof protocol for outsourcing deep neural network inference to an untrusted cloud server:

1. **Specialized GKR arithmetic circuits**: Tailors the [GKR](GKR.md) interactive proof protocol to layered DNNs comprising matrix multiplications, convolutions, and low-degree polynomial activations (e.g., quadratic activations $x^2$).
2. **Quantized finite-field compilation**: Translates fixed-point quantized neural network weights and inputs into elements of a prime finite field $\mathbb{F}_p$ so integer arithmetic matches exact circuit evaluation.
3. **Sublinear client checking**: Allows a thin client to detect malicious or lazy model substitution with high probability while incurring only a fraction of full inference cost.

## Mathematical formulation

Each linear + quadratic activation layer maps layer input vector $x^{(i)}$ to $x^{(i+1)} = \big(W^{(i)} x^{(i)} + b^{(i)}\big)^{\odot 2} \bmod p$. Evaluating the multilinear extension at random verifier challenge $r \in \mathbb{F}_p^s$ reduces via sumcheck:

$$
\widetilde{V}_{i+1}(r) = \sum_{u \in \{0,1\}^s} \widetilde{\mathrm{eq}}(r, u)\,\Big(\widetilde{Z}_i(u)\Big)^2, \qquad \widetilde{Z}_i(u) = \sum_{v \in \{0,1\}^{s'}} \widetilde{W}_i(u, v)\,\widetilde{V}_i(v) + \widetilde{b}_i(u)
$$

Soundness holds except with probability $\varepsilon \le \mathcal{O}(d \cdot \deg / |\mathbb{F}_p|)$ over prime field $\mathbb{F}_p$.

## Evaluation and evidence boundary

* **Reported scope**: Evaluated on 3- and 4-layer neural networks for MNIST digit recognition (99.4% accuracy) and TIMIT speech recognition (75.22% accuracy), proving early feasibility of verifiable outsourced inference.
* **Evidence boundary**: Restricted to polynomial activations (excluding standard ReLU, softmax, and attention), lacks zero-knowledge (weights and inputs are not hidden via masking/PCS), and relies on interactive rounds rather than non-interactive succinct proofs.

## Sources and artifacts

* Paper: [arXiv:1706.10268](https://arxiv.org/abs/1706.10268)
