'use strict';

/**
 * Compute Verification Atlas — Complete 12-Domain Scientific Landscape & Guided Curricula (1977–2026)
 * Exposes window.CV_LANDSCAPE for taxonomy matrices, library domain filtering, and roadmaps.
 */
(() => {
  const DOMAINS = [
    {
      id: 'interactive-proofs',
      index: '01',
      shortTitle: '01 · Interactive Proofs',
      title: 'Interactive Proofs, Sumcheck & Folding',
      era: '1977–2026',
      formulaTex: String.raw`\Pr_{r \leftarrow S^n}\big[A(Br) = Cr \mid AB \neq C\big] \le |S|^{-1}, \quad \varepsilon_{\text{GKR}} \le \mathcal{O}\!\left(\frac{d\log S}{|\mathbb{F}|}\right)`,
      summary:
        'Algebraic foundations—randomized linear checks, layered GKR sumchecks, pairing SNARKs, transparent STARKs, folding IVC, and Lasso/Jolt lookups.',
      landmarks: ['Freivalds', 'GKR', 'Groth16', 'zkSTARK', 'Nova', 'Lasso-Jolt']
    },
    {
      id: 'zkml-inference',
      index: '02',
      shortTitle: '02 · ZKML Inference',
      title: 'Zero-Knowledge ML & LLM Inference',
      era: '2017–2026',
      formulaTex: String.raw`\mathcal{R}_{\text{zkml}} = \big\{(\mathrm{com}(\widetilde{W}), x, y;\; W) : y = f_W(x)\big\}, \quad \sum_i \frac{1}{\alpha + x_i} = \sum_j \frac{m_j}{\alpha + t_j}`,
      summary:
        'Proves exact execution of quantized CNNs and multi-billion-parameter Transformers privately via tlookup, parallel accumulation, decomposition, and custom silicon.',
      landmarks: ['SafetyNets', 'zkCNN', 'ZKML-EuroSys', 'zkLLM', 'zkGPT', 'zkInf']
    },
    {
      id: 'zk-training',
      index: '03',
      shortTitle: '03 · ZK Training & PoT',
      title: 'ZK Proof of Training & Provenance',
      era: '2023–2026',
      formulaTex: String.raw`\exists W^* : \mathsf{Open}(C_W, W^*) = 1 \;\wedge\; \frac{1}{|\mathcal{C}|}\sum_{(x,y)\in\mathcal{C}} \mathcal{L}(f_{W^*}(x), y) \le \tau`,
      summary:
        'Certifies SGD updates, frozen-base LoRA fine-tuning, certified robustness bounds, dataset authority binding, and challenge-based LLM checkpoint audits.',
      landmarks: ['zkDL', 'Kaizen', 'ZKPROV', 'VeriLoRA', 'Certified-Private-PANDA', 'zkLLMPoT']
    },
    {
      id: 'optimistic-ml',
      index: '04',
      shortTitle: '04 · Optimistic & Verde',
      title: 'Optimistic ML & Refereed Delegation',
      era: '2024–2026',
      formulaTex: String.raw`R_{\text{rounds}} = \lceil \log_2 T \rceil, \qquad \Delta_t = \big\|g_t^{\text{prov}} - g_t^{\text{ver}}\big\| \le \tau_g`,
      summary:
        'Replaces upfront proof generation with bonded execution, logarithmic operator-level bisection fraud proofs, RepOps reproducibility, and stride-s gradient audits.',
      landmarks: ['opML', 'opp-ai', 'Verde', 'OVIG']
    },
    {
      id: 'sampling-spotcheck',
      index: '05',
      shortTitle: '05 · Sampling & LSH',
      title: 'Probabilistic Sampling, LSH & Canaries',
      era: '2024–2026',
      formulaTex: String.raw`P(i_j) \equiv v_j \pmod p, \qquad \Pr[\text{detect}] \ge 1 - (1 - \delta)^m \ge 1 - e^{-m\delta}`,
      summary:
        'Scales verification to sub-1% cost using top-k activation LSH digests, prefill-vs-decode asymmetry, random-path Merkle openings, and secret canary prompts.',
      landmarks: ['VeriSplit', 'SVIP', 'TOPLOC', 'VeriLLM', 'Lightweight-Crypto-AI', 'P2P-LLM-Integrity']
    },
    {
      id: 'gpu-tee-cc',
      index: '06',
      shortTitle: '06 · GPU TEEs & CC',
      title: 'GPU TEEs & Confidential AI Computing',
      era: '2018–2026',
      formulaTex: String.raw`\mathsf{Verify}(Q_{\text{CPU}}, Q_{\text{GPU}}, m_{\text{img}}) = 1, \quad T_{\text{bridge}}(n, s) = n\tau_0 + \frac{S}{B_e}`,
      summary:
        'Delivers near-native confidential execution via split offloading, minimal TrustZone/replayer TCBs, TDX/SEV-SNP + H100/H200/B300 attestation, and DMA tuning.',
      landmarks: ['Slalom', 'ShadowNet', 'GPUReplay', 'OpenPCC', 'Serialized-Bridge', 'EnclaveX']
    },
    {
      id: 'proof-of-learning',
      index: '07',
      shortTitle: '07 · PoL & PoUW',
      title: 'Proof-of-Learning, PoUW & Unlearning',
      era: '2021–2026',
      formulaTex: String.raw`d\big(W_{t+k}, g^k(W_t, \mathcal{B}_t)\big) \le \delta, \qquad S > \frac{c_{\text{honest}} - c_{\text{forge}}}{p_{\text{chk}}} - R`,
      summary:
        'Audits SGD trajectories and machine unlearning algorithms, analyzes Byzantine spoofing breaks, and secures useful-work consensus via rational incentives.',
      landmarks: ['Proof-of-Learning', 'Auditable-Unlearning', 'PoL-Broken', 'Incentive-PoL', 'Proof-of-ML-Inference']
    },
    {
      id: 'hardware-governance',
      index: '08',
      shortTitle: '08 · HW Governance',
      title: 'Hardware-Enabled Mechanisms & Governance',
      era: '2024–2026',
      formulaTex: String.raw`d(A_i, T) \le \frac{c_{\text{fiber}}}{2}(\mathrm{RTT}_i - \tau_{\text{proc}}), \qquad \beta = \sup_{W_h} \frac{C(W_h)}{C_{\max}}`,
      summary:
        'Anchors frontier AI regulation and treaty verification in FLOP thresholds, auditable FlexHEGs, six-layer redundancy, location bounding, and power-trace limits.',
      landmarks: ['Compute-Governance', 'Compute-Thresholds', 'HEM-Responsible-AI', 'FlexHEG', 'Six-Layers-Verification', 'Power-Draw-Limits']
    },
    {
      id: 'determinism-repro',
      index: '09',
      shortTitle: '09 · Determinism',
      title: 'Batch-Invariant & Deterministic Execution',
      era: '2025–2026',
      formulaTex: String.raw`\forall \mathcal{B}_1, \mathcal{B}_2 \ni x_i:\; f_{D(P,\phi_P)}(\mathcal{B}_1)_i \equiv f_{D(P,\phi_P)}(\mathcal{B}_2)_i`,
      summary:
        'Eliminates floating-point reduction drift across batch sizes and tensor-parallel splits via TBIK, verified speculation, fixed-shape padding, and dispatch pinning.',
      landmarks: ['Defeating-Nondeterminism', 'TP-Deterministic-Inference', 'LLM-42', 'CoRun', 'Detent']
    },
    {
      id: 'model-identity-api',
      index: '10',
      shortTitle: '10 · API Audits',
      title: 'Model Equality Testing & API Auditing',
      era: '2024–2026',
      formulaTex: String.raw`\Lambda_{\text{TAIL}} = \sum_{i=1}^{n} \mathbb{I}\!\big[Z_{\hat{T}}(x_i, y_i) > \tau\big], \qquad \widehat{\mathrm{MMD}}^2(X, Y)`,
      summary:
        'Detects silent quantization, shadow-API fraud, and partial model substitution on text-only black-box endpoints via string-kernel MMD and likelihood tail tests.',
      landmarks: ['Model-Equality-Testing', 'Shadow-APIs', 'API-TAIL']
    },
    {
      id: 'verifiable-agents',
      index: '11',
      shortTitle: '11 · Agents & Swarms',
      title: 'Verifiable Agents & Decentralized Swarms',
      era: '2025–2026',
      formulaTex: String.raw`\epsilon \le 1 - \alpha^{1/n}, \qquad \Pi = (\pi_{\text{plan}}, \pi_{\Phi}, \pi_{\Psi}, \pi_{\text{SMT}_1}, \pi_{\text{SMT}_2})`,
      summary:
        'Governs permissionless RL swarms, intersubjective AVS validation, capability-context tool binding, and proof-carrying neurosymbolic agent guardrails.',
      landmarks: ['Trust-But-Verify', 'INTELLECT-2', 'Agent-Crypto-Binding', 'Decentralized-AI-Gov', 'Crypto-x-AI-Survey', 'zkARc']
    },
    {
      id: 'systems-cost-quant',
      index: '12',
      shortTitle: '12 · Cost & Pipelines',
      title: 'Cost Models, Quantization & End-to-End Pipelines',
      era: '2023–2026',
      formulaTex: String.raw`T_{\text{prove}}(N, L) = T_{\text{fix}}(N) + T_{\text{act}}(N, L) + T_{\text{sync/issue}}`,
      summary:
        'Synthesizes cross-layer prover bottlenecks, ZK-friendly quantization, VRAM limits, MLOps verification gaps, and linked end-to-end cryptographic AI pipelines.',
      landmarks: ['ZKP-Decentralized-ML-Survey', 'ZKML-Survey', 'End-to-End-Verifiable-AI', 'JSTprove', 'Bits-Under-ZK-LLM', 'Verifiable-AI-Infra']
    }
  ];

  const LEARNING_PATHS = [
    {
      id: 'zkml-foundations',
      code: 'PATH 01',
      title: 'ZKML Inference Foundations',
      subtitle: 'Progress from Freivalds checks and GKR sumchecks to 13B LLM proofs and 1,000× hardware MLE acceleration.',
      steps: ['Freivalds', 'GKR', 'SafetyNets', 'zkCNN', 'ZKML-EuroSys', 'zkLLM', 'zkGPT', 'zkInf']
    },
    {
      id: 'training-provenance',
      code: 'PATH 02',
      title: 'Training Provenance & Audits',
      subtitle: 'Trace heuristic Proof-of-Learning and its spoofing breaks into recursive zkPoT, LoRA proving, OVIG, and zkLLMPoT.',
      steps: ['Proof-of-Learning', 'PoL-Broken', 'zkDL', 'Kaizen', 'Incentive-PoL', 'ZKPROV', 'OVIG', 'zkLLMPoT']
    },
    {
      id: 'decentralized-determinism',
      code: 'PATH 03',
      title: 'Optimistic, Sampling & Determinism',
      subtitle: 'Combine refereed delegation, LSH commitments, and black-box API audits with near-stock batch-invariant execution.',
      steps: ['opML', 'TOPLOC', 'Verde', 'Defeating-Nondeterminism', 'VeriLLM', 'LLM-42', 'API-TAIL', 'Detent']
    },
    {
      id: 'hardware-governance',
      code: 'PATH 04',
      title: 'TEEs & Hardware Compute Governance',
      subtitle: 'Bridge split-execution enclaves and commodity H100/B300 confidential serving with FlexHEGs and treaty verification.',
      steps: ['Slalom', 'ML-CC-SoK', 'Compute-Governance', 'HEM-Responsible-AI', 'FlexHEG', 'OpenPCC', 'Serialized-Bridge', 'Hardware-Governance-Taxonomy']
    }
  ];

  const DOMAIN_MAP = new Map(DOMAINS.map(d => [d.id, d]));

  function inferDomain(item) {
    if (!item) return 'zkml-inference';
    if (item.domain && DOMAIN_MAP.has(item.domain)) return item.domain;
    const blob = `${item.title || ''} ${item.category || ''} ${(item.description || '').slice(0, 400)}`.toLowerCase();
    if (/\b(batch-invariant|batch invariant|nondeterminism|tensor parallel|verified speculation|corun|detent|llm-42)\b/.test(blob)) {
      return 'determinism-repro';
    }
    if (/\b(model equality|shadow api|model substitution|api-tail|likelihood tail)\b/.test(blob)) {
      return 'model-identity-api';
    }
    if (/\b(flexheg|hardware-enabled|treaty|compute threshold|compute governance|power draw|covert compute)\b/.test(blob)) {
      return 'hardware-governance';
    }
    if (/\b(tdx|sev-snp|trustzone|h100|h200|b300|confidential computing|gpu tee|enclave|blackwell)\b/.test(blob)) {
      return 'gpu-tee-cc';
    }
    if (/\b(proof-of-learning|unlearning|pouw|proof-of-useful-work|mining)\b/.test(blob)) {
      return 'proof-of-learning';
    }
    if (/\b(opml|refereed delegation|fraud proof|bisection|ovig|verde)\b/.test(blob)) {
      return 'optimistic-ml';
    }
    if (/\b(toploc|canary|spot-check|verillm|svip|verisplit|locality sensitive)\b/.test(blob)) {
      return 'sampling-spotcheck';
    }
    if (/\b(zkdl|kaizen|zkpot|verilora|zkllmpot|zkprov|panda|proof of training)\b/.test(blob)) {
      return 'zk-training';
    }
    if (/\b(agent|decentralized ai|intellect-2|guardrail|zkarc|crypto x ai)\b/.test(blob)) {
      return 'verifiable-agents';
    }
    if (/\b(quantization|survey|mlops|infrastructure|jstprove|profiler)\b/.test(blob)) {
      return 'systems-cost-quant';
    }
    if (/\b(freivalds|gkr|groth16|stark|nova|lasso|jolt|folding)\b/.test(blob)) {
      return 'interactive-proofs';
    }
    return 'zkml-inference';
  }

  window.CV_LANDSCAPE = {
    DOMAINS,
    DOMAIN_MAP,
    LEARNING_PATHS,
    inferDomain
  };
})();
