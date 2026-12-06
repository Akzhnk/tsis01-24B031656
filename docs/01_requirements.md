# Requirements baseline

All IDs (FR, NFR, US, AC) are defined in [`requirements.csv`](requirements.csv); this file explains the context.

## Target audience

- Teachers and classmates at KBTU who review the TSIS #01 work.
- Future internship recruiters and admissions reviewers who want a short, trustworthy profile.
- Kazakh-, Russian- and English-speaking visitors, on phones as often as on laptops.

## User goals

- Understand quickly who the student is, what they study and what they can do.
- Read the site in their own language and switch language at any moment without getting lost.
- Contact the student without the student exposing a phone number or home address.

## Scope

One static page with eight sections (intro, education, subjects, activities, projects, plans,
contact, privacy), full kk/ru/en translation, responsive layout, accessible navigation,
a mailto-based contact form with client-side validation, a 404 page, hosting on InfinityFree over HTTPS.

## Constraints

- Free hosting only (InfinityFree free subdomain `24b031656.free.nf`); nothing may be bought.
- InfinityFree free plan: no outgoing PHP mail, limited resources, DNS may take up to 72 h.
- Public repository: no secrets or private data, ever.
- Deadline: 6 December 2026, 23:59 (UTC+5).
- Must pass the course's automated browser checks (`data-testid`, `data-section`, `<html lang>`).

## Risks

| Risk | Mitigation |
| --- | --- |
| Oversharing personal data | Classification in `02_content_privacy.md`; no phone/address/grades |
| Incorrect or machine-sounding translations | Student reviews kk and ru text personally |
| AI invents facts about the student | All personal text supplied by the student; `check.js` fails on TODO |
| InfinityFree SSL or DNS delay | Issue the free SSL certificate early; test the public URL after upload |
| Lost source files | Git + GitHub as backup; tag `v1.0` |

## Exclusions

- No login/authentication, no private area, no database, no server-side form handling.
- No photos of other people. No analytics, cookies, ads or external fonts/CDNs.
- No custom (paid) domain.

## Backlog and iterations

| Priority | Item | Iteration | Status |
| --- | --- | --- | --- |
| 1 | Page structure with 8 sections + grader markers (FR-01..05, FR-07, FR-09) | 1 | done |
| 2 | kk/ru/en dictionaries and language switch (FR-01, NFR-08) | 1 | done |
| 3 | Responsive layout + mobile menu (NFR-01, NFR-02) | 1 | done |
| 4 | Automated static checks `tools/check.js` (NFR-07) | 1 | done |
| 5 | Real personal content in 3 languages (FR-02..07) | 2 | in progress |
| 6 | Contact form with localized validation (FR-08) | 2 | done |
| 7 | Accessibility pass: skip link, focus, aria (NFR-03) | 2 | done |
| 8 | Remember language, `?lang=` (FR-10) | 2 | done |
| 9 | Deploy to InfinityFree, HTTPS, hosted tests | 2 | to do |

**Iteration 1** — structure, language switching, responsive layout, checks.
**Iteration 2** — real content, form, accessibility, deployment, testing with another person.
Changes after each supervision checkpoint are recorded in `08_checkpoints.md`.
