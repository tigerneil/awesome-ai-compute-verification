# Computing Power and the Governance of Artificial Intelligence

First public date: 2024-02-13 (arXiv v1).

Authors: Girish Sastry, Lennart Heim, Haydn Belfield, Markus Anderljung, Miles Brundage, Julian Hazell, Cullen O'Keefe, Gillian K. Hadfield, Richard Ngo, Konstantin Pilz, George Gor, Emma Bluemke, Sarah Shoker, Janet Egan, Robert F. Trager, Shahar Avin, Adrian Weller, Yoshua Bengio, Diane Coyle.

Classification: Compute Governance & Agents (2024 foundational report).

## Method summary

This foundational policy-and-technical analysis frames AI-relevant compute as the single most actionable intervention point for verifying and governing frontier AI development:

1. **Four structural properties of compute**: Contrasts compute against data and algorithms—arguing chips and datacenter clusters are *detectable*, *excludable*, *quantifiable*, and produced through an *extremely concentrated supply chain* (lithography, fabs, packaging).
2. **Three governance functions**: Shows how compute enables *regulatory visibility* (tracking large training runs), *resource allocation* (public compute pools, subsidies), and *enforcement* (export controls, workload caps, safety audits).
3. **Readiness & guardrail analysis**: Maps technical verification tools (cloud KYC, chip tracking, hardware telemetry, cryptographic verification) by maturity while warning against privacy, centralization, and overreach risks.

## Mathematical formulation

Training compute $C$ (in FLOPs) for a dense Transformer with $N$ parameters trained on $D$ tokens follows the Chinchilla/Kaplan accounting approximation commonly operationalized in reporting rules:

$$
C \approx 6 N D \quad \text{FLOPs}, \qquad C = \sum_{j=1}^{K} u_j \cdot \mathrm{FLOP/s}_j \cdot \Delta t_j
$$

Effective governance hinges on bounding the covert compute ratio $C_{\text{undetected}} / C_{\text{threshold}} \ll 1$ across the global semiconductor supply chain.

## Evaluation and evidence boundary

* **Reported scope**: Broad interdisciplinary framework co-authored across GovAI, Oxford, Mila, Cambridge, and industry researchers; establishes the baseline lexicon for hardware-enabled verification and compute reporting.
* **Evidence boundary**: Policy/strategic analysis rather than a hardware prototype; algorithmic efficiency improvements lower FLOPs needed for fixed capabilities over time, requiring periodic recalibration of compute thresholds (see [Compute Thresholds](Compute-Thresholds.md)).

## Sources and artifacts

* Paper: [arXiv:2402.08797](https://arxiv.org/abs/2402.08797)
* Figures: [lheim/CPGAI-Figures](https://github.com/lheim/CPGAI-Figures)
