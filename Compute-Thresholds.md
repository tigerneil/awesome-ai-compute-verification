# Training Compute Thresholds: Features and Functions in AI Regulation

First public date: 2024-05-17 (arXiv v1).

Authors: Lennart Heim, Leonie Koessler.

Classification: Compute Governance & Agents (2024 policy-technical paper).

## Method summary

Heim and Koessler evaluate why regulatory regimes (e.g., US EO 14110 and the EU AI Act) anchor initial oversight triggers on cumulative training compute thresholds:

1. **Lifecycle-early measurability**: Training compute can be forecasted before training starts and externally audited earlier than post-deployment capability evaluations or downstream harms.
2. **Threshold as initial filter, not standalone verdict**: Argues FLOP thresholds should trigger notification, documentation, and capability evaluation—not automatically prescribe identical deployment mitigations across dissimilar models.
3. **Dynamic threshold maintenance**: Highlights how algorithmic progress, test-time inference compute scaling, and domain-specific efficiency require periodically lowering or complementing static FLOP thresholds.

## Mathematical formulation

A regulatory trigger maps estimated training compute $C(M)$ (accounting for pre-training, fine-tuning, and RL post-training FLOPs) against statutory threshold $\tau_C(t)$ decaying with effective algorithmic efficiency factor $\eta(t)$:

$$
\mathrm{Trigger}(M) = \mathbb{I}\big[C_{\text{pre}}(M) + C_{\text{post}}(M) \ge \tau_C(t)\big], \qquad C_{\text{equiv}}(t) = \eta(t)\,C(M)
$$

Verification error must satisfy $|\widehat{C}(M) - C(M)| \ll \tau_C(t)$ via cloud accounting, cluster telemetry, or hardware-enabled meters.

## Evaluation and evidence boundary

* **Reported scope**: Regulatory design analysis contrasting training compute thresholds against parameter counts, energy use, and benchmark evaluations for GPAI oversight.
* **Evidence boundary**: Compute is an imperfect proxy for dangerous capability (domain-narrow biological/cyber models or heavy inference-time reasoning/search models can exhibit high risk below frontier pre-training FLOP cutoffs).

## Sources and artifacts

* Paper: [arXiv:2405.10799](https://arxiv.org/abs/2405.10799)
