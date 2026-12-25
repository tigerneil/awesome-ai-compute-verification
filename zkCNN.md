# zkCNN: Zero Knowledge Proofs for Convolutional Neural Network Predictions and Accuracy

First public date: 2021-11-12 (IACR ePrint 2021/673). Conference venue: ACM CCS 2021.

Authors: Tianyi Liu, Xiang Xie, Yupeng Zhang.

Classification: ZKML & Proof Systems (ACM CCS 2021).

## Method summary

zkCNN brought zero-knowledge verification to large convolutional neural networks (including VGG-16) by exploiting linear-time FFT sumchecks:

1. **Asymptotically linear-time FFT/convolution sumcheck**: Replaces naive $\mathcal{O}(n^2)$ 2D convolution circuits with a Fast Fourier Transform sumcheck protocol that reduces proving time to $\mathcal{O}(n)$ per convolution layer rather than $\mathcal{O}(n \log n)$ or quadratic.
2. **Bit-decomposition gadgets for ReLU & pooling**: Proves exact fixed-point ReLU and max-pooling nonlinearities using compact bit-decomposition checks inside [GKR](GKR.md).
3. **Verifiable predictions and dataset accuracy**: Supports both single-image inference proofs (preserving private weights) and aggregate accuracy certification across test datasets without exposing proprietary parameters.

## Mathematical formulation

By the 2D discrete convolution theorem, convolving input $x$ with kernel $w$ reduces to pointwise Hadamard multiplication in the Fourier domain $\mathcal{F}$:

$$
y = x * w = \mathcal{F}^{-1}\big(\mathcal{F}(x) \odot \mathcal{F}(w)\big)
$$

In the GKR sumcheck layer, the prover proves the Fourier-domain pointwise product and linear inverse transform in $\mathcal{O}(N)$ field operations (rather than $\mathcal{O}(N \log N)$ arithmetic gates), while verifying fixed-point scaling and ReLU via sign-bit decomposition:

$$
z = \sum_{j=0}^{\ell-1} 2^j b_j, \quad b_j(1 - b_j) = 0, \qquad \operatorname{ReLU}(z) = (1 - b_{\ell-1}) \cdot z
$$

## Evaluation and evidence boundary

* **Reported scope**: Landmark ACM CCS 2021 system proving VGG-16 inference in 88.3 seconds on a CPU with succinct ~341 KB proofs and millisecond verification, establishing the baseline later accelerated by [zkComposer](zkComposer.md) and [zkInf](zkInf.md).
* **Evidence boundary**: Quantization to fixed-point integer arithmetic is required; nonlinear Transformer layers (softmax, LayerNorm, GELU) and autoregressive token generation are outside zkCNN's native layer suite.

## Sources and artifacts

* ePrint: [IACR ePrint 2021/673](https://eprint.iacr.org/2021/673)
