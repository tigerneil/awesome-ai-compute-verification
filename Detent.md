# Detent: Batch-Invariant LLM Serving and RL Rollouts at Near-Stock Speed

First public date: 2026-11-07 (arXiv v1).

Authors: Peixu Xin, Runchuan Feng, Jiazhen Guo, Kan Wu, Ming Yin.

Classification: Determinism & API Audits (2026 preprint).

## Method summary

Detent shows that near-stock-speed batch invariance does *not* require replacing every GPU kernel with slow conservative fallbacks—only pinning the few batch-dependent dispatch parameters:

1. **Kernel-selection program analysis**: Models the serving engine's kernel dispatch logic as an explicit program and finds the minimal subset of batch-dependent variables whose runtime values change rounding behavior.
2. **Pre-deployment workload tuning**: Fixes those minimal dispatch values and tunes fast native batch-invariant kernels offline for the target GPU generation, TP size, and model shape.
3. **Bit-exact RL rollouts & trainer alignment**: Eliminates rollout-vs-trainer log-probability divergence in BF16 GRPO, preventing training collapse where stock serving diverges.

## Mathematical formulation

Let kernel dispatcher $D(s, \mathcal{B}) \mapsto (k, \phi)$ map operator shape $s$ and batch metadata $\mathcal{B}$ to kernel $k$ and launch parameters $\phi$. Detent solves for the minimal pinned subset $P \subseteq \mathrm{vars}(\mathcal{B})$ maximizing serving throughput while preserving deterministic rounding across all batches:

$$
\max_{P, \phi_P} \; \mathrm{TPS}(\phi_P) \quad \text{s.t.} \quad \forall \mathcal{B}_1, \mathcal{B}_2 \ni x_i:\; f_{D(P, \phi_P)}(\mathcal{B}_1)_i \equiv f_{D(P, \phi_P)}(\mathcal{B}_2)_i
$$

Enforcing matched dispatch between rollout and training guarantees zero importance-ratio drift: $\log \pi_{\mathrm{rollout}}(a \mid s) \equiv \log \pi_{\mathrm{train}}(a \mid s)$.

## Evaluation and evidence boundary

* **Reported scope**: Multi-GPU vLLM & SGLang evaluations on Llama-3.1-70B and Qwen3-30B-A3B serve bitwise batch-invariantly at **1.04–1.17x** stock latency (vs. 1.67–10.3x for engines' built-in deterministic modes). Bit-exact BF16 GRPO rollout-to-trainer matching runs at 1.03x stock rollout speed and prevents run collapse.
* **Evidence boundary**: Requires offline profiling per `(engine, GPU generation, TP degree, model)` tuple; ensures deterministic *execution reproducibility*, which enables audits (like [Verde](Verde.md) and [TOPLOC](TOPLOC.md)) rather than replacing cryptographic integrity proofs against malicious providers.

## Sources and artifacts

* Paper: [arXiv:2611.10611](https://arxiv.org/abs/2611.10611)
