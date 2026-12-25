# ZKTorch: Compiling ML Inference to Zero-Knowledge Proofs via Parallel Proof Accumulation

First public date: 2025-07-09 (arXiv v1).

Authors: Bing-Jyue Chen, Lilia Tang, Daniel Kang.

Classification: ZKML & Proof Systems (2025 preprint).

## Method summary

ZKTorch bridges the gap between slow general-purpose SNARK compilers ([ZKML EuroSys](ZKML-EuroSys.md)) and inflexible model-specific protocols ([zkCNN](zkCNN.md), [zkLLM](zkLLM.md)):

1. **Basic-block compilation**: Compiles arbitrary ML computation graphs into composable cryptographic primitives ("basic blocks"), pairing each operator with its fastest specialized proof protocol.
2. **Parallel Mira accumulation**: Introduces a parallel extension to the Mira folding/accumulation scheme (generalizing [Nova](Nova.md)), allowing independent basic-block proofs to be folded concurrently across cores rather than sequentially.
3. **Succinctness without rigidity**: Supports evolving ML architectures without rewriting monolithic hand-tuned circuits per model family.

## Mathematical formulation

An ML graph $G$ is decomposed into $B$ typed basic blocks $\{(C_b, x_b, w_b)\}_{b=1}^B$ sharing boundary commitments. Parallel Mira accumulation folds pairs of relaxed instances $(U_i, W_i)$ in a binary reduction tree of depth $\lceil \log_2 B \rceil$:

$$
(U^{(k+1)}_j, W^{(k+1)}_j) = \mathsf{Fold}\!\left((U^{(k)}_{2j}, W^{(k)}_{2j}),\, (U^{(k)}_{2j+1}, W^{(k)}_{2j+1});\, r_j\right)
$$

The final proof compresses the single accumulated instance so proof size scales logarithmically rather than linearly in operator count.

## Evaluation and evidence boundary

* **Reported scope**: Achieves at least a 3x reduction in proof size relative to specialized protocols and up to a 6x proving-time speedup over general-purpose ZKML frameworks across diverse ML inference benchmarks.
* **Evidence boundary**: Evaluation covers quantized ML inference models rather than frontier 70B+ online LLM serving; parallel accumulation still demands high aggregate RAM/bandwidth across worker threads and does not eliminate fixed-point quantization approximation.

## Sources and artifacts

* Paper: [arXiv:2507.07031](https://arxiv.org/abs/2507.07031)
