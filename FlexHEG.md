# Flexible Hardware-Enabled Guarantees (FlexHEGs) for AI Compute

First public date: 2025-06-18 (arXiv v1).

Authors: James Petrie, Onni Aarne, Nora Ammann, David Dalrymple.

Classification: Compute Governance & Agents (2025 architecture proposal).

## Method summary

FlexHEGs propose a concrete, open-source, updateable hardware governance architecture wrapped around frontier AI accelerators to enable bilateral and international verification:

1. **Auditable guarantee processor**: Monitors accelerator utilization, interconnect traffic, and loaded workload hashes alongside the AI chip, decoupled from proprietary GPU microarchitecture.
2. **Physical tamper-evident enclosure**: Protects chips and the guarantee processor inside a physically secured boundary designed to detect probing, bypass, or unauthorized rewiring.
3. **Updateable open-source verification policy**: Supports evolving governance tasks—privacy-preserving model evaluations, compute caps, controlled deployment, and automated safety checks—without redesigning silicon for every new policy rule.

## Mathematical formulation

A FlexHEG-protected accelerator releases an attested compliance receipt $r$ over workload interval $[t_0, t_1]$ signing cumulative FLOP count $F$, topology digest $H(\mathcal{G}_{\text{NVLink}})$, and policy verdict $v = \Pi(H(\text{code}), F)$:

$$
r = \mathsf{Sign}_{\mathsf{sk}_{\text{FlexHEG}}}\big(t_0, t_1, F, H(\mathcal{G}_{\text{NVLink}}), v\big) \;\\wedge\; \mathrm{TamperFlag} = 0
$$

The open-source guarantee processor isolates policy firmware $\Pi$ so independent international auditors can verify both firmware logic and signed telemetry receipts.

## Evaluation and evidence boundary

* **Reported scope**: Part I of a three-part series establishing the FlexHEG architecture, governance capabilities, adoption pathways, and engineering hurdles for frontier AI coordination.
* **Evidence boundary**: Design specification rather than taped-out hardware; faces high security-verification costs for updatable firmware, risk of hardware-enclosure bypass by state actors, and geopolitical adoption barriers requiring multilateral buy-in.

## Sources and artifacts

* Paper: [arXiv:2506.15093](https://arxiv.org/abs/2506.15093)
* Project report: [flexheg.com](https://www.flexheg.com/report-1.pdf)
