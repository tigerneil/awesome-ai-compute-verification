# Jolt Atlas: Verifiable Inference via Lookup Arguments in Zero Knowledge

First public date: 2026-02-19 (arXiv v1).

Authors: Wyatt Benno, Alberto Centelles, Antoine Douchet, Khalil Gibran.

Classification: ZKML & Proof Systems (2026 preprint).

## Method summary

Jolt Atlas adapts the lookup-centric [Jolt/Lasso](Lasso-Jolt.md) proving paradigm directly to ONNX tensor computation graphs instead of emulating CPU instructions:

1. **ONNX-native tensor semantics**: Eliminates CPU register allocation and instruction-decode memory checks, making model compilation portable across PyTorch, JAX, and TensorFlow exports.
2. **Neural teleportation for table compression**: Applies scale-invariant weight rescaling ("neural teleportation") to shrink activation ranges and nonlinear lookup table sizes while preserving inference accuracy.
3. **Streaming & BlindFold zero-knowledge**: Supports memory-constrained streaming proving and incorporates the BlindFold zero-knowledge wrapper (from Vega) for on-device privacy-preserving verification.

## Mathematical formulation

For scale-equivariant layers (e.g., positive-homogeneous activations such as ReLU satisfying $\sigma(\lambda x) = \lambda \sigma(x)$ for $\lambda > 0$), **neural teleportation** rescales adjacent weights by diagonal invertible matrix $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ leaving the network function invariant while minimizing lookup domain bit-width:

$$
W^{(\ell+1)} \sigma\big(W^{(\ell)} x\big) = \big(W^{(\ell+1)} D^{-1}\big)\,\sigma\big(D W^{(\ell)} x\big), \qquad \min_{D > 0} \; \max_i \big\|(D W^{(\ell)} x)_i\big\|_\infty
$$

Lookup constraints over the compressed tables are discharged via Lasso-style sumchecks over multilinear extensions.

## Evaluation and evidence boundary

* **Reported scope**: Demonstrates practical, memory-bounded streaming proving for classification, embedding, automated reasoning, and small language models with succinctly verifiable proofs (and serves as a building block for [zkARc](zkARc.md)).
* **Evidence boundary**: Primarily targets small-to-medium ONNX models, agentic guardrails, and on-device proving rather than multi-billion-parameter autoregressive LLM serving; non-linear approximations depend on lookup table quantization fidelity.

## Sources and artifacts

* Paper: [arXiv:2602.17452](https://arxiv.org/abs/2602.17452)
