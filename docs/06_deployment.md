# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | URL | HTTPS |
| --- | --- | --- |
| InfinityFree (hosting, free subdomain) | https://24b031656.free.nf | yes — valid certificate, http:// redirects to https:// (checked 2026-12-06) |
| GitHub (source) | https://github.com/Akzhnk/tsis01-24B031656 | yes |

## Public URL

https://24b031656.free.nf

## Release tag

`v1.0` — tag on the final commit of 2026-12-06 (the latest commit on `main` at submission). A commit cannot contain its own hash, so the full 40-character SHA is shown by `git rev-parse v1.0` on GitHub/locally and is the one submitted in the MS Form.

## Launch date

2026-12-06

## Steps used

1. InfinityFree → Hosting Accounts → `if0_43626506` → **SSL Certificates** → request the free certificate for `24b031656.free.nf`, add the CNAME it asks for, wait until it is *Active*, then install it.
2. **File Manager** → open `htdocs/` → delete the default `index2.html` if present.
3. Upload the **contents** of `src/`: `index.html`, `404.html`, `.htaccess`, and the `assets/` folder (keep the folder structure).
4. Open https://24b031656.free.nf in a private window and run the hosted checks below.

## Screenshots

- `evidence/hosted-mobile-375-kk.jpg` — live site at 375 px, Kazakh
- `evidence/hosted-mobile-375-kk-photo.jpg` — live site with portrait (update of 2026-12-06)
- `evidence/filemanager-htdocs-after-upload.jpg` — `/htdocs` after Upload & Extract

## Checks on hosted site

| Check | Result |
| --- | --- |
| `http://` redirects to `https://`, valid certificate | PASS — `http://24b031656.free.nf/` ended at `https://24b031656.free.nf/` |
| kk / ru / en buttons switch text and `<html lang>` | PASS — Білім / Образование / Education; lang kk/ru/en |
| Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly | PASS — served as `text/html; charset=UTF-8` |
| All 8 data-sections present and filled | PASS |
| All assets load (`/`, CSS, 2 JS, favicon, 404.html) | PASS — all HTTP 200 |
| 375 px: no horizontal scroll | PASS — scrollWidth 375 |
| Wrong URL shows our trilingual 404 page | PASS — `/does-not-exist` → 404 with our page |
| `.htaccess` headers active | PASS — `Content-Security-Policy` header present |
| Real phone + other browsers (Safari/Firefox) | to do during manual testing |

### Deployment incident

The first upload attempt did not reach the server: the File Manager was showing the top level (`/`) with
`htdocs` only expanded in the tree, so the live site kept showing InfinityFree's default `index2.html` and every
site file returned 404 (checked twice from the browser). Fix: opened `htdocs` itself (path `/htdocs`), then used
**Upload & Unzip → Zip & Extract** with the release zip. After that all files returned 200.

### Update: portrait photo and caching fix

The portrait was added and uploaded the same way (Upload & Unzip into `/htdocs`). The re-test showed old content, because InfinityFree serves every file with `Cache-Control: max-age=2592000` (30 days). Fixed with versioned asset URLs (`?v=2`) and `Cache-Control: no-cache` for HTML in `.htaccess`; confirmed with response headers and a fresh load (T-23).

After the refactoring (T-24) and the second review (R-06..R-12), the site was uploaded again the same way with assets at `?v=4` (commit `c738dfd`). Live check on 2026-12-06: page loads `style.css/i18n.js/main.js?v=4`; kk/ru/en switch `html lang`, translated aria-labels and photo alt; raw HTML title is the Kazakh title; `/does-not-exist` returns 404 with the ҚАЗ/РУС/ENG links; CSP present; HTML `Cache-Control: no-cache`.

After the manual test (D-06, header fix) the site was uploaded a third time with assets at `?v=5` (commit `d649a2b`). Live check on 2026-12-06: server HTML references `style.css?v=5`, Kazakh raw title, `no-cache` and CSP headers; in kk/ru/en the header shows the menu button at 375 and 1000 px and one line with the full name at 1440 px; no horizontal scroll. Note: one browser that had loaded the very first version (before the `no-cache` header existed) still showed that old cached page until the URL changed; such visitors get the new version after a reload with a new URL or when their 30-day cache expires.

## Hosting limitations

- InfinityFree free plan: new domains can take up to 72 h to resolve everywhere (DNS caching).
- No outgoing PHP mail on the free plan (why the form uses `mailto:`).
- Occasional free-host downtime / resource limits; InfinityFree may inject nothing into pages, but the dashboard shows ads.
- InfinityFree caches files for 30 days by default; bump `?v=N` in `index.html` whenever CSS/JS change.
- `mod_headers` headers in `.htaccess` may be ignored if the module is unavailable on the server.
