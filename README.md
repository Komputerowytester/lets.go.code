# lets.go.code

A static marketing site for **lets.go.code**, a freelance/agency brand
building websites for clients. Plain HTML5 + CSS3 + vanilla JS — no
frameworks, no bundler, no build step. Open `index.html` directly in a
browser or serve it from any static host, including GitHub Pages.

The site is **Polish only** (`lang="pl"`), green-themed, and targets
https://letsgocode.pl/. Sections: Hero, Portfolio, Services, Process, FAQ, Contact.

**Open placeholders:** `[TELEFON]`, `[GODZINY OTWARCIA]` and the portfolio links
(`[PORTFOLIO LINK]` comment in `index.html`). The contact form uses `mailto:`
(no backend), so it is not a live form service. Deploy to home.pl is a separate,
owner-approved step; add a `CNAME` only then.

> Note: the sections below were written for the earlier bilingual version; the
> language toggle and `js/i18n.js` no longer exist.

## Why a single page, not multiple pages

This is a single-page site with anchor navigation (`#services`, `#process`,
`#ai`, `#contact`) rather than separate pages. For a marketing site of this size
(one audience, one funnel toward "contact us"), a single page:

- keeps the whole pitch scannable in one scroll, which is how most visitors
  actually browse a small agency site,
- avoids duplicating the header/footer/nav across multiple HTML files (there's
  no templating step to share partials, since this is deliberately build-free),
- means one clean URL to share, and simpler GitHub Pages hosting.

If the site grows to the point where individual case studies or a blog need
their own long-form pages, that's a natural place to split into multi-page
(e.g. `work/project-slug.html`) without touching the rest of the structure.

## Project structure

```
index.html                     Single-page site (all sections + anchor nav)
css/styles.css                 All styles, design tokens at the top (:root)
js/i18n.js                     English/Polish translation strings ({ en: {...}, pl: {...} })
js/main.js                     Theme toggle, language toggle, mobile nav, scroll reveal, form handling
images/                        See images/README.md for what's here and how to use it
favicon.svg                    Simple monospace "</>" mark; swap for your own
.nojekyll                      Tells GitHub Pages to serve files as-is (no Jekyll build)
.github/workflows/deploy.yml   GitHub Actions workflow to deploy to Pages
```

All asset references in `index.html` use **relative paths**
(`./css/styles.css`, `./js/main.js`, `./favicon.svg`, `./images/...`) — never
root-absolute paths like `/css/styles.css`. This is required because GitHub
Pages project sites are served from a subpath
(`https://<username>.github.io/<repo>/`), not the domain root.

The only absolute URLs in the page are the `canonical`, `og:url`, `og:image`
and `twitter:image` meta tags, which social crawlers cannot resolve relatively.
They point at `https://komputerowytester.github.io/lets.go.code/` — update them
if the repo is renamed or moved to a custom domain.

## Positioning

The copy is deliberately written as a **new studio**: the hero says so, and the
hero stat reads **3 websites delivered** rather than an inflated number. If that
count changes, update it in **two** places — the `<span class="stat-num">` in
`index.html` and, if the wording changes, `hero.stat1` in both language blocks
of `js/i18n.js`.

The **AI** section states the studio's position plainly: we work *with* AI —
comparing approaches, second opinions on accessibility and performance, quick
research, an extra pass over finished work — but the code itself is still typed
by hand, with no generated bundles and nothing in the repo that can't be
explained line by line. The same framing is echoed in the hero stat
(`100% hand-written code`), the "Development" service card, the "Build" process
step, and the hero terminal animation (`pairing with ai` → `writing code by
hand`). Keep those consistent if you reword any of them: the whole point is
that AI is a collaborator, not the author.

## Sections

The page currently has: **Hero**, **Services** (4 cards), **Process** (4-step
timeline), **AI** (3 cards), and **Contact** (form + details). Background
rhythm alternates Services (`.section-alt`) → Process → AI (`.section-alt`) →
Contact, so Contact stays on the plain background where the elevated form card
reads clearly against it. The Portfolio/Projects grid and
the Testimonials section have been removed — their HTML, CSS (`.project-*`,
`.thumb-*`, `.tags`, `.quote-card`, `.avatar`), and nav/footer anchor links
are gone, and the remaining sections were re-banded as described above, so the
page still reads with clear visual rhythm instead of looking like a chunk is
missing.

