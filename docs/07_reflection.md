# Reflection (400-600 words)

## From first prompt to launch

My first prompt was very short: I gave Claude Code the two assignment PDFs, the course template and my
repository link, and asked it to help me do the task. The first usable output was a working one-page site in
Kazakh, Russian and English with every marker the course checker needs, plus a script (`tools/check.js`) that
tests the translations and the page structure. What surprised me was that the AI did not invent anything about
me: every personal fact was left as a `TODO`, and the check script failed (25/29) until I supplied real
information. In the second step I gave my name, major, school, subjects, hobby, achievement, activity, plans and
contact email, and the content was filled in and translated. After that the site changed less than the process
around it: requirements with IDs, a privacy classification, design decisions, diagrams, tests and an AI code review.

The biggest change between the first version and the launched version came from the review. Five suggestions
were made: three were accepted (an accessible name for each language button, a Content-Security-Policy header,
and a guard against an empty email address in the form), one was corrected (the scroll animation was kept, but
sections no longer start fully invisible), and one was rejected (a PHP mail form, because InfinityFree's free plan
blocks outgoing mail and a server form would store personal data).

The hardest part was not the code but the deployment. I thought I had uploaded the site, but the live address
still showed InfinityFree's default page. The agent tested the live URL, found that every file returned 404, and
from my screenshot explained that I had only expanded the `htdocs` folder in the tree instead of opening it.
The upload was then done inside `/htdocs` with "Upload & Unzip", and the site went live.

## What I verified

I did not accept results only because the AI said so. The automated checks pass 29/29. In the browser the
language buttons change the text, the page title and `<html lang>`; Kazakh letters such as ә, қ, ң, ө, ұ, і display
correctly on the hosted site; there is no horizontal scrolling at 375 px; the form shows error messages in the
current language and sends nothing to a server; all files load over HTTPS and `http://` redirects to `https://`;
a wrong address shows my three-language 404 page. I read the Kazakh and Russian texts myself, and one real
mistake was found and fixed: the Russian title used the masculine «студент» instead of «студентка».

## Remaining limitations

- The content is rendered by JavaScript, so without JavaScript only a short notice is shown.
- The contact form uses `mailto:`, so it needs an email app on the visitor's device.
- Automated tests ran in Chromium; other browsers and real phones depend on manual testing.
- Free hosting can be slow or briefly unavailable, and new domains can take time to resolve everywhere.
- The subjects list is short (two courses) and the project list contains only this website.

## Next improvement

I want to add more completed subjects and real projects with screenshots, and generate static HTML for each
language at build time so the content also works without JavaScript and is better for search engines. I would
also add a light/dark switch and test the site with a screen reader.
