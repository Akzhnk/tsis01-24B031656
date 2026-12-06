#!/usr/bin/env python3
"""Build submission/01_Report.pdf and submission/03_AI_Evidence.pdf from the Markdown/CSV sources.

Needs: pandoc, Google Chrome (headless print). Mermaid diagrams are rendered in the page by mermaid.js (CDN).
Usage: python3 tools/build_pdfs.py
"""
import csv, html, pathlib, re, subprocess, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = ROOT / "submission"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

CSS = """
body{font:11pt/1.5 -apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433;max-width:none;margin:0}
h1{font-size:20pt;border-bottom:2px solid #0f6f6a;padding-bottom:4px;margin-top:28px;page-break-before:always}
h1.first,.cover h1{page-break-before:avoid}
h2{font-size:14pt;color:#0f6f6a;margin-top:18px}h3{font-size:12pt}
table{border-collapse:collapse;width:100%;font-size:8.5pt;margin:8px 0;page-break-inside:auto}
th,td{border:1px solid #ccc;padding:3px 5px;vertical-align:top;text-align:left}th{background:#eef4f3}
tr{page-break-inside:avoid}
pre{background:#f5f5f5;padding:8px;font-size:8pt;white-space:pre-wrap;word-break:break-word}
code{font-size:9pt}img{max-width:100%;max-height:520px}
.mermaid{text-align:center;margin:10px 0}
.cover{text-align:center;padding-top:180px}.cover p{font-size:13pt}
blockquote{color:#555;border-left:3px solid #ccc;margin:6px 0;padding-left:10px}
"""

def csv_table(path):
    rows = list(csv.reader(open(path, encoding="utf-8")))
    h = "<table><tr>" + "".join(f"<th>{html.escape(c)}</th>" for c in rows[0]) + "</tr>"
    for r in rows[1:]:
        h += "<tr>" + "".join(f"<td>{html.escape(c)}</td>" for c in r) + "</tr>"
    return h + "</table>"

def md(text, resource_dir):
    r = subprocess.run(["pandoc", "-f", "gfm", "-t", "html", "--resource-path", str(resource_dir)],
                       input=text, capture_output=True, text=True, check=True)
    out = r.stdout
    # turn ```mermaid blocks into mermaid divs
    out = re.sub(r'<pre class="mermaid"><code>(.*?)</code></pre>',
                 lambda m: f'<div class="mermaid">{html.unescape(m.group(1))}</div>', out, flags=re.S)
    # make relative image paths absolute
    out = re.sub(r'src="(?!https?:|file:)([^"]+)"',
                 lambda m: f'src="file://{(resource_dir / m.group(1)).resolve()}"', out)
    return out

def mermaid_file(p):
    return f'<h3>{p.name}</h3><div class="mermaid">{html.escape(p.read_text(encoding="utf-8"))}</div>'

def page(title, body):
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{title}</title>
<style>{CSS}</style>
<script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
<script>mermaid.initialize({{startOnLoad:true,theme:'neutral'}});</script></head><body>{body}</body></html>"""

def to_pdf(html_text, out_pdf):
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8", dir=ROOT / "tools") as f:
        f.write(html_text)
        tmp = pathlib.Path(f.name)
    try:
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                        "--allow-file-access-from-files", "--virtual-time-budget=15000",
                        f"--print-to-pdf={out_pdf}", tmp.as_uri()], check=True, capture_output=True)
    finally:
        tmp.unlink()

def cover(title, subtitle):
    return f"""<div class="cover"><h1>{title}</h1><p>{subtitle}</p>
<p>Askarbekkyzy Akzhainak · Student ID 24B031656 · Group Thu, 14 - 17</p>
<p>Website: https://24b031656.free.nf<br>Repository: https://github.com/Akzhnk/tsis01-24B031656 (tag v1.0)</p>
<p>Vibe-coding tool: Claude Code (Claude Opus 5.5)</p></div>"""

def report():
    parts = [cover("TSIS #01 — Report", "Software Engineering · Vibe-coded personal website")]
    def section(name, extra=""):
        text = (DOCS / name).read_text(encoding="utf-8")
        parts.append(md(text, DOCS) + extra)
    section("01_requirements.md", "<h2>Requirements, user stories and acceptance criteria (requirements.csv)</h2>" + csv_table(DOCS / "requirements.csv"))
    section("02_content_privacy.md")
    diagrams = "".join(mermaid_file(p) for p in sorted((DOCS / "diagrams").glob("*.mmd")))
    wire = md((DOCS / "diagrams" / "wireframes.md").read_text(encoding="utf-8"), DOCS / "diagrams")
    section("03_design.md", "<h2>Diagrams (rendered from Mermaid sources)</h2>" + diagrams + wire)
    section("04_testing.md", "<h2>Traceability: acceptance criteria → tests (tests.csv)</h2>" + csv_table(DOCS / "tests.csv"))
    section("05_ai_review.md")
    shots = "".join(f'<h3>{p.name}</h3><img src="file://{p}" alt="{p.name}">'
                    for p in sorted((DOCS / "evidence").glob("*.jpg")))
    section("06_deployment.md", "<h2>Screenshot evidence</h2>" + shots)
    section("07_reflection.md")
    section("08_checkpoints.md")
    to_pdf(page("TSIS 01 Report", "".join(parts)), OUT / "01_Report.pdf")

def ai_evidence():
    parts = [cover("TSIS #01 — AI Evidence", "Exact prompts, complete responses and evaluation")]
    init = (DOCS / "evidence" / "initial-prompt.md").read_text(encoding="utf-8")
    parts.append(md(init, DOCS / "evidence"))
    for p in sorted((ROOT / "ai").glob("exchange-*.md")):
        text = p.read_text(encoding="utf-8")
        fm = re.match(r"---\n(.*?)\n---\n", text, re.S)
        head = ""
        if fm:
            head = "<table>" + "".join(f"<tr><th>{html.escape(k)}</th><td>{html.escape(v.strip())}</td></tr>"
                                      for k, v in (l.split(":", 1) for l in fm.group(1).splitlines() if ":" in l)) + "</table>"
            text = text[fm.end():]
        parts.append(f"<h1>{p.stem}</h1>" + head + md(text, ROOT / "ai"))
    parts.append(md((DOCS / "05_ai_review.md").read_text(encoding="utf-8"), DOCS))
    to_pdf(page("TSIS 01 AI Evidence", "".join(parts)), OUT / "03_AI_Evidence.pdf")

if __name__ == "__main__":
    report()
    ai_evidence()
    print("built", OUT / "01_Report.pdf", OUT / "03_AI_Evidence.pdf")
