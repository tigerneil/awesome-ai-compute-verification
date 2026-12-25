# opp/ai: Optimistic Privacy-Preserving AI on Blockchain

First public date: 2024-02-22 (arXiv v1).

Authors: Cathie So, KD Conway, Xiaohang Yu, Suning Yao, Kartin Wong.

Classification: Optimistic & Sampling (2024 preprint).

## Method summary

opp/ai fuses [opML](opML.md) and zero-knowledge proofs (zkML) to achieve both low-cost scalable execution and privacy for selected model/input components:

1. **Hybrid partition architecture**: Routes privacy-insensitive heavy computation through fast optimistic fraud-proof execution while delegating sensitive layers or preprocessing steps to zero-knowledge proof circuits.
2. **Bridged state commitments**: Connects the public optimistic trace and private ZK sub-circuits through cryptographic hash commitments so dispute arbitration covers the entire pipeline.
3. **Configurable privacy–cost frontier**: Lets application builders trade off how much of the network executes inside ZK vs. optimistic FPVMs depending on regulatory or IP constraints.

## Mathematical formulation

Decomposing model evaluation $f = f_{\mathrm{pub}} \circ f_{\mathrm{priv}}$ with intermediate state commitment $c = \mathsf{Com}(z; \rho)$ where $z = f_{\mathrm{priv}}(x_{\mathrm{priv}}; \theta_{\mathrm{priv}})$:

$$
\mathcal{C}_{\text{opp/ai}} = \underbrace{\mathcal{C}_{\text{zk}}(f_{\mathrm{priv}}) + \mathcal{C}_{\text{op}}(f_{\mathrm{pub}})}_{\text{honest path}} + p_{\text{dispute}} \cdot \mathcal{C}_{\text{bisect}}(f_{\mathrm{pub}})
$$

The verifier accepts $(c, y)$ iff the succinct proof $\pi_{\mathrm{zk}}$ verifies $c = \mathsf{Com}(f_{\mathrm{priv}}(\cdot))$ and the optimistic dispute window closes unchallenged on $y = f_{\mathrm{pub}}(z)$.

## Evaluation and evidence boundary

* **Reported scope**: Conceptual and architectural hybrid framework analyzing privacy guarantees, gas/compute efficiency, and adaptability across blockchain AI inference scenarios.
* **Evidence boundary**: Inherits both opML's liveness/challenge-window assumption and ZKML's prover overhead on the private partition; privacy leaks can still arise if intermediate committed activations $z$ carry recoverable input/weight information without masking.

## Sources and artifacts

* Paper: [arXiv:2402.15006](https://arxiv.org/abs/2402.15006)
