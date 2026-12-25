# Infrastructure for Verifiable AI: Where Proof Costs Go and How Hardware Can Help

First public date: 2026-11-12 (arXiv v1).

Authors: Yihan Xia, Wenxin Xu, Taotao Wang.

Classification: ZKML & Proof Systems (2026 systems study).

## Method summary

Introduces a rigorous four-layer profiling methodology linking verifiable AI workloads, proof systems, cryptographic kernels, and hardware platforms (GPUs, FPGAs, ASICs, AI accelerators):

1. **Cross-layer empirical profiling**: Adds original measurements of **six provers** and **seven cryptographic kernels** to isolate end-to-end bottlenecks instead of reporting isolated NTT/MSM microbenchmarks.
2. **Workload-dependent bottleneck shifts**: Shows that in LoRA fine-tuning (e.g., [VeriLoRA](VeriLoRA.md)), fixed-weight commitment opening stays nearly constant across sequence lengths 64–2048 while intermediate activation witness work grows steeply.
3. **Capacity & microarchitectural limits**: Documents that 13B LoRA proving exceeds 40 GB GPU VRAM yet fits on 80 GB GPUs, and exposes instruction-issue and synchronization bottlenecks invisible to bandwidth-only roofline models.

## Mathematical formulation

Total end-to-end proving time decomposes across fixed-weight commitment opening ($T_{\text{fix}}$), sequence-length-dependent witness proving ($T_{\text{act}}(L)$), and memory/sync stall cycles ($T_{\text{stall}}$):

$$
T_{\text{prove}}(N, L) = T_{\text{fix}}(N) + T_{\text{act}}(N, L) + T_{\text{sync/issue}}, \qquad M_{\text{VRAM}}(N, L) \le M_{\text{cap}}
$$

Optimizing an isolated kernel with runtime share $f_k$ yields bounded speedup $1/((1-f_k) + f_k/S_k)$, motivating holistic co-design across numeric formats, fixed-weight commitment reuse, and heterogeneous hardware.

## Evaluation and evidence boundary

* **Reported scope**: Original measurements of 6 provers and 7 kernels across sequence lengths 64–2048 and up to 13B-parameter LoRA fine-tuning on 40 GB vs. 80 GB GPUs, yielding an actionable hardware-software research agenda.
* **Evidence boundary**: Systems profiling study rather than a new proving algorithm; hardware recommendations (GPU vs. FPGA vs. ASIC like [zkInf](zkInf.md)) depend heavily on whether the target workload is single-query inference, LoRA tuning, or batch training.

## Sources and artifacts

* Paper: [arXiv:2611.17042](https://arxiv.org/abs/2611.17042)
