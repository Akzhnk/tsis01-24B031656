# AI workflow and agentic review

## Context given to the agent

- Tool: Claude Code (Claude desktop app), model Claude Opus 5.5.
- Context: both assignment PDFs (task + submission guide), the course template repository, the InfinityFree
  screenshot, `AGENTS.md` (scope, conventions, acceptance criteria), `docs/requirements.csv`, and the full `src/` folder.
- Request: review `src/` against the requirements, security, accessibility and maintainability; every finding verified
  by running `node tools/check.js` and the in-browser tests in `tests.csv`.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Guard the contact form so it never builds `mailto:undefined` when no email is configured | accepted | Real edge case; one-line fix | `b3bb933`, `src/assets/js/main.js`, T-07 |
| R-02 | Give the short language buttons (ҚАЗ/РУС/ENG) full accessible names | accepted | Screen readers read "ҚАЗ" poorly; labels contain the visible text (WCAG 2.5.3) | `b3bb933`, `src/index.html`, T-10 |
| R-03 | Add a strict Content-Security-Policy header | accepted | Site loads only its own files, so `default-src 'self'` costs nothing and blocks injected scripts | `b3bb933`, `src/.htaccess` |
| R-04 | Remove the scroll-reveal animation because sections are invisible (opacity 0) until scrolled to | corrected | Animations are encouraged by the brief, so kept it; changed the start opacity to 0.25 so content is never fully hidden, and it is disabled for `prefers-reduced-motion` | `b3bb933`, `src/assets/css/style.css`, T-17 |
| R-05 | Replace the `mailto:` form with a PHP form that emails the student | rejected | InfinityFree free hosting blocks outgoing PHP mail; server code adds spam and personal-data storage risk (design decision D-02) | `docs/03_design.md` D-02 |

## Second review (whole project, after refactoring)

Request: "Review the whole project against AGENTS.md, the acceptance criteria, security and accessibility. List findings; verify each one."
Each finding was verified before deciding (contrast computed with the WCAG formula; behaviour checked in the browser at 375 px; history searched with `git log -p --all`).

| ID | Finding | How verified | Decision | Fix and evidence |
| --- | --- | --- | --- | --- |
| R-06 | Ochre small text (`.eyebrow`, `.card-meta`) has too little contrast in light mode | `#b5711c` on `#f7f3ec` = 3.55:1, needs 4.5:1 (WCAG 1.4.3) | accepted | `--accent-2` → `#94590f` (5.14:1); `style.css`, T-25 |
| R-07 | Form field borders are almost invisible | `--line` on surface = 1.34:1, needs 3:1 (WCAG 1.4.11) | accepted | new `--field-line` token (light 3.92:1, dark 3.47:1); `style.css`, T-25 |
| R-08 | Brand link is named "Home" in every language, which does not match its visible text; nav and language-group labels are English only | Accessibility tree showed `link "Home"`, `group "Language"` on the Kazakh page | accepted | `data-i18n-aria` attribute + `ui.home/mainNav/language` keys in kk/ru/en; `check.js` validates the keys; T-26 |
| R-09 | Pressing Esc in the open mobile menu leaves keyboard focus on a hidden link | Browser at 375 px: after Esc, `document.activeElement` was a link with no visible box | accepted | Esc moves focus to the menu button when focus was inside the open menu; `main.js`, T-26 |
| R-10 | Without JavaScript the title is just "Portfolio" and the description is empty | Raw `index.html` | accepted | Default title/description now repeat the kk text; new check #30 keeps them equal to `I18N.kk.meta` |
| R-11 | `404.html` has no `data-testid` language controls (AGENTS.md says "every page") and its CSS is not versioned, so it can be served stale | Read `404.html` | accepted | Header with ҚАЗ/РУС/ENG links (`data-testid`) to the home page, `style.css?v=4`, favicon; T-27 |
| R-12 | Empty `.gitkeep` files left in `src/`, `docs/diagrams/`, `docs/evidence/` | `git ls-files` | accepted | Removed (folders now have real files) |
| R-13 | Hosting username `if0_43626506` appears in docs and history | `git log -p --all` search | rejected | A username is not a secret (it is shown on the public FTP host); no passwords, tokens or personal email found anywhere in history |
| R-14 | Check privacy and weight claims | Photo EXIF = 0 bytes; page weight 67.5 KB (< 100 KB, NFR-06); privacy text mentions localStorage in all 3 languages | no change | — |
| R-15 | Page content is empty without JavaScript | `<noscript>` message shown | rejected | Duplicating all text into HTML would break the single-dictionary rule (D-01); listed as a known limitation |
