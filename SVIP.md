# SVIP: Towards Verifiable Inference of Open-Source Large Language Models

First public date: 2024-10-29 (arXiv v1).

Authors: Yifan Sun, Yuhang Li, Yue Zhang, Yuchen Jin, Huan Zhang.

Classification: Optimistic & Sampling (2024 preprint).

## Method summary

SVIP detects stealthy model substitution (e.g., serving a smaller or quantized LLM than billed) in decentralized inference without cryptographic proofs or full re-execution:

1. **Hidden-representation proxy fingerprinting**: Requires the serving node to return both generated text and final/intermediate hidden representations, which are passed through a lightweight trained proxy classifier unique to the target LLM.
2. **Secret-keyed randomization**: Integrates a secret mechanism into the verification proxy so adaptive adversaries cannot trivially forge hidden states matching the proxy without running the true model.
3. **Sub-10ms verification cost**: Achieves fast per-query auditing compatible with real-time consumer LLM inference.

## Mathematical formulation

Given prompt $x$, generated sequence $y$, and claimed hidden representation $h \in \mathbb{R}^d$, the verifier evaluates secret-keyed proxy detector $g_k(h)$ against acceptance threshold $\tau$:

$$
\mathsf{Accept}(x, y, h) = \mathbb{I}\big[g_k(h) \ge \tau\big], \qquad \mathrm{FNR} = \Pr\big[g_k(h) < \tau \mid M = M^*\big], \; \mathrm{FPR} = \Pr\big[g_k(h) \ge \tau \mid M \neq M^*\big]
$$

Security relies on adaptive adversaries lacking secret parameters $k$ when attempting to map substitute-model states $\tilde{h}$ onto the acceptance manifold of $g_k$.

## Evaluation and evidence boundary

* **Reported scope**: Empirical evaluation across open-source LLMs and adaptive attack scenarios achieves < 5% false negative rate and < 3% false positive rate with < 0.01 s verification time per query.
* **Evidence boundary**: Not publicly verifiable (requires keeping proxy secret $k$ confidential from untrusted servers), statistical rather than cryptographically sound, and assumes the provider returns hidden-state vectors rather than text-only APIs (compare [Model Equality Testing](Model-Equality-Testing.md) and [API-TAIL](API-TAIL.md)).

## Sources and artifacts

* Paper: [arXiv:2410.22307](https://arxiv.org/abs/2410.22307)
