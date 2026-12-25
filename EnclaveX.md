# EnclaveX: End-to-End Confidential AI with CPU/GPU TEEs

First public date: 2026-06-30 (arXiv v1).

Authors: Robert Schambach, Quoc Do Le, Sergei Arnautov, Christof Fetzer.

Classification: GPU TEEs & Hardware (2026 preprint).

## Method summary

EnclaveX designs an end-to-end confidential AI workflow integrating VM-level CPU TEEs and GPU TEEs for secure cloud training, fine-tuning, and inference:

1. **Dual-layer VM + application isolation**: Combines Intel TDX / AMD SEV-SNP confidential VMs with application-level attestation and encryption to close intra-cluster gaps (specifically mitigating Kubernetes administrator access to CVM contents).
2. **Integrated attestation pipeline**: Unifies CPU VM quote verification, GPU hardware attestation, and workload policy enforcement before releasing sensitive model weights or training datasets.
3. **Intel TDX + NVIDIA H200 benchmarking**: Evaluates real-world end-to-end AI/LLM overhead across combined CPU+GPU TEE stacks.

## Mathematical formulation

Composite trust over an orchestrated cloud node requires joint verification of hypervisor-isolated VM measurement $m_{\text{VM}}$, application container/policy measurement $m_{\text{app}}$ (preventing admin injection inside the CVM), and GPU TEE quote $Q_{\text{GPU}}$:

$$
\mathsf{Trust}(\mathrm{Node}) = \mathsf{Verify}_{\text{TDX/SEV}}(m_{\text{VM}}) \;\\wedge\; \mathsf{Verify}_{\text{app}}(m_{\text{app}}) \;\\wedge\; \mathsf{Verify}_{\text{NRAS}}(Q_{\text{GPU}})
$$

Key release executes strictly conditional on $\mathsf{Trust}(\mathrm{Node}) = 1$, isolating secrets from both cloud hypervisors and Kubernetes operators.

## Evaluation and evidence boundary

* **Reported scope**: End-to-end workflow analysis and benchmark evaluation integrating Intel TDX with NVIDIA H200 GPUs for confidential AI/LLM training, fine-tuning, and serving.
* **Evidence boundary**: Assumes trustworthy CPU/GPU hardware roots of trust and vendor attestation services; side-channel mitigation and multi-node confidential cluster orchestration overhead remain ongoing deployment considerations.

## Sources and artifacts

* Paper: [arXiv:2606.31408](https://arxiv.org/abs/2606.31408)
