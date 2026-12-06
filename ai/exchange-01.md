---
id: 1
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: planning
---
## Prompt summary

Gave the agent both assignment PDFs, the template zip, the InfinityFree screenshot and the repository URL, and asked it to help complete TSIS #01.

## Exact prompt

Attachments: `Lesson 14 - Software Engineering - TSIS 01.pdf`, `tsis01-template 1 (1).zip`, `TSIS 01 Submission Guide 1.pdf`, screenshot of InfinityFree account `if0_43626506` (domain `24b031656.free.nf`).

```
https://github.com/Akzhnk/tsis01-24B031656.       help me to do this
```

## Complete response

> The full transcript is exported from the Claude Code session (see `submission/03_AI_Evidence.pdf`). Final message of the turn:

I've built the website and the first half of the documentation. To finish it I need your real personal details. The assignment fails anything invented, so I left every personal fact as a `TODO`.

**Done so far** (saved as 5 commits on your computer, not pushed to GitHub yet):
- **Website** in `src/`: one page in Kazakh, Russian and English with all eight required sections. It has every marker the grader's script looks for: `lang-kk`, `lang-ru` and `lang-en` buttons, and switching also changes `<html lang>` and the page title; mobile menu, dark mode and a scroll animation; contact form whose error messages are translated and which sends nothing to a server; 404 page and `.htaccess` (UTF-8, HTTPS redirect).
- **Automated checks** in `tools/check.js`: 25 of 29 pass. The 4 failures are the `TODO` placeholders, and they will keep failing until your details are in.
- **Browser test**: at 375 px there's no horizontal scrolling, and the kk/ru/en buttons all work.
- **Docs**: README, AGENTS, LICENSES, `requirements.csv` (10 functional requirements, 8 non-functional, 8 user stories, 11 acceptance criteria), the requirements and design write-ups, the diagrams (sequence, component, sitemap) and the wireframes. Your first prompt is saved as evidence.

**Please send me these**: full name; group; major and years; high school name and years (city only); 4–8 completed subjects with one line each; hobbies, achievements, extracurricular activities; 1–3 projects; future plans; a public email or GitHub only; photo yes/no.

**Only you can do these**: ask one other person to test the site; fill in the real teacher checkpoints in `08_checkpoints.md`; turn on the free SSL certificate in InfinityFree before uploading.

## Output used

Site skeleton (`src/`), `tools/check.js`, README, AGENTS, LICENSES, `requirements.csv`, `01_requirements.md`, `03_design.md`, diagrams, wireframes.

## Problems found

- The agent had no facts about me, so it correctly left TODO placeholders instead of inventing them.
- In the built-in preview, opening `index.html` as a `data:` URL did not load the JS files; the agent switched to a local `http.server` to test.

## Changes made

None to the output itself; I supplied the real personal content in exchange 2.

## Verification sources

- `node tools/check.js` → 25/29 (only TODO failures).
- Browser test at 375×812: `scrollWidth` 375, language buttons change `<html lang>` and text.
- Requirements compared with the Submission Guide (markers, file names, CSV columns).
