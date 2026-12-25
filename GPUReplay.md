# GPUReplay: A 50-KB GPU Stack for Client ML

First public date: 2021-05-04 (arXiv v1). Conference venue: ASPLOS 2022.

Authors: Heejin Park, Felix Xiaozhu Lin.

Classification: GPU TEEs & Hardware (ASPLOS 2022).

## Method summary

GPUReplay drastically shrinks the Trusted Computing Base (TCB) required to execute GPU-accelerated ML inside a TEE or bare-metal environment:

1. **Ahead-of-time command recording**: Captures GPU driver commands, register accesses, and compiled shader/kernel binaries on a full untrusted ML stack during an offline recording phase.
2. **50-KB drop-in runtime replayer**: Replays the recorded low-level hardware interactions on fresh inputs at runtime using only a tiny 50 KB executable—removing megabytes of vulnerable GPU drivers and ML frameworks from the TEE TCB.
3. **Cross-framework & rapid startup**: Supports inference and training without reverse-engineering proprietary GPU ISAs, accelerating cold startup by up to two orders of magnitude.

## Mathematical formulation

Let $\mathcal{S}_{\text{full}}$ denote the full GPU software stack (size $\gg 10^2$ MB) mapping model $M$ and input $x$ to GPU register/DMA trace $\tau(M, x)$. GPUReplay replaces $\mathcal{S}_{\text{full}}$ inside the TCB with minimal deterministic replayer $\mathcal{R}$:

$$
\mathrm{TCB}(\mathcal{R}) \approx 50\text{ KB} \ll \mathrm{TCB}(\mathcal{S}_{\text{full}}), \qquad \mathcal{R}\big(\tau_M, x_{\text{new}}\big) = M(x_{\text{new}})
$$

Because $\tau_M$ is immutable and cryptographically hashed into enclave measurement, verifying the attested code reduces from auditing a massive driver stack to auditing a compact replayer binary.

## Evaluation and evidence boundary

* **Reported scope**: ASPLOS 2022; validated across integrated GPUs, multiple APIs, ML frameworks, and 33 neural network implementations for inference and training, with open-source prototype.
* **Evidence boundary**: Assumes static execution graphs without input-dependent dynamic control flow (such as variable-length speculative LLM decoding); focuses on integrated/client GPUs rather than multi-node H100/B300 datacenter NVLink fabrics.

## Sources and artifacts

* Paper: [arXiv:2105.05085](https://arxiv.org/abs/2105.05085)
* Code: [bakhi/GPUReplay](https://github.com/bakhi/GPUReplay)
