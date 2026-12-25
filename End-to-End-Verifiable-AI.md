# A Framework for Cryptographic Verifiability of End-to-End AI Pipelines

First public date: 2025-03-28 (arXiv v1). Conference venue: ACM IWSPA 2025.

Authors: Kar Balan, Robert Learney, Tim Wood.

Classification: ZKML & Proof Systems (ACM IWSPA 2025).

## Method summary

Proposes linking isolated cryptographic proofs across the *entire* AI lifecycle—from data curation and training to fine-tuning, inference, and machine unlearning:

1. **Five-stage verifiable pipeline**: Maps data provenance, pre-training, fine-tuning, inference, and right-to-be-forgotten unlearning (GDPR/CCPA) into composable cryptographic relations.
2. **Cross-stage linkability**: Stresses that isolated proofs are insufficient for compliance (e.g., an inference proof must cryptographically bind to the *same* model commitment verified during training/unlearning audits).
3. **Regulatory alignment**: Connects proof-carrying artifacts to EU AI Act provider/deployer accountability and downstream media provenance against misinformation.

## Mathematical formulation

An end-to-end verifiable AI pipeline chains five relations via shared cryptographic commitments $(C_D, C_\theta, C_{\theta'}, C_{D_{\mathrm{del}}})$:

$$
\mathcal{R}_{\text{e2e}} = \mathcal{R}_{\text{data}}(C_D) \\wedge \mathcal{R}_{\text{train}}(C_D, C_\theta) \\wedge \mathcal{R}_{\text{ft}}(C_\theta, C_{\theta'}) \\wedge \mathcal{R}_{\text{infer}}(C_{\theta'}, x, y) \\wedge \mathcal{R}_{\text{unlearn}}(C_{\theta'}, C_{\theta''}, C_{D_{\mathrm{del}}})
$$

Without commitment equality across adjacent stages, an adversary can run "bait-and-switch" substitution between the audited model and the served model.

## Evaluation and evidence boundary

* **Reported scope**: Conceptual and architectural lifecycle mapping (accepted at ACM IWSPA 2025), highlighting concrete tools (ZKAUDIT, [Kaizen](Kaizen.md), zkPoU) and remaining integration gaps.
* **Evidence boundary**: Notes that no single production system yet executes a fully linked end-to-end cryptographic pipeline at frontier LLM scale; cross-stage commitment translation remains a major open engineering problem.

## Sources and artifacts

* Paper: [arXiv:2503.22573](https://arxiv.org/abs/2503.22573)
