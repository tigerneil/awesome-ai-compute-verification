# Slalom: Fast, Verifiable and Private Execution of Neural Networks in Trusted Hardware

First public date: 2018-06-08 (arXiv v1). Conference venue: ICLR 2019 Oral.

Authors: Florian Tramèr, Dan Boneh.

Classification: GPU TEEs & Hardware (ICLR 2019 Oral).

## Method summary

Slalom initiated high-performance verifiable DNN execution using hybrid CPU-TEE + untrusted GPU delegation:

1. **Trusted/untrusted operator partitioning**: Executes lightweight nonlinearities (ReLU, pooling) inside an attested CPU TEE (Intel SGX or Sanctum) while offloading compute-heavy linear layers (GEMMs, convolutions) to a fast untrusted GPU.
2. **Freivalds' integrity checking**: Verifies every outsourced matrix multiplication inside the TEE in $\mathcal{O}(n^2)$ time using [Freivalds' algorithm](Freivalds.md) over finite-field quantized arithmetic.
3. **One-time-pad blinding for privacy**: Optionally masks inputs with precomputed offline blinding factors $r$ (for which $Wr$ is stored in enclave memory) to achieve both input privacy and computational integrity.

## Mathematical formulation

For linear layer $Y = WX$ quantized modulo prime $p$, the enclave sends blinded input $\tilde{X} = X + R \bmod p$ (where $U = WR \bmod p$ is precomputed offline), receives claimed output $\tilde{Y}$ from the untrusted GPU, checks integrity via random vector $s \in \{0,1\}^n$, and unblinds:

$$
s^\top \tilde{Y} \stackrel{?}{=} (s^\top W)\tilde{X} \pmod p, \qquad Y = \tilde{Y} - U \pmod p
$$

By Freivalds' bound, cheating on any linear layer fails detection with probability at most $2^{-k}$ across $k$ random vectors while keeping nonlinearities fully isolated inside the enclave.

## Evaluation and evidence boundary

* **Reported scope**: Evaluated with Intel SGX + untrusted GPU across VGG16, MobileNet, and ResNet variants, achieving 6x–20x throughput gains for verifiable inference and 4x–11x for verifiable + private inference over pure SGX execution.
* **Evidence boundary**: Inherits CPU-TEE side-channel risks and SGX EPC memory limits; requires data-independent offline preprocessing (storing $U=WR$) for the *private* mode, and modern hardware GPU TEEs (H100/B300) largely supersede split-execution for confidentiality while retaining relevance for lightweight attestation.

## Sources and artifacts

* Paper: [arXiv:1806.03287](https://arxiv.org/abs/1806.03287)
