# Governing Dynamic Capabilities: Cryptographic Binding & Reproducibility Verification for AI Agent Tool Use

First public date: 2026-03-15 (arXiv v1).

Authors: Ziling Zhou.

Classification: Compute Governance & Agents (2026 preprint).

## Method summary

Formalizes end-to-end cryptographic governance for multi-agent ecosystems where agents dynamically acquire tools and delegate sub-tasks across organizations:

1. **Capability-context separation**: Traces silent capability escalation to transformers conflating tool definitions and untrusted user context tokens; separates orchestration-layer *capability integrity (G1)*, *behavioral verifiability (G2)*, and *interaction auditability (G3)*.
2. **Chain Verifiability & Bounded Divergence Theorems**: Proves mathematically that a single unverifiable interior agent breaks end-to-end verification downstream, and derives probabilistic safety certificates for replay-based checking.
3. **Dual crypto-agnostic instantiations**: Implements both a basic Ed25519/SHA-256 layer (97 $\mu$s verify) and an enhanced BBS+ selective disclosure + Groth16 DV-SNARK layer (13.8 ms verify), measuring 5.8x determinism variance across 9 models and 7 providers.

## Mathematical formulation

For an $n$-hop agent delegation chain $A_1 \to A_2 \to \dots \to A_n$, the **Chain Verifiability Theorem** states end-to-end soundness requires $\bigwedge_{i=1}^n \mathsf{Ver}(A_i) = 1$. Under replay-based verification with per-step fidelity $\alpha$, the **Bounded Divergence Theorem** bounds end-to-end divergence error $\epsilon$:

$$
\epsilon \le 1 - \alpha^{1/n} \quad \text{(with cross-provider determinism variance up to } 5.8\times\text{)}
$$

Capability tokens bind tool schema digest $H(\mathcal{T})$ separately from prompt context $c$ inside each signed step receipt.

## Evaluation and evidence boundary

* **Reported scope**: 11 experiments, 9 formal security properties, proofs, and 5–20 agent pipeline benchmarks showing < 0.02% overhead, 97 $\mu$s basic verification, 13.8 ms enhanced verification, and detection of all tested attack scenarios with zero false positives.
* **Evidence boundary**: Binds *orchestration, tool schemas, and interaction provenance* cryptographically, while full LLM internal-execution integrity across commercial APIs remains bounded by model nondeterminism (5.8x variance documented across providers).

## Sources and artifacts

* Paper: [arXiv:2603.14332](https://arxiv.org/abs/2603.14332)
