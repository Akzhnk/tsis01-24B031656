#!/usr/bin/env python3
"""Build submission/05_presentation.pptx. Needs: pip install python-pptx. Usage: python3 tools/build_pptx.py"""
import pathlib
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

ROOT = pathlib.Path(__file__).resolve().parent.parent
EV = ROOT / "docs" / "evidence"
TEAL, INK, MUTED, OCHRE = RGBColor(0x0F, 0x6F, 0x6A), RGBColor(0x1D, 0x24, 0x33), RGBColor(0x5A, 0x62, 0x73), RGBColor(0xB5, 0x71, 0x1C)

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
BLANK = prs.slide_layouts[6]

def text(slide, x, y, w, h, lines, size=20, color=INK, bold=False):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    for i, line in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = line
        p.font.size = Pt(size)
        p.font.color.rgb = color
        p.font.bold = bold
        p.space_after = Pt(8)
    return tb

def slide(title, bullets=None, image=None, note=None):
    s = prs.slides.add_slide(BLANK)
    bar = s.shapes.add_shape(1, 0, 0, prs.slide_width, Inches(0.12))
    bar.fill.solid(); bar.fill.fore_color.rgb = TEAL; bar.line.fill.background()
    text(s, 0.6, 0.35, 12, 0.9, [title], size=32, bold=True)
    width = 7.2 if image else 12
    if bullets:
        text(s, 0.6, 1.35, width, 5.6, ["• " + b for b in bullets], size=17 if image else 19)
    if image and pathlib.Path(image).exists():
        s.shapes.add_picture(str(image), Inches(8.3), Inches(1.3), height=Inches(5.8))
    if note:
        text(s, 0.6, 6.85, 12, 0.5, [note], size=12, color=MUTED)
    return s

# 1 Title
s = prs.slides.add_slide(BLANK)
bg = s.shapes.add_shape(1, 0, 0, prs.slide_width, prs.slide_height)
bg.fill.solid(); bg.fill.fore_color.rgb = INK; bg.line.fill.background()
text(s, 0.9, 2.0, 11, 1, ["TSIS #01 · Vibe-coded personal website"], size=20, color=OCHRE, bold=True)
text(s, 0.9, 2.7, 11, 1.4, ["Askarbekkyzy Akzhainak"], size=48, color=RGBColor(0xEC, 0xE8, 0xDF), bold=True)
text(s, 0.9, 4.0, 11, 2, ["KBTU · SITE · Information Systems · 3rd year · ID 24B031656",
                          "https://24b031656.free.nf",
                          "github.com/Akzhnk/tsis01-24B031656 · tag v1.0 · Claude Code (Claude Opus 5.5)"],
     size=18, color=RGBColor(0xA7, 0xAD, 0xBA))

slide("Goal and scope", [
    "One-page personal site: education, subjects, interests, projects, plans, contact, privacy",
    "Full Kazakh, Russian and English versions; switch language from anywhere",
    "Works on phones (375 px) and desktops; accessible; HTTPS only",
    "Static HTML + CSS + vanilla JS — no login, no database, no trackers, no CDNs",
    "Hosted free on InfinityFree; source and evidence in a public GitHub repo",
])

slide("Development history", [
    "1. Requirements: 10 FR, 8 NFR, 8 user stories, 11 acceptance criteria (requirements.csv)",
    "2. Design: sitemap, wireframes, sequence + component diagrams (Mermaid)",
    "3. First AI output: trilingual skeleton with TODO placeholders — AI invented no facts",
    "4. Real content added and translated; reviewed kk / ru text myself",
    "5. Agentic review #1 → 3 accepted, 1 corrected, 1 rejected; deployed to InfinityFree",
    "6. Photo added; refactor of main.js (behaviour unchanged, checks before/after)",
    "7. Agentic review #2 → 7 fixes (contrast, aria-labels, focus, 404); manual test → header fix; v1.0",
])

slide("Key features", [
    "Language switch (ҚАЗ / РУС / ENG) updates text, <title>, description and <html lang>",
    "Choice remembered (localStorage) and shareable with ?lang=kk|ru|en",
    "All text in one file (i18n.js) — identical keys enforced by tools/check.js",
    "Contact form with validation messages in 3 languages; sends nothing to a server",
    "Mobile menu, dark mode, gentle scroll animation (off for reduced motion)",
    "Security: HTTPS redirect, Content-Security-Policy, textContent only, no secrets",
], image=EV / "hosted-mobile-375-kk-photo.jpg")

slide("Architecture and design decisions", [
    "index.html = structure + data-i18n keys · i18n.js = content · style.css = presentation · main.js = behaviour",
    "D-01 Client-side i18n in one page: no drift between languages, instant switch — but needs JavaScript",
    "D-02 mailto: form: InfinityFree blocks PHP mail, no stored personal data — but needs an email app",
    "D-03 No frameworks/fonts/CDNs: 0 external requests, ~68 KB incl. photo — but more hand-written CSS",
])

slide("Testing and quality", [
    "tools/check.js: 30/30 automated checks (keys, markers, links, alt, http://, secrets, default title)",
    "29 tests in tests.csv (T-01…T-29) — every acceptance criterion covered, local and hosted",
    "Live site: http→https, kk/ru/en, all assets 200, no horizontal scroll at 375 px, custom 404",
    "Review #2: contrast 3.55:1 → 5.14:1, translated aria-labels, Esc focus fix — verified in browser",
    "Manual test (my sister, MacBook + Chrome): all worked; her RU screenshot showed the menu wrapping → fixed",
])

slide("Challenges", [
    "Keeping the AI honest: personal facts only from me; checker fails on placeholders",
    "Translation quality and grammatical gender in Russian",
    "Deployment: first upload never reached /htdocs — site showed the default page",
    "  → diagnosed by testing the live URL (all files 404), fixed by uploading inside /htdocs",
    "InfinityFree caches files for 30 days — new photo alt text stayed old → versioned assets + no-cache HTML",
], image=EV / "filemanager-htdocs-after-upload.jpg")

slide("Report summary and next steps", [
    "Report: requirements, privacy & ethics, design + UML, traceability, tests, AI review, deployment, reflection",
    "AI evidence: exact prompts and complete responses, with my evaluation of each",
    "Limitations: JS-rendered content, mailto needs email app, Chromium-only automated tests, free-host limits",
    "Next: more subjects and projects, static pre-rendered pages per language, screen-reader testing",
])

out = ROOT / "submission" / "05_presentation.pptx"
prs.save(out)
print("built", out)
