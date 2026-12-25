# Defeating Nondeterminism in LLM Inference

First public date: 2025-09-10 (Thinking Machines Lab Connectionism Blog).

Authors: Horace He, Thinking Machines Lab.

Classification: Determinism & API Audits (2025 technical research post).

## Method summary

Identifies the exact systems root cause of run-to-run nondeterminism in batched GPU LLM inference—even under greedy temperature-0 decoding—and demonstrates batch-invariant kernels:

1. **Refuting the concurrency-only myth**: Shows that floating-point non-associativity $(a+b)+c \neq a+(b+c)$ combined with *dynamic batching* (not merely concurrent GPU thread scheduling) drives the dominant nondeterminism in modern LLM engines.
2. **Batch-dependent kernel reduction orders**: Demonstrates how RMSNorm, matrix multiplication (`matmul`), and FlashAttention/split-KV kernels dynamically switch tiling shapes and reduction tree orders based on batch size.
3. **Batch-invariant kernel implementations**: Implements fixed-reduction-order Triton/PyTorch kernels guaranteeing identical output bits for a prompt regardless of co-batched neighbor requests—forming the foundation for reproducible evals, on-policy RL, and bitwise verifiable inference.

## Mathematical formulation

In IEEE floating-point arithmetic $\mathrm{fl}(\cdot)$ with machine epsilon $\epsilon_m$, changing the reduction order from sequential to split-$K$ tree reduction alters rounding:

$$
\mathrm{fl}\Big(\big(a + b\big) + c\Big) \neq \mathrm{fl}\Big(a + \big(b + c\big)\Big)
$$

A kernel $K$ satisfies **batch invariance** iff for every request $x_i$ in any batch $\mathcal{B} \ni x_i$, its output bits are independent of batch size $|\mathcal{B}|$ and companion requests $\mathcal{B} \setminus \{x_i\}$:

$$
K(\mathcal{B})_i \equiv K(\{x_i\})_1 \quad (\text{bitwise identical})
$$

## Evaluation and evidence boundary

* **Reported scope**: Empirical root-cause diagnosis and open batch-invariant kernel prototypes on GPU LLM serving demonstrating 0-divergence greedy decoding across varying batch sizes, directly inspiring [TP-Deterministic Inference](TP-Deterministic-Inference.md), [LLM-42](LLM-42.md), [CoRun](CoRun.md), and [Detent](Detent.md).
* **Evidence boundary**: Technical research blog post rather than peer-reviewed paper; pure batch-invariant kernels sacrifice tuned split-reduction performance relative to stock serving engines unless combined with scheduling/speculation ([LLM-42](LLM-42.md), [Detent](Detent.md)).

## Sources and artifacts

* Technical post: [thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)
