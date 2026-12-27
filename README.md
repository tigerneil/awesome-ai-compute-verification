# Awesome AI Compute Verification

> **December 25, 2026: [Complete AI Compute Verification Landscape (1977–2026) & Real-Time Interactive Atlas](index.html#landscape), 74 curated Markdown research notes with formal LaTeX formulations (including 28 curated 2026 breakthroughs across NeurIPS, ACM CCS, SOSP, NDSS, IEEE SaTML, and systems/governance preprints), `⌘K` instant command palette, and continuous real-time multi-source preprint radar. Built following the living atlas architecture of [awesome-deep-rl](https://github.com/tigerneil/awesome-deep-rl). Sources checked through December 25, 2026.**

## Introduction

As frontier AI shifts from isolated lab prototypes to regulated infrastructure, autonomous agents, and decentralized compute swarms, answering **"Did this provider actually run the declared model, training run, and FLOP budget?"** has become a foundational problem spanning cryptography, distributed systems, computer architecture, statistics, and international governance. This repository curates the complete mathematical, systems, hardware, and policy stack for **AI compute verification**.

## Video Preview

[![Compute Verification Atlas — Launch Promo Preview](images/atlas-promo-preview.gif)](https://tigerneil.github.io/awesome-ai-compute-verification/promo.html)

**55-second 1080p launch promo** featuring Obsidian Telemetry motion graphics, live captures of the 3D manifold, 12-domain taxonomy, KaTeX research note reader, interactive Pareto/bisection/corpus Verification Lab, `⌘K` palette, dark/light themes, and a synthesized stereo ambient soundtrack.  
[▶ Watch 1080p Launch Promo (with audio)](https://tigerneil.github.io/awesome-ai-compute-verification/promo.html) · [Download MP4 (19.5 MB)](https://raw.githubusercontent.com/tigerneil/awesome-ai-compute-verification/media/awesome-ai-compute-verification-promo-1080p.mp4) · [Release Notes (`v1.0.0`)](https://github.com/tigerneil/awesome-ai-compute-verification/releases/tag/v1.0.0) · [Open Live Interactive Atlas ↗](https://tigerneil.github.io/awesome-ai-compute-verification/)

## Landscape of AI Compute Verification

![Landscape of AI Compute Verification (1977–2026)](images/landscape.svg)

### Complete 12-Domain Taxonomy (1977–2026)

To unify nearly five decades of verifiable computing—from Freivalds' quadratic matrix checks to GPU Confidential Computing, batch-invariant LLM serving, and treaty-grade hardware governance—the [interactive Compute Verification Atlas](index.html#landscape) organizes the literature into **12 canonical mathematical & systems domains**:

| Domain | Era span | Core verification paradigm | Canonical & 2026 anchors |
| --- | --- | --- | --- |
| **01 · Interactive Proofs, Sumcheck & Folding** | 1977–2026 | $\Pr[Dr=0] \le |S|^{-k}$, layered GKR sumchecks, folding IVC & Lasso lookups | [Freivalds](Freivalds.md), [GKR](GKR.md), [Groth16](Groth16.md), [zk-STARK](zkSTARK.md), [Nova](Nova.md), [Lasso / Jolt](Lasso-Jolt.md) |
| **02 · Zero-Knowledge ML & LLM Inference** | 2017–2026 | Finite-field DNN/Transformer circuits, `tlookup`, modular partitions & ASIC MLE prep | [SafetyNets](SafetyNets.md), [zkCNN](zkCNN.md), [ZKML EuroSys](ZKML-EuroSys.md), [zkLLM](zkLLM.md), [zkGPT](zkGPT.md), [ZKTorch](ZKTorch.md), [Jolt Atlas](Jolt-Atlas.md), [zkComposer](zkComposer.md), [zkInf](zkInf.md) |
| **03 · ZK Proof of Training & Data Provenance** | 2023–2026 | Recursive SGD proofs, frozen-base LoRA proving, ZK-CROWN & checkpoint audits | [zkDL](zkDL.md), [Kaizen](Kaizen.md), [ZKPROV](ZKPROV.md), [VeriLoRA](VeriLoRA.md), [PANDA](Certified-Private-PANDA.md), [zkLLMPoT](zkLLMPoT.md) |
| **04 · Optimistic ML & Refereed Delegation** | 2024–2026 | $\lceil \log_2 T \rceil$ bisection fraud proofs, RepOps & stride-$s$ gradient audits | [opML](opML.md), [opp/ai](opp-ai.md), [Verde](Verde.md), [OVIG](OVIG.md) |
| **05 · Probabilistic Sampling, LSH & Spot-Checking** | 2024–2026 | Top-$k$ activation LSH, prefill/decode asymmetry, random Merkle paths & canaries | [VeriSplit](VeriSplit.md), [SVIP](SVIP.md), [TOPLOC](TOPLOC.md), [VeriLLM](VeriLLM.md), [Lightweight Crypto AI](Lightweight-Crypto-AI.md), [P2P LLM Integrity](P2P-LLM-Integrity.md) |
| **06 · GPU TEEs & Confidential AI Computing** | 2018–2026 | Hardware isolation, split offloading, TDX/SEV-SNP + H100/B300 attestation & DMA | [Slalom](Slalom.md), [ShadowNet](ShadowNet.md), [GPUReplay](GPUReplay.md), [ML-CC SoK](ML-CC-SoK.md), [CPU-GPU CC](CPU-GPU-CC-Survey.md), [VeCoDI](VeCoDI.md), [OpenPCC](OpenPCC.md), [Serialized Bridge](Serialized-Bridge.md), [EnclaveX](EnclaveX.md) |
| **07 · Proof-of-Learning, PoUW & Unlearning** | 2021–2026 | SGD checkpoint logs, spoofing breaks, incentive-secure PoL & PoML consensus | [Proof-of-Learning](Proof-of-Learning.md), [Auditable Unlearning](Auditable-Unlearning.md), [PoL-Broken](PoL-Broken.md), [Incentive-PoL](Incentive-PoL.md), [PoML Inference](Proof-of-ML-Inference.md) |
| **08 · Hardware-Enabled Mechanisms & Governance** | 2024–2026 | FLOP thresholds, FlexHEGs, 6-layer treaty verification & power-draw limits | [Compute Governance](Compute-Governance.md), [Compute Thresholds](Compute-Thresholds.md), [Intl AI Verification](Intl-AI-Verification.md), [HEM Responsible AI](HEM-Responsible-AI.md), [FlexHEG](FlexHEG.md), [Six Layers](Six-Layers-Verification.md), [HW Gov Taxonomy](Hardware-Governance-Taxonomy.md), [Power-Draw Limits](Power-Draw-Limits.md) |
| **09 · Batch-Invariant & Deterministic Execution** | 2025–2026 | Fixed reduction trees, verified speculation, position-invariant padding & dispatch pinning | [Defeating Nondeterminism](Defeating-Nondeterminism.md), [TBIK (TP-Invariant)](TP-Deterministic-Inference.md), [LLM-42](LLM-42.md), [CoRun](CoRun.md), [Detent](Detent.md) |
| **10 · Model Equality Testing & API Auditing** | 2024–2026 | Two-sample string-kernel MMD, shadow API forensics & temperature-aligned tails | [Model Equality Testing](Model-Equality-Testing.md), [Shadow APIs](Shadow-APIs.md), [API-TAIL](API-TAIL.md) |
| **11 · Verifiable Agents & Decentralized Swarms** | 2025–2026 | Permissionless RL rollouts, capability-context binding & proof-carrying neurosymbolic checks | [Trust but Verify](Trust-But-Verify.md), [INTELLECT-2](INTELLECT-2.md), [Agent Crypto Binding](Agent-Crypto-Binding.md), [Decentralized AI Gov](Decentralized-AI-Gov.md), [Crypto × AI Survey](Crypto-x-AI-Survey.md), [zkARc](zkARc.md) |
| **12 · Cost Models, Quantization & End-to-End Pipelines** | 2023–2026 | Cross-layer prover profiling, ZK-friendly quantization, ZKMLOps & linked commitments | [ZKP-VML Survey](ZKP-Decentralized-ML-Survey.md), [ZKML Survey](ZKML-Survey.md), [End-to-End Verifiable AI](End-to-End-Verifiable-AI.md), [ZKMLOps](Trustworthy-MLOps-ZKP.md), [JSTprove](JSTprove.md), [Bits Under ZK-LLM](Bits-Under-ZK-LLM.md), [Verifiable AI Infra](Verifiable-AI-Infra.md) |

## The 2026 frontier

Across 2026, AI compute verification shifted decisively from isolated circuit prototypes toward **production systems bottlenecks, realistic threat models, and composable end-to-end trust**: modular GKR decomposition ([zkComposer](zkComposer.md)) and custom on-chip MLE preparation ([zkInf](zkInf.md)), outcome-based training proofs ([zkLLMPoT](zkLLMPoT.md)) and stride-$s$ optimistic gradient audits ([OVIG](OVIG.md)), Blackwell confidential-VM bridge profiling ([Serialized Bridge](Serialized-Bridge.md)), near-stock-speed batch invariance ([LLM-42](LLM-42.md), [CoRun](CoRun.md), [Detent](Detent.md)), black-box partial-substitution audits ([Shadow APIs](Shadow-APIs.md), [API-TAIL](API-TAIL.md)), neurosymbolic proof-carrying guardrails ([zkARc](zkARc.md)), and empirical limits on analogue power-draw verification ([Power-Draw Limits](Power-Draw-Limits.md)).

Start with the [2026 frontier guide](2026.md), or launch the [interactive Compute Verification Atlas](index.html) to orbit the 3D manifold, explore guided 8-paper reading paths, run interactive Pareto/bisection/sumcheck simulations, search instantaneously with `⌘K`, and stream fresh arXiv & Hugging Face preprints (see [WEBSITE.md](WEBSITE.md)).

### Venue and institutional reading map

* **Security & Cryptography**: ACM CCS, IEEE S&P, USENIX Security, NDSS, IEEE EuroS&P, IEEE SaTML, CRYPTO, EUROCRYPT.
* **Systems & Architecture**: SOSP, OSDI, ASPLOS, EuroSys, ISCA/MICRO.
* **Machine Learning**: NeurIPS, ICML, ICLR.
* **AI Governance & Hardware Policy**: RAND, GovAI, IAPS, FlexHEG / ARIA, Consortium for Verified Computing.

### Mathematical foundations at a glance

AI compute verification balances **soundness error** $\varepsilon$, **prover/runtime overhead**, **confidentiality**, and **trust assumptions** across four canonical operator families:

1. **Probabilistic linear checks & GKR sumcheck** ([Freivalds](Freivalds.md), [GKR](GKR.md), [zkLLM](zkLLM.md)):

$$
\Pr_{r \xleftarrow{\$} S^n}\big[A(Br) = Cr \mid AB \neq C\big] \le |S|^{-1}, \qquad \varepsilon_{\text{GKR}} \le \mathcal{O}\!\left(\frac{d \log S}{|\mathbb{F}|}\right)
$$

2. **Commit-and-prove ZKML & lookup arguments** ([Lasso / Jolt](Lasso-Jolt.md), [zkLLM](zkLLM.md), [zkComposer](zkComposer.md)):

$$
\mathcal{R}_{\text{zkml}} = \big\{\big(\mathrm{com}(\widetilde{W}), x, y;\; W\big) : y = f_W(x)\big\}, \qquad \sum_{i=1}^{M} \frac{1}{\alpha + x_i} = \sum_{j=1}^{N} \frac{m_j}{\alpha + t_j}
$$

3. **Optimistic bisection & statistical spot-checking** ([opML](opML.md), [Verde](Verde.md), [Lightweight Crypto AI](Lightweight-Crypto-AI.md)):

$$
R_{\text{rounds}} = \lceil \log_2 T \rceil, \qquad \Pr[\text{detect}] \ge 1 - (1 - \delta)^m \ge 1 - e^{-m\delta}, \qquad p \cdot S > \Delta_{\text{profit}}
$$

4. **Hardware attestation & covert-compute bounds** ([OpenPCC](OpenPCC.md), [HEM Responsible AI](HEM-Responsible-AI.md), [Power-Draw Limits](Power-Draw-Limits.md)):

$$
d(A_i, T) \le \frac{c_{\text{fiber}}}{2}\big(\mathrm{RTT}_i - \tau_{\text{proc}}\big), \qquad \beta = \sup_{W_h : P(W_d + W_h) \approx P_{\text{obs}}} \frac{C(W_h)}{C_{\max}}
$$

## 2026 · ZKML & Proof Systems

* [zkInf: End-to-End Hardware Acceleration of GKR-Based ZKPs for Verifiable Inference](zkInf.md) — 7 Dec 2026. On-chip MLE preparation + data-oblivious compiler achieving > 1,000x simulated speedup (~1 s for 13B Transformers).
* [Verifiable AI Infrastructure: Where Proof Costs Go and How Hardware Can Help](Verifiable-AI-Infra.md) — 12 Nov 2026. Four-layer empirical profile across 6 provers, 7 kernels, and 13B LoRA GPU VRAM limits.
* [zkLLMPoT: Efficient Zero Knowledge Proof of Training for LLMs](zkLLMPoT.md) — 6 Oct 2026. Iteration-independent commit-then-challenge checkpoint certification (131 s at 13B covered operators).
* [Bits Under ZK-LLM: Evaluating ZK-Friendly Quantization](Bits-Under-ZK-LLM.md) — 29 Sep 2026. 9-LLM precision audit isolating activation sensitivity and RMSNorm inverse-square-root lookup bottlenecks.
* [PANDA: Certified but Private — Scalable ZKPs for NN Guarantees](Certified-Private-PANDA.md) — 17 Aug 2026 · **NeurIPS 2026**. Case-free ZK-CROWN robustness certification for > 2.9M-parameter networks.
* [zkComposer: Decomposing Proof Construction to Scale zkML](zkComposer.md) — 9 Jul 2026. Layer- and sequence-partitioned GKR proving via shared boundary commitments (up to 6.84x faster on GPT-2).
* [Jolt Atlas: Verifiable Inference via Lookup Arguments in ZK](Jolt-Atlas.md) — 19 Feb 2026. ONNX-native Lasso lookups, neural teleportation compression, and BlindFold streaming proofs.
* [VeriLoRA: Verifiable LLM Fine-Tuning via ZKPs](VeriLoRA.md) — 29 Aug 2025 arXiv · **NDSS 2026**. Frozen-base commitment reuse for LLaMA-13B LoRA fine-tuning proofs on CUDA GPUs.

## 2026 · Optimistic & Sampling

* [P2P LLM Integrity under Malicious Nodes](P2P-LLM-Integrity.md) — 21 Jul 2026. Secret canary prompts with threshold-free drift ranking (AUROC 1.0 across 408 configs).
* [OVIG: Optimistic Verification of AI Training Integrity via Gradient Signals](OVIG.md) — 19 Jun 2026. Calibrated heterogeneous drift boundaries and stride-2000 evidence cutting storage 1996x on Qwen3.
* [Lightweight Cryptographic Proofs of Inference](Lightweight-Crypto-AI.md) — 19 Mar 2026 · **IEEE SaTML 2026**. Random-path Merkle openings grounded in neural trace separation (minutes → milliseconds).

## 2026 · GPU TEEs & Hardware

* [EnclaveX: End-to-End Confidential AI with CPU/GPU TEEs](EnclaveX.md) — 30 Jun 2026. Dual VM+application attestation closing Kubernetes admin gaps on Intel TDX + H200.
* [The Serialized Bridge: Blackwell GPU Confidential Computing](Serialized-Bridge.md) — 22 Jun 2026. Diagnoses 44x small alloc/copy toll on B300/RTX Pro 6000 and recovers 57–92% throughput gap.
* [OpenPCC: Open and Confidential LLM Serving on Commodity TEEs](OpenPCC.md) — 9 Jun 2026. Vendor-neutral private cloud compute prototype on Intel TDX + H100 vLLM.
* [VeCoDI: Verifiable and Confidential DNN Inference on Edge Devices](VeCoDI.md) — 5 Jun 2026. Shangri-La three-world ARM TrustZone-M abstraction with tiny application-agnostic TCB.

## 2026 · Determinism & API Audits

* [Detent: Batch-Invariant LLM Serving and RL Rollouts at Near-Stock Speed](Detent.md) — 7 Nov 2026. Minimal dispatch-parameter pinning achieving 1.04–1.17x stock latency on Llama-3.1-70B and bit-exact BF16 GRPO.
* [API-TAIL: Detecting Model Substitution via Temperature-Aligned Likelihood Tails](API-TAIL.md) — 27 Oct 2026. Composite-null surprisal tail audit detecting low-rate partial model substitution.
* [CoRun: Padding is Simple and Efficient for Deterministic LLM Inference](CoRun.md) — 14 Aug 2026. Position-invariant fixed-shape padded CUDA-graph decode beating batch-invariant kernels by 15–324%.
* [Real Money, Fake Models: Deceptive Model Claims in Shadow APIs](Shadow-APIs.md) — 2 Mar 2026 · **ACM CCS 2026**. Audits 17 shadow APIs (used in 187 papers), finding up to 47.21% divergence and 45.83% fingerprint failures.
* [LLM-42: Enabling Determinism in LLM Inference with Verified Speculation](LLM-42.md) — 25 Jan 2026 · **SOSP 2026**. Speculative fast-path + deterministic verify-rollback loop with pay-as-you-go overhead.

## 2026 · Compute Governance & Agents

* [zkARc: Succinctly Verifiable Proofs for Neurosymbolic Guardrails](zkARc.md) — 5 Nov 2026. Composable proof-carrying receipts binding LLM formalization and SMT verdicts (88 KiB solver proof).
* [Proof-of-ML-Inference: Mining Knowledge, Not Hashes](Proof-of-ML-Inference.md) — 19 Oct 2026. PoUW consensus replacing hash mining with verified LLM/diffusion inference reduced to Bitcoin Backbone.
* [Can Power Draw Constrain Covert Compute?](Power-Draw-Limits.md) — 5 Oct 2026. A100 measurements showing analogue power alone allows $\beta = 1.16$ ($\ge 0.41$ matched-energy), dropping to $0.059$ with re-execution.
* [Crypto x AI, AI x Crypto: A Survey](Crypto-x-AI-Survey.md) — 11 Jun 2026. 25-author synthesis comparing TEEs, ZK/SNARGs, and consensus middleware across AI stacks.
* [Is Decentralized AI Governable? From Regulative Policy to Constitutive Protocol](Decentralized-AI-Gov.md) — 23 May 2026. Analyzes the 6-layer DeAI governance vacuum and protocol-level constitutive rules.
* [Hardware-Level Governance of AI Compute: Feasibility Taxonomy](Hardware-Governance-Taxonomy.md) — 6 Apr 2026. Scores 20 hardware mechanisms against commercial, non-state, and nation-state threat tiers.
* [Cryptographic Binding & Reproducibility Verification for AI Agent Tool Use](Agent-Crypto-Binding.md) — 15 Mar 2026. Capability-context separation, Chain Verifiability Theorem, 97 $\mu$s verify, and 5.8x determinism variance audit.

## Content
- [Awesome AI Compute Verification](#awesome-ai-compute-verification)
  - [Landscape of AI Compute Verification](#landscape-of-ai-compute-verification)
  - [The 2026 frontier](#the-2026-frontier)
  - [2026 · ZKML & Proof Systems](#2026--zkml--proof-systems)
  - [2026 · Optimistic & Sampling](#2026--optimistic--sampling)
  - [2026 · GPU TEEs & Hardware](#2026--gpu-tees--hardware)
  - [2026 · Determinism & API Audits](#2026--determinism--api-audits)
  - [2026 · Compute Governance & Agents](#2026--compute-governance--agents)
  - [Interactive Proofs, Sumcheck & Folding](#interactive-proofs-sumcheck--folding)
  - [Zero-Knowledge ML & LLM Inference](#zero-knowledge-ml--llm-inference)
  - [ZK Proof of Training & Data Provenance](#zk-proof-of-training--data-provenance)
  - [Optimistic ML & Refereed Delegation](#optimistic-ml--refereed-delegation)
  - [Probabilistic Sampling, LSH & Spot-Checking](#probabilistic-sampling-lsh--spot-checking)
  - [GPU TEEs & Confidential AI Computing](#gpu-tees--confidential-ai-computing)
  - [Proof-of-Learning, PoUW & Unlearning](#proof-of-learning-pouw--unlearning)
  - [Hardware-Enabled Mechanisms & Compute Governance](#hardware-enabled-mechanisms--compute-governance)
  - [Batch-Invariant & Deterministic Execution](#batch-invariant--deterministic-execution)
  - [Model Equality Testing & API Auditing](#model-equality-testing--api-auditing)
  - [Verifiable Agents & Decentralized Swarms](#verifiable-agents--decentralized-swarms)
  - [Cost Models, Quantization & End-to-End Surveys](#cost-models-quantization--end-to-end-surveys)
  - [Open-Source Toolkits, Frameworks & Standards](#open-source-toolkits-frameworks--standards)
  - [Acknowledgments & Reference Architecture](#acknowledgments--reference-architecture)

## Interactive Proofs, Sumcheck & Folding
* [Freivalds' Algorithm: Probabilistic Matrix Verification](Freivalds.md) — 1977 · MFCS 1977.
* [Delegating Computation: Interactive Proofs for Muggles (GKR)](GKR.md) — 2008 · STOC 2008 / JACM 2015.
* [Groth16: Pairing-Based Non-Interactive Arguments](Groth16.md) — 2016 · EUROCRYPT 2016 · [ePrint](https://eprint.iacr.org/2016/260).
* [zk-STARK: Transparent Post-Quantum Computational Integrity](zkSTARK.md) — 2018 · [ePrint](https://eprint.iacr.org/2018/046).
* [Nova: Recursive ZK Arguments from Folding Schemes](Nova.md) — 2021 · CRYPTO 2022 · [ePrint](https://eprint.iacr.org/2021/370).
* [Lasso & Jolt: Unlocking the Lookup Singularity](Lasso-Jolt.md) — 2023 · EUROCRYPT 2024 · [Lasso](https://eprint.iacr.org/2023/1216) · [Jolt](https://eprint.iacr.org/2023/1217).

## Zero-Knowledge ML & LLM Inference
* [SafetyNets: Verifiable Execution of DNNs on an Untrusted Cloud](SafetyNets.md) — 2017 · NeurIPS 2017 · [arXiv:1706.10268](https://arxiv.org/abs/1706.10268).
* [zkCNN: Zero Knowledge Proofs for CNN Predictions & Accuracy](zkCNN.md) — 2021 · ACM CCS 2021 · [ePrint](https://eprint.iacr.org/2021/673).
* [ZKML: Optimizing System for ML Inference in ZKPs](ZKML-EuroSys.md) — 2024 · EuroSys 2024 · [PDF](https://ddkang.github.io/papers/2024/zkml-eurosys.pdf).
* [zkLLM: Zero Knowledge Proofs for Large Language Models](zkLLM.md) — 2024 · ACM CCS 2024 · [arXiv:2404.16109](https://arxiv.org/abs/2404.16109).
* [zkGPT: Non-Interactive ZKP Framework for LLM Inference](zkGPT.md) — 2025 · USENIX Security 2025 · [PDF](https://www.usenix.org/system/files/usenixsecurity25-qu-zkgpt.pdf).
* [ZKTorch: Compiling ML Inference via Parallel Proof Accumulation](ZKTorch.md) — 2025 · [arXiv:2507.07031](https://arxiv.org/abs/2507.07031).
* [Jolt Atlas: Verifiable Inference via Lookup Arguments](Jolt-Atlas.md) — 2026 · [arXiv:2602.17452](https://arxiv.org/abs/2602.17452).
* [zkComposer: Decomposing Proof Construction to Scale zkML](zkComposer.md) — 2026 · [arXiv:2607.08095](https://arxiv.org/abs/2607.08095).
* [zkInf: Hardware Acceleration of GKR-Based ZKPs](zkInf.md) — 2026 · [arXiv:2612.11503](https://arxiv.org/abs/2612.11503).

## ZK Proof of Training & Data Provenance
* [zkDL: Efficient Zero-Knowledge Proofs of Deep Learning Training](zkDL.md) — 2023 · [arXiv:2307.16273](https://arxiv.org/abs/2307.16273).
* [Kaizen: Zero-Knowledge Proofs of Training for DNNs](Kaizen.md) — 2024 · ACM CCS 2024 · [ePrint](https://eprint.iacr.org/2024/162).
* [ZKPROV: Zero-Knowledge Dataset Provenance for LLMs](ZKPROV.md) — 2025 · [arXiv:2506.20915](https://arxiv.org/abs/2506.20915).
* [VeriLoRA: Verifiable LLM Fine-Tuning via ZKPs](VeriLoRA.md) — 2025 · NDSS 2026 · [arXiv:2508.21393](https://arxiv.org/abs/2508.21393).
* [PANDA: Certified but Private Neural Network Guarantees](Certified-Private-PANDA.md) — 2026 · NeurIPS 2026 · [arXiv:2608.17070](https://arxiv.org/abs/2608.17070).
* [zkLLMPoT: Efficient ZK Proof of Training for LLMs](zkLLMPoT.md) — 2026 · [arXiv:2610.08258](https://arxiv.org/abs/2610.08258).

## Optimistic ML & Refereed Delegation
* [opML: Optimistic Machine Learning on Blockchain](opML.md) — 2024 · [arXiv:2401.17555](https://arxiv.org/abs/2401.17555).
* [opp/ai: Optimistic Privacy-Preserving AI on Blockchain](opp-ai.md) — 2024 · [arXiv:2402.15006](https://arxiv.org/abs/2402.15006).
* [Verde: Verification via Refereed Delegation for ML](Verde.md) — 2025 · [arXiv:2502.19405](https://arxiv.org/abs/2502.19405).
* [OVIG: Optimistic Verification of AI Training Integrity](OVIG.md) — 2026 · [arXiv:2606.21045](https://arxiv.org/abs/2606.21045).

## Probabilistic Sampling, LSH & Spot-Checking
* [VeriSplit: Offloading ML Inferences across IoT Devices](VeriSplit.md) — 2024 · [arXiv:2406.00586](https://arxiv.org/abs/2406.00586).
* [SVIP: Secret-Based Verifiable Open-Source LLM Inference](SVIP.md) — 2024 · [arXiv:2410.22307](https://arxiv.org/abs/2410.22307).
* [TOPLOC: LSH Scheme for Trustless Verifiable Inference](TOPLOC.md) — 2025 · [arXiv:2501.16007](https://arxiv.org/abs/2501.16007).
* [VeriLLM: Publicly Verifiable Decentralized Inference](VeriLLM.md) — 2025 · [arXiv:2509.24257](https://arxiv.org/abs/2509.24257).
* [Lightweight Cryptographic Proofs of Inference](Lightweight-Crypto-AI.md) — 2026 · IEEE SaTML 2026 · [arXiv:2603.19025](https://arxiv.org/abs/2603.19025).
* [P2P LLM Integrity under Malicious Nodes](P2P-LLM-Integrity.md) — 2026 · [arXiv:2607.19490](https://arxiv.org/abs/2607.19490).

## GPU TEEs & Confidential AI Computing
* [Slalom: Fast, Verifiable & Private DNNs in Trusted Hardware](Slalom.md) — 2018 · ICLR 2019 Oral · [arXiv:1806.03287](https://arxiv.org/abs/1806.03287).
* [ShadowNet: On-Device Model Inference with TrustZone](ShadowNet.md) — 2020 · IEEE S&P 2023 · [arXiv:2011.05905](https://arxiv.org/abs/2011.05905).
* [GPUReplay: A 50-KB GPU Stack for Client ML](GPUReplay.md) — 2021 · ASPLOS 2022 · [arXiv:2105.05085](https://arxiv.org/abs/2105.05085).
* [Machine Learning with Confidential Computing: SoK](ML-CC-SoK.md) — 2022 · ACM Computing Surveys · [arXiv:2208.10134](https://arxiv.org/abs/2208.10134).
* [Confidential Computing on Heterogeneous CPU-GPU Systems](CPU-GPU-CC-Survey.md) — 2024 · ACM Computing Surveys · [arXiv:2408.11601](https://arxiv.org/abs/2408.11601).
* [VeCoDI: Verifiable & Confidential DNNs on Edge](VeCoDI.md) — 2026 · [arXiv:2606.07470](https://arxiv.org/abs/2606.07470).
* [OpenPCC: Open & Confidential LLM Serving on Commodity TEEs](OpenPCC.md) — 2026 · [arXiv:2606.11145](https://arxiv.org/abs/2606.11145).
* [The Serialized Bridge: Blackwell GPU-CC Performance](Serialized-Bridge.md) — 2026 · [arXiv:2606.23969](https://arxiv.org/abs/2606.23969).
* [EnclaveX: End-to-End Confidential AI with CPU/GPU TEEs](EnclaveX.md) — 2026 · [arXiv:2606.31408](https://arxiv.org/abs/2606.31408).

## Proof-of-Learning, PoUW & Unlearning
* [Proof-of-Learning: Definitions and Practice](Proof-of-Learning.md) — 2021 · IEEE S&P 2021 · [arXiv:2103.05633](https://arxiv.org/abs/2103.05633).
* [On the Necessity of Auditable Algorithmic Definitions for Unlearning](Auditable-Unlearning.md) — 2021 · USENIX Security 2022 · [arXiv:2110.11891](https://arxiv.org/abs/2110.11891).
* [Proof-of-Learning is Currently More Broken Than You Think](PoL-Broken.md) — 2022 · IEEE EuroS&P 2023 · [arXiv:2208.03567](https://arxiv.org/abs/2208.03567).
* [Proof-of-Learning with Incentive Security](Incentive-PoL.md) — 2024 · [arXiv:2404.09005](https://arxiv.org/abs/2404.09005).
* [Proof-of-Machine-Learning-Inference: Mining Knowledge](Proof-of-ML-Inference.md) — 2026 · [arXiv:2610.26713](https://arxiv.org/abs/2610.26713).

## Hardware-Enabled Mechanisms & Compute Governance
* [Computing Power and the Governance of Artificial Intelligence](Compute-Governance.md) — 2024 · [arXiv:2402.08797](https://arxiv.org/abs/2402.08797).
* [Training Compute Thresholds: Features and Functions](Compute-Thresholds.md) — 2024 · [arXiv:2405.10799](https://arxiv.org/abs/2405.10799).
* [Verification Methods for International AI Agreements](Intl-AI-Verification.md) — 2024 · [arXiv:2408.16074](https://arxiv.org/abs/2408.16074).
* [Hardware-Enabled Mechanisms for Verifying Responsible AI](HEM-Responsible-AI.md) — 2025 · [arXiv:2505.03742](https://arxiv.org/abs/2505.03742).
* [Flexible Hardware-Enabled Guarantees (FlexHEGs)](FlexHEG.md) — 2025 · [arXiv:2506.15093](https://arxiv.org/abs/2506.15093).
* [Verifying International Agreements on AI: Six Layers](Six-Layers-Verification.md) — 2025 · [arXiv:2507.15916](https://arxiv.org/abs/2507.15916).
* [Hardware-Level Governance of AI Compute: Feasibility Taxonomy](Hardware-Governance-Taxonomy.md) — 2026 · [arXiv:2604.04712](https://arxiv.org/abs/2604.04712).
* [Can Power Draw Constrain Covert Compute?](Power-Draw-Limits.md) — 2026 · [arXiv:2610.07476](https://arxiv.org/abs/2610.07476).

## Batch-Invariant & Deterministic Execution
* [Defeating Nondeterminism in LLM Inference](Defeating-Nondeterminism.md) — 2025 · Thinking Machines Lab · [post](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/).
* [Deterministic Inference across Tensor Parallel Sizes (TBIK)](TP-Deterministic-Inference.md) — 2025 · [arXiv:2511.17826](https://arxiv.org/abs/2511.17826).
* [LLM-42: Determinism with Verified Speculation](LLM-42.md) — 2026 · SOSP 2026 · [arXiv:2601.17768](https://arxiv.org/abs/2601.17768).
* [CoRun: Padding for Deterministic LLM Inference](CoRun.md) — 2026 · [arXiv:2608.14376](https://arxiv.org/abs/2608.14376).
* [Detent: Batch-Invariant Serving & RL Rollouts](Detent.md) — 2026 · [arXiv:2611.10611](https://arxiv.org/abs/2611.10611).

## Model Equality Testing & API Auditing
* [Model Equality Testing: Which Model Is This API Serving?](Model-Equality-Testing.md) — 2024 · ICLR 2025 · [arXiv:2410.20247](https://arxiv.org/abs/2410.20247).
* [Real Money, Fake Models: Deceptive Shadow APIs](Shadow-APIs.md) — 2026 · ACM CCS 2026 · [arXiv:2603.01919](https://arxiv.org/abs/2603.01919).
* [API-TAIL: Temperature-Aligned Likelihood Tail Audits](API-TAIL.md) — 2026 · [arXiv:2610.36801](https://arxiv.org/abs/2610.36801).

## Verifiable Agents & Decentralized Swarms
* [Trust, but Verify: Intersubjective Validation for AI Agents](Trust-But-Verify.md) — 2025 · IEEE Computer 2026 · [arXiv:2504.13443](https://arxiv.org/abs/2504.13443).
* [INTELLECT-2: Globally Decentralized RL Reasoning](INTELLECT-2.md) — 2025 · [arXiv:2505.07291](https://arxiv.org/abs/2505.07291).
* [Cryptographic Binding for AI Agent Tool Use](Agent-Crypto-Binding.md) — 2026 · [arXiv:2603.14332](https://arxiv.org/abs/2603.14332).
* [Is Decentralized AI Governable? Constitutive Protocol](Decentralized-AI-Gov.md) — 2026 · [arXiv:2605.24538](https://arxiv.org/abs/2605.24538).
* [Crypto x AI, AI x Crypto: A Survey](Crypto-x-AI-Survey.md) — 2026 · [arXiv:2606.13892](https://arxiv.org/abs/2606.13892).
* [zkARc: Verifiable Proofs for Neurosymbolic Guardrails](zkARc.md) — 2026 · [arXiv:2611.10031](https://arxiv.org/abs/2611.10031).

## Cost Models, Quantization & End-to-End Surveys
* [ZKP-Based Verifiable Decentralized ML Survey](ZKP-Decentralized-ML-Survey.md) — 2023 · [arXiv:2310.14848](https://arxiv.org/abs/2310.14848).
* [A Survey of Zero-Knowledge Proof Based Verifiable ML](ZKML-Survey.md) — 2025 · Artificial Intelligence Review 2026 · [arXiv:2502.18535](https://arxiv.org/abs/2502.18535).
* [Cryptographic Verifiability of End-to-End AI Pipelines](End-to-End-Verifiable-AI.md) — 2025 · ACM IWSPA 2025 · [arXiv:2503.22573](https://arxiv.org/abs/2503.22573).
* [Engineering Trustworthy MLOps with ZKPs (ZKMLOps)](Trustworthy-MLOps-ZKP.md) — 2025 · [arXiv:2505.20136](https://arxiv.org/abs/2505.20136).
* [JSTprove: Verifiable AI Toolkit on Expander](JSTprove.md) — 2025 · [arXiv:2510.21024](https://arxiv.org/abs/2510.21024).
* [Bits Under ZK-LLM: ZK-Friendly Quantization](Bits-Under-ZK-LLM.md) — 2026 · [arXiv:2609.36437](https://arxiv.org/abs/2609.36437).
* [Infrastructure for Verifiable AI: Where Proof Costs Go](Verifiable-AI-Infra.md) — 2026 · [arXiv:2611.17042](https://arxiv.org/abs/2611.17042).

## Open-Source Toolkits, Frameworks & Standards
* [EZKL — Halo2 ONNX-to-ZKP Compiler & Engine](https://github.com/zkonduit/ezkl) — Turnkey Halo2 compiler for ONNX neural network inference proofs.
* [Lagrange DeepProve — End-to-End ZKML Inference](https://www.lagrange.dev/deepprove) — High-throughput GKR/lookup inference proving stack.
* [Jolt & Lasso — Lookup-Centric zkVM (a16z Crypto)](https://github.com/a16z/jolt) — Sumcheck- and lookup-based verifiable virtual machine.
* [zkml (UIUC / Daniel Kang) — Halo2 Optimizing ML Prover](https://github.com/ddkang/zkml) — Reference implementation of [ZKML EuroSys](ZKML-EuroSys.md).
* [Polyhedra Expander — High-Performance GKR Prover](https://github.com/PolyhedraZK/Expander) — Layered arithmetic circuit prover powering [JSTprove](JSTprove.md).
* [Prime Intellect TOPLOC — LSH Verifiable Inference](https://github.com/PrimeIntellect-ai/toploc) — Compact activation commitment library used in [INTELLECT-2](INTELLECT-2.md).
* [Prime Intellect PRIME-RL — Decentralized Async RL](https://github.com/PrimeIntellect-ai/prime-rl) — Distributed GRPO stack integrating TOPLOC rollout verification.
* [Gensyn RepOps Demo — Reproducible ML Operators](https://github.com/gensyn-ai/repop-demo) — Bitwise-reproducible operators companion to [Verde](Verde.md).
* [Gensyn REE — Reproducible Execution Environment](https://github.com/gensyn-ai/ree) — Cross-hardware reproducible runtime for decentralized ML verification.
* [Microsoft LLM-42 — Verified Speculative Determinism](https://github.com/microsoft/llm-42) — Reference implementation for [LLM-42](LLM-42.md) (SOSP 2026).
* [llm_reproducibility — TP-Invariant Triton Kernels](https://github.com/nanomaoli/llm_reproducibility) — Reference TBIK kernels for [TP-Deterministic Inference](TP-Deterministic-Inference.md).
* [API-TAIL — Partial Model Substitution Auditor](https://github.com/TokenRhythm/API-TAIL) — Open auditor companion to [API-TAIL](API-TAIL.md).
* [PANDA — ZK-CROWN Robustness Certification](https://github.com/youweizhong/PANDA) — Open implementation of [PANDA](Certified-Private-PANDA.md) (NeurIPS 2026).
* [NVIDIA Local GPU Attestation SDK (nvTrust)](https://github.com/NVIDIA/nvtrust) — Attestation SDK and verifiers for NVIDIA H100/H200/Blackwell GPU TEEs.
* [Intel TDX — Trust Domain Extensions Documentation](https://www.intel.com/content/www/us/en/developer/tools/trust-domain-extensions/overview.html) — Confidential VM isolation and DCAP quote verification.
* [AMD SEV-SNP — Secure Encrypted Virtualization](https://www.amd.com/en/developer/sev.html) — Hardware memory encryption and attestation specifications.
* [IAPS — Location Verification for AI Chips](https://www.iaps.ai/research/location-verification-for-ai-chips) — Policy and technical analysis of delay-based chip localization.
* [FlexHEG Reports — Flexible Hardware-Enabled Guarantees](https://www.flexheg.com/report-1.pdf) — Open-source auditable guarantee processor specification series.
* [Consortium for Verified Computing — Source Library](https://consortiumforverifiedcomputing.org/sources) — Curated library on verifiable training, TEEs, and AI governance.
* [zkjax — Zero-Knowledge Computation in JAX (tigerneil)](https://github.com/tigerneil/zkjax) — Exploring verifiable ML primitives in JAX.
* [aleo-zk-chatbot — zk-STARK Verifiable Chatbot (tigerneil)](https://github.com/tigerneil/aleo-zk-chatbot) — End-to-end verifiable chatbot prototype using zk-STARKs.
* [llm-provable-computer — Can LLMs Be Provable Computers? (tigerneil)](https://github.com/tigerneil/llm-provable-computer) — Research exploration of provable execution semantics for LLMs.

## Acknowledgments & Reference Architecture

The living atlas architecture—zero-build static frontend, 12-domain taxonomy, KaTeX scientific reader, `⌘K` palette, 3D evolution manifold, and 6-hour GitHub Actions arXiv/Hugging Face radar—is directly adapted from [tigerneil/awesome-deep-rl](https://github.com/tigerneil/awesome-deep-rl).
