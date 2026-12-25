# Verifying International Agreements on AI: Six Layers of Verification

First public date: 2025-07-21 (arXiv v1).

Authors: Mauricio Baker, Gabriel Kulp, Oliver Marks, Miles Brundage, Lennart Heim.

Classification: Compute Governance & Agents (2025 RAND/GovAI-style report).

## Method summary

This 80-page report designs defense-in-depth international verification for rules governing large-scale AI development and deployment (thousands of high-end chips):

1. **Chip-internal layer (Layer 1)**: Built-in hardware security features (TEEs, workload logging, remote attestation, compute metering) embedded directly inside AI accelerators.
2. **External chip-monitoring layers (Layers 2–3)**: Separate tamper-evident monitoring devices attached to AI chips and cluster hardware—providing hardware redundancy independent of chip-vendor firmware (cf. [FlexHEG](FlexHEG.md)).
3. **Personnel & institutional layers (Layers 4–6)**: Independent on-site inspectors, corporate compliance reporting, and protected whistleblower programs to catch covert software/physical subversion.

## Mathematical formulation

Modeled as a defense-in-depth fault tree over 6 largely independent verification layers with adversary evasion probabilities $q_1, \dots, q_6$, overall covert evasion requires defeating every layer simultaneously (plus correlated failure probability $\rho$):

$$
P_{\text{evade}} = \prod_{\ell=1}^{6} q_\ell + \epsilon_{\text{corr}}(\rho)
$$

Even if any single technical mechanism (e.g., power monitoring or chip attestation) suffers significant evasion ($q_\ell \sim 0.3$), compounding independent layers drives treaty detection confidence toward unity.

## Evaluation and evidence boundary

* **Reported scope**: 80-page synthesis integrating literature, expert interviews, and original technical analysis spanning chip security, external monitors, and human oversight for frontier-scale datacenters.
* **Evidence boundary**: Emphasizes that many of the proposed hardware monitoring layers have *not yet been built or stress-tested*; stresses strict privacy and anti-centralization guardrails against abuse of verification surveillance.

## Sources and artifacts

* Paper: [arXiv:2507.15916](https://arxiv.org/abs/2507.15916)
