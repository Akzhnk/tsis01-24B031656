# Design

## Sitemap and wireframes

- Sitemap: [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd) — one page with eight anchored sections plus a 404 page.
- Wireframes (desktop and mobile): [`diagrams/wireframes.md`](diagrams/wireframes.md).

## UML diagrams

- Sequence diagram (language switching): [`diagrams/sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd)
- Component diagram: [`diagrams/component.mmd`](diagrams/component.mmd)

Both are Mermaid sources and render directly on GitHub.

## Architecture and page structure

Static site, no build step, three layers kept separate:

| Layer | File | Responsibility |
| --- | --- | --- |
| Structure | `src/index.html` | Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), `data-section` markers, `data-i18n*` keys — no visible text |
| Content | `src/assets/js/i18n.js` | All text for kk, ru, en (`window.I18N`) and public contact links |
| Presentation | `src/assets/css/style.css` | Design tokens, layout, dark mode, animations |
| Behaviour | `src/assets/js/main.js` | Language switching, list/card rendering, mobile menu, form validation, scroll reveal |
| Server config | `src/.htaccess` | UTF-8 charset, HTTPS redirect, custom 404, security headers |

## Navigation

A sticky header holds the name, six section links and the language switch. Under 1180 px the
section links collapse behind a menu button (`aria-expanded`, closes on link click or Esc).
The language buttons are **never** hidden in the menu, so a visitor can switch language from any
scroll position in one tap. A skip link jumps to `<main>`.

## Language switching

`main.js` chooses the start language in this order: `?lang=` in the URL → saved choice in
`localStorage` → browser language → Kazakh. `applyLang(lang)` then sets `<html lang>`, `<title>`,
the meta description, every `[data-i18n]` text, rebuilds lists/cards, updates `aria-pressed` on the
buttons, re-translates any visible validation message, saves the choice and updates the URL with
`history.replaceState` (no reload, scroll position is kept). See the sequence diagram.

## Storage

No server-side storage. The only stored value is `site-lang` in the visitor's `localStorage`.
The contact form builds a `mailto:` link, so the message goes from the visitor's own email app.

## Design decisions and trade-offs

**D-01 — Client-side i18n (one HTML + JS dictionaries) instead of three separate HTML files.**
- *Pro:* one structure, so kk/ru/en can never drift apart; instant switching without reload and without losing scroll position; `check.js` can prove all keys exist in all languages.
- *Con:* text is rendered by JavaScript, so visitors with JS disabled only see a `<noscript>` notice, and search engines see less static text. Accepted because the audience uses modern browsers and the grader runs a real browser.

**D-02 — `mailto:` form instead of a PHP form that sends email.**
- *Pro:* InfinityFree's free plan blocks outgoing PHP mail; no server code means no spam, no stored personal data and nothing to secure on the server.
- *Con:* the visitor needs an email app configured; no delivery confirmation. Mitigated by also showing the address as a plain link.

**D-03 — No frameworks, fonts or CDNs.**
- *Pro:* zero external requests (privacy, speed, no license work, no http/https mixed-content risk).
- *Con:* more hand-written CSS; system fonts look slightly different on each OS.

## Reused components

None. No third-party code, icons or images are used — see `LICENSES.md`.
