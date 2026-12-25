# Lasso & Jolt: Unlocking the Lookup Singularity for Verifiable Computing

First public date: 2023-08-03 (IACR ePrint 2023/1216 & 2023/1217). Conference venue: EUROCRYPT 2024.

Authors: Srinath Setty, Justin Thaler, Riad S. Wahby.

Classification: Foundational Proofs & Primitives (EUROCRYPT 2024).

## Method summary

Lasso and Jolt redesign lookup arguments and zkVMs around the sumcheck protocol and decomposable structured tables:

1. **Lasso lookup argument**: Commits only to the table indices actually queried (paying prover cost proportional to the number of lookups $m$, not total table size $N$), using sparse multilinear polynomials and Surge for exponentially large structured tables ($N = 2^{128}$).
2. **Jolt lookup-centric zkVM**: Replaces hand-crafted CPU instruction circuits with Lasso lookups into decomposed sub-tables for every RISC-V instruction, shrinking zkVM circuit specifications by orders of magnitude.
3. **Direct bridge to ML nonlinearities**: Directly inspires ONNX-native lookup-based zkML systems like [Jolt Atlas](Jolt-Atlas.md) and neurosymbolic proof chains like [zkARc](zkARc.md).

## Mathematical formulation

For a vector of lookups $a \in \mathbb{F}^m$ into a structured table $t \in \mathbb{F}^N$ encoded via sparse index matrix $M \in \{0,1\}^{m \times N}$ (one nonzero per row), Lasso proves $a = Mt$ via the multilinear sumcheck identity at challenge $r \in \mathbb{F}^{\log m}$:

$$
\widetilde{a}(r) = \sum_{k \in \{0,1\}^{\log N}} \left(\sum_{j \in \{0,1\}^{\log m}} \widetilde{\mathrm{eq}}(r, j)\,\widetilde{M}(j, k)\right) \widetilde{t}(k)
$$

When $t$ is **decomposable** into $\alpha$ smaller sub-tables of size $N^{1/c}$, the prover commits only to $m$-sized lookup queries and pays $\mathcal{O}(c \cdot m)$ field operations rather than $\mathcal{O}(N)$:

$$
t[i] = g\Big(T_1[i_1],\, T_2[i_2],\, \dots,\, T_\alpha[i_\alpha]\Big)
$$

## Evaluation and evidence boundary

* **Reported scope**: Eliminates table-size commitment bottlenecks for structured tables (range checks, bit ops, activations) and enables fast sumcheck-based proving with minimal trusted setup requirements depending on the chosen PCS.
* **Evidence boundary**: General CPU-emulation zkVMs (plain Jolt) incur register and memory-checking overhead on dense tensor workloads; ML systems achieve far stronger performance by adapting Lasso directly to tensor/ONNX operators (see [Jolt Atlas](Jolt-Atlas.md)).

## Sources and artifacts

* Lasso ePrint: [IACR ePrint 2023/1216](https://eprint.iacr.org/2023/1216)
* Jolt ePrint: [IACR ePrint 2023/1217](https://eprint.iacr.org/2023/1217)
