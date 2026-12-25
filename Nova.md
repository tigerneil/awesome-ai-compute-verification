# Nova: Recursive Zero-Knowledge Arguments from Folding Schemes

First public date: 2021-03-22 (IACR ePrint 2021/370). Conference venue: CRYPTO 2022.

Authors: Abhiram Kothapalli, Srinath Setty, Ioanna Tzialla.

Classification: Foundational Proofs & Primitives (CRYPTO 2022).

## Method summary

Nova introduces Incrementally Verifiable Computation (IVC) via folding schemes rather than expensive recursive SNARK verification inside circuits:

1. **Relaxed R1CS arithmetization**: Augments standard R1CS constraints with a scalar slack factor $u$ and error vector $E$ so two distinct instances can be linearly combined without losing satisfiability.
2. **Constant-size recursion circuit**: Instead of verifying a full SNARK per step, the recursive step runs a folding verifier dominated by just two elliptic-curve scalar multiplications and hashing—eliminating FFTs, pairings, and trusted setups inside the recursion loop.
3. **Uniform iteration scaling**: Directly enables layer-by-layer and epoch-by-epoch proof accumulation for iterative ML training and inference workloads (see [ZKTorch](ZKTorch.md), [Kaizen](Kaizen.md), and [Jolt Atlas](Jolt-Atlas.md)).

## Mathematical formulation

A **relaxed R1CS** instance $(u, x, \overline{W}, \overline{E})$ satisfies:

$$
(AZ) \circ (BZ) = u \cdot (CZ) + E, \qquad Z = (W, x, u)
$$

Given two instances $(u_1, x_1, \overline{W}_1, \overline{E}_1)$ and $(u_2, x_2, \overline{W}_2, \overline{E}_2)$, the prover sends cross-term commitment $\overline{T}$ for $T = (AZ_1)\circ(BZ_2) + (AZ_2)\circ(BZ_1) - u_1(CZ_2) - u_2(CZ_1)$, and upon random challenge $r \in \mathbb{F}$, both parties fold:

$$
u \leftarrow u_1 + r u_2, \quad x \leftarrow x_1 + r x_2, \quad \overline{W} \leftarrow \overline{W}_1 + r\overline{W}_2, \quad \overline{E} \leftarrow \overline{E}_1 + r\overline{T} + r^2\overline{E}_2
$$

## Evaluation and evidence boundary

* **Reported scope**: Produces the smallest known recursion circuit for uniform IVC over cycles of elliptic curves (e.g., Pasta/Grumpkin curves), relying only on discrete logarithm hardness in the random oracle model.
* **Evidence boundary**: Plain Nova folding is designed for uniform single-step transition functions; non-uniform ML networks with heterogeneous layers require extensions such as SuperNova, HyperNova, or parallel accumulation (as in [ZKTorch](ZKTorch.md)) plus a final compression SNARK for succinct verification and zero-knowledge.

## Sources and artifacts

* ePrint: [IACR ePrint 2021/370](https://eprint.iacr.org/2021/370)