If you want to bring either section back later, `images/README.md` still has
some real screenshots dropped in (`images/1.png`–`4.png`) that could seed a
new portfolio grid. They are not referenced by the page today, so they cost
visitors nothing — they only add to the size of the repo.

## Bilingual support (PL/EN)

- A language toggle (`EN / PL`) sits in the header, next to the theme toggle.
- All UI strings live in `js/i18n.js` as a flat `{ en: {...}, pl: {...} }`
  object (`js/i18n.js` must load **before** `js/main.js` — see the `<script>`
  order at the bottom of `index.html`). Elements are marked with
  `data-i18n="key"` (for text content) or `data-i18n-aria="key"` (for
  `aria-label`s), and `js/main.js` swaps them in on load and on toggle.
- **Default language**: English, unless the visitor's browser reports Polish
  (`navigator.language` starting with `pl`) — in which case Polish is used by
  default. Once the visitor picks a language explicitly, that choice is saved
  to `localStorage` (`lgc-lang`) and wins on future visits.
- The `<html lang="...">` attribute is updated on every switch, and the stored
  language is also applied by the inline script in `<head>` so the very first
  paint already carries the right `lang`.
- Translated too, not just body copy: the `<title>`, the `<meta name="description">`,
  every `aria-label` (nav landmarks, social lists, the language group, the
  hero stats list, the theme/menu toggles), the hero terminal animation, the
  contact form's mailto subject/body, and both form status messages.

Both language blocks must carry the **same set of keys**. To add a new UI
string: add the English and Polish values under the same key in both blocks of
`js/i18n.js`, then reference that key via `data-i18n="your.key"` (or
`data-i18n-aria="..."`) on the element.

## Theme (dark / light)

- Dark is the default. The toggle writes `data-theme="light"`/`"dark"` on
  `<html>` and saves it to `localStorage` (`lgc-theme`); with nothing stored,
  the site follows `prefers-color-scheme` and reacts live if the OS setting
  changes.
- The small inline script at the top of `<head>` applies the stored theme
  **before the stylesheet loads**, so there is no flash of the wrong theme on
  reload. It also sets the `js` class used by the scroll-reveal CSS and keeps
  the `theme-color` meta tag in sync. If you change the storage keys or the
  background colors, update that script too — it deliberately duplicates a few
  values from `js/main.js` and `css/styles.css`.

## Customizing content

Everything is plain HTML — open `index.html` and edit directly (remember to
update **both** the HTML default text and the matching key in `js/i18n.js`,
since the translator overwrites the HTML text on load):

- **Brand / copy** — hero heading, tagline, and section copy near the top of
  each `<section>`.
- **Services / AI** — the 4 cards under `id="services"` and the 3 under
  `id="ai"`; icons are inline SVGs, swap the `<path>` data or the whole `<svg>`
  block. Card grids use `.grid-4` / `.grid-3`, which collapse to 2 columns at
  980px and 1 column at 760px.
- **Process steps, contact details, social links** — edit the text/links
  directly in their sections (and the corresponding keys in `js/i18n.js`).
- **Colors / fonts** — edit the CSS custom properties at the top of
  `css/styles.css` (`--accent`, `--accent-ink`, `--btn-grad-*`, `--term-*`,
  `--bg`, `--font-mono`, `--font-sans`, etc.). Both dark and light theme values
  live there. Note that `--accent` is intentionally *darker* in the light theme
  than in the dark one: it is used as a text color, so it has to clear WCAG AA
  (4.5:1) against `--bg` in both themes. The primary button keeps the bright
  brand gradient through its own `--btn-*` tokens, which do not change with the
  theme so its dark ink always passes.
- **Favicon** — replace `favicon.svg`, or add a PNG/ICO and update the
  `<link rel="icon">` tag in `<head>`.
- **Social preview** — `images/og-image.png` (1200×630) is the card shown when
  the URL is shared. Replace it with your own art at the same size and the meta
  tags need no changes.

### Social links

The header/footer and contact section link to a single GitHub profile
(`https://github.com/Komputerowytester`). LinkedIn and X links were removed
because they pointed at the platforms' bare homepages rather than real
profiles. To add them back, copy the `<li>` block inside `.social-links` in
**both** the contact section and the footer, swap the `<svg>` and the `href`,
and add a matching `contact.social.*` key to both language blocks in
`js/i18n.js` for the `data-i18n-aria` label.

