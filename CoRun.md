# CoRun: Padding is Simple and Efficient for Deterministic LLM Inference

First public date: 2026-08-14 (arXiv v1).

Authors: Shiju Zhao, Jiacheng Yang, Qihang Chen, Junhao Hu, Jiaqi Zheng, Guihai Chen, Xusheng Chen.

Classification: Determinism & API Audits (2026 preprint).

## Method summary

CoRun achieves deterministic LLM serving without sacrificing optimized vendor kernels by exploiting *position invariance* instead of rewriting kernels for *batch invariance*:

1. **Position-invariant kernel insight**: Observes that most fast CUDA kernels already produce identical output bits for a token across runs whenever the batch/sequence *shape* and *slot position* are fixed.
2. **Isolated prefill + fixed-shape padded decode**: Separates prefill into isolated runs and executes decode inside fixed-shape padded batches accelerated by CUDA graphs.
3. **High-throughput determinism**: Avoids the >2x latency and up to 74% throughput loss reported for conservative batch-invariant kernels.

## Mathematical formulation

Even if kernel $K$ lacks batch invariance ($K(B_1)_i \neq K(B_2)_i$ when $|B_1| \neq |B_2|$), **position invariance** holds for fixed canonical bucket shape $B^*$:

$$
\forall x, \text{padding}: \quad K\big(\mathrm{pad}_{B^*}(x, i)\big)_i \equiv K\big(\mathrm{pad}_{B^*}(x, i)\big)'_i
$$

Scheduling latency trades minimal padding waste $(B^* - |\mathcal{B}|)/B^*$ against retaining fully optimized vendor tiling and CUDA-graph launch amortization.

## Evaluation and evidence boundary

* **Reported scope**: Evaluated on diverse LLM architectures including Qwen and DeepSeek, improving deterministic throughput by 15%–324% over batch-invariant baselines while reducing TTFT by 51.8% and TPOT by 48.6% on average.
* **Evidence boundary**: Fixed-shape padding wastes FLOPs under highly skewed/low-utilization traffic buckets; still relies on fixed GPU generation and TP layout (compare [TP-Deterministic Inference](TP-Deterministic-Inference.md) and [Detent](Detent.md)).

## Sources and artifacts

* Paper: [arXiv:2608.14376](https://arxiv.org/abs/2608.14376)
