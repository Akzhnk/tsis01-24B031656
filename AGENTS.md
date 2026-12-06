# Agent instructions

## Scope

Static personal website of a KBTU student in Kazakh (kk), Russian (ru) and English (en).
Only `src/` is deployed. No backend, no login, no database, no third-party scripts, fonts or trackers.
Do not invent facts about the student: every personal claim must come from the student.

## Commands

- Preview: `python3 -m http.server 8123 --directory src` → http://localhost:8123
- Checks: `node tools/check.js` (must print all PASS before a commit to `main`)
- Release: `git tag v1.0 && git push origin v1.0`

## Conventions

- All visible text lives in `src/assets/js/i18n.js`. HTML only holds keys:
  `data-i18n` (string), `data-i18n-list` (array → `<li>`), `data-i18n-cards` (array of `{title, meta, text, link}`),
  `data-i18n-alt` (image alt), `data-i18n-aria` (aria-label). The default `<title>`/description in `index.html` repeat the kk text (checked).
- kk, ru and en dictionaries must have identical keys and list lengths.
- Text is inserted with `textContent` only (never `innerHTML`).
- Required grader markers: `data-testid="lang-kk|lang-ru|lang-en"` on every page (on `404.html` they are links to the home page),
  `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`,
  `<html lang>` updated on switch, `<meta charset="utf-8">`, viewport meta, meaningful `<title>`.
- Only `https://` links and assets. Every image needs `alt`. Files are UTF-8.
- CSS: one stylesheet, design tokens in `:root`, mobile-first-friendly, no horizontal scroll at 375 px.
- Commits: small, imperative messages (`Add ...`, `Fix ...`).

## Acceptance criteria

See `docs/requirements.csv` (AC-01 … ) and `docs/tests.csv`. In short:
- Language buttons work on every page; `<html lang>`, title and description change too.
- All 8 data-sections present and filled in all three languages.
- No horizontal scroll at 375 px; usable with keyboard only; visible focus.
- Contact form shows validation messages in the current language and sends nothing to a server.
- No secrets, phone number, address, grades or documents anywhere in the repository.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