## Contact form (no backend)

The contact form under `id="contact"` has no server behind it. As shipped,
`js/main.js` intercepts the submit and opens the visitor's email client with
a pre-filled `mailto:` link to `Komputerowytester@gmail.com` (update that
address in `js/main.js`, in the `CONTACT_EMAIL` constant, and in the contact
section of `index.html`).

The form never fails silently: a hint under the button explains up front what
"send" does, invalid submissions get the browser's own validation plus a
status message, and a successful submit writes a status line naming the
address to write to in case no mail client is registered.

To wire up real form submissions instead, pick one:

1. **[Formspree](https://formspree.io/)** — set
   `<form action="https://formspree.io/f/your-id" method="POST">` and remove
   the JS mailto handling in `main.js`.
2. **Netlify Forms** — add `data-netlify="true"` and a hidden
   `<input type="hidden" name="form-name" value="contact">` to the form, and
   host on Netlify instead of/alongside GitHub Pages.
3. **[EmailJS](https://www.emailjs.com/)** — load their SDK and call
   `emailjs.sendForm()` from the submit handler in `js/main.js` with your
   service/template IDs.

## Deploying to GitHub Pages

This repo includes `.github/workflows/deploy.yml`, which deploys the site on
every push to `main` using GitHub's official Pages actions
(`actions/upload-pages-artifact` + `actions/deploy-pages`). Because the site
lives at the repo root with no build step, the workflow uploads `path: .`
as-is. Setup:

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually via **Actions → Deploy to
   GitHub Pages → Run workflow**). The site is published at
   `https://<username>.github.io/<repo-name>/` — for this repo,
   `https://komputerowytester.github.io/lets.go.code/`.

### Alternative: no Actions, deploy from a branch

If you'd rather not use Actions, you can skip the workflow file entirely:

1. **Settings → Pages → Build and deployment → Source**: choose
   **Deploy from a branch**.
2. Branch: `main`, folder: `/ (root)`.
3. Save. GitHub will publish the current `main` branch as-is — since this is
   a static site with no build step, that's all that's needed. The `.nojekyll`
   file at the repo root keeps Jekyll from reprocessing the files on this path.

Either approach works; the Actions workflow is included because it's the more
current, explicit method and makes the deploy step visible/auditable in the
**Actions** tab.

### Repo name / custom domain

- The site is written to work from a project subpath
  (`/<repo-name>/`), so it works regardless of what you name the repo — no
  hardcoded absolute paths in asset references.
- If you rename the repo, the page still loads, but update the absolute URLs
  in the `canonical` / `og:url` / `og:image` / `twitter:image` meta tags in
  `index.html`, since those can't be relative.
- **Custom domain**: add a `CNAME` file at the repo root containing just your
  domain (e.g. `letsgocode.dev`), then configure the DNS records per
  [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
  With a custom domain at the root, the site is served from `/`, so relative
  paths still work unchanged.

## Accessibility & performance notes

- Semantic landmarks (`header`, `nav`, `main`, `section[aria-labelledby]`,
  `footer`), a skip-to-content link, an unbroken `h1 → h2 → h3` heading order,
  and visible focus states on every interactive element.
- Color choices meet WCAG AA contrast in both the dark (default) and light
  themes. The hero terminal keeps its own always-dark surface (`--term-*`) so
  its mint-on-black text stays readable when the rest of the page is light.
- Anchor targets carry `scroll-margin-top`, so jumping to `#services` etc.
  doesn't hide the heading behind the sticky header.
- On mobile the collapsed nav is `visibility: hidden` **and** marked `inert`,
  so its links can't be reached by keyboard while the menu is closed; `Escape`
  and an outside click both close it.
- All motion (scroll reveals, hero typewriter, smooth scroll) is disabled
  when the OS/browser reports `prefers-reduced-motion: reduce`.
- Scroll-reveal only hides content once JS is confirmed running (the `js`
  class), so the page stays fully readable if the script is blocked.
- No external fonts, icon libraries, or image CDNs — system font stacks and
  inline SVG icons only, so there are zero third-party network requests. The
  only images the page loads are `favicon.svg` and, for social crawlers,
  `images/og-image.png`.
- If you add real photos, keep `loading="lazy" decoding="async"` on any
  below-the-fold `<img>` (see `images/README.md`).
