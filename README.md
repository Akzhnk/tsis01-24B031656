# TSIS #01 personal website

## Student

- Student ID: 24B031656
- University: Kazakh-British Technical University (KBTU)

## Links

- Website: https://24b031656.free.nf
- Repository: https://github.com/Akzhnk/tsis01-24B031656
- Release: tag `v1.0`

## Scope

A one-page personal website in **Kazakh, Russian and English** that presents my education at KBTU,
my major, previous high school, completed subjects, hobbies, achievements, extracurricular
activities, projects, future plans, contact links and a short privacy statement.
It is static (HTML, CSS, vanilla JavaScript), has no login and stores no visitor data.
Hosted on InfinityFree over HTTPS.

## How to run

No build step and no dependencies.

```bash
# preview locally
python3 -m http.server 8123 --directory src
# then open http://localhost:8123

# run the automated checks (Node.js 18+)
node tools/check.js
```

Build submission files (pandoc + Chrome, `pip install python-pptx`):

```bash
python3 tools/build_pdfs.py   # submission/01_Report.pdf, 03_AI_Evidence.pdf
python3 tools/build_pptx.py   # submission/05_presentation.pptx
```

Deploy: upload the **contents** of `src/` (including `.htaccess`) into `htdocs/` with the
InfinityFree File Manager or FTP. See `docs/06_deployment.md`.

## Repository map

```
src/                  website, uploaded as-is to htdocs/
  index.html          page structure (no text, only i18n keys)
  404.html            error page in 3 languages
  .htaccess           UTF-8, HTTPS redirect, 404, security headers
  assets/css/style.css
  assets/js/i18n.js   ALL visible text, one dictionary per language (kk, ru, en)
  assets/js/main.js   language switching, rendering, mobile menu, form validation
  assets/img/         favicon
tools/check.js        automated static checks (keys, markers, links, secrets)
tools/build_pdfs.py   builds the report and AI-evidence PDFs from docs/ and ai/
tools/build_pptx.py   builds the presentation
docs/                 requirements, privacy, design, testing, review, deployment, reflection
docs/diagrams/        Mermaid sources, sitemap, wireframes
docs/evidence/        initial prompt, first output, screenshots
ai/                   AI exchanges (exact prompts and responses)
submission/           files for the submission form
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
