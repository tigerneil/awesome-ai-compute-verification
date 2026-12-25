"""Fetch the latest AI Compute Verification papers from public APIs into assets/live-feed.json."""
from __future__ import annotations

import datetime as dt
import json
import re
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = ROOT / "assets" / "live-feed.json"
USER_AGENT = "ComputeVerificationAtlas-AutoUpdater/1.0 (+https://tigerneil.github.io/awesome-ai-compute-verification/)"

# Two-factor relevance gate: require BOTH a verification/integrity/attestation/governance signal
# AND an AI/ML/LLM/GPU compute signal so live feed stays tightly on topic.
VERIFY_TERMS = re.compile(
    r"\b(zero-knowledge|zkp|zkml|zk-snark|zk-stark|snark|stark|sumcheck|gkr|folding scheme|"
    r"verifiable inference|verifiable training|verifiable ai|verifiable computing|"
    r"proof-of-learning|proof of learning|proof-of-training|proof of training|"
    r"proof-of-useful-work|pouw|optimistic ml|opml|fraud proof|refereed delegation|"
    r"trusted execution|confidential computing|gpu tee|remote attestation|tdx|sev-snp|flexheg|"
    r"batch-invariant|deterministic inference|nondeterminism|tensor parallel.{0,20}determin|"
    r"model equality|model substitution|shadow api|toploc|activation.{0,15}verification|"
    r"compute governance|hardware-enabled|covert compute|location verification|verifiable unlearning)\b",
    re.I,
)
AI_TERMS = re.compile(
    r"\b(llm|large language model|transformer|neural network|deep learning|machine learning|"
    r"ai model|ai compute|ai chip|ai accelerator|gpu|h100|h200|b200|b300|blackwell|inference|"
    r"fine-tuning|lora|pre-training|pretraining|frontier ai|foundation model|rl rollout|diffusion model|vllm|sglang)\b",
    re.I,
)

ZK_TRAIN_TERMS = re.compile(r"\b(proof of training|zkpot|zkdl|kaizen|verilora|unlearning|dataset provenance|fine-tuning.{0,20}zero-knowledge)\b", re.I)
ZK_INFER_TERMS = re.compile(r"\b(zkml|zkllm|zkgpt|zkcnn|zero-knowledge|zk-snark|zk-stark|snark|sumcheck|gkr|jolt|lasso)\b", re.I)
OPT_TERMS = re.compile(r"\b(optimistic|opml|refereed delegation|fraud proof|bisection|dispute resolution)\b", re.I)
SAMP_TERMS = re.compile(r"\b(toploc|spot-check|canary|locality sensitive|activation.{0,15}hash|probabilistic verification|sampling.{0,15}verif)\b", re.I)
TEE_TERMS = re.compile(r"\b(tee|trusted execution|confidential computing|enclave|tdx|sev-snp|trustzone|attestation|gpu-cc|nvlink)\b", re.I)
GOV_TERMS = re.compile(r"\b(compute governance|hardware-enabled|flexheg|treaty|international ai|covert compute|location verification|power draw|export control)\b", re.I)
DET_TERMS = re.compile(r"\b(batch-invariant|deterministic|nondeterminism|reproducib|floating-point.{0,20}order|speculat.{0,15}determin)\b", re.I)
API_TERMS = re.compile(r"\b(model equality|model substitution|shadow api|api audit|fingerprint.{0,15}model|likelihood tail)\b", re.I)
POL_TERMS = re.compile(r"\b(proof-of-learning|proof of learning|proof-of-useful-work|pouw|mining.{0,15}inference|poml)\b", re.I)
AGENT_TERMS = re.compile(r"\b(ai agent|agentic|decentralized ai|neurosymbolic|guardrail|swarm|permissionless)\b", re.I)
COST_TERMS = re.compile(r"\b(quantization|profiler|cost model|survey|mlops|infrastructure|benchmark)\b", re.I)

VENUE_RE = re.compile(
    r"\b(ACM\s+CCS\s*202[56]|IEEE\s+S&P\s*202[56]|USENIX\s+Security\s*202[56]|"
    r"NDSS\s*202[56]|IEEE\s+SaTML\s*202[56]|SOSP\s*202[56]|OSDI\s*202[56]|"
    r"EuroSys\s*202[56]|ASPLOS\s*202[56]|CRYPTO\s*202[56]|EUROCRYPT\s*202[56]|"
    r"NeurIPS\s*202[56](?:\s+(?:Spotlight|Oral))?|"
    r"ICML\s*202[56](?:\s+(?:Spotlight|Oral))?|"
    r"ICLR\s*202[56](?:\s+(?:Spotlight|Oral))?)\b",
    re.I,
)


