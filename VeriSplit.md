# VeriSplit: Secure and Practical Offloading of Machine Learning Inferences across IoT Devices

First public date: 2024-06-02 (arXiv v1).

Authors: Han Zhang, Zifan Wang, Mihir Dhamankar, Matt Fredrikson, Yuvraj Agarwal.

Classification: Optimistic & Sampling (2024 preprint).

## Method summary

VeriSplit offloads ML inference from resource-constrained IoT devices to idle local accelerators (PCs, consoles) without paying finite-field ZKP overhead:

1. **Floating-point linear operator masking**: Avoids finite-field encoding by adding structured noise/masking to inputs before offloading, allowing workers to execute unmodified native GPU floating-point kernels while clients locally denoise using precomputed terms.
2. **Commitment-based partial verification**: Builds Merkle commitments over intermediate outputs so the client verifies integrity probabilistically with lightweight spot-checks.
3. **Latency reduction on commodity edge hardware**: Cuts end-to-end inference latency relative to purely local IoT execution while protecting both inputs and model parameters against casual inspection.

## Mathematical formulation

For a linear layer $W x$ with random client masking vector $r$ (for which $W r$ is precomputed offline), the client transmits blinded input $\tilde{x} = x + r$ and denoises the worker's output $\tilde{y} = W \tilde{x}$ directly in floating point:

$$
y = \tilde{y} - Wr = W(x + r) - Wr = Wx
$$

Integrity checks sample random coordinates/layers committed via Merkle root $\mathrm{root} = \mathsf{Merkle}(\{y_j\})$, flagging tampering if any opened check deviates beyond floating-point tolerance $\epsilon$.

## Evaluation and evidence boundary

* **Reported scope**: Prototype evaluation across local-accelerator offloading demonstrates 28%–83% inference latency reduction relative to running models strictly on IoT devices.
* **Evidence boundary**: Probabilistic verification cannot provide cryptographic worst-case detection against stealthy targeted tampering; additive/linear masking is weaker than semantic cryptographic encryption and can be vulnerable to advanced reconstruction attacks (as noted in [VeriLLM](VeriLLM.md)).

## Sources and artifacts

* Paper: [arXiv:2406.00586](https://arxiv.org/abs/2406.00586)
