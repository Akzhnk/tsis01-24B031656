# Testing, security and quality

All test cases with results are in [`tests.csv`](tests.csv). Every acceptance criterion AC-01…AC-11 has at least one test.

## Automated checks

`node tools/check.js` (no dependencies) verifies:
identical keys/list lengths in kk, ru, en; no empty strings or TODO placeholders; Kazakh-specific letters present;
`<meta charset="utf-8">`, viewport, `<title>`; `data-testid="lang-kk|ru|en"`; all 8 `data-section` markers;
every `data-i18n` key exists in every language; every `<img>` has `alt`; no `http://` links; all local links exist; no hard-coded secrets.

| Run | Date | Result |
| --- | --- | --- |
| 1 | 2026-12-06 | 25/29 — 4 FAIL, all caused by TODO placeholders for personal content |
| 2 | 2026-12-06 | 29/29 PASS after real content was added |
| 3 | 2026-12-06 | 29/29 PASS after agentic-review fixes (commit `b3bb933`) |
| 4 | 2026-12-06 | 29/29 PASS before refactoring `main.js` |
| 5 | 2026-12-06 | 29/29 PASS after refactoring `main.js` (behaviour unchanged, see T-24) |
| 6 | 2026-12-06 | 30/30 PASS after second review fixes (new check: default title/description match kk) |
| 7 | 2026-12-06 | 30/30 PASS after the header fix from manual testing (D-06) |

Browser checks were run by Claude Code in the Claude desktop app's built-in browser (Chromium) against
`python3 -m http.server` at 375×812 and 1280×800 (T-01 … T-17).

## Manual user testing

One real session with another person on 2026-12-06 (the live site, version with assets `?v=4`).

| Tester | Date | Device / browser | Tasks | Findings | Fix |
| --- | --- | --- | --- | --- | --- |
| Aiya (my sister) | 2026-12-06 | MacBook, Chrome (full window and half-screen window) + Apple Mail | Open https://24b031656.free.nf; switch ҚАЗ / РУС / ENG; send a message with the contact form; open the GitHub link | Everything worked for her: all three languages switched, the form opened Mail with `To: Ak_Askarbekkyzy@kbtu.kz`, subject "Website: Aiya" and her message, the GitHub link opened the profile in a new tab. In her Russian screenshot (window about 1000 px wide) the menu item «Пройденные предметы» wrapped onto two lines and the name in the header was cut to "Askarbekkyzy Akzhain…" | D-06 / T-29: menu button below 1180 px instead of 900 px, menu items never wrap, header up to 1200 px |

Evidence: `docs/evidence/manual-desktop-en.jpg`, `manual-desktop-ru-nav-wrap.jpg`, `manual-desktop-kk.jpg`, `manual-form-mail-kk.jpg`, `manual-github-link.jpg` (screenshots from the session).
The tester did not report the wrap as a problem; it was noticed when her screenshots were reviewed.

## Defects and corrections

| ID | Found by | Defect | Correction | Commit |
| --- | --- | --- | --- | --- |
| D-01 | check.js | Placeholder TODO text in all languages | Real content added | "Fill real personal content…" |
| D-02 | Self-review in browser | Russian page title said «студент» while the role line said «студентка» | Title and description changed to «студентка» | "Fill real personal content…" |
| D-03 | Agentic review R-01 | Form could build `mailto:undefined` if no address configured | Guard added in `main.js` | `b3bb933` |
| D-05 | Hosted re-test after adding the photo | Visitors kept old HTML/JS: InfinityFree sends `Cache-Control: max-age=2592000` (30 days), so the photo's alt text stayed English in RU/KK | `?v=2` on CSS/JS links and `Cache-Control: no-cache` for `.html` in `.htaccess`; re-tested: alt text correct in all 3 languages | "Fix stale caching…" |
| D-04 | Agentic review R-04 | Sections were fully invisible (opacity 0) until scrolled into view | Start opacity 0.25 | `b3bb933` |
| D-06 | Manual test (Aiya), RU screenshot | Between 901 and ~1120 px the Russian menu wrapped onto two lines and the name was truncated (also measured locally: at 1000 px one item wrapped in all 3 languages) | `.site-nav a { white-space: nowrap }`, header max-width 1200 px, menu button below 1180 px; re-tested at 375/1000/1181/1440 px in kk/ru/en (T-29) | "Fix header wrapping…" |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** `.htaccess` redirects HTTP → HTTPS (InfinityFree proxy header `X-Forwarded-Proto`); all links/assets are relative or `https://` (checked by `check.js`). The free SSL certificate for `24b031656.free.nf` must be issued in InfinityFree before upload (to be confirmed in `06_deployment.md`).
- **Input validation:** name ≥ 2 chars, message ≥ 10 chars, `maxlength` 80/1000; values are URL-encoded into a `mailto:` link; nothing reaches a server. All text is inserted with `textContent`, never `innerHTML`, so no XSS.
- **Security headers:** `Content-Security-Policy` (self only), `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`; `Options -Indexes`.
- **Secrets:** none exist (no backend, no API keys). Hosting/FTP passwords are never written in the repository.
- **Authentication:** not used (`has_auth: false`), so no private area and no private photos.
- **Failure handling:** custom trilingual `404.html`; `<noscript>` notice; `localStorage` errors are caught; unknown `?lang=` falls back safely.
- **Backup:** source in Git on GitHub (public repo) with tag `v1.0`; `src/` can be re-uploaded at any time.
- **Browser compatibility:** tested in Chromium by the AI and in Chrome on macOS by a second person (manual testing above); Safari and Firefox were not tested.
