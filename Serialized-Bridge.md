# The Serialized Bridge: LLM Serving Performance under Blackwell GPU Confidential Computing

First public date: 2026-06-22 (arXiv v1).

Authors: Hang Yin, Kevin Wang.

Classification: GPU TEEs & Hardware (2026 preprint).

## Method summary

This systems study pinpoints the hidden throughput bottleneck in modern Blackwell GPU Confidential Computing (RTX Pro 6000 and B300 HGX with Intel TDX):

1. **Compute is free; the bridge is serialized**: Demonstrates that BF16 matmul inside B300 GPU-CC runs at 0.998x native speed, yet vLLM LLM serving still loses 13–27% throughput because host–device confidential DMA becomes a serialized, high-setup-cost channel.
2. **Small alloc-and-copy toll**: Identifies 44x-slower small allocations/copies breaking CUDA-stream concurrency and modern runtime assumptions; targeted scheduling flags and worker-thread drains recover 57%–92% of the gap.
3. **Blackwell confidential NVSwitch tenancy**: Qualifies 510 GB/s multi-GPU NVLink P2P inside a confidential VM on B300 and flags remaining fabric-attestation gaps for production multi-tenant clouds.

## Mathematical formulation

Modeled as a serialized bridge crossing with fixed per-transfer setup toll $\tau_0$ and encrypted bandwidth $B_e$ (non-overlapping with concurrent CUDA streams), effective transfer time for $n$ small metadata/KV crossings of size $s$ is:

$$
T_{\text{bridge}}(n, s) = \sum_{i=1}^{n} \left(\tau_0 + \frac{s_i}{B_e}\right) = n\tau_0 + \frac{S}{B_e} \gg \max\!\left(\tau_0, \frac{S}{B_{\text{PCIe}}}\right)
$$

Draining/batching $n$ small control transfers into a single DMA call amortizes $n\tau_0 \to \tau_0$, recovering up to 92% of lost dense decode throughput.

## Evaluation and evidence boundary

* **Reported scope**: Direct hardware measurements on two NVIDIA Blackwell platforms (RTX Pro 6000 and B300 HGX) with Intel TDX, quantifying vLLM decode gaps, +131% KV-restore penalty, 34x model-load slowdown, and 510 GB/s confidential NVLink P2P.
* **Evidence boundary**: Focuses on hardware systems performance and tenancy isolation rather than cryptographic verification protocols; highlights that confidential multi-GPU fabric attestation remains an open production gap.

## Sources and artifacts

* Paper: [arXiv:2606.23969](https://arxiv.org/abs/2606.23969)
