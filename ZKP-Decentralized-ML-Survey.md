# Zero-Knowledge Proof-Based Verifiable Decentralized ML: A Comprehensive Survey

First public date: 2023-10-23 (arXiv v1).

Authors: Zhibo Xing, Zijian Zhang, Ziang Zhang, Zhen Li, Meng Li, Jiamou Liu, Zongyang Zhang, Yi Zhao, Qi Sun, Liehuang Zhu, Giovanni Russello.

Classification: ZKML & Proof Systems (2023 survey).

## Method summary

Systematizes Zero-Knowledge Proof-based Verifiable Machine Learning (ZKP-VML) across decentralized and federated communication networks:

1. **Four-algorithm ZKP-VML formalization**: Defines `Setup`, `Prove`, `Verify`, and `Commit` algorithms with rigorous completeness, soundness, and zero-knowledge properties tailored to multi-party ML.
2. **Historical timeline & design comparison**: Organizes classic CNN/DT/FL schemes (vCNN, [zkCNN](zkCNN.md), ZEN, Mystique, ZKP-FL) across proof backend, quantization format, and privacy guarantees.
3. **Optimization pattern distillation**: Catalogs FFT/sumcheck acceleration, arithmetic/Boolean switching, and quantization tricks shared across decentralized ML verifiers.

## Mathematical formulation

A ZKP-VML protocol over relation $\mathcal{R} = \{(C, x, y; w) : y = M_w(x)\}$ satisfies negligible soundness error $\mathrm{negl}(\lambda)$ against any PPT adversary $\mathcal{A}$:

$$
\Pr\Big[\mathsf{Verify}(\mathrm{vk}, x, y, \pi) = 1 \;\\wedge\; (C, x, y) \notin \mathcal{L}_{\mathcal{R}} \;\Big|\; (x, y, \pi) \leftarrow \mathcal{A}(\mathrm{pk})\Big] \le \mathrm{negl}(\lambda)
$$

Decentralized settings additionally compose individual node proofs with federated aggregation checks to verify global model updates.

## Evaluation and evidence boundary

* **Reported scope**: Comprehensive survey covering pre-2024 ZKP-VML schemes in decentralized and federated communication networks.
* **Evidence boundary**: Survey ends prior to 2024–2026 LLM-scale systems ([zkLLM](zkLLM.md), [zkGPT](zkGPT.md), [ZKTorch](ZKTorch.md), [VeriLoRA](VeriLoRA.md)); complemented by [ZKML Survey](ZKML-Survey.md).

## Sources and artifacts

* Paper: [arXiv:2310.14848](https://arxiv.org/abs/2310.14848)
