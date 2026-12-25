# zkLLM: Zero Knowledge Proofs for Large Language Models

First public date: 2024-04-24 (arXiv v1). Conference venue: ACM CCS 2024.

Authors: Haochen Sun, Jason Li, Hongyang Zhang.

Classification: ZKML & Proof Systems (ACM CCS 2024).

## Method summary

zkLLM presents the first specialized zero-knowledge proof system engineered end-to-end for multi-billion-parameter Transformer LLMs:

1. **tlookup for tensor nonlinearities**: Introduces a fully parallelized lookup argument tailored to non-arithmetic tensor operations (SiLU, SwiGLU, RMSNorm, softmax exponentials) with zero asymptotic proving overhead.
2. **zkAttn for multi-head attention**: Constructs a custom zero-knowledge protocol for scaled dot-product attention that balances arithmetic circuit depth, GPU VRAM pressure, and fixed-point numerical accuracy.
3. **CUDA-parallelized prover**: Exploits GPU tensor parallelism across finite-field arithmetic and polynomial commitments to prove full 13B-parameter LLM forward passes.

## Mathematical formulation

For an attention block with queries $Q$, keys $K$, and values $V$ over sequence length $n$ and head dimension $d_k$, `zkAttn` verifies the masked scaled softmax without exploding bit-decomposition circuits by shifting logits and applying `tlookup` over base-$B$ exponential tables:

$$
s_{ij} = \frac{Q_i \cdot K_j^\top}{\sqrt{d_k}}, \qquad \tilde{a}_{ij} = \exp\!\big(s_{ij} - m_i\big) \in \mathcal{T}_{\exp}, \qquad \mathrm{Attn}(Q, K, V)_i = \frac{\sum_j \tilde{a}_{ij} V_j}{\sum_j \tilde{a}_{ij}}
$$

In `tlookup`, proving that $M$ tensor entries reside in lookup table $T$ of size $N$ uses randomized logarithmic-derivative multiplicities $m_j$:

$$
\sum_{i=1}^{M} \frac{1}{\alpha + x_i} = \sum_{j=1}^{N} \frac{m_j}{\alpha + t_j}
$$

## Evaluation and evidence boundary

* **Reported scope**: Generates complete inference correctness proofs for 13B-parameter LLMs in under 15 minutes on GPU with compact proofs (< 200 kB) while keeping model parameters private (ACM CCS 2024).
* **Evidence boundary**: Prover latency remains orders of magnitude slower than native inference (minutes per single pass rather than milliseconds); operates over quantized fixed-point arithmetic rather than native IEEE BF16/FP16 execution, and requires GPU VRAM large enough for both field-expanded weights and commitments.

## Sources and artifacts

* Paper: [arXiv:2404.16109](https://arxiv.org/abs/2404.16109)
