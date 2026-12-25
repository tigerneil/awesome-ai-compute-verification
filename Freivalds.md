# Freivalds' Algorithm: Probabilistic Verification of Matrix Multiplication

First public date: 1977-09-01 (MFCS 1977). Conference venue: MFCS 1977.

Authors: Rūsiņš Freivalds.

Classification: Foundational Proofs & Primitives (MFCS 1977).

## Method summary

Freivalds' algorithm verifies a claimed matrix product $C = AB$ over a field $\mathbb{F}$ without re-executing cubic matrix multiplication:

1. **Random vector projection**: The verifier samples a random vector $r \in S^n$ from a finite subset $S \subseteq \mathbb{F}$ (e.g., $S = \{0,1\}$) and computes $A(Br)$ and $Cr$ using only three matrix-vector products.
2. **Quadratic-time checking**: By matrix associativity, checking $A(Br) \stackrel{?}{=} Cr$ takes $\mathcal{O}(n^2)$ field operations instead of $\mathcal{O}(n^3)$ (or $\mathcal{O}(n^\omega)$).
3. **Amplified soundness**: Repeating with $k$ independent challenges reduces the false-acceptance probability exponentially, forming the direct algebraic backbone of delegated linear layers in systems like [Slalom](Slalom.md) and tensor checks in [zkLLM](zkLLM.md).

## Mathematical formulation

Given public or committed matrices $A, B, C \in \mathbb{F}^{n \times n}$ and random $r \xleftarrow{\$} S^n$, if $AB \neq C$ then there exists a nonzero row of $D = AB - C$ with some nonzero entry $d_{ij} \neq 0$, yielding:

$$
\Pr_{r \xleftarrow{\$} S^n}\big[A(Br) = Cr \mid AB \neq C\big] = \Pr\big[Dr = 0\big] \le \frac{1}{|S|}
$$

Repeating $k$ independent rounds gives error probability $\le |S|^{-k}$ (for $S = \{0,1\}$, $\le 2^{-k}$) with total verifier runtime $\mathcal{O}(kn^2)$:

$$
\mathrm{Verify}_{\text{Freivalds}}(A, B, C; k) = \bigwedge_{t=1}^{k} \mathbb{I}\!\Big[A\big(Br^{(t)}\big) = Cr^{(t)}\Big]
$$

## Evaluation and evidence boundary

* **Reported scope**: Classical exact reduction for deterministic linear-algebra verification over rings and fields without cryptographic hardness assumptions (information-theoretic soundness).
* **Evidence boundary**: Applies directly to exact linear operations ($AB = C$) over finite fields or exact integer rings; floating-point rounding in GPU GEMMs requires tolerance bounds or fixed-point quantization (see [Slalom](Slalom.md) and [Bits Under ZK-LLM](Bits-Under-ZK-LLM.md)). Provides integrity only, not privacy of $A$ or $B$.

## Sources and artifacts

* Venue record: Rūsiņš Freivalds, *Probabilistic Machines Can Use Less Running Time*, IFIP Congress 1977 / MFCS 1977.
