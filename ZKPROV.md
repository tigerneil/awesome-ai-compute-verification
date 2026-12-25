# ZKPROV: A Zero-Knowledge Approach to Dataset Provenance for Large Language Models

First public date: 2025-06-26 (arXiv v1).

Authors: Mina Namazi, Alexander Nemecek, Erman Ayday.

Classification: ZKML & Proof Systems (2025 preprint).

## Method summary

ZKPROV addresses regulatory dataset provenance (e.g., healthcare compliance) by cryptographically binding authority-certified datasets, LLM parameters, and inference outputs without full training replay:

1. **Authority-certified dataset commitments**: Data authorities sign cryptographic commitments over approved corpora so provenance claims anchor to verifiable external issuers.
2. **Binding datasets, weights, and responses**: Attaches succinct zero-knowledge proofs to LLM responses proving both authority-certified dataset lineage and query-dataset relevance without exposing raw training text or proprietary weights.
3. **Sublinear proof scaling**: Avoids full zkPoT trajectory recomputation by verifying compact provenance bindings at inference time.

## Mathematical formulation

Given authority public key $\mathsf{pk}_A$, certified dataset commitment $C_D = \mathsf{Com}(D; \rho)$ with signature $\sigma_A = \mathsf{Sign}_{\mathsf{sk}_A}(C_D)$, model commitment $C_\theta$, prompt $q$, and output $y$, ZKPROV proves knowledge of witness $(D, \theta, \rho)$ satisfying:

$$
\mathsf{VerifySig}(\mathsf{pk}_A, C_D, \sigma_A) = 1 \;\\wedge\; \mathrm{Bind}(C_D, C_\theta) = 1 \;\\wedge\; \mathrm{Rel}(q, y, D) \ge \tau
$$

Proof generation and verification scale sublinearly in model and dataset size, decoupling runtime provenance checks from multi-epoch training cost.

## Evaluation and evidence boundary

* **Reported scope**: Demonstrates end-to-end overhead under 3.3 seconds for models up to 8B parameters with formal proofs of dataset confidentiality and provenance binding.
* **Evidence boundary**: Certifies provenance binding relative to authority-signed dataset commitments and relevance checks—not full bit-exact gradient-by-gradient replay of every pre-training step from scratch (contrast with [Kaizen](Kaizen.md) and [OVIG](OVIG.md)).

## Sources and artifacts

* Paper: [arXiv:2506.20915](https://arxiv.org/abs/2506.20915)
