# Delegating Computation: Interactive Proofs for Muggles (GKR)

First public date: 2008-05-17 (STOC 2008). Conference venue: STOC 2008.

Authors: Shafi Goldwasser, Yael Tauman Kalai, Guy N. Rothblum.

Classification: Foundational Proofs & Primitives (STOC 2008 / JACM 2015).

## Method summary

The GKR protocol enables a prover to convince a weak verifier of the correct evaluation of any layered arithmetic circuit $C$ of depth $d$ and size $S$ using repeated sumcheck reductions:

1. **Multilinear extensions (MLEs)**: Each layer's gate values $V_i : \{0,1\}^{s_i} \to \mathbb{F}$ are encoded as unique multilinear polynomials $\widetilde{V}_i : \mathbb{F}^{s_i} \to \mathbb{F}$.
2. **Layer-by-layer sumcheck reduction**: Starting from the claimed output evaluation $\widetilde{V}_0(r_0)$, the verifier runs a sumcheck protocol expressing $\widetilde{V}_i(r_i)$ in terms of layer $i+1$'s wiring predicates $\widetilde{\mathrm{add}}_i, \widetilde{\mathrm{mult}}_i$ and values $\widetilde{V}_{i+1}$.
3. **Sublinear verification without preprocessing**: The verifier checks only a single evaluation of the input layer $\widetilde{V}_d(r_d)$ and wiring predicates, establishing the template behind [SafetyNets](SafetyNets.md), [zkCNN](zkCNN.md), [zkLLM](zkLLM.md), [zkGPT](zkGPT.md), and hardware accelerators such as [zkInf](zkInf.md).

## Mathematical formulation

For a fan-in-2 arithmetic circuit layer $i$ over a finite field $\mathbb{F}$ with gate count $2^{s_i}$, the MLE value at challenge $g \in \mathbb{F}^{s_i}$ satisfies:

$$
\widetilde{V}_i(g) = \sum_{x, y \in \{0,1\}^{s_{i+1}}} \Big(\widetilde{\mathrm{add}}_i(g, x, y)\big(\widetilde{V}_{i+1}(x) + \widetilde{V}_{i+1}(y)\big) + \widetilde{\mathrm{mult}}_i(g, x, y)\,\widetilde{V}_{i+1}(x)\widetilde{V}_{i+1}(y)\Big)
$$

By the Schwartz–Zippel lemma, the soundness error across $d$ layers of degree-2 sumcheck polynomials is bounded by:

$$
\varepsilon_{\text{GKR}} \le \mathcal{O}\!\left(\frac{d \log S}{|\mathbb{F}|}\right), \qquad T_{\mathcal{V}} = \mathcal{O}(n + d \cdot \operatorname{polylog} S)
$$

## Evaluation and evidence boundary

* **Reported scope**: Doubly-efficient interactive proof for log-space uniform circuits in $\mathsf{NC}$; requires no trusted setup and relies solely on field randomness (or Fiat–Shamir with a hash function for non-interactivity).
* **Evidence boundary**: Plain GKR does not provide zero-knowledge or handle private model weights without a polynomial commitment scheme (PCS) and masking polynomials; modern ZKML layers Hyrax, KZG, or FRI commitments on top of GKR.

## Sources and artifacts

* Proceedings: [STOC 2008 / JACM 2015](https://doi.org/10.1145/2699436)
