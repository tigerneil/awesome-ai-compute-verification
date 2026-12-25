'use strict';

// Curated, unranked directory of 18 labs, institutions, and open-source teams advancing AI compute verification.
(() => {
  const labs = [
    {
      name: 'a16z Crypto Research (Jolt)', short: 'JC', type: 'Protocol',
      location: 'San Francisco & New York, USA', regions: ['North America'], focus: ['ZKML & Crypto'],
      topics: ['Lookup zkVMs', 'Sumcheck'],
      description: 'Co-authors the Lasso and Jolt lookup-centric proving systems, reducing zkVM complexity and powering lookup-based verifiable inference engines.',
      source: 'https://github.com/a16z/jolt'
    },
    {
      name: 'ETH Zurich SPY Lab', short: 'ETH', type: 'Academic',
      location: 'ETH Zurich · Switzerland', regions: ['Europe'], focus: ['TEEs & Systems', 'Governance & Audits'],
      topics: ['ML security', 'TEE & privacy'],
      description: 'Studies security and privacy of machine learning, including split TEE execution, adversarial robustness, and reproducible model auditing.',
      source: 'https://spylab.ai/'
    },
    {
      name: 'EZKL / ZKonduit', short: 'EZ', type: 'Industry',
      location: 'USA · distributed', regions: ['North America'], focus: ['ZKML & Crypto'],
      topics: ['ONNX compiler', 'Halo2'],
      description: 'Maintains the open-source EZKL toolchain compiling ONNX neural network graphs into Halo2 zero-knowledge proofs for verifiable inference.',
      source: 'https://github.com/zkonduit/ezkl'
    },
    {
      name: 'FlexHEG / ARIA Safeguards', short: 'FH', type: 'Nonprofit',
      location: 'London, United Kingdom', regions: ['Europe'], focus: ['TEEs & Systems', 'Governance & Audits'],
      topics: ['Guarantee processors', 'Tamper evidence'],
      description: 'Designs Flexible Hardware-Enabled Guarantees (FlexHEGs): open-source auditable processors monitoring AI accelerators inside tamper-evident enclosures.',
      source: 'https://www.flexheg.com/report-1.pdf'
    },
    {
      name: 'Gensyn Research', short: 'GS', type: 'Protocol',
      location: 'London, United Kingdom', regions: ['Europe'], focus: ['ZKML & Crypto', 'TEEs & Systems'],
      topics: ['Refereed delegation', 'RepOps'],
      description: 'Develops Verde, RepOps, and the Reproducible Execution Environment (REE) for trustless bitwise-reproducible ML across permissionless compute.',
      source: 'https://github.com/gensyn-ai/repop-demo'
    },
    {
      name: 'GovAI — Centre for the Governance of AI', short: 'GA', type: 'Nonprofit',
      location: 'Oxford, United Kingdom', regions: ['Europe'], focus: ['Governance & Audits'],
      topics: ['Compute thresholds', 'International verification'],
      description: 'Publishes foundational research on compute governance, training compute thresholds, and verification frameworks for frontier AI oversight.',
      source: 'https://www.governance.ai/'
    },
    {
      name: 'IAPS — Institute for AI Policy & Strategy', short: 'IA', type: 'Nonprofit',
      location: 'Washington, D.C., USA', regions: ['North America'], focus: ['Governance & Audits'],
      topics: ['Location verification', 'Chip security'],
      description: 'Analyzes hardware-enabled mechanisms, delay-based AI chip location verification, and treaty-verification standards for frontier compute clusters.',
      source: 'https://www.iaps.ai/research/location-verification-for-ai-chips'
    },
    {
      name: 'Lagrange Labs (DeepProve)', short: 'LL', type: 'Industry',
      location: 'USA · global', regions: ['North America'], focus: ['ZKML & Crypto'],
      topics: ['DeepProve', 'Prover networks'],
      description: 'Builds DeepProve and decentralized proving infrastructure targeting practical end-to-end zero-knowledge verification for neural networks and LLMs.',
      source: 'https://www.lagrange.dev/deepprove'
    },
    {
      name: 'Microsoft Research (LLM-42)', short: 'MS', type: 'Industry',
      location: 'Redmond & Bengaluru', regions: ['North America', 'Asia'], focus: ['TEEs & Systems', 'Governance & Audits'],
      topics: ['Verified speculation', 'Deterministic serving'],
      description: 'Develops LLM-42 (SOSP 2026) and confidential computing systems enabling pay-as-you-go bitwise-deterministic GPU LLM inference.',
      source: 'https://github.com/microsoft/llm-42'
    },
    {
      name: 'NUS — Jiaheng Zhang Group', short: 'NU', type: 'Academic',
      location: 'National University of Singapore', regions: ['Asia'], focus: ['ZKML & Crypto'],
      topics: ['zkGPT', 'zkLLMPoT'],
      description: 'Advances GKR-based zero-knowledge proof systems for transformers, including zkGPT (USENIX Security 2025) and zkLLMPoT checkpoint certification.',
      source: 'https://arxiv.org/abs/2610.08258'
    },
    {
      name: 'NVIDIA Confidential Computing', short: 'NV', type: 'Industry',
      location: 'Santa Clara, USA', regions: ['North America'], focus: ['TEEs & Systems'],
      topics: ['H100/B300 CC', 'nvTrust SDK'],
      description: 'Engineers hardware-accelerated GPU TEEs, encrypted PCIe/NVLink confidential tenancy, and the open-source nvTrust remote attestation SDK.',
      source: 'https://github.com/NVIDIA/nvtrust'
    },
    {
      name: 'Prime Intellect', short: 'PI', type: 'Protocol',
      location: 'San Francisco & Europe', regions: ['North America', 'Europe'], focus: ['TEEs & Systems', 'Governance & Audits'],
      topics: ['TOPLOC', 'INTELLECT-2'],
      description: 'Created TOPLOC activation-LSH verification and trained INTELLECT-2 (32B) via globally distributed asynchronous RL over untrusted community GPUs.',
      source: 'https://github.com/PrimeIntellect-ai/toploc'
    },
    {
      name: 'RAND TASP (Tech & Security Policy)', short: 'RD', type: 'Nonprofit',
      location: 'Santa Monica & D.C., USA', regions: ['North America'], focus: ['Governance & Audits'],
      topics: ['HEMs', 'Treaty verification'],
      description: 'Produces policy-engineering analyses of hardware-enabled governance mechanisms, six-layer verification stacks, and compute accounting.',
      source: 'https://arxiv.org/abs/2507.15916'
    },
    {
      name: 'Stanford Applied Cryptography Group', short: 'ST', type: 'Academic',
      location: 'Stanford University · USA', regions: ['North America'], focus: ['ZKML & Crypto', 'TEEs & Systems'],
      topics: ['Slalom', 'SNARKs & folding'],
      description: 'Foundational research in verifiable ML delegation (Slalom, ICLR 2019 Oral), zk-SNARK theory, and cryptographic systems for trustworthy AI.',
      source: 'https://crypto.stanford.edu/'
    },
    {
      name: 'Thinking Machines Lab', short: 'TM', type: 'Industry',
      location: 'San Francisco, USA', regions: ['North America'], focus: ['TEEs & Systems', 'Governance & Audits'],
      topics: ['Batch invariance', 'Reproducible RL'],
      description: 'Diagnosed batch-dependent kernel reduction drift in GPU LLM serving and released foundational batch-invariant kernels for deterministic inference.',
      source: 'https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/'
    },
    {
      name: 'UIUC — Daniel Kang Lab', short: 'UI', type: 'Academic',
      location: 'University of Illinois Urbana-Champaign', regions: ['North America'], focus: ['ZKML & Crypto'],
      topics: ['ZKML EuroSys', 'ZKTorch'],
      description: 'Builds optimizing compilers and parallel proof-accumulation systems (ZKML, ZKTorch) bringing general-purpose zero-knowledge proofs to modern AI.',
      source: 'https://github.com/ddkang/zkml'
    },
    {
      name: 'UMich — Yupeng Zhang Lab', short: 'UM', type: 'Academic',
      location: 'University of Michigan · USA', regions: ['North America'], focus: ['ZKML & Crypto'],
      topics: ['zkCNN', 'ZK-LLM quantization'],
      description: 'Pioneered linear-time FFT sumchecks for CNNs (zkCNN, ACM CCS 2021) and systematic evaluations of ZK-friendly quantization across 30B MoE LLMs.',
      source: 'https://eprint.iacr.org/2021/673'
    },
    {
      name: 'UWaterloo — Hongyang Zhang Lab', short: 'UW', type: 'Academic',
      location: 'University of Waterloo · Canada', regions: ['North America'], focus: ['ZKML & Crypto'],
      topics: ['zkLLM', 'zkDL'],
      description: 'Developed zkDL for DNN training proofs and zkLLM (ACM CCS 2024) introducing tlookup and zkAttn for 13B-parameter Transformer inference proofs.',
      source: 'https://arxiv.org/abs/2404.16109'
    }
  ];

  const get = id => document.getElementById(id);
  let focus = 'all';
  let expanded = false;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  function renderLabs() {
    const query = get('lab-search').value.trim().toLocaleLowerCase();
    const type = get('lab-type').value;
    const region = get('lab-region').value;
    const matches = labs.filter(lab =>
      (focus === 'all' || lab.focus.includes(focus)) &&
      (type === 'all' || lab.type === type) &&
      (region === 'all' || lab.regions.includes(region)) &&
      [lab.name, lab.location, lab.description, ...lab.topics, ...lab.focus]
        .join(' ').toLocaleLowerCase().includes(query)
    );
    const visible = expanded ? matches : matches.slice(0, 6);
    get('lab-total').textContent = labs.length;
    get('lab-results').textContent = `${visible.length} of ${matches.length} teams`;
    get('lab-empty').hidden = matches.length > 0;
    get('lab-more').hidden = matches.length <= 6;
    get('lab-more').textContent = expanded ? 'Show fewer teams ↑' : `Explore all ${matches.length} teams ↓`;
    get('lab-more').setAttribute('aria-expanded', String(expanded));
    get('lab-more').setAttribute('aria-controls', 'lab-cards');
    get('lab-cards').replaceChildren();

    visible.forEach(lab => {
      const card = element('article', 'lab-card', '');
      const top = element('div', 'lab-card-top', '');
      const monogram = element('span', 'lab-monogram', lab.short);
      monogram.setAttribute('aria-hidden', 'true');
      top.append(monogram, element('span', 'lab-kind', lab.type));
      const tags = element('div', 'lab-tags', '');
      [...lab.focus, ...lab.topics].forEach(tag => tags.append(element('span', '', tag)));
      const source = element('a', 'lab-source', 'Research & source');
      source.href = lab.source;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.setAttribute('aria-label', `${lab.name}: official research source (opens in new tab)`);
      source.append(element('span', '', '↗'));
      card.append(top, element('h3', '', lab.name), element('p', 'lab-location', lab.location),
        element('p', 'lab-description', lab.description), tags, source);
      get('lab-cards').append(card);
    });
  }

  function updateFilters() { expanded = false; renderLabs(); }
  get('lab-search').addEventListener('input', updateFilters);
  get('lab-type').addEventListener('change', updateFilters);
  get('lab-region').addEventListener('change', updateFilters);
  document.querySelectorAll('[data-focus]').forEach(button => {
    button.addEventListener('click', () => {
      focus = button.dataset.focus;
      document.querySelectorAll('[data-focus]').forEach(item =>
        item.setAttribute('aria-pressed', String(item === button)));
      updateFilters();
    });
  });
  get('lab-reset').addEventListener('click', () => {
    get('lab-search').value = '';
    get('lab-type').value = 'all';
    get('lab-region').value = 'all';
    document.querySelector('[data-focus="all"]').click();
    get('lab-search').focus();
  });
  get('lab-more').addEventListener('click', () => {
    expanded = !expanded;
    renderLabs();
    if (!expanded) get('lab-more').scrollIntoView({ block: 'nearest' });
  });
  renderLabs();
})();
