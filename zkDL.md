# zkDL: Efficient Zero-Knowledge Proofs of Deep Learning Training

First public date: 2023-07-30 (arXiv v1).

Authors: Haochen Sun, Tonghe Bai, Jason Li, Hongyang Zhang.

Classification: ZKML & Proof Systems (2023 preprint).

## Method summary

zkDL delivers the first GPU-accelerated zero-knowledge proof of training (zkPoT) scaling to million-parameter neural networks per SGD batch:

1. **zkReLU specialized gadget**: Turns ReLU's piecewise-linear non-arithmeticity in forward and backward passes into a compact auxiliary-witness proof avoiding costly general bit-decompositions at every neuron.
2. **FAC4DNN aggregated circuit**: Models neural training as a specialized tensor-compatible arithmetic circuit aggregating constraints across layers and steps without strict sequential step-by-step chaining.
3. **CUDA-parallel finite-field engine**: Maps tensor operations directly to GPU threads to prove both forward propagation, backpropagation, and weight updates privately.

## Mathematical formulation

For a ReLU neuron $y = \max(0, x)$ and upstream gradient $g_y$, let binary selector bit $b \in \{0,1\}$ indicate $x \ge 0$. `zkReLU` enforces forward and backward correctness jointly via low-degree algebraic constraints plus a range proof on $|x|$:

$$
b(1 - b) = 0, \qquad y = b \cdot x, \qquad (1 - b) \cdot x \le 0, \qquad g_x = b \cdot g_y
$$

Aggregating $L$ layers and $T$ training steps under random challenge $\gamma \in \mathbb{F}$ collapses all constraints into a single combined sumcheck identity over batch updates $W_{t+1} = W_t - \eta \nabla_W \mathcal{L}(W_t; \mathcal{B}_t)$.

## Evaluation and evidence boundary

* **Reported scope**: Generates complete, sound, privacy-preserving proofs in under 1 second per batch update for an 8-layer neural network with 10M parameters and batch size 64 on CUDA GPUs.
* **Evidence boundary**: Cost scales linearly with the number of training batches, so proving full frontier-scale pre-training (trillions of tokens) remains infeasible; covers ReLU-based DNNs rather than Transformer attention/LoRA (extended later by [zkLLM](zkLLM.md), [VeriLoRA](VeriLoRA.md), and [zkLLMPoT](zkLLMPoT.md)).

## Sources and artifacts

* Paper: [arXiv:2307.16273](https://arxiv.org/abs/2307.16273)
