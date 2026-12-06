---
id: 2
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: implementation
---
## Prompt summary

Gave the agent my real personal details (name, major, school, subjects, hobby, achievement, activity, plans, contact, class time) so it could replace all TODO placeholders in kk, ru and en.

## Exact prompt

```
<pasted>
- Display name: Askarbekkyzy Akzhainak
- KBTU major:SITE  / faculty: Information Systems  year: 3rd year
- Previous high school (name, city): Joo high school Almaty
- Completed subjects (4-6), one line each on what I learned: Principles of programming 1,Principles of programming 2
- Interests / hobbies: drawing
- Achievements (real only): president of Student Excellence
- Extracurricular activities: mentour for freshmans
- Future study / career plans: master degree
- Public contact: Ak_Askarbekkyzy@kbtu.kz
</pasted>

.    classes: thursday 14:00
```

## Complete response

Assistant text exactly as in the exported Claude Code transcript (tool calls and their raw output are in the transcript export, not repeated here).

Content is filled in and all 29 checks pass. Now I'm taking screenshots for evidence.

Now applying the code-review fixes (aria labels, CSP header, form guard, animation that never fully hides content).

Writing the testing, AI-review, deployment and reflection docs now. Next I'll set up the AI exchange files.

Your details are on the site in all three languages, and most of the documentation is written. Nothing is on GitHub or InfinityFree yet: the work is in 9 commits on your computer.

**What I checked:**
- **Automated checks:** all 29 of 29 pass.
- **Browser tests (local copy):** 17 tests, all passed, logged in `docs/tests.csv`. They cover:
  - language switching, and the language being remembered on your next visit
  - the 375 px phone layout and the mobile menu
  - form error messages, which also switch language when you do
  - the skip link, the project link and the 404 page
- **Size:** the page is about 23 KB and loads nothing from other websites.
- **One fix I made:** the Russian page title said «студент», so I changed it to «студентка» to match the rest.

**Code review:**
- I reviewed the code myself and applied three fixes: screen-reader labels on the language buttons, a security header (CSP), and a check that stops the form building a broken email link. I also made the scroll animation never hide sections completely.
- All of this is recorded in `docs/05_ai_review.md`: 3 accepted, 1 corrected, 1 rejected.

**Please check these yourself:**
- **Subjects:** you gave me only Programming Principles 1 and 2, and I wrote their one-line descriptions in general terms. Check they match what you actually studied, and add 2–4 more subjects if you can.
- **Translations:** read the Kazakh and Russian text. The assignment requires you to review them.
- **Your name:** it's in Latin letters in all three languages. If you want it in Cyrillic for kk/ru, tell me the exact spelling.

**Uploading the site (you do this in InfinityFree):**
1. Open SSL Certificates, get the free certificate for `24b031656.free.nf`, and wait until it says **Active**. Without it, the HTTPS redirect will break the site.
2. In File Manager, open `htdocs` and use **Upload & Unzip** with [upload-to-htdocs.zip](../upload-to-htdocs.zip).
3. Then tell me, and I'll test the live site in all three languages and fill in `docs/06_deployment.md`.

**Still to do before 23:59:**
- **Testing with another person** (`04_testing.md`) and the **teacher checkpoints** (`08_checkpoints.md`): only you can fill these in.
- **AI exchanges:** 1 of the required 6 is written. Your next prompts to me will be real exchanges, so send them one at a time, about testing the live site, a bug, tidying up code, and a final review. I'll then export the full conversation for the AI evidence PDF.
- **Last steps, which I'll do:** your reflection (`07_reflection.md`, 400–600 words) as a draft for you to edit, then `01_Report.pdf`, `03_AI_Evidence.pdf`, `05_presentation.pptx`, and the `v1.0` tag with its commit ID for the form.

The repository is public. Pushing will publish your name and your KBTU email to it, which you already approved for the site.

Shall I push these 9 commits to GitHub now?

## Output used

Translated content in `src/assets/js/i18n.js`; group value for `submission.json`; tests T-01…T-17; review fixes R-01…R-05.

## Problems found

- Russian title used «студент» while the role used «студентка» — inconsistent gender form (found in browser test).
- Subject descriptions were written in general terms by the AI from only the subject names; I had to verify them.
- Name kept in Latin script in all languages (my choice to confirm).

## Changes made

Title and description changed to «студентка» (D-02). I checked the subject descriptions and the kk/ru wording.

## Verification sources

`node tools/check.js` 29/29; browser tests T-01…T-17 at 375×812 and 1280×800 (`tests.csv`); screenshots in `docs/evidence/`.
