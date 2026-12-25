# Confidential Computing on Heterogeneous CPU-GPU Systems: Survey and Future Directions

First public date: 2024-08-21 (arXiv v1). Conference venue: ACM Computing Surveys.

Authors: Qifan Wang, David Oswald.

Classification: GPU TEEs & Hardware (ACM Computing Surveys).

## Method summary

This ACM Computing Surveys paper analyzes the security, architecture, and performance risks of coupling CPU TEEs (Intel TDX, AMD SEV-SNP) with GPU TEEs (NVIDIA H100 CC and research designs):

1. **Heterogeneous TEE design comparison**: Compares academic split-execution and firmware-isolated GPU TEEs against commercial datacenter GPU Confidential Computing over encrypted PCIe bounce buffers and memory encryption engines.
2. **Cross-device attack taxonomy**: Reviews attacks across host-GPU DMA buses, unified memory side channels, cache timing, power/EM leakage, and attestation-binding gaps between CPU and GPU roots of trust.
3. **Crypto vs. TEE trade-off matrix**: Contrasts hardware TEE latency (near-native compute) against cryptographic verifiable computing (zero hardware trust, orders-of-magnitude slower proving).

## Mathematical formulation

End-to-end confidential execution across CPU enclave $E_{\text{CPU}}$ and GPU enclave $E_{\text{GPU}}$ requires composite attestation binding both hardware measurements plus encrypted bus transport session key $K_{\text{SPDM}}$:

$$
\mathcal{A}_{\text{het}} = \big(\mathsf{Quote}_{\text{CPU}}(m_{\text{VM}}, \mathrm{pk}_{\text{GPU}}),\; \mathsf{Quote}_{\text{GPU}}(m_{\text{FW}}, \mathrm{pk}_{\text{CPU}}),\; \mathrm{SPDM}_{\text{key}}(K_{\text{SPDM}})\big)
$$

Total serving latency combines enclave compute plus encrypted host–device bounce-buffer overhead: $T_{\text{CC}} = T_{\text{GPU}} + T_{\text{bounce}}(\text{bytes}, \text{crypto})$.

## Evaluation and evidence boundary

* **Reported scope**: Comprehensive ACM Computing Surveys analysis of CPU-GPU heterogeneous TEE designs, attack vectors, and mitigations bridging pre-H100 research and modern AI Confidential Computing.
* **Evidence boundary**: Survey/taxonomy rather than new hardware benchmarks; later empirical Blackwell/H200 characterizations appear in [Serialized Bridge](Serialized-Bridge.md), [OpenPCC](OpenPCC.md), and [EnclaveX](EnclaveX.md).

## Sources and artifacts

* Paper: [arXiv:2408.11601](https://arxiv.org/abs/2408.11601)
