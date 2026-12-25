# Verde: Verification via Refereed Delegation for Machine Learning Programs

First public date: 2025-02-26 (arXiv v1).

Authors: Arasu Arun, Adam St. Arnaud, Alexey Titov, Brian Wilcox, Viktor Kolobaric, Marc Brinkmann, Oguzhan Ersoy, Ben Fielding, Joseph Bonneau.

Classification: Optimistic & Sampling (2025 preprint).

## Method summary

Verde formalizes refereed delegation for general ML graphs (inference, fine-tuning, and training) across multiple untrusted compute providers:

1. **Graph-aware dispute arbitration**: Instead of emulating flat RISC-V/MIPS assembly like generic rollups, Verde bisects the high-level ML computation graph down to a single disputed operator (e.g., one matmul or attention head), drastically cutting arbitration overhead.
2. **RepOps reproducible operator library**: Eliminates cross-GPU floating-point non-determinism by fixing reduction trees and floating-point evaluation order so honest workers on heterogeneous hardware always obtain bitwise-identical outputs.
3. **1-of-$N$ honest-worker soundness**: Guarantees the client obtains the correct output as long as at least one delegated provider is honest and participates in the dispute referee protocol.

## Mathematical formulation

For a DAG of ML operators $G = (V, E)$ with topological ordering $v_1, \dots, v_K$, each operator hash commits to inputs and output $h_k = H(v_k, \mathrm{in}_k, \mathrm{out}_k)$. When provers $\mathcal{P}_1, \mathcal{P}_2$ disagree on the final digest, binary search isolates index $k^*$ such that:

$$
h_{k^*-1}^{(1)} = h_{k^*-1}^{(2)} \;\\wedge\; h_{k^*}^{(1)} \neq h_{k^*}^{(2)}
$$

The lightweight referee evaluates only the deterministic operator $\mathsf{RepOps}(v_{k^*})$ on the agreed inputs to identify the cheater in $\mathcal{O}(\log K)$ rounds.

## Evaluation and evidence boundary

* **Reported scope**: Demonstrates practical overheads for bitwise-reproducible refereed delegation of ML inference and training programs across heterogeneous hardware (built by Gensyn researchers alongside `repop-demo` / `ree`).
* **Evidence boundary**: Enforcing bitwise reproducibility via `RepOps` incurs overhead relative to unconstrained non-deterministic CUDA kernels (contrast with [Detent](Detent.md) and [CoRun](CoRun.md)); assumes at least one honest active provider and provides no native weight/data confidentiality.

## Sources and artifacts

* Paper: [arXiv:2502.19405](https://arxiv.org/abs/2502.19405)
* Demo repo: [gensyn-ai/repop-demo](https://github.com/gensyn-ai/repop-demo)
