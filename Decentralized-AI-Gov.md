# Is Decentralized AI Governable? From Regulative Policy to Constitutive Protocol

First public date: 2026-05-23 (arXiv v1).

Authors: Botao Amber Hu, Helena Rong.

Classification: Compute Governance & Agents (2026 governance theory).

## Method summary

Analyzes why traditional AI regulation fails on decentralized AI (DeAI) networks (like [INTELLECT-2](INTELLECT-2.md) and permissionless model swarms) and argues for protocol-level verification:

1. **Six-layer DeAI stack**: Decomposes decentralization across *model, training, compute, harness, identity,* and *ownership*, showing how partial decentralization compounds into a **governance vacuum**.
2. **Accountability & incapacitation gaps**: Separates the *accountability gap* (no identifiable legal principal to compel) from the *incapacitation gap* (even identified creators cannot halt a permissionless running swarm—"No-Off Problem").
3. **Constitutive protocol governance**: Proposes shifting from policy/normative address toward architectural verification constraints satisfying four conditions: *legitimacy, contestability, transparency,* and *non-domination*.

## Mathematical formulation

Denoting decentralizing degrees across the 6 stack layers as $d_1, \dots, d_6 \in [0, 1]$, traditional regulative addressability $A_{\text{reg}}$ decays multiplicatively as autonomous execution decouples from legal principals:

$$
G_{\text{vacuum}} = 1 - A_{\text{reg}}(d_1, \dots, d_6) \longrightarrow \text{necessitates } \Pi_{\text{const}}(\text{substrate})
$$

Constitutive protocol rules enforce safety invariants via mandatory verifiable compute proofs (ZKML, TEE quotes, or refereed delegation) embedded inside protocol state-transition validity.

## Evaluation and evidence boundary

* **Reported scope**: Conceptual political-philosophy and systems-governance framework submitted to *Ethics and Information Technology*, synthesizing technical milestones including [INTELLECT-2](INTELLECT-2.md) and decentralized pre-training.
* **Evidence boundary**: Normative/conceptual analysis rather than an implemented cryptographic protocol; highlights democratic-legitimacy risks when unaccountable code replaces human regulatory discretion.

## Sources and artifacts

* Paper: [arXiv:2605.24538](https://arxiv.org/abs/2605.24538)
