# Compute Verification Atlas — Architecture & Developer Guide

Compute Verification Atlas is a static, zero-build, real-time updating scientific field guide for the complete landscape of AI compute verification (`1977–2026`). Adapted directly from [awesome-deep-rl](https://github.com/tigerneil/awesome-deep-rl), it combines a 3-mode interactive numerical verification lab (`Pareto Surface`, `Bisection & Sumcheck`, and `Empirical 2016–2026 Lineage Graph`), an interactive **12-Domain Landscape & Guided Curricula Explorer**, a **Real-Time Research Radar** with continuous 5-minute online preprint synchronization, an interactive **Canonical Equations & Analytical Operator Plots** lab, KaTeX `0.16.11` mathematical typesetting, an instant `⌘K` Command Palette, BibTeX/Markdown export, and shareable deep-linking.

Run locally from the repository root:

```sh
python3 -B scripts/update-live-feed.py
python3 -B scripts/build-catalog.py
python3 -m http.server 8000
```

Open `http://localhost:8000`. No package installation or bundler is required. Re-run `scripts/build-catalog.py` after editing any Markdown research note or `README.md`. Deploy the repository directly as static files (`index.html`, `images/`, and `assets/`).

## Modular Frontend Architecture

* `index.html` — Semantic single-page scientific layout with early theme hydration, KaTeX `0.16.11` hooks, accessible `<dialog closedby="any">` modals (with fallback), front-page **Interactive 3D Compute Verification Dynamics** hero (`#dynamics-3d`), Real-Time Research Radar stream (`#frontier-section`), 12-Domain Landscape & Guided Curricula (`#landscape`), Canonical Equations & Numerical Verification Lab (`#equations-section`), searchable Library (`#library`), Research Labs & Teams directory (`#labs`), Scientific Reader (`#reader`), and `⌘K` Command Palette (`#cmd-palette`).
* `assets/style.css` — Modular Vanilla CSS design system defining **Obsidian Telemetry** (`:root`, default dark mode) and **Alabaster Instrument** (`[data-theme="light"]`), tactile SVG fractal-noise micro-grain, responsive breakpoints, and mathematical display containers.
* `assets/landscape-data.js` — Defines `window.CV_LANDSCAPE`: the **12 Canonical AI Compute Verification Domains** (`01 · Interactive Proofs` through `12 · Cost & Pipelines`) with governing LaTeX operators and landmark note IDs, **4 Guided 8-Step Learning Roadmaps**, and runtime `inferDomain(item)` classification.
* `assets/live-radar.js` — Real-time online synchronization engine (`window.CVLiveRadar`): hydrates from `localStorage` (`cv-atlas-live-v1`), queries `assets/live-feed.json` and 7 CORS-enabled Hugging Face paper feeds in parallel with `10s` `AbortController` timeouts, enforces a two-factor relevance classifier (verification/attestation/determinism + AI/ML/LLM/GPU), deduplicates against curated notes, tracks unseen `NEW` arrivals (`cv-atlas-seen-live-v1`), and polls every 5 minutes while visible.
* `assets/math-markdown.js` — Scientific Markdown and LaTeX typesetting engine (`window.CVMathMarkdown`) with KaTeX rendering, offline Unicode fallback, GFM tables, lists, code blocks, and clickable internal `.md` cross-references.
* `assets/network-canvas.js` — Real-time 3-mode verification lab (`window.initCVNetworkCanvas`): (1) **Pareto Surface** over `(Log Overhead, Cryptographic Assurance, Workload Scale)` with 4 cycleable workloads; (2) **Bisection & Sumcheck** animating opML/Verde 10-round binary-search dispute localization over a 1024-op Transformer trace alongside Freivalds random-challenge folding; and (3) **Corpus Graph** charting the 2016–2026 empirical verification lineage across 6 domain lanes.
* `assets/dynamics-3d.js` — Front-page zero-dependency HiDPI perspective 3D observatory (`window.initCVDynamics3D`) spanning `1977–2026` across 3 smoothly morphing 3D lenses (**Spacetime Terrain**, **Assurance Phase**, and **Paradigm Orbital**), inertial drag-orbit camera, temporal epoch scrubber & playback, **Lead Authors** switch (`#d3d-authors-toggle`), animated cross-domain lineage flows, and live radar sync.
* `assets/equation-plots.js` — Analytical diagnostic plots (`window.CVEquationPlots`) paired with parameter sliders across 6 verification paradigms (Sumcheck/GKR, ZKML Cost, Sampling & Slashing, opML Bisection, GPU TEEs & Distance Bounding, Determinism & API-TAIL Power).
* `assets/app.js` — Application state controller managing theme persistence, URL hash deep-linking (`#note=<ID>`, `#domain=<slug>`), 12-Domain Landscape & Roadmaps, Library domain/track/era filtering, Reading List `.md` export, Reader progress/history/TOC/BibTeX/related notes, and the `⌘K` Command Palette.
* `assets/labs.js` — Curated, unranked directory of 18 academic, industry, nonprofit, and protocol research teams advancing AI compute verification.

## Catalog Build & Real-Time Edge Pipeline

1. **`scripts/build-catalog.py`**: Indexes all 77 root `*.md` documents (74 curated paper notes + `README.md`, `2026.md`, `WEBSITE.md`) and external toolkits from `README.md` into `assets/catalog.js` (`window.CV_CATALOG`), assigning deterministic `domain` slugs across the 12 canonical domains, `year`, `authors`, `leadAuthor`, `publishedAt`, `venue`, `arxivId`, `hasMath`, and math-safe `description` snippets.
2. **`scripts/update-live-feed.py` & `.github/workflows/auto-update.yml`**: Runs every **6 hours** (`cron: '0 */6 * * *'`) on GitHub Actions to fetch, strictly filter, deduplicate, and classify up to **36** fresh preprints from Hugging Face and arXiv APIs into `assets/live-feed.json`, then rebuilds `assets/catalog.js`.
