# OVIG: Optimistic Verification of AI Training Integrity via Gradient Signals

First public date: 2026-06-19 (arXiv v1).

Authors: Hongxu Su, Jianzhu Yao, Huan Zhang, Xuechao Wang, Pramod Viswanath.

Classification: Optimistic & Sampling (2026 preprint).

## Method summary

OVIG solves the two central bottlenecks of replay-based training audits—benign floating-point drift across heterogeneous GPUs and massive checkpoint storage overhead:

1. **Calibrated gradient-difference boundary**: Instead of demanding bitwise-identical checkpoints across differing accelerator types, OVIG measures an empirical upper bound on honest heterogeneous gradient divergence and flags updates exceeding that boundary as malicious.
2. **Stride-$s$ optimistic checkpointing**: Partitions training into intervals of $s$ steps and retains cryptographic evidence only at interval boundaries, cutting storage and transmission costs by three orders of magnitude.
3. **Adaptive-attack resilience**: Evaluated against shortcut training and targeted manipulation attacks across language, vision, and diffusion models.

## Mathematical formulation

Let $g_t^{\text{prov}}$ and $g_t^{\text{ver}}$ denote provider and verifier gradients at step $t$ computed across heterogeneous GPUs. Given calibrated honest drift threshold $\tau_g$ (estimated from honest replay variance), OVIG accepts interval $[k s, (k+1) s]$ iff the divergence statistic satisfies:

$$
\Delta_t = \big\|g_t^{\text{prov}} - g_t^{\text{ver}}\big\| \le \tau_g, \qquad \text{Storage reduction} \approx s \times
$$

In the optimistic regime, only commitments at steps $t \in \{0, s, 2s, \dots, T\}$ are transmitted unless a challenge triggers targeted interval replay.

## Evaluation and evidence boundary

* **Reported scope**: Maintains 0% attack success rate (ASR) across shortcut and adaptive manipulation attacks on language, vision, and diffusion workloads. On Qwen3, scaling stride $s=1 \to 2000$ cuts off-chain storage/transmission by 1996x with 0% ASR and only 14.3% compute overhead vs. unverified training.
* **Evidence boundary**: Relies on empirical drift calibration rather than cryptographic worst-case soundness—an adversary crafting perturbations strictly inside $\tau_g$ remains outside the detected boundary; assumes the auditor has access to training code/data or authorized replay access.

## Sources and artifacts

* Paper: [arXiv:2606.21045](https://arxiv.org/abs/2606.21045)
