# Can Power Draw Constrain Covert Compute? Limits of Analogue Verification for AI Governance

First public date: 2026-10-05 (arXiv v1).

Authors: Tom Kimpson, Mauricio Baker, Emlyn Graham.

Classification: Compute Governance & Agents (2026 preprint).

## Method summary

Quantifies rigorously how much hidden (covert) AI computation an adversary can mask inside datacenter power-draw traces:

1. **Closed-form covert compute metric $\beta$**: Defines $\beta$ as the maximum undeclared computation a power trace cannot exclude, expressed as a fraction of declared machine compute capacity.
2. **Matched-energy adversarial scheduling**: Demonstrates on real NVIDIA A100 GPUs that power draw varies weakly or nonlinearly across kernels, enabling adversaries to execute covert work while mimicking legitimate power envelopes.
3. **Value of re-execution constraints**: Shows how combining analogue power traces with active verifier re-execution of declared work at observed operating points drastically tightens the covert-compute bound.

## Mathematical formulation

Given observed power trace $P(t)$ over interval $[0, T]$ with declared workload $W_d$ consuming energy $E(W_d)$ and hardware peak capacity $C_{\max}$, the covert compute capacity fraction is:

$$
\beta = \sup_{W_h \ge 0 : \, P(W_d + W_h) \approx P_{\text{obs}}} \frac{C(W_h)}{C_{\max}}
$$

On NVIDIA A100 measurements, unconstrained analogue monitoring yields $\beta = 1.16$ (worst-case) and $\beta \ge 0.41$ under matched-energy adversarial schedules; restricting the adversary via verifier re-execution pushes $\beta$ down to $0.059$.

## Evaluation and evidence boundary

* **Reported scope**: Empirical power-and-FLOP measurements on NVIDIA A100 GPUs with closed-form theoretical bounds on covert compute fraction $\beta$ across threat-model restrictions.
* **Evidence boundary**: Demonstrates analogue power measurements *alone* constrain compute weakly—they must be combined with digital attestation, active spot-check re-execution, or multi-layer verification ([Six Layers of Verification](Six-Layers-Verification.md)). Results measured on A100 GPUs; H100/B200 power-efficiency curves will shift exact constants.

## Sources and artifacts

* Paper: [arXiv:2610.07476](https://arxiv.org/abs/2610.07476)
