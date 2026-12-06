# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | URL | HTTPS |
| --- | --- | --- |
| InfinityFree (hosting, free subdomain) | https://24b031656.free.nf | to confirm after SSL is issued |
| GitHub (source) | https://github.com/Akzhnk/tsis01-24B031656 | yes |

## Public URL

https://24b031656.free.nf

## Release tag

`v1.0` — full commit SHA: *(fill in from `git rev-parse v1.0`)*

## Launch date

*(fill in the real upload date)*

## Steps used

1. InfinityFree → Hosting Accounts → `if0_43626506` → **SSL Certificates** → request the free certificate for `24b031656.free.nf`, add the CNAME it asks for, wait until it is *Active*, then install it.
2. **File Manager** → open `htdocs/` → delete the default `index2.html` if present.
3. Upload the **contents** of `src/`: `index.html`, `404.html`, `.htaccess`, and the `assets/` folder (keep the folder structure).
4. Open https://24b031656.free.nf in a private window and run the hosted checks below.

## Screenshots

*(add to `docs/evidence/`: hosted-desktop-kk.png, hosted-mobile-ru.png, hosted-en.png, ssl-active.png)*

## Checks on hosted site

| Check | Result |
| --- | --- |
| `http://` redirects to `https://`, padlock shown | |
| kk / ru / en buttons switch text and `<html lang>` | |
| Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly | |
| All header links scroll to their section | |
| Contact form errors appear; valid form opens email app | |
| Phone (real device): no horizontal scroll, menu works | |
| `/does-not-exist` shows the 404 page | |
| No console errors / missing files (DevTools → Network) | |

## Hosting limitations

- InfinityFree free plan: new domains can take up to 72 h to resolve everywhere (DNS caching).
- No outgoing PHP mail on the free plan (why the form uses `mailto:`).
- Occasional free-host downtime / resource limits; InfinityFree may inject nothing into pages, but the dashboard shows ads.
- `mod_headers` headers in `.htaccess` may be ignored if the module is unavailable on the server.
