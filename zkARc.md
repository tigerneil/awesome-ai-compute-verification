# zkARc: Succinctly Verifiable Proofs for Neurosymbolic Guardrails and Verification

First public date: 2026-11-05 (arXiv v1).

Authors: Wyatt Benno, Alberto Centelles, Aman Goel, Benjamin Kiesl-Reiter.

Classification: Compute Governance & Agents (2026 preprint).

## Method summary

zkARc wraps neurosymbolic AI guardrail pipelines (Automated Reasoning checks — ARc) in modular, zero-knowledge proof-carrying receipts so counterparties can verify policy compliance without trusting the agent operator:

1. **Multi-stage heterogeneous proof composition**: Independently proves planner output, natural-language-to-logic policy formalization, action formalization, and *both* SMT solver verdicts (`SAT`/`UNSAT` certificates) before binding them to the delivered action.
2. **Confidential policies & inputs**: Keeps private corporate/user spending policies and intermediate model activations hidden beyond the declared public verdict.
3. **Composable stack on Jolt/Nova/Spartan**: Builds on ARc, [Jolt/Lasso](Lasso-Jolt.md), [Jolt Atlas](Jolt-Atlas.md), [Nova](Nova.md)/HyperNova, Spartan, and Twist/Shout with proved completeness, knowledge soundness, and zero-knowledge.

## Mathematical formulation

Let policy text $p$ compile to formal logic formula $\Phi = f_1(p)$, agent action $a$ compile to $\Psi = f_2(a)$, and SMT solver certify compliance verdict $v = \mathsf{SMT}(\Phi \models \Psi)$. `zkARc` emits composed receipt $\Pi$:

$$
\Pi = \big(\pi_{\text{plan}},\, \pi_{\Phi},\, \pi_{\Psi},\, \pi_{\text{SMT}_1},\, \pi_{\text{SMT}_2}\big) \quad \text{bound via shared } \mathsf{Com}(p, a, \Phi, \Psi)
$$

Third-party verification validates $\mathsf{Verify}(\Pi, \mathsf{Com}(p), a, v) = 1$ in sub-minute time without re-running model inference or inspecting private policy $p$.

## Evaluation and evidence boundary

* **Reported scope**: Implemented end-to-end on Qwen2-0.5B enforcing a spending policy (approving two purchases, denying a third). Full receipt including model inference takes ~1 hour on CPU and verifies in < 1 minute; the SMT solver proof alone is 88 KiB and verifies in 0.3 seconds.
* **Evidence boundary**: CPU-only full-receipt proving latency (~1 hr for 0.5B model) remains far too slow for interactive real-time agents without GPU/ASIC acceleration; correctness depends on explicit composition assumptions documented in the paper.

## Sources and artifacts

* Paper: [arXiv:2611.10031](https://arxiv.org/abs/2611.10031)
