# ZKML: An Optimizing System for ML Inference in Zero-Knowledge Proofs

First public date: 2024-04-22 (EuroSys 2024). Conference venue: EuroSys 2024.

Authors: Bing-Jyue Chen, Suppakit Waiwitlikhit, Ion Stoica, Daniel Kang.

Classification: ZKML & Proof Systems (EuroSys 2024).

## Method summary

ZKML builds a general-purpose optimizing compiler from TensorFlow/Keras computation graphs to Halo2 PLONKish arithmetic circuits:

1. **Modular gadget library**: Supplies 43+ verified circuit gadgets covering dense layers, convolutions, softmax, LayerNorm, attention, and nonlinear activations via lookup tables and fixed-point scaling.
2. **Automated cost-model optimizer**: Searches layout parameters (lookup table bit-width, column allocation, row splitting, and blinding overhead) to minimize prover time and memory footprint for a given model graph.
3. **Broad architecture generality**: Proved realistic Vision Transformers, GPT-2, MobileNet, ResNet, and diffusion/Twitter-algorithm models within a single extensible compiler toolchain.

## Mathematical formulation

For a computation graph $G = (V, E)$ compiled to a PLONKish constraint matrix of width $c$, height $2^k$, and lookup table budgets $\mathcal{T}$, ZKML solves an integer optimization over layout configuration $\phi \in \Phi$ to minimize end-to-end proving latency $T_{\mathcal{P}}$:

$$
\phi^* = \arg\min_{\phi \in \Phi} \; \widehat{T}_{\mathcal{P}}(G, \phi) \quad \text{s.t.} \quad \mathrm{rows}(G, \phi) \le 2^{k_{\max}}, \; \mathrm{mem}(G, \phi) \le M_{\text{RAM}}
$$

Each nonlinear activation $y = \sigma(x)$ is replaced by a quantized fixed-point lookup constraint $(x_q, y_q) \in \mathcal{T}_\sigma$ checked via the Halo2/PLOOKUP grand-product argument.

## Evaluation and evidence boundary

* **Reported scope**: Evaluated across Vision Transformers, GPT-2, MobileNetV2, and recommender workloads in Halo2, establishing the standard general-purpose compiler baseline later outperformed by [ZKTorch](ZKTorch.md).
* **Evidence boundary**: Monolithic PLONKish circuits still incur high proving overhead and memory consumption (minutes to tens of minutes on large CPUs) relative to unverified GPU execution, and fixed-point quantization can introduce small accuracy shifts relative to FP16/BF16 inference.

## Sources and artifacts

* PDF: [zkml-eurosys.pdf](https://ddkang.github.io/papers/2024/zkml-eurosys.pdf)
* Code: [ddkang/zkml](https://github.com/ddkang/zkml)
