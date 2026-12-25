# ShadowNet: A Secure and Efficient On-Device Model Inference System for CNNs

First public date: 2020-11-11 (arXiv v1). Conference venue: IEEE S&P 2023.

Authors: Zhichuang Sun, Ruimin Sun, Changming Liu, Amrita Roy Chowdhury, Long Lu, Somesh Jha.

Classification: GPU TEEs & Hardware (IEEE S&P 2023).

## Method summary

ShadowNet brings model-confidentiality-preserving accelerator offloading to edge and mobile TEEs (ARM TrustZone):

1. **Linear-layer weight obfuscation**: Transforms weights of heavy linear/convolutional layers using secret permutations and positive scalar factors before offloading execution to untrusted mobile GPUs/NPUs.
2. **Enclave restoration & nonlinear execution**: Restores un-obfuscated activations and runs all nonlinear layers (ReLU, pooling, batch norm) inside the TEE so raw weights never appear in plaintext outside TrustZone.
3. **TensorFlow Lite integration**: Drops into standard mobile ML runtimes without requiring specialized cryptographic co-processors.

## Mathematical formulation

For convolutional/linear weight matrix $W$ (channel count $C$), ShadowNet applies a secret random permutation matrix $P$ and positive diagonal scaling matrix $S = \operatorname{diag}(s_1, \dots, s_C)$:

$$
W' = P S W, \qquad y' = W' x = P S (Wx), \qquad y = S^{-1} P^\top y' \;\text{(computed inside TEE)}
$$

Because $W'$ is permuted and rescaled, untrusted accelerators execute dense GEMMs at native speed while the TEE performs only $\mathcal{O}(C)$ restoration arithmetic.

## Evaluation and evidence boundary

* **Reported scope**: IEEE S&P 2023; prototyped on TensorFlow Lite across MobileNet, ResNet-44, MiniVGG, ResNet-404, and YOLOv4-tiny, demonstrating practical latency with strong on-device model confidentiality.
* **Evidence boundary**: Primarily targets model weight *confidentiality* rather than full cryptographic *integrity* verification against a malicious GPU returning forged outputs (contrast with [Slalom](Slalom.md) and [VeCoDI](VeCoDI.md)); structural weight obfuscation can be weaker against black-box/query extraction attacks than full GPU memory encryption.

## Sources and artifacts

* Paper: [arXiv:2011.05905](https://arxiv.org/abs/2011.05905)
