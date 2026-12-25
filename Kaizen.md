# Kaizen: Zero-Knowledge Proofs of Training for Deep Neural Networks

First public date: 2024-02-05 (IACR ePrint 2024/162). Conference venue: ACM CCS 2024.

Authors: Kasra Abbaszadeh, Christodoulos Pappas, Jonathan Katz, Dimitrios Papadopoulos.

Classification: ZKML & Proof Systems (ACM CCS 2024).

## Method summary

Kaizen constructs a recursive zero-knowledge proof of training (zkPoT) designed to certify entire multi-iteration gradient descent trajectories with succinct verification:

1. **Iteration-recursive sumcheck**: Combines [GKR](GKR.md)-based proving for one SGD iteration with a [Nova](Nova.md)-style recursive folding/accumulation step that collapses $T$ training iterations into a single compact proof.
2. **Commitment-bound dataset and weights**: Binds initial weights $W_0$, committed training dataset $\mathcal{D}$, and final checkpoint $W_T$ so a model provider cannot swap datasets or skip epochs without breaking soundness.
3. **Zero-knowledge privacy of data and weights**: Keeps both proprietary training samples and intermediate model checkpoints hidden from external auditors.

## Mathematical formulation

Let step function $F_{\text{SGD}}(W_t, \mathcal{B}_t) = W_t - \eta \nabla_W \ell(W_t; \mathcal{B}_t)$ represent one mini-batch update. Kaizen maintains a running accumulator $\mathsf{acc}_t$ updated recursively across $t = 0, \dots, T-1$:

$$
\mathsf{acc}_{t+1} \leftarrow \mathsf{Fold}\Big(\mathsf{acc}_t,\; \pi_{\text{GKR}}\!\big(W_{t+1} = F_{\text{SGD}}(W_t, \mathcal{B}_t)\big)\Big)
$$

Verification checks only the final succinct accumulator proof against public commitments $\mathrm{com}(\mathcal{D})$, $\mathrm{com}(W_0)$, and $\mathrm{com}(W_T)$, yielding verifier cost independent of $T$ (with prover overhead amortized per iteration).

## Evaluation and evidence boundary

* **Reported scope**: Achieves dramatic prover and proof-size reductions over non-recursive zkPoT baselines for deep CNNs (e.g., VGG-11) while supporting privacy-preserving regulatory audits of training integrity.
* **Evidence boundary**: Proving cost remains linear in total training FLOPs $T \cdot |W|$; multi-billion-parameter LLM pre-training remains out of reach for full-trajectory zkPoT, motivating checkpoint-outcome certification ([zkLLMPoT](zkLLMPoT.md)) or optimistic gradient auditing ([OVIG](OVIG.md)).

## Sources and artifacts

* ePrint: [IACR ePrint 2024/162](https://eprint.iacr.org/2024/162)
