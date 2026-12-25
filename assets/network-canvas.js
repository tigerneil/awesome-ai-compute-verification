'use strict';

/**
 * Compute Verification Atlas — Interactive Scientific Verification Lab (FIG. 002)
 * Three mathematically grounded real-time modes:
 *   1. 'protocol-surface' — 3D Pareto Verification Manifold (Overhead × Assurance × Scale)
 *   2. 'bisection-game'   — Live opML/Verde 10-Round Bisection Dispute + Freivalds Check
 *   3. 'corpus'           — Empirical Verification Lineage Graph (2016–2026) from window.CV_CATALOG
 */
(() => {
  const WORKLOADS = [
    {
      name: '70B LLM Inference',
      regimes: [
        { id: 'zkLLM', label: 'zkLLM (GPU)', ovh: 0.92, ass: 0.96, scale: 0.62, kind: 'teal' },
        { id: 'zkInf', label: 'zkInf (ASIC)', ovh: 0.42, ass: 0.96, scale: 0.68, kind: 'teal' },
        { id: 'TOPLOC', label: 'TOPLOC (LSH)', ovh: 0.14, ass: 0.56, scale: 0.92, kind: 'steel' },
        { id: 'VeriLLM', label: 'VeriLLM (~1%)', ovh: 0.10, ass: 0.62, scale: 0.95, kind: 'steel' },
        { id: 'OpenPCC', label: 'OpenPCC (TEE)', ovh: 0.22, ass: 0.72, scale: 0.94, kind: 'teal' },
        { id: 'API-TAIL', label: 'API-TAIL', ovh: 0.04, ass: 0.34, scale: 0.98, kind: 'amber' },
        { id: 'Verde', label: 'Verde (Ref.)', ovh: 0.30, ass: 0.80, scale: 0.84, kind: 'steel' }
      ]
    },
    {
      name: 'Frontier Pre-Training',
      regimes: [
        { id: 'Kaizen', label: 'Kaizen zkPoT', ovh: 0.96, ass: 0.98, scale: 0.22, kind: 'teal' },
        { id: 'zkLLMPoT', label: 'zkLLMPoT', ovh: 0.56, ass: 0.82, scale: 0.66, kind: 'teal' },
        { id: 'OVIG', label: 'OVIG (s=2000)', ovh: 0.24, ass: 0.74, scale: 0.86, kind: 'steel' },
        { id: 'FlexHEG', label: 'FlexHEG', ovh: 0.16, ass: 0.78, scale: 0.92, kind: 'teal' },
        { id: 'Power-Draw-Limits', label: 'Power Trace', ovh: 0.05, ass: 0.24, scale: 0.96, kind: 'amber' },
        { id: 'Incentive-PoL', label: 'Incentive-PoL', ovh: 0.18, ass: 0.58, scale: 0.82, kind: 'steel' }
      ]
    },
    {
      name: 'Edge Vision DNN',
      regimes: [
        { id: 'zkCNN', label: 'zkCNN', ovh: 0.68, ass: 0.96, scale: 0.55, kind: 'teal' },
        { id: 'Jolt-Atlas', label: 'Jolt Atlas', ovh: 0.44, ass: 0.94, scale: 0.68, kind: 'teal' },
        { id: 'Slalom', label: 'Slalom (SGX)', ovh: 0.32, ass: 0.82, scale: 0.78, kind: 'steel' },
        { id: 'ShadowNet', label: 'ShadowNet', ovh: 0.20, ass: 0.64, scale: 0.86, kind: 'steel' },
        { id: 'VeCoDI', label: 'VeCoDI (MCU)', ovh: 0.18, ass: 0.76, scale: 0.82, kind: 'teal' },
        { id: 'VeriSplit', label: 'VeriSplit', ovh: 0.12, ass: 0.48, scale: 0.88, kind: 'amber' }
      ]
    },
    {
      name: 'Autonomous Tool Agent',
      regimes: [
        { id: 'zkARc', label: 'zkARc (SMT)', ovh: 0.82, ass: 0.96, scale: 0.42, kind: 'teal' },
        { id: 'Agent-Crypto-Binding', label: 'Ed25519 Bind', ovh: 0.06, ass: 0.70, scale: 0.96, kind: 'teal' },
        { id: 'Trust-But-Verify', label: 'Gaia AVS', ovh: 0.16, ass: 0.54, scale: 0.88, kind: 'steel' },
        { id: 'INTELLECT-2', label: 'INTELLECT-2', ovh: 0.18, ass: 0.66, scale: 0.90, kind: 'steel' },
        { id: 'Detent', label: 'Detent (Det.)', ovh: 0.12, ass: 0.60, scale: 0.94, kind: 'amber' }
      ]
    }
  ];

  const CORPUS_LANES = [
    { label: 'Proof Primitives', domains: ['interactive-proofs'] },
    { label: 'ZKML Inference', domains: ['zkml-inference'] },
    { label: 'ZK Train & PoL', domains: ['zk-training', 'proof-of-learning'] },
    { label: 'Opt. & Sampling', domains: ['optimistic-ml', 'sampling-spotcheck'] },
    { label: 'TEEs & Determ.', domains: ['gpu-tee-cc', 'determinism-repro'] },
    { label: 'Gov, API & Agents', domains: ['hardware-governance', 'model-identity-api', 'verifiable-agents', 'systems-cost-quant'] }
  ];

  const CORPUS_EDGES = [
    ['GKR', 'SafetyNets'], ['GKR', 'zkCNN'], ['zkCNN', 'zkLLM'], ['zkLLM', 'zkGPT'],
    ['zkGPT', 'zkComposer'], ['zkGPT', 'zkInf'], ['zkLLM', 'VeriLoRA'], ['VeriLoRA', 'zkLLMPoT'],
    ['Nova', 'Kaizen'], ['Nova', 'ZKTorch'], ['Lasso-Jolt', 'Jolt-Atlas'], ['Jolt-Atlas', 'zkARc'],
    ['opML', 'Verde'], ['opML', 'opp-ai'], ['Verde', 'OVIG'], ['TOPLOC', 'INTELLECT-2'],
    ['TOPLOC', 'VeriLLM'], ['Slalom', 'ShadowNet'], ['Slalom', 'OpenPCC'], ['OpenPCC', 'Serialized-Bridge'],
    ['Proof-of-Learning', 'PoL-Broken'], ['PoL-Broken', 'Incentive-PoL'],
    ['Compute-Governance', 'HEM-Responsible-AI'], ['HEM-Responsible-AI', 'FlexHEG'],
    ['FlexHEG', 'Hardware-Governance-Taxonomy'], ['FlexHEG', 'Power-Draw-Limits'],
    ['Defeating-Nondeterminism', 'LLM-42'], ['Defeating-Nondeterminism', 'Detent'],
    ['Model-Equality-Testing', 'Shadow-APIs'], ['Model-Equality-Testing', 'API-TAIL']
  ];

  function initCVNetworkCanvas(canvas, options = {}) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const motionBtn = options.motionBtn || document.getElementById('motion');
    const perturbBtn = options.perturbBtn || document.getElementById('visual-perturb');
    const readoutEl = options.readoutEl || document.getElementById('visual-readout');
    const modeButtons = options.modeButtons || document.querySelectorAll('[data-visual-mode]');
    const onOpenNote = typeof options.onOpenNote === 'function' ? options.onOpenNote : null;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let mode = 'protocol-surface';
    let width = 0;
    let height = 0;
    let paused = reduced.matches;
    let hoverPx = null;

    function colors() {
      const light = document.documentElement.dataset.theme === 'light';
      return light
        ? {
            ink: '#141c26', secondary: '#425063', muted: '#6c788a',
            grid: 'rgba(20, 28, 38, 0.10)', gridStrong: 'rgba(20, 28, 38, 0.22)',
            teal: '#0b7a73', tealFill: 'rgba(11, 122, 115, 0.16)',
            amber: '#c84e12', amberFill: 'rgba(200, 78, 18, 0.16)',
            steel: '#226699', panelBg: 'rgba(255, 255, 255, 0.90)'
          }
        : {
            ink: '#edf2f7', secondary: '#9fb0c4', muted: '#6c7c91',
            grid: 'rgba(215, 228, 242, 0.085)', gridStrong: 'rgba(215, 228, 242, 0.20)',
            teal: '#1adbc9', tealFill: 'rgba(26, 219, 201, 0.16)',
            amber: '#f68832', amberFill: 'rgba(246, 136, 50, 0.16)',
            steel: '#56a8f5', panelBg: 'rgba(11, 15, 22, 0.90)'
          };
    }

    // Mode 1: 3D Pareto Verification Manifold
    let workloadIdx = 0;
    let azimuth = -0.62;
    let elevation = 0.44;
    let phase = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    function project(nx, ny, nz) {
      const ca = Math.cos(azimuth);
      const sa = Math.sin(azimuth);
      const ce = Math.cos(elevation);
      const se = Math.sin(elevation);
      const x1 = nx * ca - nz * sa;
      const z1 = nx * sa + nz * ca;
      const y2 = ny * ce - z1 * se;
      const z2 = ny * se + z1 * ce + 3.4;
      const s = Math.min(width, height) * 0.72 / z2;
      return { x: width * 0.5 + x1 * s, y: height * 0.56 - y2 * s, s };
    }

    function drawProtocolSurface(c) {
      const wl = WORKLOADS[workloadIdx];
      // Wireframe Pareto frontier mesh: assurance vs overhead & scale
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 0.9;
      for (let i = 0; i <= 8; i++) {
        ctx.beginPath();
        for (let j = 0; j <= 8; j++) {
          const u = i / 8;
          const v = j / 8;
          const y = 0.15 + 0.78 * Math.pow(u, 0.42) * (0.65 + 0.35 * (1 - v));
          const p = project((u - 0.5) * 1.9, (y - 0.45) * 1.15, (v - 0.5) * 1.55);
          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      for (let j = 0; j <= 8; j++) {
        ctx.beginPath();
        for (let i = 0; i <= 8; i++) {
          const u = i / 8;
          const v = j / 8;
          const y = 0.15 + 0.78 * Math.pow(u, 0.42) * (0.65 + 0.35 * (1 - v));
          const p = project((u - 0.5) * 1.9, (y - 0.45) * 1.15, (v - 0.5) * 1.55);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      // Axes
      const o = project(-0.95, -0.5, -0.78);
      const axX = project(0.98, -0.5, -0.78);
      const axY = project(-0.95, 0.65, -0.78);
      const axZ = project(-0.95, -0.5, 0.80);
      ctx.strokeStyle = c.gridStrong;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(o.x, o.y); ctx.lineTo(axX.x, axX.y);
      ctx.moveTo(o.x, o.y); ctx.lineTo(axY.x, axY.y);
      ctx.moveTo(o.x, o.y); ctx.lineTo(axZ.x, axZ.y);
      ctx.stroke();

      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = c.secondary;
      ctx.fillText('Log Overhead →', axX.x - 42, axX.y + 14);
      ctx.fillText('↑ Assurance', axY.x - 32, axY.y - 8);
      ctx.fillText('Scale / Deployability →', axZ.x - 48, axZ.y + 14);

      // Plot regimes with gentle vertical pin drops
      wl.regimes.forEach((rg, idx) => {
        const pulse = 1 + 0.14 * Math.sin(phase * 2.1 + idx * 0.9);
        const nx = (rg.ovh - 0.5) * 1.9;
        const ny = (rg.ass - 0.45) * 1.15;
        const nz = (rg.scale - 0.5) * 1.55;
        const pt = project(nx, ny, nz);
        const base = project(nx, -0.5, nz);
        const col = rg.kind === 'amber' ? c.amber : rg.kind === 'steel' ? c.steel : c.teal;

        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.moveTo(base.x, base.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4.8 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = c.ink;
        ctx.fillText(rg.label, pt.x + 8, pt.y + 3);
      });

      if (readoutEl) {
        readoutEl.textContent = `Workload: ${wl.name} (${wl.regimes.length} verification regimes) · Drag to orbit`;
      }
    }

    // Mode 2: Live opML/Verde 10-round Bisection Dispute + Freivalds Random Check
    const TRACE_N = 1024;
    let faultIdx = 683;
    let bisStep = 0;
    let bisTimer = 0;
    let freivSeed = 1;

    function resetDispute() {
      faultIdx = 64 + Math.floor(Math.random() * (TRACE_N - 128));
      bisStep = 0;
      bisTimer = 0;
      freivSeed = (freivSeed + 1) % 997;
    }

    function computeBisectionInterval(steps) {
      let lo = 0;
      let hi = TRACE_N - 1;
      for (let s = 0; s < steps && lo < hi; s++) {
        const mid = Math.floor((lo + hi) / 2);
        if (faultIdx <= mid) hi = mid;
        else lo = mid;
      }
      return [lo, hi];
    }

    function drawBisectionGame(c) {
      const padX = 48;
      const barW = Math.max(160, width - padX * 2);
      const topY = height * 0.24;
      const barH = 44;

      const [lo, hi] = computeBisectionInterval(bisStep);
      const mid = Math.floor((lo + hi) / 2);

      // Title line
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = c.secondary;
      ctx.fillText(`OPML / VERDE TRACE (T = ${TRACE_N} OPS) · ROUND ${bisStep}/10 · ACTIVE RANGE [${lo}, ${hi}]`, padX, topY - 18);

      // Full trace background
      ctx.fillStyle = c.grid;
      ctx.fillRect(padX, topY, barW, barH);
      ctx.strokeStyle = c.gridStrong;
      ctx.strokeRect(padX, topY, barW, barH);

      // Active suspect interval
      const xLo = padX + (lo / (TRACE_N - 1)) * barW;
      const xHi = padX + (hi / (TRACE_N - 1)) * barW;
      ctx.fillStyle = c.tealFill;
      ctx.fillRect(xLo, topY, Math.max(4, xHi - xLo), barH);
      ctx.strokeStyle = c.teal;
      ctx.lineWidth = 2;
      ctx.strokeRect(xLo, topY, Math.max(4, xHi - xLo), barH);

      // Midpoint marker
      const xMid = padX + (mid / (TRACE_N - 1)) * barW;
      ctx.strokeStyle = c.steel;
      ctx.beginPath();
      ctx.moveTo(xMid, topY - 8);
      ctx.lineTo(xMid, topY + barH + 8);
      ctx.stroke();

      // Injected fault spike
      const xFault = padX + (faultIdx / (TRACE_N - 1)) * barW;
      ctx.strokeStyle = c.amber;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(xFault, topY - 10);
      ctx.lineTo(xFault, topY + barH + 10);
      ctx.stroke();
      ctx.fillStyle = c.amber;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(`Fault op #${faultIdx}`, Math.min(padX + barW - 86, Math.max(padX, xFault - 34)), topY + barH + 26);

      // Round history tree bars
      const histTop = topY + barH + 46;
      const rowH = Math.max(8, Math.min(13, (height * 0.42) / 11));
      for (let r = 0; r <= Math.min(bisStep, 10); r++) {
        const [rl, rh] = computeBisectionInterval(r);
        const y = histTop + r * (rowH + 3);
        const rx1 = padX + (rl / (TRACE_N - 1)) * barW;
        const rx2 = padX + (rh / (TRACE_N - 1)) * barW;
        ctx.fillStyle = r === bisStep ? c.teal : c.gridStrong;
        ctx.fillRect(rx1, y, Math.max(3, rx2 - rx1), rowH);
      }

      // Freivalds badge bottom-right
      const k = Math.min(40, bisStep * 4 + 4);
      const bx = width - padX - 245;
      const by = height - 56;
      ctx.fillStyle = c.panelBg;
      ctx.fillRect(bx, by, 245, 38);
      ctx.strokeStyle = c.gridStrong;
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, 245, 38);
      ctx.fillStyle = c.teal;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(`Freivalds k=${k} · error ≤ 2⁻${k}`, bx + 12, by + 23);

      if (readoutEl) {
        readoutEl.textContent = bisStep >= 10
          ? `Dispute resolved in 10 rounds → single op #${faultIdx} arbitrated on-chain`
          : `Bisecting trace: round ${bisStep}/10 · ${hi - lo + 1} candidate ops remaining`;
      }
    }

    // Mode 3: Empirical Corpus Graph (2016–2026)
    let corpusNodes = [];
    let corpusLinks = [];
    let corpusBuilt = false;
    let hoveredNode = null;

    function buildCorpusGraph() {
      const cat = window.CV_CATALOG || [];
      const wanted = new Set(CORPUS_EDGES.flat());
      const byId = new Map();
      cat.forEach(item => {
        if (wanted.has(item.id) || ['Freivalds', 'GKR', 'Groth16', 'zkSTARK', 'zkLLM', 'zkInf', 'Detent', 'API-TAIL', 'TOPLOC', 'FlexHEG'].includes(item.id)) {
          byId.set(item.id, item);
        }
      });

      const nodes = [];
      const laneCounts = new Array(CORPUS_LANES.length).fill(0);
      byId.forEach(item => {
        let lane = CORPUS_LANES.findIndex(l => l.domains.includes(item.domain));
        if (lane < 0) lane = 5;
        const yr = Math.max(2016, Math.min(2026, Number(item.year) || 2024));
        const xFrac = 0.08 + ((yr - 2016) / 10) * 0.84;
        const jitter = ((laneCounts[lane] % 3) - 1) * 0.032;
        laneCounts[lane]++;
        nodes.push({
          id: item.id,
          item,
          lane,
          yr,
          xFrac,
          yFrac: 0.14 + (lane / (CORPUS_LANES.length - 1)) * 0.72 + jitter
        });
      });

      const nodeMap = new Map(nodes.map(n => [n.id, n]));
      const links = CORPUS_EDGES
        .filter(([a, b]) => nodeMap.has(a) && nodeMap.has(b))
        .map(([a, b]) => [nodeMap.get(a), nodeMap.get(b)]);

      corpusNodes = nodes;
      corpusLinks = links;
      corpusBuilt = true;
    }

    function drawCorpusGraph(c) {
      if (!corpusBuilt) buildCorpusGraph();
      // Lane hairlines & labels
      ctx.font = '10px "JetBrains Mono", monospace';
      CORPUS_LANES.forEach((lane, idx) => {
        const y = (0.14 + (idx / (CORPUS_LANES.length - 1)) * 0.72) * height;
        ctx.strokeStyle = c.grid;
        ctx.beginPath();
        ctx.moveTo(118, y);
        ctx.lineTo(width - 24, y);
        ctx.stroke();
        ctx.fillStyle = c.muted;
        ctx.fillText(lane.label, 14, y + 3);
      });

      // Year ticks
      [2016, 2018, 2020, 2022, 2024, 2026].forEach(yr => {
        const x = (0.08 + ((yr - 2016) / 10) * 0.84) * width;
        ctx.fillStyle = c.muted;
        ctx.fillText(String(yr), x - 14, height - 12);
      });

      const px = n => Math.max(126, n.xFrac * width);
      const py = n => n.yFrac * height;

      // Edges
      ctx.strokeStyle = c.gridStrong;
      ctx.lineWidth = 1.0;
      corpusLinks.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(px(a), py(a));
        const mx = (px(a) + px(b)) * 0.5;
        ctx.quadraticCurveTo(mx, py(a), px(b), py(b));
        ctx.stroke();
      });

      // Nodes & hover detection
      hoveredNode = null;
      corpusNodes.forEach(n => {
        const x = px(n);
        const y = py(n);
        if (hoverPx && Math.hypot(hoverPx.x - x, hoverPx.y - y) < 14) {
          hoveredNode = n;
        }
      });

      corpusNodes.forEach(n => {
        const x = px(n);
        const y = py(n);
        const isHov = hoveredNode === n;
        const is2026 = n.yr >= 2026;
        ctx.fillStyle = isHov ? c.ink : is2026 ? c.amber : c.teal;
        ctx.beginPath();
        ctx.arc(x, y, isHov ? 6.2 : is2026 ? 4.4 : 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = isHov ? '700 10.5px "JetBrains Mono", monospace' : '500 9px "JetBrains Mono", monospace';
        ctx.fillStyle = isHov ? c.ink : c.secondary;
        const alignRight = x > width - 92;
        ctx.textAlign = alignRight ? 'right' : 'left';
        ctx.fillText(
          n.id.replace('Hardware-Governance-Taxonomy', 'HW-Gov-Tax').replace('Defeating-Nondeterminism', 'Batch-Inv'),
          alignRight ? x - 7 : x + 7,
          y + 3
        );
      });
      ctx.textAlign = 'left';

      if (readoutEl) {
        readoutEl.textContent = hoveredNode
          ? `${hoveredNode.id} (${hoveredNode.yr}) — Click node to open research note`
          : `${corpusNodes.length} landmark verification notes (2016–2026 · ${corpusLinks.length} lineage couplings) · Click any node`;
      }
    }

    function syncButtons() {
      modeButtons.forEach(btn => {
        btn.setAttribute('aria-selected', String(btn.dataset.visualMode === mode));
      });
      if (perturbBtn) {
        perturbBtn.textContent =
          mode === 'protocol-surface'
            ? '↻ Cycle Workload'
            : mode === 'bisection-game'
              ? '↻ Inject Fault'
              : '↻ Random Note';
      }
      if (motionBtn) {
        motionBtn.setAttribute('aria-pressed', String(paused));
        motionBtn.textContent = paused ? '▶ Play' : 'Ⅱ Pause';
      }
    }

    function draw() {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const c = colors();
      if (mode === 'protocol-surface') drawProtocolSurface(c);
      else if (mode === 'bisection-game') drawBisectionGame(c);
      else drawCorpusGraph(c);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(280, rect.width || 680);
      height = Math.max(260, rect.height || 380);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    canvas.addEventListener('pointerdown', e => {
      if (mode === 'protocol-surface') {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    });
    window.addEventListener('pointermove', e => {
      const rect = canvas.getBoundingClientRect();
      hoverPx = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      if (dragging && mode === 'protocol-surface') {
        azimuth += (e.clientX - lastX) * 0.008;
        elevation = Math.max(-0.2, Math.min(1.1, elevation + (e.clientY - lastY) * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
        draw();
      } else if (mode === 'corpus') {
        draw();
      }
    });
    window.addEventListener('pointerup', () => { dragging = false; });
    canvas.addEventListener('click', () => {
      if (mode === 'corpus' && hoveredNode && onOpenNote) {
        onOpenNote(hoveredNode.item);
      }
    });

    modeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.visualMode || 'protocol-surface';
        if (mode === 'corpus') corpusBuilt = false;
        syncButtons();
        draw();
      });
    });

    if (perturbBtn) {
      perturbBtn.addEventListener('click', () => {
        if (mode === 'protocol-surface') {
          workloadIdx = (workloadIdx + 1) % WORKLOADS.length;
        } else if (mode === 'bisection-game') {
          resetDispute();
        } else if (mode === 'corpus' && onOpenNote) {
          buildCorpusGraph();
          if (corpusNodes.length) {
            onOpenNote(corpusNodes[Math.floor(Math.random() * corpusNodes.length)].item);
          }
        }
        draw();
      });
    }

    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        paused = !paused;
        syncButtons();
        draw();
      });
    }

    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min(now - lastTime, 60);
      lastTime = now;
      if (!paused && !document.hidden) {
        if (mode === 'protocol-surface') {
          phase += dt * 0.0012;
          if (!dragging) azimuth += dt * 0.00018;
          draw();
        } else if (mode === 'bisection-game') {
          bisTimer += dt;
          if (bisTimer > 820) {
            bisTimer = 0;
            bisStep = bisStep >= 10 ? 0 : bisStep + 1;
            if (bisStep === 0) resetDispute();
            draw();
          }
        }
      }
      requestAnimationFrame(tick);
    }

    new ResizeObserver(resize).observe(canvas);
    syncButtons();
    resize();
    requestAnimationFrame(tick);

    const api = {
      redraw: draw,
      invalidateCorpus() {
        corpusBuilt = false;
        if (mode === 'corpus') draw();
      },
      setMode(nextMode) {
        mode = nextMode;
        if (mode === 'corpus') corpusBuilt = false;
        syncButtons();
        draw();
      }
    };
    window.CVNetworkCanvas = api;
    return api;
  }

  window.initCVNetworkCanvas = initCVNetworkCanvas;
})();
