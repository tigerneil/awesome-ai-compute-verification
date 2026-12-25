# Hardware-Level Governance of AI Compute: A Feasibility Taxonomy

First public date: 2026-04-06 (arXiv v1).

Authors: Samar Ansari.

Classification: Compute Governance & Agents (2026 preprint).

## Method summary

Bridges AI policy and computer engineering by auditing 20 proposed hardware-level governance mechanisms on engineering feasibility and adversarial resilience:

1. **20-mechanism functional taxonomy**: Organizes mechanisms by function (*monitoring*, *verification*, *enforcement*) and scores maturity on a 4-point scale from currently deployable to speculative.
2. **Structural maturity mismatch**: Finds that mechanisms most critical for bilateral/multilateral treaty verification (on-chip compute metering, cryptographic proof-of-training, hardware-embedded enforcement) are the *least* mature.
3. **Tamper-evident IAEA standard**: Presents adversary-tiered threat analysis (commercial, non-state, nation-state), arguing for tamper-evident assurance (like IAEA nuclear safeguards) rather than unachievable absolute tamper-proofing.

## Mathematical formulation

Each mechanism $m_i$ maps onto a feasibility–maturity vector $(f_i, r_i, s_i) \in \{1..4\} \times \mathcal{A}_{\text{tier}} \times \mathcal{G}_{\text{scenario}}$ across governance scenarios $\mathcal{G}$ (domestic regulation, bilateral, multilateral treaty, self-regulation). Governance viability requires closing the window gap:

$$
T_{\text{R\&D}}(m_i) < T_{\text{conc}}(\text{semi})
$$

where $T_{\text{conc}}$ is the narrowing temporal window of extreme semiconductor manufacturing concentration enabling hardware-level adoption.

## Evaluation and evidence boundary

* **Reported scope**: Engineering feasibility audit of 20 mechanisms mapped against commercial, non-state, and nation-state threat tiers and 4 governance regimes, highlighting threats from algorithmic efficiency gains and decentralized training.
* **Evidence boundary**: Analytical taxonomy and qualitative/tiered feasibility scoring rather than empirical silicon benchmarks; underscores that multi-year hardware R&D timelines clash with rapid algorithmic efficiency shifts.

## Sources and artifacts

* Paper: [arXiv:2604.04712](https://arxiv.org/abs/2604.04712)
