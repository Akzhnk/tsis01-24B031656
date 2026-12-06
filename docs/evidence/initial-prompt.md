# Initial prompt and first usable output

- Date: 2026-12-06
- Tool: Claude Code (Claude desktop app, Code tab)
- Model: Claude Opus 5.5 (`claude-opus-5-5`)

## Exact initial prompt

Attached files: `Lesson 14 - Software Engineering - TSIS 01.pdf`, `TSIS 01 Submission Guide 1.pdf`,
`tsis01-template 1 (1).zip`, and a screenshot of the InfinityFree account page for `24b031656.free.nf`.

```
https://github.com/Akzhnk/tsis01-24B031656.       help me to do this
```

## First usable output

The first usable output is the site skeleton in commit `7d67a1b` "Add trilingual one-page site skeleton and static checks"
(`src/index.html`, `src/assets/css/style.css`, `src/assets/js/i18n.js`, `src/assets/js/main.js`,
`src/404.html`, `src/.htaccess`) with all personal facts left as `TODO` placeholders, because the AI
had no verified information about the student. `node tools/check.js` on that commit: 25/29 PASS,
the 4 FAIL lines were exactly the remaining TODO placeholders.

A copy of those files exactly as the AI first produced them (unchanged, taken with `git show 7d67a1b:<file>`) is saved in
[`first-output/`](first-output/): `src/index.html`, `src/404.html`, `src/.htaccess`, `src/assets/css/style.css`,
`src/assets/js/i18n.js`, `src/assets/js/main.js`, `src/assets/img/favicon.svg` and `tools/check.js`.
It is evidence only and is not deployed.
