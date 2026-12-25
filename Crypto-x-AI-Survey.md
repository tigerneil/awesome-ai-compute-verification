# Crypto x AI, AI x Crypto: A Survey

First public date: 2026-06-11 (arXiv v1).

Authors: Sarah Allen, Pranay Anchuri, James Austgen, Maryam Bahrani, Samuel Breckenridge, Aaron Buchwald, Christian Cachin, Andrés Fábrega, Jared Fernandez, James Hsin-yu Chiang, Marwa Mouallem, Roi Bar-Zur, Neil DeSilva, Ittay Eyal, Giulia Fanti, Ari Juels, Andrew Miller, Christian Sillaber, Dani Vilardell, Pramod Viswanath, Wenhao Wang, Matt Weinberg, Sen Yang, Jianzhu Yao, Fan Zhang.

Classification: Compute Governance & Agents (2026 comprehensive survey).

## Method summary

Authored by 25 leading cryptography and distributed-systems researchers, this survey establishes a rigorous unifying framework for the intersection of cryptography and AI:

1. **Three trusted-computer primitives**: Compares *TEEs* (hardware isolation + remote attestation), *Verifiable Computing / SNARKs / ZK* (cryptographic soundness without hardware trust), and *Blockchains* (decentralized consensus without native confidentiality) as middleware for AI pipelines.
2. **Separating SNARG succinctness vs. zero-knowledge**: Clarifies widespread industry misconceptions—noting when public verifiability needs succinctness only vs. when proprietary weights demand true zero-knowledge.
3. **End-to-end decision-making & oracle gaps**: Maps data integrity (oracles), inference integrity, decentralized coordination, and AI-for-crypto security while highlighting open research questions.

## Mathematical formulation

A unified trusted-computer middleware $\mathcal{T}$ certifies tuple $(\mathrm{Program}, \mathrm{Input}, \mathrm{Output})$ under security model $\mathcal{M} \in \{\text{TEE}, \text{ZK}, \text{Consensus}\}$, exposing three orthogonal axes:

$$
\mathsf{Cert}_{\mathcal{M}}(P, x, y) \implies \big(\text{Soundness}(\mathcal{M}),\; \text{Confidentiality}(\mathcal{M}),\; \text{Overhead}(\mathcal{M})\big)
$$

True zero-knowledge further requires simulator $\mathcal{S}$ producing transcripts computationally indistinguishable from honest proofs without witness weights $w$.

## Evaluation and evidence boundary

* **Reported scope**: Comprehensive academic systematization by 25 co-authors separating substantiated cryptographic capabilities from hype across crypto-x-AI compute markets, verifiable inference, agents, and oracles.
* **Evidence boundary**: Survey synthesis rather than new benchmark experiments; concludes that practical crypto x AI integration remains at an early stage relative to mature blockchain rollups.

## Sources and artifacts

* Paper: [arXiv:2606.13892](https://arxiv.org/abs/2606.13892)
