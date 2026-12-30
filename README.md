# elvladislavo — website

Static site. HTML, CSS and vanilla JavaScript, no build step and no framework.
Upload the folder to any host and it runs.

```
index.html          Home (single page, PL/EN/RU)
404.html            Not-found page (fully self-contained)
privacy.html        Privacy policy (all three languages in one file)
robots.txt
sitemap.xml
site.webmanifest
favicon.ico         Root fallback for browsers that ask for it unprompted
.nojekyll           Stops GitHub Pages running the files through Jekyll
css/style.css       Swiss grid: tokens, layout, every section
css/fonts.css       Inter Tight, self-hosted (Latin, Latin-Ext, Cyrillic)
js/i18n.js          All copy in PL / EN / RU
js/site.js          Language switch, nav state, mobile menu, services, form
assets/             Images, favicons, OG card
```

---

## Deploying

Every internal path is **relative**, so the site works both at a domain root
(`elvladislavo.com`) and inside a subfolder (`you.github.io/repo-name/`)
with no changes.

### GitHub Pages

`index.html` has to sit at whatever folder Pages is pointed at — not one
level below it.

1. Put the **contents** of this folder at the repository root, so the repo
   contains `index.html`, `css/`, `js/`, `assets/`… directly. If you commit
   the `elvladislavo/` folder itself, Pages serves `/repo-name/elvladislavo/`
   and `/repo-name/` shows nothing.
2. Settings → Pages → Source: **Deploy from a branch**, branch `main`,
   folder `/ (root)`. (Choose `/docs` instead only if you put the files there.)
3. Give it a minute, then load `https://<you>.github.io/<repo-name>/`.

Keep `.nojekyll` in the repo — without it Pages runs the upload through
Jekyll, which silently drops any file or folder whose name starts with `_`.

**Still seeing an unstyled page?** Hard-reload (Ctrl/Cmd + Shift + R) —
GitHub's CDN caches aggressively, and a browser that already fetched the
broken version will hold on to it. Then open DevTools → Network and check
whether `css/style.css` returns 200; a 404 there means `index.html` isn't at
the folder Pages is serving.

### Custom domain later

When `elvladislavo.com` is registered, point it at Pages (or any host) and
nothing in the markup needs editing. The absolute URLs in `robots.txt`,
`sitemap.xml`, the canonical tag and the Open Graph tags already name that
domain — which is what you want: search engines credit the real domain rather
than the temporary Pages URL.

---

## Before you go live

Four things need your input. Everything else is done.

**1 · Email address.** The site uses `hello@elvladislavo.com` throughout.
If that isn't the address you want, replace it in `index.html` (three places
plus the JSON-LD), `js/site.js` (the `MAIL` constant), `404.html` and
`privacy.html`.

**2 · Contact form delivery.** There is no back end. The form validates,
blocks spam with a honeypot, then composes the message and hands it to the
visitor's mail client. It works out of the box on a plain static host.

To have it submit directly instead, set one constant near the top of the form
section in `js/site.js`:

```js
var ENDPOINT = 'https://formspree.io/f/xxxxxxx';   // or Basin, or your own handler
```

Anything that accepts a JSON `POST` works. The payload is
`{ name, email, need, message, lang }`.

**3 · Privacy policy details.** `privacy.html` is written and legally
structured but has two placeholders marked in an HTML comment:
`[LEGAL NAME]` / `[NAZWA]` and `[ADDRESS]` / `[ADRES]`. Section 6 also names
the hosting provider generically — worth naming yours once you've picked one.

**4 · Domain.** Every canonical URL, `hreflang`, Open Graph tag, the sitemap
and the JSON-LD point at `https://elvladislavo.com`. If the domain changes,
search-and-replace it.

---

## Portfolio images

The Work section shows real screenshots: `assets/work-kameralny-shot-*` and
`assets/work-zhyvitsa-shot-*` (AVIF and WebP at 1200 and 2400 wide, JPEG
fallback). They render in greyscale and turn to colour on hover. To replace
one, drop new files in at the same names; the `<picture>` markup handles
`srcset`/`sizes`.

---

## Language

**Polish is the default.** The HTML source, the `<title>`, the meta
description, the Open Graph tags and the JSON-LD are all written in Polish and
`<html lang="pl">` — so that is the version search engines index, which is
what you want for `tworzenie stron internetowych`, `strony dla firm` and the
rest of the Polish keyword set.

A visitor whose browser is not set to Polish is switched to English in the
first frame, before anything is painted.

Selection order: `?lang=pl` / `?lang=en` in the URL → a language the visitor
previously **clicked** → browser language → English.

Only a deliberate pick is remembered. An auto-detected language is
re-detected on every visit, so someone who happens to browse in English once
is not locked out of Polish forever.

All three languages live in one dictionary in `js/i18n.js`, keyed by
the `data-i18n` attributes in the markup. **Edit copy in the dictionary, not
in the HTML** — the HTML only holds the Polish strings for the first paint,
and changing one without the other makes the two languages drift apart.

To flip the default back to English, swap the static strings, `<html lang>`
and the head metadata; the detection logic itself needs no change.

---

## Notes on how it's built

**Swiss grid.** One 12-column grid (24 px gutter, margins from 20 to 80 px),
one typeface, flush-left ragged-right, black on white with a single red
(`#E30613`, 4.6:1 on white). Every section follows the same rule: its label
sits in columns 1–3 and everything else starts at column 4. Below 900 px it
all stacks into one column. The tokens (colours, type scale, gutter, margin)
are at the top of `css/style.css`.

**Fonts are served from this origin**, declared in `css/fonts.css`: Inter
Tight, one variable file per script (Latin, Latin-Extended for Polish,
Cyrillic for Russian), so a reader downloads only the alphabet on screen.
The Latin file is preloaded. `404.html` is the exception: a host serves it
for any missing URL at any depth, so it loads no file of its own and renders
in the system stack (Helvetica / Arial).

**No motion engine.** The page stays still: the only transitions are a
greyscale-to-colour change on the portfolio images, the arrow nudging on
row links and the accordion sign, and all of them stop under
`prefers-reduced-motion`.

**First paint.** The markup ships in Polish. For an EN or RU visitor the
head script marks the page and it is held for one frame until `js/site.js`
has swapped the copy, with a 1.2 s fail-safe so a script failure can never
leave the page blank.

**Accessibility.** Semantic landmarks, one `h1`, ordered headings, visible
2px focus rings, labelled inputs, `aria-expanded` on the accordion and menu,
`role="alert"` on field errors, a skip link, 44 px touch targets.

**SEO.** Unique title and description per language, canonical, `hreflang`
alternates, Open Graph and Twitter cards, and JSON-LD describing the studio,
its services, price floors and both real projects. The copy claims a strong
technical foundation and never promises rankings.

**Performance.** No libraries, no framework. AVIF/WebP with JPEG fallback,
`srcset`/`sizes`, lazy loading below the fold, explicit `width`/`height` on
images so nothing shifts as they land.

---

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Open it over `http://` rather than double-clicking the file — `file://` blocks
the browser storage the language switch uses.
