# JSTprove: Pioneering Verifiable AI for a Trustless Future

First public date: 2025-10-23 (arXiv v1).

Authors: Jonathan Gold, Tristan Freiberg, Haruna Isah, Shirin Shahabi.

Classification: ZKML & Proof Systems (2025 systems toolkit).

## Method summary

JSTprove lowers the engineering barrier for deploying verifiable AI inference by wrapping Polyhedra Network's Expander GKR backend behind a developer-friendly CLI:

1. **Turnkey ML-to-ZKP workflow**: Abstracts circuit arithmetization, polynomial commitments, and witness generation away from ML engineers without requiring manual cryptographic programming.
2. **Auditable reproducibility artifacts**: Exports structured proof and verification artifacts suitable for compliance auditing in healthcare, finance, and cybersecurity workflows.
3. **Expander GKR backend**: Exploits layered circuit proving throughput for fast proof generation and compact verification.

## Mathematical formulation

Abstracts end-to-end compilation of exported model graph $M$ and input tensor $x$ into a single verifiable pipeline emitting output $y$ and auditable artifact tuple $\mathcal{A}$:

$$
\mathsf{JSTprove}(M, x) \longrightarrow \Big(y = M(x),\; \pi,\; C_M,\; \mathsf{vk}\Big), \qquad \mathsf{Verify}(\mathsf{vk}, C_M, x, y, \pi) = 1
$$

The layered prover reduces circuit satisfaction to GKR sumcheck claims over Expander's field engine, decoupling ML engineering iteration from low-level circuit authoring.

## Evaluation and evidence boundary

* **Reported scope**: 13-page toolkit paper presenting JSTprove's architecture, CLI workflow, reproducibility blueprints, and applied use cases across regulated verticals.
* **Evidence boundary**: Focuses on usability and engineering integration of inference proving; proving costs remain bounded by underlying Expander/GKR circuit size and fixed-point quantization fidelity rather than eliminating prover overhead on frontier LLMs.

## Sources and artifacts

* Paper: [arXiv:2510.21024](https://arxiv.org/abs/2510.21024)
