# images/

## What's here

- `og-image.png` — the 1200×630 social preview card, referenced by the
  `og:image` / `twitter:image` meta tags in `index.html`. It is the only image
  in this folder the site actually points at, and it is only fetched by social
  crawlers, never by visitors loading the page. Replace it with your own art at
  the same size and no markup changes are needed.
- `1.png`–`4.png` — screenshots of previous client/example sites (e.g. a 3D
  printing shop, a Minecraft community site, and a couple of freelance
  portfolio homepages). They aren't referenced anywhere in `index.html` right
  now — the current page has no Portfolio/Projects section (see the main
  `README.md`), so there's no grid for them to sit in. They're also full-size
  and uncompressed (~1.5 MB together), so compress them before using them on
  the page. Keep them here if you plan to rebuild a portfolio section later;
  otherwise feel free to delete them.
- `README.md` — this file.

## Adding images back into the page

- **Portfolio screenshots** — if you re-add a projects/portfolio section,
  reference images like:
  ```html
  <img src="./images/1.png" alt="Descriptive alt text for this project" loading="lazy" decoding="async" width="1200" height="750">
  ```
  Keep `loading="lazy"` on every image below the fold, and set `width`/`height`
  so the browser can reserve space and avoid layout shift.

- **Open Graph / social preview image** — already in place as `og-image.png`
  (1200×630px). If you swap it, keep the dimensions so the `og:image:width` /
  `og:image:height` meta tags stay accurate.

- **Favicon** — the site currently uses `favicon.svg` at the project root.
  If you want a PNG/ICO fallback for older browsers, add `favicon.png` /
  `favicon.ico` here or at the root and add matching `<link rel="icon">` tags.

Keep filenames lowercase, hyphenated, and reasonably compressed (WebP or
optimized JPG/PNG) to keep the site fast.
