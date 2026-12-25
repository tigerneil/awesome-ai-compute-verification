# zkGPT: An Efficient Non-Interactive Zero-Knowledge Proof Framework for LLM Inference

First public date: 2025-08-13 (USENIX Security 2025). Conference venue: USENIX Security 2025.

Authors: Wenjie Qu, Yijun Sun, Xuanming Liu, Tao Lu, Yanpei Guo, Kai Chen, Jiaheng Zhang.

Classification: ZKML & Proof Systems (USENIX Security 2025).

## Method summary

zkGPT optimizes non-interactive zero-knowledge proofs specifically for autoregressive GPT-style Transformer inference:

1. **Specialized Lasso-style & GKR subprotocols**: Combines efficient [GKR](GKR.md)-based matrix multiplication proofs with lookup-oriented nonlinear gadgets for LayerNorm, GELU, and softmax tailored to GPT attention blocks.
2. **Thread-parallel proof generation**: Designs non-interactive Fiat–Shamir transcripts and multilinear commitment structures that expose substantially higher CPU parallelism than earlier general-purpose frameworks.
3. **Practical proof sizes for GPT-2**: Compresses full multi-token Transformer forward passes into succinct non-interactive proofs verifiable in milliseconds without exposing private weights.

## Mathematical formulation

For a Transformer layer applying linear projection $Y = XW$ alongside nonlinear mapping $\sigma$, zkGPT reduces the matrix-multiplication claim at random verifier point $(r_1, r_2) \in \mathbb{F}^{\log m} \times \mathbb{F}^{\log n}$ via a single multilinear sumcheck:

$$
\widetilde{Y}(r_1, r_2) = \sum_{k \in \{0,1\}^{\log d}} \widetilde{X}(r_1, k)\,\widetilde{W}(k, r_2)
$$

Paired with lookup arguments for quantized nonlinearities and a binding polynomial commitment $\mathrm{com}(\widetilde{W})$, the prover produces a non-interactive proof $\pi = \mathrm{Prove}(\mathrm{com}(\widetilde{W}), x, y; W)$ via Fiat–Shamir.

## Evaluation and evidence boundary

* **Reported scope**: Proves a 30-token GPT-2 Small inference in ~41.7 seconds on CPU (later used as the direct baseline in [zkComposer](zkComposer.md) and [zkInf](zkInf.md)), delivering substantial speedups over monolithic general-purpose SNARK compilers.
* **Evidence boundary**: Still > 8,000x slower than plaintext CPU/GPU inference on GPT-2 Small; requires quantized fixed-point encoding and does not scale natively to 70B+ frontier LLMs without partitioning ([zkComposer](zkComposer.md)) or custom hardware ([zkInf](zkInf.md)).

## Sources and artifacts

* PDF: [usenixsecurity25-qu-zkgpt.pdf](https://www.usenix.org/system/files/usenixsecurity25-qu-zkgpt.pdf)
