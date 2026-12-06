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

Assistant text exactly as in the exported Claude Code transcript.

Building the site skeleton now (HTML done; next: translations, styles, script).

Site skeleton and checks are done; now testing the mobile layout in the browser.

Mobile test passed (no horizontal scroll, all 3 languages switch). Now writing the repo docs (README, AGENTS, requirements, design diagrams).

I've built the website and the first half of the documentation. To finish it I need your real personal details. The assignment fails anything invented, so I left every personal fact as a `TODO`.

**Done so far** (saved as 5 commits on your computer, not pushed to GitHub yet):
- **Website** in `src/`: one page in Kazakh, Russian and English with all eight required sections. It has every marker the grader's script looks for:
  - `lang-kk`, `lang-ru` and `lang-en` buttons, and switching also changes `<html lang>` and the page title
  - mobile menu, dark mode and a scroll animation
  - contact form whose error messages are translated and which sends nothing to a server
  - 404 page and `.htaccess` (UTF-8, HTTPS redirect)
- **Automated checks** in `tools/check.js`: 25 of 29 pass. The 4 failures are the `TODO` placeholders, and they will keep failing until your details are in.
- **Browser test**: at 375 px there's no horizontal scrolling, and the kk/ru/en buttons all work.
- **Docs**: README, AGENTS, LICENSES, `requirements.csv` (10 functional requirements, 8 non-functional, 8 user stories, 11 acceptance criteria), the requirements and design write-ups, the diagrams (sequence, component, sitemap) and the wireframes. Your first prompt is saved as evidence.

**Please send me these** (in any language; I'll translate, then you check the Kazakh and Russian):
1. Full name, as you want it shown on the site
2. Your group: `Tue, 13 - 16`, `Tue, 16 - 19` or `Thu, 14 - 17`
3. Your major at KBTU and your years there (e.g. 2024–2028)
4. Your high school's name and years (city only, no address)
5. 4–8 subjects you've completed, with one line about what you learned in each
6. Hobbies, achievements, and extracurricular activities (clubs, volunteering, competitions)
7. 1–3 projects, with a GitHub link if they're public
8. Future plans: study and career
9. A public email for the contact section, or GitHub only
10. A photo of yourself: yes or no (optional)

**Only you can do these, and the assignment says to report only real ones:**
- Ask one other person to test the site and note what they found.
- Fill in the real teacher checkpoints in `08_checkpoints.md`.
- In InfinityFree, turn on the free SSL certificate for `24b031656.free.nf` before uploading. If you skip it, the HTTPS redirect will break the site.

Once you reply, I'll fill in the content and finish the remaining docs and the test sheet (`tests.csv`). Then I'll build the report PDF, the AI evidence PDF and the presentation, help you upload and test the live site, and push and tag `v1.0` after you approve. The deadline is tonight at 23:59.

If you want to keep this work, I can move this session to a folder you choose.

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
