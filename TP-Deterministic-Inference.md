# Deterministic Inference across Tensor Parallel Sizes (TBIK)

First public date: 2025-11-21 (arXiv v1).

Authors: Ziyang Zhang, Xinheng Ding, Jiayi Yuan, Rixin Liu, Huizi Mao, Jiarong Xing, Zirui Liu.

Classification: Determinism & API Audits (2025 preprint).

## Method summary

Eliminates floating-point divergence across *different Tensor Parallel (TP) degrees*—critical for RL post-training pipelines where trainers run FSDP (TP=1) while rollout engines run multi-GPU TP:

1. **Cross-TP reduction mismatch diagnosis**: Identifies that even batch-invariant kernels diverge when TP size changes because inter-GPU `AllReduce` ordering alters floating-point accumulation trees.
2. **Tree-Based Invariant Kernels (TBIK)**: Aligns intra-GPU and inter-GPU matrix-multiplication reductions to a unified hierarchical binary tree structure independent of the physical TP split.
3. **vLLM + FSDP RL integration**: Achieves zero probability divergence and bitwise-identical log-probabilities between rollout and training engines.

## Mathematical formulation

To partition inner dimension $K$ across $P$ tensor-parallel GPUs without altering floating-point rounding relative to $P=1$, TBIK groups inner products into fixed-size leaf tiles of size $B_0$ reduced via a fixed-topology binary tree $\mathcal{T}$:

$$
\mathrm{Reduce}_{\mathcal{T}}(K, P=1) \equiv \mathrm{AllReduce}_{\mathcal{T}}\!\left(\{\mathrm{Reduce}_{\mathcal{T}}(K/P)\}_{p=1}^P\right) \quad (\text{bitwise identical})
$$

Provided $P$ divides the fixed top-level tree arity, every partial sum enters the exact same floating-point addition parenthesis regardless of GPU count.

## Evaluation and evidence boundary

* **Reported scope**: Implemented in Triton and integrated into vLLM and FSDP, achieving bitwise reproducibility across varying TP sizes and eliminating training-inference mismatch in RL pipelines.
* **Evidence boundary**: Applies to TP-invariant matmul/reductions within matched GPU architectures and dtypes; cross-vendor hardware heterogeneity (e.g., NVIDIA vs. AMD/TPU) still requires operator libraries like [Verde](Verde.md) `RepOps` or tolerance-based checks.

## Sources and artifacts

* Paper: [arXiv:2511.17826](https://arxiv.org/abs/2511.17826)
* Code: [nanomaoli/llm_reproducibility](https://github.com/nanomaoli/llm_reproducibility)
