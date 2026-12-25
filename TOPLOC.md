# TOPLOC: A Locality Sensitive Hashing Scheme for Trustless Verifiable Inference

First public date: 2025-01-27 (arXiv v1).

Authors: Jack Min Ong, Matthew Di Ferrante, Aaron Pazdera, Ryan Garner, Sami Jaghouar, Manveer Basra, Max Ryabinin, Johannes Hagemann.

Classification: Optimistic & Sampling (2025 preprint).

## Method summary

TOPLOC enables compact, hardware-tolerant verification of open-weight LLM inference across heterogeneous GPUs (deployed in [INTELLECT-2](INTELLECT-2.md)):

1. **Top-$k$ final-layer activation LSH**: Commits to the indices and values of the top-128 largest-magnitude final-layer activations every 32 generated tokens, filtering out tiny floating-point noise while remaining acutely sensitive to model, prompt, or precision tampering.
2. **Polynomial congruence compression**: Encodes each commitment chunk via polynomial interpolation modulo a prime, compressing activation proofs by 1,000x (258 bytes per 32 tokens vs. 262 KB raw embeddings for Llama-3.1-8B-Instruct).
3. **Cross-GPU robustness**: Accepts benign floating-point divergence across differing GPU architectures and kernel reduction orders while flagging unauthorized model downgrades or quantization swaps.

## Mathematical formulation

For every 32-token chunk, extract top-$k$ activation indices $I = \{i_1, \dots, i_k\}$ and quantized exponents/mantissas $v = (v_1, \dots, v_k)$ ($k=128$). TOPLOC computes the interpolating polynomial $P(X) \in \mathbb{F}_p[X]$ such that $P(i_j) \equiv v_j \pmod p$ and publishes compact modular congruence digest $\mathsf{commit}$:

$$
P(i_j) = v_j \; (\mathrm{mod}\; p) \quad \forall j \in \{1, \dots, k\}, \qquad \mathrm{Size} = 258\text{ bytes / 32 tokens}
$$

Verification recomputes the chunk in a parallel prefill pass on the validator's GPU and verifies that exponent/mantissa residuals fall within calibrated hardware-noise tolerances.

## Evaluation and evidence boundary

* **Reported scope**: Detects unauthorized modifications to model weights, prompts, and numerical precision (e.g., FP16→INT8) with 100% empirical accuracy (0% FP/FN) across diverse GPUs and algebraic reorderings, powering rollout verification in [INTELLECT-2](INTELLECT-2.md).
* **Evidence boundary**: Verification still requires a validator to re-run prefill/spot-check passes (not a succinct ZKP); provides no weight or prompt confidentiality, and does not defend against an adversary that runs the full model secretly to harvest valid activations while modifying decoding post-hoc outside checked layers.

## Sources and artifacts

* Paper: [arXiv:2501.16007](https://arxiv.org/abs/2501.16007)
* Code: [PrimeIntellect-ai/toploc](https://github.com/PrimeIntellect-ai/toploc)
