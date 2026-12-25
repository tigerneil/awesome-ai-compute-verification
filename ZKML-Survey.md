# A Survey of Zero-Knowledge Proof Based Verifiable Machine Learning

First public date: 2025-02-25 (arXiv v1). Conference venue: Artificial Intelligence Review (2026).

Authors: Zhizhi Peng, Chonghe Zhao, Taotao Wang, Guofu Liao, Zibin Lin, Yifeng Liu, Bin Cao, Long Shi, Qing Yang, Shengli Zhang.

Classification: ZKML & Proof Systems (Artificial Intelligence Review 2026).

## Method summary

Consolidates eight years of ZKML research (June 2017 – August 2025) across cryptographic backends, ML tasks, and commercial deployments:

1. **Three-task lifecycle split**: Systematizes *verifiable training* ([zkDL](zkDL.md), [Kaizen](Kaizen.md), [VeriLoRA](VeriLoRA.md)), *verifiable testing/accuracy* ([zkCNN](zkCNN.md)), and *verifiable inference* ([SafetyNets](SafetyNets.md), [ZKML EuroSys](ZKML-EuroSys.md), [zkLLM](zkLLM.md), [zkGPT](zkGPT.md), [ZKTorch](ZKTorch.md)).
2. **Bottleneck dissection**: Pinpoints limited circuit expressiveness for nonlinearities, memory/latency proving cost, fixed-point quantization loss, and developer deployment complexity.
3. **Commercial & tooling landscape**: Reviews emerging toolchains and hardware/compiler trends driving ZKML toward practical deployment.

## Mathematical formulation

Compares cryptographic backends along the 4-tuple asymptotic profile $(T_{\mathcal{P}}, T_{\mathcal{V}}, |\pi|, \mathrm{Setup})$ for circuit size $S$ and field size $|\mathbb{F}|$:

$$
\begin{aligned}
\text{Groth16:} &\quad \big(\mathcal{O}(S\log S),\; \mathcal{O}(1),\; \mathcal{O}(1),\; \text{circuit-SRS}\big) \\
\text{GKR+PCS:} &\quad \big(\mathcal{O}(S),\; \mathcal{O}(d\log S),\; \mathcal{O}(d\log S),\; \text{transparent/universal}\big)
\end{aligned}
$$

Highlights how linear-time sumcheck/GKR and lookup arguments dominate modern large-model ZKML.

## Evaluation and evidence boundary

* **Reported scope**: Published in *Artificial Intelligence Review* 59, 157 (2026); covers June 2017 – August 2025 ZKML papers comprehensively.
* **Evidence boundary**: Cutoff precedes late-2025/2026 developments such as [Jolt Atlas](Jolt-Atlas.md), [zkComposer](zkComposer.md), [zkLLMPoT](zkLLMPoT.md), [zkInf](zkInf.md), and [Bits Under ZK-LLM](Bits-Under-ZK-LLM.md).

## Sources and artifacts

* Paper: [arXiv:2502.18535](https://arxiv.org/abs/2502.18535)
