# OpenPCC: Open and Confidential LLM Serving on Commodity TEEs

First public date: 2026-06-09 (arXiv v1).

Authors: Haoling Zhou, Shixuan Zhao, Chao Wang, Zhiqiang Lin.

Classification: GPU TEEs & Hardware (2026 preprint).

## Method summary

OpenPCC provides an open-source blueprint for confidential Cloud Inference Services (CIS) matching the security goals of proprietary systems (e.g., Apple Private Cloud Compute) using off-the-shelf commodity TEEs:

1. **Vendor-neutral commodity stack**: Replaces closed custom ASICs with commercially available CPU+GPU TEEs (Intel TDX guest VM with passthrough NVIDIA H100 80 GB PCIe Confidential Computing GPU).
2. **End-to-end attestation & gateway separation**: Decouples routing/gateway authentication from attested inference nodes so clients verify hardware quotes and container measurements before encrypting prompts.
3. **Overhead attribution**: Separates OpenPCC's own protocol/encryption overhead from the underlying hardware TEE penalty on real vLLM serving.

## Mathematical formulation

A client accepts a confidential serving endpoint only after verifying both CPU and GPU attestation evidence binding ephemeral TLS/HPKE session key $\mathsf{pk}_{\text{enclave}}$ to reproducible software image measurement $m_{\text{img}}$:

$$
\mathsf{Verify}(Q_{\text{TDX}}, Q_{\text{H100}}, m_{\text{img}}) = 1 \;\\wedge\; \mathrm{ct} = \mathsf{HPKE.Enc}(\mathsf{pk}_{\text{enclave}}, x)
$$

End-to-end latency decomposes into $T_{\text{total}} = T_{\text{native}} + \Delta T_{\text{HW\text{-}TEE}} + \Delta T_{\text{OpenPCC}}$, isolating software-layer overhead from hardware bounce buffers.

## Evaluation and evidence boundary

* **Reported scope**: Evaluated end-to-end on Llama-3 8B using vLLM on Intel TDX + NVIDIA H100 Confidential Computing hardware, demonstrating practical feasibility and open reproducibility.
* **Evidence boundary**: Requires trust in Intel/NVIDIA silicon supply chains and attestation PKI; does not protect against covert physical tampering or traffic-analysis side channels unless additional padding/oblivious routing is added.

## Sources and artifacts

* Paper: [arXiv:2606.11145](https://arxiv.org/abs/2606.11145)
