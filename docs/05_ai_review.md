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
