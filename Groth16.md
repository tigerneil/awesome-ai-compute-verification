# Groth16: On the Size of Pairing-Based Non-Interactive Arguments

First public date: 2016-03-14 (IACR ePrint 2016/260). Conference venue: EUROCRYPT 2016.

Authors: Jens Groth.

Classification: Foundational Proofs & Primitives (EUROCRYPT 2016).

## Method summary

Groth16 constructs the smallest known pairing-based zk-SNARK for arithmetic circuit satisfiability expressed as Quadratic Arithmetic Programs (QAPs):

1. **Constant-size proof**: A complete proof consists of just three elliptic-curve group elements $([A]_1, [B]_2, [C]_1)$ (roughly 128–256 bytes depending on the curve).
2. **Fast pairing verification**: The verifier executes a single pairing equation requiring only three bilinear pairings plus one multi-scalar multiplication proportional to public inputs.
3. **Structured reference string (SRS)**: Achieves optimal succinctness at the cost of a circuit-specific trusted setup ceremony, making it ideal as a final wrapper proof or in fixed-circuit agent verification (e.g., [zkARc](zkARc.md) / [Agent Crypto Binding](Agent-Crypto-Binding.md)).

## Mathematical formulation

For an R1CS relation encoded as QAP polynomials $\{u_i(X), v_i(X), w_i(X)\}_{i=0}^{m}$ with vanishing polynomial $t(X) = \prod_{j=1}^{d}(X - r_j)$ and witness $(a_1, \dots, a_m)$ (with $a_0 = 1$, public inputs $i \in [\ell]$), satisfiability holds iff there exists $h(X)$ such that:

$$
\left(\sum_{i=0}^{m} a_i u_i(X)\right)\!\left(\sum_{i=0}^{m} a_i v_i(X)\right) - \sum_{i=0}^{m} a_i w_i(X) = h(X)\,t(X)
$$

The verifier checks the single Type-III bilinear pairing equation $e : \mathbb{G}_1 \times \mathbb{G}_2 \to \mathbb{G}_T$:

$$
e\big([A]_1, [B]_2\big) = e\big([\alpha]_1, [\beta]_2\big) \cdot e\!\left(\sum_{i=0}^{\ell} a_i \left[\frac{\beta u_i(x) + \alpha v_i(x) + w_i(x)}{\gamma}\right]_1,\; [\gamma]_2\right) \cdot e\big([C]_1, [\delta]_2\big)
$$

## Evaluation and evidence boundary

* **Reported scope**: Achieves asymptotic optimum for pairing-based SNARK proof size (3 group elements) and sub-millisecond verification on standard curves such as BN254 or BLS12-381.
* **Evidence boundary**: Requires a circuit-specific trusted setup whose toxic waste $(\alpha, \beta, \gamma, \delta, x)$ breaks soundness if compromised, relies on non-post-quantum generic group / knowledge-of-exponent assumptions, and incurs heavy FFT/MSM prover overhead that prevents direct compilation of multi-billion-parameter LLMs without folding or GKR frontends.

## Sources and artifacts

* ePrint: [IACR ePrint 2016/260](https://eprint.iacr.org/2016/260)
