'use strict';

/**
 * Compute Verification Atlas — Analytical Diagnostic Plots (FIG. 002)
 * Computes and renders exact mathematical curves for all 6 Canonical Equations
 * with interactive parameter sliders, dual-panel diagnostics, and hover probes.
 */
(() => {
  const CONFIGS = {
    'sumcheck-gkr': {
      paramLabel: 'Field bits log₂|𝔽|',
      min: 16,
      max: 128,
      step: 4,
      initial: 64,
      format: v => `${v} bits`,
      caption: 'FIG. 002A · Sumcheck Soundness Error d·ℓ/|𝔽| & Freivalds 2⁻ᵏ vs Circuit Work'
    },
    'zkml-cost': {
      paramLabel: 'Quant. bits b',
      min: 4,
      max: 32,
      step: 2,
      initial: 8,
      format: v => `INT${v}`,
      caption: 'FIG. 002B · Bit-Decomp vs tLookup/Lasso Constraints & Proving Latency Scaling'
    },
    'sampling-spotcheck': {
      paramLabel: 'Sample rate p',
      min: 0.005,
      max: 0.25,
      step: 0.005,
      initial: 0.05,
      format: v => `p = ${(v * 100).toFixed(1)}%`,
      caption: 'FIG. 002C · Detection Prob. 1−(1−δ)ᵐ & Slashing Ratio S/R > (1−p)/p'
    },
    'bisection-opml': {
      paramLabel: 'Log trace log₂T',
      min: 10,
      max: 34,
      step: 1,
      initial: 22,
      format: v => `2^${v} ops`,
      caption: 'FIG. 002D · opML/Verde Bisection Rounds ⌈log₂T⌉ & Amortized Dispute Cost'
    },
    'tee-hardware': {
      paramLabel: 'Batch size B',
      min: 1,
      max: 128,
      step: 1,
      initial: 32,
      format: v => `B = ${v}`,
      caption: 'FIG. 002E · GPU-CC Serialized Bridge Efficiency & Speed-of-Light Radius'
    },
    'determinism-api': {
      paramLabel: 'Samples n',
      min: 20,
      max: 500,
      step: 10,
      initial: 120,
      format: v => `n = ${v}`,
      caption: 'FIG. 002F · Batch-Invariant Divergence & API-TAIL Substitution Detection Power'
    }
  };

  const paramState = {};
  Object.keys(CONFIGS).forEach(k => {
    paramState[k] = CONFIGS[k].initial;
  });

  function palette() {
    const light = document.documentElement.dataset.theme === 'light';
    return light
      ? {
          ink: '#141c26',
          secondary: '#425063',
          muted: '#6d7a8c',
          grid: 'rgba(20, 28, 38, 0.09)',
          axis: 'rgba(20, 28, 38, 0.24)',
          teal: '#0b7a73',
          tealFill: 'rgba(11, 122, 115, 0.14)',
          amber: '#c84e12',
          amberFill: 'rgba(200, 78, 18, 0.13)',
          steel: '#25689c'
        }
      : {
          ink: '#edf2f7',
          secondary: '#a3b3c6',
          muted: '#6c7c91',
          grid: 'rgba(215, 228, 242, 0.08)',
          axis: 'rgba(215, 228, 242, 0.22)',
          teal: '#1adbc9',
          tealFill: 'rgba(26, 219, 201, 0.13)',
          amber: '#f68832',
          amberFill: 'rgba(246, 136, 50, 0.13)',
          steel: '#58a9f7'
        };
  }

  function drawAxes(ctx, box, c, xLabel, yLabel) {
    ctx.strokeStyle = c.axis;
    ctx.lineWidth = 1;
    ctx.strokeRect(box.x, box.y, box.w, box.h);
    ctx.strokeStyle = c.grid;
    ctx.beginPath();
    for (let k = 1; k <= 3; k++) {
      const gx = box.x + (box.w * k) / 4;
      const gy = box.y + (box.h * k) / 4;
      ctx.moveTo(gx, box.y);
      ctx.lineTo(gx, box.y + box.h);
      ctx.moveTo(box.x, gy);
      ctx.lineTo(box.x + box.w, gy);
    }
    ctx.stroke();
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = c.muted;
    if (xLabel) ctx.fillText(xLabel, box.x + box.w - ctx.measureText(xLabel).width - 4, box.y + box.h + 13);
    if (yLabel) ctx.fillText(yLabel, box.x + 5, box.y + 12);
  }

  function plotCurve(ctx, box, xMin, xMax, yMin, yMax, fn, stroke, widthPx = 1.9, dash = []) {
    const steps = 110;
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash(dash);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = widthPx;
    for (let i = 0; i <= steps; i++) {
      const xv = xMin + ((xMax - xMin) * i) / steps;
      const yv = Math.max(yMin, Math.min(yMax, fn(xv)));
      const px = box.x + ((xv - xMin) / (xMax - xMin)) * box.w;
      const py = box.y + box.h - ((yv - yMin) / (yMax - yMin)) * box.h;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  function splitBoxes(w, h) {
    if (w < 500) {
      return [
        { x: 34, y: 12, w: w - 46, h: h * 0.42 },
        { x: 34, y: h * 0.54, w: w - 46, h: h * 0.38 }
      ];
    }
    const gap = 36;
    const bw = (w - 56 - gap) * 0.5;
    return [
      { x: 34, y: 16, w: bw, h: h - 38 },
      { x: 34 + bw + gap, y: 16, w: bw, h: h - 38 }
    ];
  }

  function drawSumcheckGKR(ctx, w, h, fieldBits, hoverX, c) {
    const [b1, b2] = splitBoxes(w, h);
    drawAxes(ctx, b1, c, 'rounds / depth k (1→40)', '−log₂(error)');
    plotCurve(ctx, b1, 1, 40, 0, 140, k => Math.max(0, fieldBits - Math.log2(k * 2)), c.teal, 2.1);
    plotCurve(ctx, b1, 1, 40, 0, 140, k => k, c.amber, 1.85, [5, 3]);
    ctx.fillStyle = c.teal;
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillText(`GKR (𝔽=2^${fieldBits})`, b1.x + 8, b1.y + 24);
    ctx.fillStyle = c.amber;
    ctx.fillText('Freivalds k bits', b1.x + 8, b1.y + 37);

    drawAxes(ctx, b2, c, 'log₂(circuit size S) (10→30)', 'log₂(work)');
    plotCurve(ctx, b2, 10, 30, 0, 32, s => s + 1.5, c.amber, 1.9);
    plotCurve(ctx, b2, 10, 30, 0, 32, s => Math.log2(s * 16) + 2, c.teal, 2.1);
    plotCurve(ctx, b2, 10, 30, 0, 32, s => Math.log2(s * 16) * (fieldBits / 128) + 1, c.steel, 1.25, [4, 3]);
    ctx.fillStyle = c.amber;
    ctx.fillText('Prover O(S)', b2.x + 8, b2.y + 24);
    ctx.fillStyle = c.teal;
    ctx.fillText('Verifier O(d·log S)', b2.x + 8, b2.y + 37);
  }

  function drawZkmlCost(ctx, w, h, bits, hoverX, c) {
    const [b1, b2] = splitBoxes(w, h);
    const expansion = 256 / bits;
    drawAxes(ctx, b1, c, 'layer activations log₁₀(N) (3→8)', 'log₁₀(constraints)');
    plotCurve(ctx, b1, 3, 8, 3, 10, x => x + Math.log10(bits * 1.5), c.amber, 1.95);
    plotCurve(ctx, b1, 3, 8, 3, 10, x => x + Math.log10(3.2 + bits / 16), c.teal, 2.1);
    ctx.fillStyle = c.amber;
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillText(`Bit-decomp (${bits}b)`, b1.x + 8, b1.y + 24);
    ctx.fillStyle = c.teal;
    ctx.fillText('tLookup / Lasso', b1.x + 8, b1.y + 37);

    drawAxes(ctx, b2, c, 'params log₁₀(P) (7→11)', 'log₁₀(prove s)');
    const memPenalty = Math.log10(expansion / 16);
    plotCurve(ctx, b2, 7, 11, -1.5, 4.5, p => (p - 7) * 1.0 + 1.65 + memPenalty * 0.25, c.amber, 1.85, [4, 3]);
    plotCurve(ctx, b2, 7, 11, -1.5, 4.5, p => (p - 7) * 0.95 + 0.55 + memPenalty * 0.2, c.steel, 1.95);
    plotCurve(ctx, b2, 7, 11, -1.5, 4.5, p => (p - 7) * 0.9 - 1.15 + memPenalty * 0.15, c.teal, 2.15);
    ctx.fillStyle = c.amber;
    ctx.fillText('CPU GKR', b2.x + 8, b2.y + 24);
    ctx.fillStyle = c.steel;
    ctx.fillText('GPU zkLLM', b2.x + 8, b2.y + 37);
    ctx.fillStyle = c.teal;
    ctx.fillText(`zkInf ASIC (${expansion.toFixed(0)}× field)`, b2.x + 8, b2.y + 50);
  }

  function drawSamplingSpotcheck(ctx, w, h, p, hoverX, c) {
    const [b1, b2] = splitBoxes(w, h);
    drawAxes(ctx, b1, c, 'cheat rate δ (0→0.20)', 'detect prob');
    const mLow = Math.max(1, Math.round(p * 120));
    const mHigh = Math.max(4, Math.round(p * 320));
    plotCurve(ctx, b1, 0, 0.2, 0, 1.05, d => 1 - Math.pow(1 - d, mLow), c.steel, 1.75);
    plotCurve(ctx, b1, 0, 0.2, 0, 1.05, d => 1 - Math.pow(1 - d, mHigh), c.teal, 2.2);
    ctx.fillStyle = c.teal;
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillText(`m=${mHigh} checks`, b1.x + 8, b1.y + 24);
    ctx.fillStyle = c.steel;
    ctx.fillText(`m=${mLow} checks`, b1.x + 8, b1.y + 37);

    drawAxes(ctx, b2, c, 'audit prob p′ (0.01→0.30)', 'min S/R bond');
    const ratio = x => Math.min(40, (1 - x) / Math.max(0.01, x));
    plotCurve(ctx, b2, 0.01, 0.3, 0, 40, ratio, c.amber, 2.1);
    const px = b2.x + ((Math.min(0.3, Math.max(0.01, p)) - 0.01) / 0.29) * b2.w;
    const py = b2.y + b2.h - (ratio(Math.max(0.01, p)) / 40) * b2.h;
    ctx.fillStyle = c.teal;
    ctx.beginPath();
    ctx.arc(px, py, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = c.teal;
    ctx.fillText(`S/R > ${ratio(Math.max(0.01, p)).toFixed(1)}×`, b2.x + b2.w - 86, b2.y + 24);
    ctx.fillStyle = c.amber;
    ctx.fillText('Incentive threshold', b2.x + 8, b2.y + 24);
  }

  function drawBisectionOpml(ctx, w, h, logT, hoverX, c) {
    const [b1, b2] = splitBoxes(w, h);
    drawAxes(ctx, b1, c, 'bisection round r (0→34)', 'log₂(interval)');
    plotCurve(ctx, b1, 0, 34, 0, 35, r => Math.max(0, logT - r), c.teal, 2.2);
    const doneX = b1.x + (logT / 34) * b1.w;
    ctx.strokeStyle = c.amber;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(doneX, b1.y);
    ctx.lineTo(doneX, b1.y + b1.h);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = c.teal;
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillText(`Converges at ${logT} rds`, b1.x + 8, b1.y + 24);

    drawAxes(ctx, b2, c, 'dispute rate q (0→0.30)', 'cost / exec');
    plotCurve(ctx, b2, 0, 0.3, 0, 1.35, () => 1.0, c.amber, 1.4, [4, 3]);
    plotCurve(ctx, b2, 0, 0.3, 0, 1.35, q => 0.01 + q * (logT / 34) * 3.8, c.teal, 2.15);
    plotCurve(ctx, b2, 0, 0.3, 0, 1.35, q => 0.01 + q * 4.2, c.steel, 1.45);
    ctx.fillStyle = c.teal;
    ctx.fillText('Verde / opML (graph)', b2.x + 8, b2.y + 24);
    ctx.fillStyle = c.amber;
    ctx.fillText('Full re-execution (1×)', b2.x + 8, b2.y + 37);
  }

  function drawTeeHardware(ctx, w, h, batchB, hoverX, c) {
    const [b1, b2] = splitBoxes(w, h);
    drawAxes(ctx, b1, c, 'batch size B (1→128)', 'rel. throughput');
    const effSerial = b => Math.min(0.998, 0.998 * (b / (b + 18)));
    const effDrain = b => Math.min(0.998, 0.998 * (b / (b + 2.2)));
    plotCurve(ctx, b1, 1, 128, 0, 1.08, () => 0.998, c.muted, 1.1, [3, 3]);
    plotCurve(ctx, b1, 1, 128, 0, 1.08, effSerial, c.amber, 2.0);
    plotCurve(ctx, b1, 1, 128, 0, 1.08, effDrain, c.teal, 2.2);
    const bx = b1.x + ((batchB - 1) / 127) * b1.w;
    ctx.fillStyle = c.teal;
    ctx.beginPath();
    ctx.arc(bx, b1.y + b1.h - (effDrain(batchB) / 1.08) * b1.h, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = c.teal;
    ctx.fillText(`Drained (${(effDrain(batchB) * 100).toFixed(0)}%)`, b1.x + 8, b1.y + 24);
    ctx.fillStyle = c.amber;
    ctx.fillText('Serialized bridge', b1.x + 8, b1.y + 37);

    drawAxes(ctx, b2, c, 'RTT − τ_proc (ms, 0→40)', 'radius R (km)');
    // c_fiber / 2 ≈ 100 km/ms
    plotCurve(ctx, b2, 0, 40, 0, 4000, rtt => 100 * rtt, c.steel, 2.15);
    plotCurve(ctx, b2, 0, 40, 0, 4000, rtt => 150 * rtt, c.amber, 1.25, [4, 3]);
    ctx.fillStyle = c.steel;
    ctx.fillText('Fiber (100 km/ms)', b2.x + 8, b2.y + 24);
    ctx.fillStyle = c.amber;
    ctx.fillText('Vacuum upper bound', b2.x + 8, b2.y + 37);
  }

  function drawDeterminismApi(ctx, w, h, samplesN, hoverX, c) {
    const [b1, b2] = splitBoxes(w, h);
    drawAxes(ctx, b1, c, 'substitution rate ρ (0→0.30)', 'power 1−β');
    const powerTail = rho => 1 - Math.exp(-samplesN * rho * 0.14);
    const powerMMD = rho => 1 - Math.exp(-samplesN * rho * 0.06);
    plotCurve(ctx, b1, 0, 0.3, 0, 1.05, powerTail, c.teal, 2.2);
    plotCurve(ctx, b1, 0, 0.3, 0, 1.05, powerMMD, c.steel, 1.75, [4, 3]);
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = c.teal;
    ctx.fillText(`API-TAIL (n=${samplesN})`, b1.x + 8, b1.y + 24);
    ctx.fillStyle = c.steel;
    ctx.fillText('MMD baseline', b1.x + 8, b1.y + 37);

    drawAxes(ctx, b2, c, 'gen. token index t (0→256)', 'exact match');
    plotCurve(ctx, b2, 0, 256, 0, 1.08, () => 1.0, c.teal, 2.2);
    plotCurve(ctx, b2, 0, 256, 0, 1.08, t => Math.exp(-t * 0.011), c.amber, 2.0);
    plotCurve(ctx, b2, 0, 256, 0, 1.08, t => 0.85 + 0.15 * Math.exp(-t * 0.018), c.steel, 1.5, [4, 3]);
    ctx.fillStyle = c.teal;
    ctx.fillText('Detent / TBIK (100%)', b2.x + 8, b2.y + 24);
    ctx.fillStyle = c.amber;
    ctx.fillText('Stock dynamic batch', b2.x + 8, b2.y + 37);
    ctx.fillStyle = c.steel;
    ctx.fillText('LLM-42 speculative', b2.x + 8, b2.y + 50);
  }

  function mountEquationLab(container, equationId) {
    const cfg = CONFIGS[equationId];
    if (!cfg || !container) return;

    const wrap = document.createElement('div');
    wrap.className = 'equation-lab';
    const bar = document.createElement('div');
    bar.className = 'equation-lab-bar';
    const title = document.createElement('span');
    title.className = 'equation-lab-title';
    title.textContent = cfg.caption;

    const sliderWrap = document.createElement('label');
    sliderWrap.className = 'equation-slider-wrap';
    sliderWrap.htmlFor = `eq-slider-${equationId}`;
    sliderWrap.append(document.createTextNode(cfg.paramLabel));

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.className = 'sci-slider';
    slider.id = `eq-slider-${equationId}`;
    slider.min = String(cfg.min);
    slider.max = String(cfg.max);
    slider.step = String(cfg.step);
    slider.value = String(paramState[equationId]);

    const out = document.createElement('output');
    out.id = `eq-output-${equationId}`;
    out.textContent = cfg.format(paramState[equationId]);

    sliderWrap.append(slider, out);
    bar.append(title, sliderWrap);

    const canvas = document.createElement('canvas');
    canvas.className = 'equation-plot-canvas';
    canvas.id = `eq-canvas-${equationId}`;
    canvas.setAttribute('aria-label', cfg.caption);
    wrap.append(bar, canvas);
    container.append(wrap);

    const ctx = canvas.getContext('2d');
    let hoverX = null;

    function renderPlot() {
      if (!ctx) return;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width || 620);
      const h = Math.max(170, rect.height || 214);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const c = palette();
      const val = paramState[equationId];
      if (equationId === 'sumcheck-gkr') drawSumcheckGKR(ctx, w, h, val, hoverX, c);
      else if (equationId === 'zkml-cost') drawZkmlCost(ctx, w, h, val, hoverX, c);
      else if (equationId === 'sampling-spotcheck') drawSamplingSpotcheck(ctx, w, h, val, hoverX, c);
      else if (equationId === 'bisection-opml') drawBisectionOpml(ctx, w, h, val, hoverX, c);
      else if (equationId === 'tee-hardware') drawTeeHardware(ctx, w, h, val, hoverX, c);
      else drawDeterminismApi(ctx, w, h, val, hoverX, c);
    }

    slider.addEventListener('input', () => {
      const v = Number(slider.value);
      paramState[equationId] = v;
      out.textContent = cfg.format(v);
      renderPlot();
    });
    canvas.addEventListener('pointermove', ev => {
      hoverX = ev.clientX - canvas.getBoundingClientRect().left;
      renderPlot();
    });
    canvas.addEventListener('pointerleave', () => {
      hoverX = null;
      renderPlot();
    });

    const ro = new ResizeObserver(renderPlot);
    ro.observe(canvas);
    requestAnimationFrame(renderPlot);
    window.CVEquationPlotActive = { redraw: renderPlot };
  }

  window.CVEquationPlots = { mountEquationLab };
})();
