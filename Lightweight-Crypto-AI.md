# Towards Verifiable AI with Lightweight Cryptographic Proofs of Inference

First public date: 2026-03-19 (arXiv v1). Conference venue: IEEE SaTML 2026.

Authors: Pranay Anchuri, Matteo Campanelli, Paul Cesaretti, Rosario Gennaro, Tushar M. Jois, Hasan S. Kayman, Tugce Ozdemir.

Classification: Optimistic & Sampling (IEEE SaTML 2026).

## Method summary

This IEEE SaTML 2026 work replaces monolithic minute-scale ZK proofs with millisecond-scale Merkle-committed sampling proofs grounded in statistical trace separation:

1. **Formalized trace separation**: Characterizes when functionally dissimilar neural networks produce measurably divergent intermediate execution traces, turning statistical sensitivity into a formal verification security reduction.
2. **Random-path Merkle opening**: The prover commits to the inference execution trace via a Merkle vector commitment and opens only a small sample of entries along randomized output-to-input paths.
3. **Logarithmic refereed delegation extension**: Pairs the sampling protocol with a two-server refereed delegation construction that resolves disputes between competing providers in $\mathcal{O}(\log T)$ rounds.

## Mathematical formulation

If a cheating prover's trace differs from the honest model on at least a $\delta$-fraction of sampled path transitions, opening $m$ independent Merkle-committed paths detects fraud with probability:

$$
\Pr[\text{detect}] \ge 1 - (1 - \delta)^m \ge 1 - e^{-m\delta}
$$

Across $Q$ repeated API queries with slashing penalty $S$, expected detection approaches $1 - e^{-Qm\delta}$, enabling rational-prover deterrence with prover time $T_{\mathcal{P}} = \mathcal{O}(\text{commit}(\text{trace}))$ (milliseconds instead of minutes).

## Evaluation and evidence boundary

* **Reported scope**: Accepted at IEEE SaTML 2026; validates trace-separation properties and resistance to gradient-descent reconstruction, inverse transforms, and logit-swapping attacks on ResNet-18 and Llama-2-7B, cutting proving time from minutes to milliseconds.
* **Evidence boundary**: Trades *worst-case negligible cryptographic soundness* for tunable statistical/rational soundness (appropriate for auditing and staked APIs, not zero-penalty adversarial one-shot proofs); moderately larger proofs than succinct SNARKs.

## Sources and artifacts

* Paper: [arXiv:2603.19025](https://arxiv.org/abs/2603.19025)
