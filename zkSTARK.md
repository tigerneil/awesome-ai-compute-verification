# Scalable, Transparent, and Post-Quantum Secure Computational Integrity (zk-STARK)

First public date: 2018-01-12 (IACR ePrint 2018/046). Conference venue: CRYPTO 2019 (companion line).

Authors: Eli Ben-Sasson, Iddo Bentov, Yinon Horesh, Michael Riabzev.

Classification: Foundational Proofs & Primitives (IACR ePrint 2018/046).

## Method summary

zk-STARK introduces transparent, hash-only interactive oracle proofs (IOPs) achieving quasilinear prover time and polylogarithmic verification without a trusted setup:

1. **Algebraic Intermediate Representation (AIR)**: Uniform repeated transitions (such as VM cycles or batched tensor layers) are arithmetized as low-degree polynomial constraints over execution trace tables.
2. **FRI low-degree testing**: The Fast Reed-Solomon IOP of Proximity (FRI) proves that committed evaluation vectors lie close to a low-degree polynomial via iterative folding over multiplicative cosets.
3. **Post-quantum transparency**: Security reduces strictly to collision-resistant hash functions in the random oracle model—eliminating elliptic-curve pairings and trusted setups—at the cost of larger proof transcripts (tens to hundreds of KiB) than Groth16.

## Mathematical formulation

Given an execution trace polynomial $f(X)$ of degree $< d$ evaluated over a coset domain $L_0 \subset \mathbb{F}_q^*$ of size $|L_0| = \rho^{-1} d$ (blowup factor $\rho^{-1}$), FRI reduces the degree by half per round using verifier challenge $\alpha_i \in \mathbb{F}_q$:

$$
f^{(i+1)}(y) = \frac{f^{(i)}(x) + f^{(i)}(-x)}{2} + \alpha_i \cdot \frac{f^{(i)}(x) - f^{(i)}(-x)}{2x}, \qquad y = x^2
$$

After $r = \log_2 d$ rounds, the proof size and verification time scale polylogarithmically in trace length $T$:

$$
|\pi_{\text{STARK}}| = \mathcal{O}\big(\lambda \log^2 T\big), \qquad T_{\mathcal{P}} = \mathcal{O}\big(T \operatorname{polylog} T\big), \qquad T_{\mathcal{V}} = \mathcal{O}\big(\operatorname{polylog} T\big)
$$

## Evaluation and evidence boundary

* **Reported scope**: Eliminates trusted setups and achieves plausible post-quantum security using symmetric-key hashing (e.g., Rescue, Poseidon, SHA-256, Blake3), powering general-purpose zkVMs and polynomial commitment layers.
* **Evidence boundary**: Larger proof sizes relative to pairing SNARKs increase on-chain verification calldata costs unless wrapped in a final SNARK; FFT-based low-degree extensions remain memory-bandwidth bound on large ML traces.

## Sources and artifacts

* ePrint: [IACR ePrint 2018/046](https://eprint.iacr.org/2018/046)
