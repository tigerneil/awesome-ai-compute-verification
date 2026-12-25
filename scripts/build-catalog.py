"""Rebuild the browser catalog (assets/catalog.js) from the repository's Markdown sources."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
README_PATH = ROOT / "README.md"
OUT_PATH = ROOT / "assets" / "catalog.js"

LINK_RE = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")
IMAGE_OR_LINK_RE = re.compile(r"!?\[([^\]]*)\]\([^)]+\)")
FENCED_CODE_RE = re.compile(r"```[\s\S]*?```")
DISPLAY_MATH_RE = re.compile(r"\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]")
INLINE_CODE_RE = re.compile(r"`[^`\n]+`")
INLINE_MATH_RE = re.compile(r"(?<!\\)\$(?!\$)([^$\n]+?)(?<!\\)\$|\\\(([^\n]+?)\\\)")
DATE_RE = re.compile(r"\b(19[7-9][0-9]|20[0-2][0-9])-\d{2}-\d{2}\b")
FULL_DATE_RE = re.compile(r"\b((?:19[7-9][0-9]|20[0-2][0-9])-\d{2}-\d{2})\b")
YEAR_RE = re.compile(r"\b(19[7-9][0-9]|20[0-2][0-9])\b")
ARXIV_RE = re.compile(r"\b(\d{4}\.\d{4,5})\b")
AUTHORS_LINE_RE = re.compile(r"^Authors:\s*(.+?)\.?\s*$", re.M | re.I)
VENUE_LINE_RE = re.compile(
    r"Conference venue:\s*([^\n]+?)\.(?:\s|$)|"
    r"\b(ACM CCS 20[12][0-9]|IEEE S&P 20[12][0-9]|USENIX Security 20[12][0-9]|"
    r"NDSS 20[12][0-9]|IEEE EuroS&P 20[12][0-9]|IEEE SaTML 20[12][0-9]|"
    r"CRYPTO 20[12][0-9]|EUROCRYPT 20[12][0-9]|STOC 20[0-2][0-9]|MFCS 1977|"
    r"SOSP 20[12][0-9]|OSDI 20[12][0-9]|EuroSys 20[12][0-9]|ASPLOS 20[12][0-9]|"
    r"NeurIPS 20[12][0-9](?:\s+Oral|\s+Spotlight)?|"
    r"ICML 20[12][0-9](?:\s+Oral|\s+Spotlight)?|"
    r"ICLR 20[12][0-9](?:\s+Oral|\s+Spotlight)?|"
    r"ACM IWSPA 20[12][0-9]|IEEE Computer|"
    r"ACM Computing Surveys|Artificial Intelligence Review)\b",
    re.I,
)
META_PREFIX_RE = re.compile(
    r"^(First public date:|Reviewed:|Authors:|Classification:|Status:|Abstract$|Back to )",
    re.I,
)

LANDMARK_YEARS: dict[str, int] = {
    "Freivalds": 1977,
    "GKR": 2008,
    "Groth16": 2016,
    "SafetyNets": 2017,
    "zkSTARK": 2018,
    "Slalom": 2018,
    "ShadowNet": 2020,
    "Proof-of-Learning": 2021,
    "GPUReplay": 2021,
    "Auditable-Unlearning": 2021,
    "zkCNN": 2021,
    "Nova": 2021,
    "PoL-Broken": 2022,
    "ML-CC-SoK": 2022,
    "zkDL": 2023,
    "Lasso-Jolt": 2023,
    "ZKP-Decentralized-ML-Survey": 2023,
    "opML": 2024,
    "Kaizen": 2024,
    "Compute-Governance": 2024,
    "opp-ai": 2024,
    "Incentive-PoL": 2024,
    "ZKML-EuroSys": 2024,
    "zkLLM": 2024,
    "Compute-Thresholds": 2024,
    "VeriSplit": 2024,
    "CPU-GPU-CC-Survey": 2024,
    "Intl-AI-Verification": 2024,
    "Model-Equality-Testing": 2024,
    "SVIP": 2024,
    "TOPLOC": 2025,
    "ZKML-Survey": 2025,
    "Verde": 2025,
    "End-to-End-Verifiable-AI": 2025,
    "HEM-Responsible-AI": 2025,
    "Trust-But-Verify": 2025,
    "INTELLECT-2": 2025,
    "Trustworthy-MLOps-ZKP": 2025,
    "FlexHEG": 2025,
    "ZKPROV": 2025,
    "ZKTorch": 2025,
    "Six-Layers-Verification": 2025,
    "zkGPT": 2025,
    "VeriLoRA": 2025,
    "Defeating-Nondeterminism": 2025,
    "VeriLLM": 2025,
    "JSTprove": 2025,
    "TP-Deterministic-Inference": 2025,
    "LLM-42": 2026,
    "Jolt-Atlas": 2026,
    "Shadow-APIs": 2026,
    "Agent-Crypto-Binding": 2026,
    "Lightweight-Crypto-AI": 2026,
    "Hardware-Governance-Taxonomy": 2026,
    "Decentralized-AI-Gov": 2026,
    "VeCoDI": 2026,
    "OpenPCC": 2026,
    "Crypto-x-AI-Survey": 2026,
    "OVIG": 2026,
    "Serialized-Bridge": 2026,
    "EnclaveX": 2026,
    "zkComposer": 2026,
    "P2P-LLM-Integrity": 2026,
    "CoRun": 2026,
    "Certified-Private-PANDA": 2026,
    "Bits-Under-ZK-LLM": 2026,
    "Power-Draw-Limits": 2026,
    "zkLLMPoT": 2026,
    "Proof-of-ML-Inference": 2026,
    "API-TAIL": 2026,
    "zkARc": 2026,
    "Detent": 2026,
    "Verifiable-AI-Infra": 2026,
    "zkInf": 2026,
    "README": 2026,
    "2026": 2026,
    "WEBSITE": 2026,
}

DOMAIN_BY_ID: dict[str, str] = {
    # 01. Interactive Proofs, Sumcheck & Folding
    "Freivalds": "interactive-proofs",
    "GKR": "interactive-proofs",
    "Groth16": "interactive-proofs",
    "zkSTARK": "interactive-proofs",
    "Nova": "interactive-proofs",
    "Lasso-Jolt": "interactive-proofs",
    "README": "interactive-proofs",
    "WEBSITE": "interactive-proofs",
    # 02. Zero-Knowledge ML & LLM Inference
    "SafetyNets": "zkml-inference",
    "zkCNN": "zkml-inference",
    "ZKML-EuroSys": "zkml-inference",
    "zkLLM": "zkml-inference",
    "zkGPT": "zkml-inference",
    "ZKTorch": "zkml-inference",
    "Jolt-Atlas": "zkml-inference",
    "zkComposer": "zkml-inference",
    "zkInf": "zkml-inference",
    "2026": "zkml-inference",
    # 03. ZK Proof of Training & Data Provenance
    "zkDL": "zk-training",
    "Kaizen": "zk-training",
    "ZKPROV": "zk-training",
    "VeriLoRA": "zk-training",
    "Certified-Private-PANDA": "zk-training",
    "zkLLMPoT": "zk-training",
    # 04. Optimistic ML & Refereed Delegation
    "opML": "optimistic-ml",
    "opp-ai": "optimistic-ml",
    "Verde": "optimistic-ml",
    "OVIG": "optimistic-ml",
    # 05. Probabilistic Sampling, LSH & Spot-Checking
    "VeriSplit": "sampling-spotcheck",
    "SVIP": "sampling-spotcheck",
    "TOPLOC": "sampling-spotcheck",
    "VeriLLM": "sampling-spotcheck",
    "Lightweight-Crypto-AI": "sampling-spotcheck",
    "P2P-LLM-Integrity": "sampling-spotcheck",
    # 06. GPU TEEs & Confidential AI Computing
    "Slalom": "gpu-tee-cc",
    "ShadowNet": "gpu-tee-cc",
    "GPUReplay": "gpu-tee-cc",
    "ML-CC-SoK": "gpu-tee-cc",
    "CPU-GPU-CC-Survey": "gpu-tee-cc",
    "VeCoDI": "gpu-tee-cc",
    "OpenPCC": "gpu-tee-cc",
    "Serialized-Bridge": "gpu-tee-cc",
    "EnclaveX": "gpu-tee-cc",
    # 07. Proof-of-Learning, PoUW & Unlearning Audits
    "Proof-of-Learning": "proof-of-learning",
    "Auditable-Unlearning": "proof-of-learning",
    "PoL-Broken": "proof-of-learning",
    "Incentive-PoL": "proof-of-learning",
    "Proof-of-ML-Inference": "proof-of-learning",
    # 08. Hardware-Enabled Mechanisms & Compute Governance
    "Compute-Governance": "hardware-governance",
    "Compute-Thresholds": "hardware-governance",
    "Intl-AI-Verification": "hardware-governance",
    "HEM-Responsible-AI": "hardware-governance",
    "FlexHEG": "hardware-governance",
    "Six-Layers-Verification": "hardware-governance",
    "Hardware-Governance-Taxonomy": "hardware-governance",
    "Power-Draw-Limits": "hardware-governance",
    # 09. Batch-Invariant & Deterministic Execution
    "Defeating-Nondeterminism": "determinism-repro",
    "TP-Deterministic-Inference": "determinism-repro",
    "LLM-42": "determinism-repro",
    "CoRun": "determinism-repro",
    "Detent": "determinism-repro",
    # 10. Model Equality Testing & API Auditing
    "Model-Equality-Testing": "model-identity-api",
    "Shadow-APIs": "model-identity-api",
    "API-TAIL": "model-identity-api",
    # 11. Verifiable Agents & Decentralized Swarms
    "Trust-But-Verify": "verifiable-agents",
    "INTELLECT-2": "verifiable-agents",
    "Agent-Crypto-Binding": "verifiable-agents",
    "Decentralized-AI-Gov": "verifiable-agents",
    "Crypto-x-AI-Survey": "verifiable-agents",
    "zkARc": "verifiable-agents",
    # 12. Proof Cost Models, Quantization & End-to-End Pipelines
    "ZKP-Decentralized-ML-Survey": "systems-cost-quant",
    "ZKML-Survey": "systems-cost-quant",
    "End-to-End-Verifiable-AI": "systems-cost-quant",
    "Trustworthy-MLOps-ZKP": "systems-cost-quant",
    "JSTprove": "systems-cost-quant",
    "Bits-Under-ZK-LLM": "systems-cost-quant",
    "Verifiable-AI-Infra": "systems-cost-quant",
}

CATEGORY_TO_DOMAIN: dict[str, str] = {
    "Interactive Proofs, Sumcheck & Folding": "interactive-proofs",
    "Zero-Knowledge ML & LLM Inference": "zkml-inference",
    "2026 · ZKML & Proof Systems": "zkml-inference",
    "ZK Proof of Training & Data Provenance": "zk-training",
    "Optimistic ML & Refereed Delegation": "optimistic-ml",
    "2026 · Optimistic & Sampling": "optimistic-ml",
    "Probabilistic Sampling, LSH & Spot-Checking": "sampling-spotcheck",
    "GPU TEEs & Confidential AI Computing": "gpu-tee-cc",
    "2026 · GPU TEEs & Hardware": "gpu-tee-cc",
    "Proof-of-Learning, PoUW & Unlearning": "proof-of-learning",
    "Hardware-Enabled Mechanisms & Compute Governance": "hardware-governance",
    "Batch-Invariant & Deterministic Execution": "determinism-repro",
    "2026 · Determinism & API Audits": "determinism-repro",
    "Model Equality Testing & API Auditing": "model-identity-api",
    "Verifiable Agents & Decentralized Swarms": "verifiable-agents",
    "2026 · Compute Governance & Agents": "verifiable-agents",
    "Cost Models, Quantization & End-to-End Surveys": "systems-cost-quant",
    "Open-Source Toolkits, Frameworks & Standards": "systems-cost-quant",
}

EXTERNAL_AUTHORS: dict[str, str] = {
    "ezkl": "ZKonduit / EZKL Team",
    "deepprove": "Lagrange Labs",
    "jolt": "a16z Crypto Research",
    "zkml": "Daniel Kang Lab (UIUC)",
    "expander": "Polyhedra Network",
    "toploc": "Prime Intellect",
    "prime-rl": "Prime Intellect",
    "repop-demo": "Gensyn Research",
    "ree": "Gensyn Research",
    "llm-42": "Microsoft Research",
    "llm_reproducibility": "Ziyang Zhang et al.",
    "api-tail": "TokenRhythm / API-TAIL Team",
    "panda": "Youwei Zhong et al. (Yale)",
    "nvtrust": "NVIDIA Confidential Computing",
    "tdx": "Intel",
    "sev-snp": "AMD",
    "iaps": "IAPS",
    "flexheg": "FlexHEG / ARIA",
    "cvc": "Consortium for Verified Computing",
    "tigerneil": "Xiaohu Zhu (tigerneil)",
}


def clean_author_text(raw: str) -> str:
    s = re.sub(r"^[>\s*_]+", "", raw).strip()
    s = re.sub(r"\*\*$", "", s).strip()
    s = re.sub(r"\s+", " ", s).strip()
    return s.rstrip(".")


def extract_lead_author(authors: str) -> str:
    if not authors:
        return ""
    cleaned = clean_author_text(authors)
    if not cleaned:
        return ""
    first = re.split(r"\s*(?:,|;|\band\b|\bet al\.?\b)\s*", cleaned, maxsplit=1)[0].strip()
    first = re.sub(r"\s*\([^)]*\)\s*$", "", first).strip()
    return first


def infer_external_authors(title: str, url: str) -> str:
    blob = f"{title} {url}".lower()
    for key, val in EXTERNAL_AUTHORS.items():
        if key in blob:
            return val
    return ""


def infer_external_domain(title: str, desc: str) -> str:
    blob = f"{title} {desc}".lower()
    if any(k in blob for k in ("nvtrust", "tdx", "sev-snp", "tee", "confidential computing")):
        return "gpu-tee-cc"
    if any(k in blob for k in ("flexheg", "iaps", "location verification", "governance", "treaty")):
        return "hardware-governance"
    if any(k in blob for k in ("llm-42", "determinis", "reproducib")):
        return "determinism-repro"
    if any(k in blob for k in ("api-tail", "model equality", "shadow api")):
        return "model-identity-api"
    if any(k in blob for k in ("toploc", "sampling", "canary")):
        return "sampling-spotcheck"
    if any(k in blob for k in ("verde", "repop", "ree", "opml", "optimistic")):
        return "optimistic-ml"
    if any(k in blob for k in ("jolt", "lasso", "expander", "groth", "stark", "nova")):
        return "interactive-proofs"
    if any(k in blob for k in ("panda", "verilora", "kaizen", "zkdl", "zkprov", "training")):
        return "zk-training"
    if any(k in blob for k in ("prime-rl", "intellect", "agent", "chatbot", "provable")):
        return "verifiable-agents"
    if any(k in blob for k in ("ezkl", "deepprove", "zkml", "zkjax", "zkgpt", "zkllm")):
        return "zkml-inference"
    return "systems-cost-quant"


def normalize_tex_delimiters(text: str) -> str:
    text = re.sub(r"\\\[([\s\S]+?)\\\]", lambda m: f"$$\n{m.group(1).strip()}\n$$", text)
    text = re.sub(r"\\\(([^\n]+?)\\\)", lambda m: f"${m.group(1).strip()}$", text)
    return text


def detect_has_math(markdown: str) -> bool:
    stripped = FENCED_CODE_RE.sub("", markdown)
    stripped = INLINE_CODE_RE.sub("", stripped)
    if DISPLAY_MATH_RE.search(stripped):
        return True
    return bool(INLINE_MATH_RE.search(stripped))


def safe_truncate_preserving_math(text: str, max_len: int = 225) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= max_len:
        return text
    spans: list[tuple[int, int]] = [m.span() for m in re.finditer(r"(?<!\\)\$[^$\n]+?(?<!\\)\$", text)]
    cutoff = max_len
    for start, end in spans:
        if start < cutoff < end:
            cutoff = end if end <= max_len + 36 else start
            break
    sliced = text[:cutoff].rstrip(" ,;:-")
    space_idx = sliced.rfind(" ")
    if space_idx > max_len - 35 and not sliced.endswith("$"):
        candidate = sliced[:space_idx].rstrip(" ,;:-")
        if candidate.count("$") % 2 == 0:
            sliced = candidate
    return sliced + "…"


def extract_clean_description(body: str, is_overview: bool = False) -> str:
    cleaned = FENCED_CODE_RE.sub(" ", body)
    cleaned = DISPLAY_MATH_RE.sub(" ", cleaned)
    cleaned = IMAGE_OR_LINK_RE.sub(r"\1", cleaned)
    cleaned = cleaned.replace("**", "")
    kept_lines: list[str] = []
    skip_first_nonempty = not body.lstrip().startswith("#")
    for raw in cleaned.splitlines():
        line = raw.strip()
        if not line or line.startswith(("!", "|", "---", "===", "http://", "https://", "{")):
            continue
        if skip_first_nonempty:
            skip_first_nonempty = False
            continue
        if line.startswith("#"):
            continue
        line = re.sub(r"^(?:>\s*|\*\s+|-\s+|\d+\.\s+)", "", line).strip()
        if not line or META_PREFIX_RE.match(line):
            continue
        if not kept_lines and not is_overview and len(line) < 60 and not line.endswith("."):
            continue
        kept_lines.append(line)
        if sum(len(x) for x in kept_lines) >= 320:
            break
    summary = " ".join(kept_lines)
    if not summary:
        return "Explore the research note, formal verification model, and linked artifacts."
    return safe_truncate_preserving_math(summary, 225)


def extract_heading_title(body: str, fallback: str) -> str:
    for line in body.splitlines():
        stripped = line.strip()
        if stripped.startswith("# "):
            heading = stripped[2:].strip()
            if heading:
                return heading
    return fallback


def extract_metadata(stem: str, body: str) -> tuple[str, str, str, str]:
    if stem in {"2026", "README", "WEBSITE"}:
        return "", "", "", ""
    date_match = FULL_DATE_RE.search(body)
    published_at = date_match.group(1) if date_match else ""

    venue_match = VENUE_LINE_RE.search(body)
    venue = ""
    if venue_match:
        raw_venue = venue_match.group(1) or venue_match.group(2) or ""
        venue = re.sub(r"\s*\([^)]*\)", "", raw_venue).strip()

    arxiv_match = ARXIV_RE.search(body)
    arxiv_id = arxiv_match.group(1) if arxiv_match else ""

    authors_match = AUTHORS_LINE_RE.search(body)
    authors = clean_author_text(authors_match.group(1)) if authors_match else ""
    return published_at, venue, arxiv_id, authors


def infer_domain(stem: str, title: str, category: str, body: str) -> str:
    if stem in DOMAIN_BY_ID:
        return DOMAIN_BY_ID[stem]
    if category in CATEGORY_TO_DOMAIN:
        return CATEGORY_TO_DOMAIN[category]
    blob = f"{title} {category} {body[:1200]}".lower()
    if any(k in blob for k in ("batch-invariant", "batch invariant", "nondeterminism", "tensor parallel", "verified speculation")):
        return "determinism-repro"
    if any(k in blob for k in ("model equality", "shadow api", "model substitution", "likelihood tail")):
        return "model-identity-api"
    if any(k in blob for k in ("flexheg", "hardware-enabled", "treaty", "compute threshold", "compute governance", "power draw")):
        return "hardware-governance"
    if any(k in blob for k in ("tdx", "sev-snp", "trustzone", "h100", "h200", "b300", "confidential computing", "gpu tee", "enclave")):
        return "gpu-tee-cc"
    if any(k in blob for k in ("proof-of-learning", "unlearning", "proof-of-useful-work", "pouw")):
        return "proof-of-learning"
    if any(k in blob for k in ("opml", "refereed delegation", "fraud proof", "bisection", "ovig")):
        return "optimistic-ml"
    if any(k in blob for k in ("toploc", "canary", "spot-check", "verillm", "svip", "verisplit", "lsh")):
        return "sampling-spotcheck"
    if any(k in blob for k in ("zkdl", "kaizen", "zkpot", "verilora", "zkllmpot", "zkprov", "panda")):
        return "zk-training"
    if any(k in blob for k in ("agent", "decentralized ai", "intellect-2", "guardrail", "zkarc", "crypto x ai")):
        return "verifiable-agents"
    if any(k in blob for k in ("quantization", "survey", "mlops", "infrastructure", "profiler", "jstprove")):
        return "systems-cost-quant"
    if any(k in blob for k in ("freivalds", "gkr", "groth16", "stark", "nova", "lasso", "jolt", "folding")):
        return "interactive-proofs"
    return "zkml-inference"


def infer_year(stem: str, published_at: str, arxiv_id: str, category: str, readme_year: int | None) -> int:
    if stem in LANDMARK_YEARS:
        return LANDMARK_YEARS[stem]
    if published_at and len(published_at) >= 4 and published_at[:4].isdigit():
        return int(published_at[:4])
    if category.startswith("2026"):
        return 2026
    if arxiv_id and len(arxiv_id) >= 4 and arxiv_id[:2].isdigit():
        yy = int(arxiv_id[:2])
        return 2000 + yy if yy <= 40 else 1900 + yy
    if readme_year:
        return readme_year
    return 2025


def parse_readme_index(readme_text: str) -> tuple[dict[str, tuple[str, str, int | None]], list[dict]]:
    category = "Overview"
    mapping: dict[str, tuple[str, str, int | None]] = {}
    external: list[dict] = []

    for line in readme_text.splitlines():
        if line.startswith("## "):
            category = line[3:].strip()
            continue
        if not line.startswith("* "):
            continue
        links = LINK_RE.findall(line)
        ym = YEAR_RE.search(line)
        line_year = int(ym.group(1)) if ym else (int(category) if category.isdigit() else None)

        for title, url in links:
            if url.endswith(".md") and (url not in mapping or not mapping[url][0].startswith("2026 ·")):
                mapping[url] = (category, title, line_year)

        if links and not any(url.endswith(".md") for _, url in links):
            title, url = links[0]
            if url.startswith(("https://", "http://")):
                desc = LINK_RE.sub(r"\1", line[2:]).strip()
                am = ARXIV_RE.search(line)
                ext_arxiv = am.group(1) if am else ""
                ext_id = f"external-{len(external)}"
                ext_year = infer_year(ext_id, "", ext_arxiv, category, line_year or 2025)
                ext_domain = infer_external_domain(title, desc)
                ext_authors = infer_external_authors(title, url)
                external.append(
                    {
                        "id": ext_id,
                        "title": title,
                        "category": category,
                        "domain": ext_domain,
                        "year": ext_year,
                        "authors": ext_authors,
                        "leadAuthor": extract_lead_author(ext_authors),
                        "description": safe_truncate_preserving_math(desc, 225),
                        "publishedAt": "",
                        "venue": "",
                        "arxivId": ext_arxiv,
                        "hasMath": detect_has_math(desc),
                        "url": url,
                        "file": "",
                        "body": "",
                    }
                )
    return mapping, external


def build_catalog() -> None:
    readme_text = README_PATH.read_text(encoding="utf-8")
    mapping, external = parse_readme_index(readme_text)

    items: list[dict] = []
    math_count = 0
    author_count = 0
    for path in sorted(ROOT.glob("*.md")):
        body = normalize_tex_delimiters(path.read_text(encoding="utf-8"))
        default_cat = "Frontier guide" if path.stem == "2026" else "Research notes"
        fallback_title = extract_heading_title(body, path.stem)
        cat, title, readme_year = mapping.get(path.name, (default_cat, fallback_title, None))
        if path.stem == "README":
            cat, title = "Overview", "The complete AI Compute Verification collection"
        elif path.stem == "2026":
            cat, title = "Frontier guide", "2026 AI Compute Verification Frontier Briefing"
        elif path.stem == "WEBSITE":
            cat, title = "Overview", "Compute Verification Atlas — Architecture & Developer Guide"

        published_at, venue, arxiv_id, authors = extract_metadata(path.stem, body)
        lead_author = extract_lead_author(authors)
        if lead_author:
            author_count += 1
        year = infer_year(path.stem, published_at, arxiv_id, cat, readme_year)
        domain = infer_domain(path.stem, title, cat, body)
        has_math = detect_has_math(body)
        if has_math:
            math_count += 1
        description = extract_clean_description(body, is_overview=path.stem in {"README", "2026", "WEBSITE"})

        items.append(
            {
                "id": path.stem,
                "title": title,
                "category": cat,
                "domain": domain,
                "year": year,
                "authors": authors,
                "leadAuthor": lead_author,
                "description": description,
                "publishedAt": published_at,
                "venue": venue,
                "arxivId": arxiv_id,
                "hasMath": has_math,
                "file": path.name,
                "url": path.name,
                "body": body,
            }
        )

    all_entries = items + external
    ext_author_count = sum(1 for e in external if e.get("leadAuthor"))
    OUT_PATH.write_text(
        "window.CV_CATALOG = " + json.dumps(all_entries, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    domain_counts: dict[str, int] = {}
    for entry in all_entries:
        dom = entry["domain"]
        domain_counts[dom] = domain_counts.get(dom, 0) + 1
    print(
        f"Indexed {len(items)} local documents ({math_count} with formal LaTeX math, {author_count} with verified lead authors) "
        f"and {len(external)} external resources ({ext_author_count} with lead authors) across {len(domain_counts)} canonical domains."
    )


if __name__ == "__main__":
    build_catalog()