def extract_venue(text: str) -> str:
    if re.search(r"workshop|symposium on\s+software", text, re.I):
        return ""
    m = VENUE_RE.search(text or "")
    if not m:
        return ""
    return re.sub(r"\s+", " ", m.group(1)).strip()


def norm_title(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", title.lower())


def load_existing_curated() -> tuple[set[str], set[str], str]:
    arxiv_ids: set[str] = set()
    titles: set[str] = set()
    latest_date = "2026-12-07"
    for md in ROOT.glob("*.md"):
        text = md.read_text(encoding="utf-8", errors="ignore")
        for match in re.findall(r"\b(\d{4}\.\d{4,5})\b", text):
            arxiv_ids.add(match)
        for dmatch in re.findall(r"\b(202[0-9]-\d{2}-\d{2})\b", text):
            if dmatch > latest_date:
                latest_date = dmatch
        first_line = text.splitlines()[0] if text.splitlines() else ""
        if first_line.startswith("# "):
            titles.add(norm_title(first_line[2:]))
    return arxiv_ids, titles, latest_date


def classify_paper(title: str, summary: str, keywords: list[str], venue: str = "") -> tuple[str, str] | None:
    """Two-factor classification returning (category, domain_slug) or None."""
    blob = f"{title} {summary} {' '.join(keywords)}"
    if not (VERIFY_TERMS.search(blob) and AI_TERMS.search(blob)):
        return None
    if DET_TERMS.search(title) or (DET_TERMS.search(blob) and not ZK_INFER_TERMS.search(title) and not TEE_TERMS.search(title)):
        return "2026 · Determinism & API Audits", "determinism-repro"
    if API_TERMS.search(blob):
        return "2026 · Determinism & API Audits", "model-identity-api"
    if GOV_TERMS.search(blob):
        return "2026 · Compute Governance & Agents", "hardware-governance"
    if TEE_TERMS.search(title) or (TEE_TERMS.search(blob) and not ZK_INFER_TERMS.search(title)):
        return "2026 · GPU TEEs & Hardware", "gpu-tee-cc"
    if OPT_TERMS.search(blob):
        return "2026 · Optimistic & Sampling", "optimistic-ml"
    if SAMP_TERMS.search(blob):
        return "2026 · Optimistic & Sampling", "sampling-spotcheck"
    if POL_TERMS.search(blob):
        return "2026 · Compute Governance & Agents", "proof-of-learning"
    if ZK_TRAIN_TERMS.search(blob):
        return "2026 · ZKML & Proof Systems", "zk-training"
    if AGENT_TERMS.search(blob) and ZK_INFER_TERMS.search(blob):
        return "2026 · Compute Governance & Agents", "verifiable-agents"
    if COST_TERMS.search(title) and ZK_INFER_TERMS.search(blob):
        return "2026 · ZKML & Proof Systems", "systems-cost-quant"
    if ZK_INFER_TERMS.search(blob):
        return "2026 · ZKML & Proof Systems", "zkml-inference"
    return "2026 · Compute Governance & Agents", "verifiable-agents"


def fetch_json(url: str) -> list | dict | None:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except Exception as exc:
        print(f"[warn] Failed to fetch {url}: {exc}")
        return None


def fetch_hf_candidates() -> list[dict]:
    urls = [
        "https://huggingface.co/api/daily_papers?limit=100",
        "https://huggingface.co/api/papers/search?q=zero+knowledge+machine+learning",
        "https://huggingface.co/api/papers/search?q=verifiable+inference+LLM",
        "https://huggingface.co/api/papers/search?q=confidential+computing+GPU+LLM",
        "https://huggingface.co/api/papers/search?q=deterministic+LLM+inference",
        "https://huggingface.co/api/papers/search?q=proof+of+learning+training",
        "https://huggingface.co/api/papers/search?q=compute+governance+AI+verification",
    ]
    candidates: list[dict] = []
    for url in urls:
        payload = fetch_json(url)
        if not isinstance(payload, list):
            continue
        for entry in payload:
            paper = entry.get("paper") if isinstance(entry, dict) and isinstance(entry.get("paper"), dict) else entry
            if not isinstance(paper, dict):
                continue
            pid = str(paper.get("id") or "").strip()
            if not re.match(r"^\d{4}\.\d{4,5}$", pid):
                continue
            title = re.sub(r"\s+", " ", str(paper.get("title") or "").strip())
            summary = re.sub(r"\s+", " ", str(paper.get("summary") or "").strip())
            ai_summary = re.sub(r"\s+", " ", str(paper.get("ai_summary") or "").strip())
            keywords = [str(k) for k in (paper.get("ai_keywords") or []) if k]
            pub = str(paper.get("publishedAt") or entry.get("publishedAt") or "")[:10]
            if not pub or not pub.startswith("202"):
                continue
            authors = [
                str(a.get("name")).strip()
                for a in (paper.get("authors") or [])
                if isinstance(a, dict) and a.get("name")
            ]
            candidates.append(
                {
                    "arxivId": pid,
                    "title": title,
                    "summary": summary,
                    "aiSummary": ai_summary,
                    "keywords": keywords,
                    "publishedAt": pub,
                    "authors": authors,
                    "venue": extract_venue(f"{title} {summary}"),
                    "githubRepo": paper.get("githubRepo") or "",
                    "projectPage": paper.get("projectPage") or "",
                }
            )
    return candidates


def fetch_arxiv_candidates() -> list[dict]:
    queries = [
        '(cat:cs.CR OR cat:cs.LG OR cat:cs.DC OR cat:cs.AR) AND '
        '(all:"zero-knowledge" AND (all:"neural network" OR all:"LLM" OR all:"machine learning") OR all:"verifiable inference" OR all:"proof-of-learning" OR all:"confidential computing" AND all:"GPU")',
        '(cat:cs.LG OR cat:cs.AI OR cat:cs.DC OR cat:cs.CY OR cat:cs.CR) AND '
        '(all:"batch-invariant" OR all:"deterministic LLM" OR all:"model equality testing" OR all:"model substitution" OR all:"compute governance" OR all:"hardware-enabled")',
    ]
    candidates: list[dict] = []
    ns = {"atom": "http://www.w3.org/2005/Atom", "arxiv": "http://arxiv.org/schemas/atom"}
    for idx_q, query in enumerate(queries):
        if idx_q > 0:
            time.sleep(3.2)
        url = (
            "https://export.arxiv.org/api/query?search_query="
            + urllib.parse.quote(query)
            + "&sortBy=submittedDate&sortOrder=descending&max_results=40"
        )
        xml_bytes: bytes | None = None
        for attempt in range(2):
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            try:
                with urllib.request.urlopen(req, timeout=20) as resp:
                    xml_bytes = resp.read()
                break
            except Exception as exc:
                if attempt == 0:
                    time.sleep(3.5)
                else:
                    print(f"[warn] Failed to fetch arXiv API: {exc}")
        if not xml_bytes:
            continue
        try:
            root = ET.fromstring(xml_bytes)
            for entry in root.findall("atom:entry", ns):
                id_text = entry.findtext("atom:id", default="", namespaces=ns)
                m = re.search(r"(\d{4}\.\d{4,5})", id_text)
                if not m:
                    continue
                pid = m.group(1)
                title = re.sub(r"\s+", " ", entry.findtext("atom:title", default="", namespaces=ns).strip())
                summary = re.sub(r"\s+", " ", entry.findtext("atom:summary", default="", namespaces=ns).strip())
                comment = re.sub(r"\s+", " ", entry.findtext("arxiv:comment", default="", namespaces=ns).strip())
                pub = entry.findtext("atom:published", default="", namespaces=ns)[:10]
                authors = [
                    a.findtext("atom:name", default="", namespaces=ns).strip()
                    for a in entry.findall("atom:author", ns)
                    if a.findtext("atom:name", default="", namespaces=ns)
                ]
                candidates.append(
                    {
                        "arxivId": pid,
                        "title": title,
                        "summary": summary,
                        "aiSummary": "",
                        "keywords": [],
                        "publishedAt": pub,
                        "authors": authors,
                        "venue": extract_venue(f"{comment} {summary}"),
                        "githubRepo": "",
                        "projectPage": "",
                    }
                )
        except Exception as exc:
            print(f"[warn] Failed to parse arXiv XML: {exc}")
    return candidates


def normalize_tex(text: str) -> str:
    text = re.sub(r"\\\[([\s\S]+?)\\\]", lambda m: f"$$ {m.group(1).strip()} $$", text or "")
    text = re.sub(r"\\\(([^\n]+?)\\\)", lambda m: f"${m.group(1).strip()}$", text)
    return text


def safe_truncate(text: str, max_len: int = 225) -> str:
    text = re.sub(r"\s+", " ", text or "").strip()
    if len(text) <= max_len:
        return text
    spans = [m.span() for m in re.finditer(r"(?<!\\)\$[^$\n]+?(?<!\\)\$", text)]
    cutoff = max_len
    for start, end in spans:
        if start < cutoff < end:
            cutoff = end if end <= max_len + 36 else start
            break
    return text[:cutoff].rstrip(" ,;:-") + "…"


def build_live_item(paper: dict, category: str, domain: str) -> dict:
    pid = paper["arxivId"]
    title = normalize_tex(paper["title"])
    summary = normalize_tex(paper["summary"])
    ai_summary = normalize_tex(paper["aiSummary"])
    pub = paper["publishedAt"]
    year = int(pub[:4]) if pub and pub[:4].isdigit() else 2026
    venue = paper.get("venue") or ""
    authors_list = paper["authors"]
    authors_str = ", ".join(authors_list[:8]) + (" et al" if len(authors_list) > 8 else "")
    if not authors_str:
        authors_str = "arXiv authors"
    lead_author = authors_list[0] if authors_list else ""

    short_summary = ai_summary or summary
    venue_prefix = f"[{venue}] " if venue else ""
    description = safe_truncate(f"({pub}) — {venue_prefix}{short_summary}", 225)
    arxiv_abs = f"https://arxiv.org/abs/{pid}"
    arxiv_pdf = f"https://arxiv.org/pdf/{pid}"

    links = [f"* Paper: [arXiv:{pid}]({arxiv_abs})", f"* PDF: [arXiv PDF]({arxiv_pdf})"]
    github_repo = paper.get("githubRepo") or ""
    project_page = paper.get("projectPage") or ""
    if github_repo:
        links.append(f"* Code: [{github_repo}]({github_repo})")
    if project_page:
        links.append(f"* Project page: [{project_page}]({project_page})")

    kw_line = ""
    if paper.get("keywords"):
        kw_joined = ", ".join(paper["keywords"][:8])
        kw_line = f"\n\nKeywords: {kw_joined}."

    venue_line = f" Conference venue: {venue}." if venue else ""
    status_label = f"{venue} · live auto-indexed" if venue else "live auto-indexed preprint"
    body = (
        f"# {title}\n\n"
        f"First public date: {pub}.{venue_line}\n\n"
        f"Authors: {authors_str}.\n\n"
        f"Classification: {category} ({status_label}).\n\n"
        f"## Abstract & key idea\n\n"
        f"{summary}{kw_line}\n\n"
        f"## Evidence boundary\n\n"
        f"This entry was automatically indexed from live public research feeds on {pub} and reflects the authors' "
        f"public preprint abstract (`arXiv:{pid}`). Verify trust assumptions (cryptographic soundness vs. hardware RoT "
        f"vs. economic/statistical checks) and quantization/reproducibility boundaries before comparing against curated notes.\n\n"
        f"## Sources and artifacts\n\n"
        + "\n".join(links)
    )
    has_math = bool(re.search(r"(?<!\\)\$[^$\n]+?(?<!\\)\$|\$\$[\s\S]+?\$\$", f"{title} {summary}"))

    return {
        "id": f"live-{pid}",
        "arxivId": pid,
        "title": title,
        "category": category,
        "domain": domain,
        "year": year,
        "authors": authors_str,
        "leadAuthor": lead_author,
        "description": description,
        "publishedAt": pub,
        "venue": venue,
        "hasMath": has_math,
        "url": arxiv_abs,
        "file": "",
        "body": body,
        "live": True,
        "githubRepo": github_repo,
        "projectPage": project_page,
    }


def main() -> None:
    curated_ids, curated_titles, latest_curated_date = load_existing_curated()
    raw_candidates = fetch_hf_candidates() + fetch_arxiv_candidates()

    seen_ids: set[str] = set()
    live_items: list[dict] = []

    for cand in raw_candidates:
        pid = cand["arxivId"]
        nt = norm_title(cand["title"])
        if not pid or pid in curated_ids or pid in seen_ids or nt in curated_titles:
            continue
        classified = classify_paper(cand["title"], cand["summary"], cand.get("keywords") or [], cand.get("venue") or "")
        if not classified:
            continue
        category, domain = classified
        seen_ids.add(pid)
        curated_titles.add(nt)
        live_items.append(build_live_item(cand, category, domain))

    live_items.sort(key=lambda x: (x["publishedAt"], x["arxivId"]), reverse=True)
    live_items = live_items[:36]

    latest_date = latest_curated_date
    for item in live_items:
        if item["publishedAt"] > latest_date:
            latest_date = item["publishedAt"]

    payload = {
        "updatedAt": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "latestDate": latest_date,
        "count": len(live_items),
        "items": live_items,
    }
    OUT_PATH.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    rel_out = OUT_PATH.relative_to(ROOT)
    print(f"Wrote {len(live_items)} live items to {rel_out} (latestDate={latest_date}).")


if __name__ == "__main__":
    main()
