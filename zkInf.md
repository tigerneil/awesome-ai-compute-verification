# zkInf: End-to-End Hardware Acceleration of GKR-Based Zero-Knowledge Proofs for Verifiable Inference

First public date: 2026-12-07 (arXiv v1).

Authors: Jianqiao Mo, Alhad Daftardar, Gaurav Kuwar, Benedikt Bünz, Brandon Reagen.

Classification: ZKML & Proof Systems (2026 preprint).

## Method summary

zkInf exposes why standalone SumCheck accelerators under-deliver on GKR-based zkML and proposes a unified chip-and-compiler co-design:

1. **On-chip MLE preparation**: Identifies that leaving challenge-dependent multilinear-extension (MLE) table construction on the CPU caps total speedup at 2–3x (Amdahl's bottleneck); integrates MLE preparation directly with SumCheck, MatMul, and range-proof engines on a single die.
2. **Data-oblivious traffic compiler**: Observes that while MLE values change with 256-bit runtime Fiat–Shamir challenges, their circuit access graphs are fixed offline; compiles a hybrid schedule selecting on-chip generation, reuse, or streaming per layer segment.
3. **1,000x end-to-end speedup**: Eliminates over 80% of off-chip memory reads induced by expanding low-precision quantized activations into 256-bit finite-field elements.

## Mathematical formulation

When lifting $b$-bit quantized model activations $v \in [0, 2^b)$ into a 256-bit prime field $\mathbb{F}_p$ folded with fresh verifier challenge $r \in \mathbb{F}_p^k$, memory traffic inflates by the expansion factor $\alpha = 256 / b$ (e.g., 32x for INT8). The compiler minimizes off-chip bytes $B_{\mathrm{off}}$ over per-node schedule $s_u \in \{\mathrm{gen}, \mathrm{reuse}, \mathrm{stream}\}^{|V|}$:

$$
\min_s \; \sum_{u \in V} B_{\mathrm{off}}(u, s_u; \alpha) \quad \text{s.t.} \quad \mathrm{SRAM}(s) \le C_{\mathrm{on\text{-}chip}}
$$

End-to-end speedup over CPU proving follows Amdahl's law across accelerated SumCheck ($f_{\mathrm{sc}}$) and MLE preparation ($f_{\mathrm{mle}}$):

$$
S_{\mathrm{e2e}} = \frac{1}{(1 - f_{\mathrm{sc}} - f_{\mathrm{mle}}) + \frac{f_{\mathrm{sc}}}{S_{\mathrm{sc}}} + \frac{f_{\mathrm{mle}}}{S_{\mathrm{mle}}}}
$$

## Evaluation and evidence boundary

* **Reported scope**: Cycle-accurate simulation of a 199 mm$^2$ custom ASIC achieves > 1,000x end-to-end speedup over CPU provers across CNNs through 13B-parameter Transformers (proving the largest workload in ~1 second instead of > 20 minutes).
* **Evidence boundary**: Results come from cycle-accurate simulation rather than fabricated silicon; assumes fixed-function GKR/SumCheck subprotocols (compatible with [zkCNN](zkCNN.md) and [zkGPT](zkGPT.md)) and faces ASIC tape-out/NRE cost constraints relative to GPUs (compare [Verifiable AI Infra](Verifiable-AI-Infra.md)).

## Sources and artifacts

* Paper: [arXiv:2612.11503](https://arxiv.org/abs/2612.11503)
