# VeCoDI: Verifiable and Confidential DNN Inference on Low-End Edge Devices

First public date: 2026-06-05 (arXiv v1).

Authors: Mohamed Khalil Kiri, Ivan De Oliveira Nunes, Aurélien Francillon, Norrathep Rattanavipanon.

Classification: GPU TEEs & Hardware (2026 preprint).

## Method summary

VeCoDI enables attested, confidential DNN inference on constrained microcontroller-class edge hardware using ARM TrustZone-M:

1. **Shangri-La three-world abstraction**: Introduces an intermediate execution environment residing in Normal-World memory with Secure-World-enforced privileges—strictly between TrustZone-M's Secure and Non-Secure Worlds.
2. **Application-agnostic tiny Secure-World TCB**: Executes untrusted ML code outside Secure World without duplicating libraries, keeping the verified Secure-World monitor minimal and reusable across models.
3. **Challenge-bound proof of execution**: Signs the executed binary digest, model/data identifier, fresh verifier challenge, and output with the device-bound attestation key only after uninterrupted completion.

## Mathematical formulation

Upon verifier challenge $c$ and function specification $F$ with input $I_F$ and output $O_F = F(I_F)$, the Secure-World Root of Trust issues an unforgeable execution token $T_{\text{proof}}$ bound to monotonic counter $u$:

$$
T_{\text{proof}} = \mathsf{Sign}_{\mathsf{sk}_{\text{Dev}}}\big(H(F),\, u,\, \mathrm{data\_id},\, c,\, I_F,\, O_F\big)
$$

The verifier accepts $O_F$ iff signature verification succeeds under $\mathsf{pk}_{\text{Dev}}$, $c$ is fresh, and $H(F)$ matches the expected inference binary.

## Evaluation and evidence boundary

* **Reported scope**: Implemented and open-sourced on a real NUCLEO-L552ZE-Q ARM Cortex-M board, demonstrating minimal Secure-World TCB, low memory footprint, and practical runtime overhead on low-end edge devices.
* **Evidence boundary**: Designed for constrained IoT microcontrollers with ARM TrustZone-M rather than datacenter GPUs or billion-parameter LLMs; inherits TrustZone physical/fault-injection threat assumptions outside the Secure-World software model.

## Sources and artifacts

* Paper: [arXiv:2606.07470](https://arxiv.org/abs/2606.07470)
