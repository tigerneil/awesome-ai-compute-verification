# VeriLLM: A Lightweight Framework for Publicly Verifiable Decentralized Inference

First public date: 2025-09-29 (arXiv v1).

Authors: Ke Wang, Zishuo Zhao, Xinyuan Song, Zelin Li, Libin Xia, Chris Tong, Bill Shi, Wenjie Qu, Eric Yang, Lynn Ai.

Classification: Optimistic & Sampling (2025 preprint).

## Method summary

VeriLLM brings publicly verifiable, incentive-compatible LLM inference to permissionless decentralized GPU networks at ~1% verification overhead:

1. **Prefill vs. decode asymmetry exploitation**: Verifies an entire autoregressive output sequence cheaply by running a single parallelized prefill forward pass over the prompt + generated tokens and checking token-level likelihoods/commitments instead of slow step-by-step decoding.
2. **Isomorphic inference–verification multiplexing**: Runs both inference serving and verification checks on the same pooled GPU workers under task indistinguishability so nodes cannot optimize selectively or skip verification.
3. **Minimal on-chain commitment & anti-free-riding**: Pairs empirical spot-checking with cryptographic commitments so validators cannot lazily copy peers' verdicts without executing the check.

## Mathematical formulation

Generating $L$ tokens autoregressively costs $L$ sequential forward steps (memory-bandwidth bound), whereas parallel prefill verification of the full transcript $(x, y_{1:L})$ executes in a single compute-bound pass at relative cost:

$$
\frac{C_{\text{verify}}}{C_{\text{infer}}} \approx \frac{T_{\text{prefill}}(|x| + L)}{T_{\text{prefill}}(|x|) + \sum_{t=1}^L T_{\text{decode}}(|x| + t)} \ll 1 \quad (\sim 1\% \text{ reported})
$$

Under a single-honest-verifier assumption, selective spot-check sampling probability $p$ combined with slashing penalty $S$ enforces incentive compatibility when $p \cdot S > c_{\text{cheat\text{-}savings}}$.

## Evaluation and evidence boundary

* **Reported scope**: Theoretical security analysis and system-level evaluation showing reliable public verifiability at ~1% underlying inference cost under a one-honest-verifier assumption with multiplexed GPU workers.
* **Evidence boundary**: Assumes floating-point tolerance bounds rather than exact cryptographic soundness (see [zkLLM](zkLLM.md)); offers no prompt/weight privacy, and remains subject to dispute latency or committee availability assumptions in permissionless networks.

## Sources and artifacts

* Paper: [arXiv:2509.24257](https://arxiv.org/abs/2509.24257)
