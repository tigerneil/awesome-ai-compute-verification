# Machine Learning with Confidential Computing: A Systematization of Knowledge

First public date: 2022-08-22 (arXiv v1). Conference venue: ACM Computing Surveys.

Authors: Fan Mo, Zahra Tarkhani, Hamed Haddadi.

Classification: GPU TEEs & Hardware (ACM Computing Surveys).

## Method summary

This landmark ACM Computing Surveys SoK systematizes how hardware Trusted Execution Environments (TEEs) provide confidentiality and integrity across ML training and inference:

1. **Dual guarantee taxonomy**: Organizes prior systems by whether they deliver *confidentiality* (hiding weights/inputs from untrusted hosts) and/or *integrity* (verifying faithful execution of declared ML code).
2. **Threat-model & attack-surface mapping**: Catalogs enclave vulnerabilities including side/covert channels, physical attacks, confused-deputy API flaws, and DoS vectors excluded by standard TEE threat models.
3. **TEE-aware ML design roadmap**: Frames partitioned execution, dedicated accelerator TEEs, TEE-aware model architectures, and full-pipeline confidential MLOps.

## Mathematical formulation

Under a TEE remote attestation model with hardware root-of-trust key $\mathsf{sk}_{\text{RoT}}$, enclave measurement $m = H(\mathrm{code} \| \mathrm{init\_state})$, input digest $h_x$, and output digest $h_y$, a verifier trusts integrity iff:

$$
\sigma = \mathsf{Sign}_{\mathsf{sk}_{\text{RoT}}}\big(m, h_x, h_y, \mathrm{nonce}\big) \;\\wedge\; m = m_{\text{expected}} \;\\wedge\; \neg\mathsf{Compromised}(\mathrm{HW})
$$

Unlike ZKML (mathematical soundness under cryptographic assumptions), TEE soundness rests explicitly on hardware manufacturer trust $\mathsf{pk}_{\text{vendor}}$, TCB integrity, and side-channel isolation.

## Evaluation and evidence boundary

* **Reported scope**: 37-page ACM Computing Surveys systematization covering CPU/mobile/early-accelerator TEE ML systems across confidentiality, integrity, and performance trade-offs.
* **Evidence boundary**: Pre-dates widespread deployment of NVIDIA H100/H200/Blackwell GPU Confidential Computing (covered in [CPU-GPU CC Survey](CPU-GPU-CC-Survey.md), [OpenPCC](OpenPCC.md), and [Serialized Bridge](Serialized-Bridge.md)).

## Sources and artifacts

* Paper: [arXiv:2208.10134](https://arxiv.org/abs/2208.10134)
