# zkComposer: Decomposing Proof Construction to Scale zkML

First public date: 2026-07-09 (arXiv v1).

Authors: Pawan Kumar Sanjaya, Christina Giannoula, Valdy Oktavian, Mehdi Saeedi, Gabor Sines, Gururaj Saileshwar, Nandita Vijaykumar.

Classification: ZKML & Proof Systems (2026 preprint).

## Method summary

zkComposer resolves the sequential Fiat–Shamir parallelism bottleneck in monolithic GKR-based zkML provers:

1. **Modular sub-proof decomposition**: Partitions a deep neural network across model layers—and for Transformers, across input sequence lengths—into independent sub-proofs that execute concurrently.
2. **Boundary-commitment linking without extra proofs**: Links adjacent partitions directly through shared multivariate polynomial commitments to the boundary activation tensor, avoiding separate LegoSNARK/Lunar linking proofs.
3. **Drop-in cryptographic compatibility**: Preserves completeness, soundness, and zero-knowledge guarantees without modifying the underlying GKR or PCS primitives.

## Mathematical formulation

Partitioning the ML relation $\mathcal{R}_{\mathrm{zkml}}$ into $n$ sub-relations $\mathcal{R}_1, \dots, \mathcal{R}_n$ with boundary activations $\mathrm{act}_{b_j}$ and partition inputs $w_{b_j}$, soundness holds iff each sub-proof verifies and boundary equality is enforced:

$$
\mathcal{R}_{\mathrm{zkml}} \iff \bigwedge_{j=1}^{n} \mathcal{R}_j(x_j, w_j) \;\wedge\; \bigwedge_{j=1}^{n-1} \Big(w_{b_j} = \mathrm{act}_{b_j}\Big)
$$

By committing $\widetilde{V}_{b_j}$ once and querying the same binding PCS commitment in both partition $P_j$'s output check and partition $P_{j+1}$'s input check, boundary consistency follows directly from PCS binding:

$$
\mathsf{Open}\big(\mathrm{com}(\widetilde{V}_{b_j}), r_j\big) = \widetilde{V}_{b_j}(r_j) \quad \text{without auxiliary linking SNARKs}
$$

## Evaluation and evidence boundary

* **Reported scope**: On CNNs, cuts prover and response time by up to 3.25x relative to [zkCNN](zkCNN.md); on GPT-2, achieves up to 4.83x speedup via layer partitioning and up to 6.84x via joint layer-and-sequence partitioning relative to [zkGPT](zkGPT.md).
* **Evidence boundary**: Evaluated on CNNs and GPT-2 on multi-core CPUs; trades slightly larger aggregate proof size/commitments (linear in partition count $n$) for horizontal parallelism, and still assumes fixed-point quantized circuits.

## Sources and artifacts

* Paper: [arXiv:2607.08095](https://arxiv.org/abs/2607.08095)
