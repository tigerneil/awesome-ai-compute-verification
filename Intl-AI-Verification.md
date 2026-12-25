# Verification Methods for International AI Agreements

First public date: 2024-08-28 (arXiv v1).

Authors: Akash R. Wasil, Tom Reed, Jack William Miller, Peter Barnett.

Classification: Compute Governance & Agents (2024 analysis).

## Method summary

Examines 10 technical and institutional verification methods for detecting violations of international frontier-AI agreements (unauthorized large training runs or undeclared datacenters):

1. **National Technical Means (NTM)**: Satellite thermal/construction imagery, semiconductor export-tracking intelligence, and whistleblower reporting requiring minimal host consent.
2. **Access-dependent methods**: On-site datacenter inspections, electricity/cooling audits, cloud-provider records, and developer interviews modeled on arms-control precedents (IAEA, CWC).
3. **Hardware-dependent mechanisms**: On-chip metering, tamper-evident enclosures, and cryptographic location verification embedded in advanced AI accelerators.

## Mathematical formulation

Treaty verification aims to bound the undetected violation probability $P_{\text{miss}}$ across $L$ partially independent layers (with layer-$\ell$ evasion probability $p_\ell$):

$$
P_{\text{detect}} = 1 - \prod_{\ell=1}^{L} p_\ell, \qquad \text{Compliance} \iff \widehat{C}_{\text{cluster}} \le C_{\text{cap}}
$$

Redundancy across independent layers ensures no single circumvention vector (e.g., power masking, analyzed in [Power Draw Limits](Power-Draw-Limits.md)) defeats treaty assurance.

## Evaluation and evidence boundary

* **Reported scope**: Evaluates 10 verification methods with historical arms-control precedents and explicit adversary evasion strategies across training-run caps and undeclared-cluster detection.
* **Evidence boundary**: Conceptual arms-control mapping; many hardware-dependent and privacy-preserving inspection techniques remain unbuilt or untested against state-level adversaries.

## Sources and artifacts

* Paper: [arXiv:2408.16074](https://arxiv.org/abs/2408.16074)
