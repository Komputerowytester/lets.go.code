# DESIGN.md: letsgocode.pl

## Design Read

Reading this as: a one-page offer site for owners of local small businesses (workshops, restaurants, service firms), in a calm "written estimate on good paper" visual language, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

- ENERGY 2: confident type and one warm accent, but nothing shouts. The reader is a busy owner, not a designer.
- RHYTHM 3: every section has its own composition (split hero, offer as a list of rows, promo as a single estimate slip, process as a horizontal track, reasons as a two-column text list, contact as form + address column).
- MOTION 1: hover and focus states only. No scroll reveals, no loops.

## Direction

The studio sells something simple to people who are not technical: a clear website with a clear price. The page should feel like a well-made written quote (kosztorys) from a local tradesperson: paper background, dark ink, one stamp of colour on the price. Calm, specific, a little warm. Not a SaaS landing page, not dark "tech".

## Palette (exact hex)

| Token | Hex | Use | Reason |
|---|---|---|---|
| `paper` | `#F3EFE6` | page background | warm off-white reads as paper, not as a default white app |
| `paper-deep` | `#E8E2D5` | alternate surfaces (offer rows hover, footer) | one step darker paper for grouping without borders everywhere |
| `ink` | `#1C2420` | headings and body text | green-black, softer than pure black on warm paper |
| `ink-soft` | `#4A534E` | secondary text | 6.94:1 on `paper`, passes AA for body text |
| `line` | `#CFC7B6` | dashed rules, input borders at rest | visible edge on paper without grey-on-grey haze |
| `forest` | `#1F5A45` | primary core colour: primary button, links, focus ring | continuity with the earlier green brand; 7.02:1 on paper, white on it 8.06:1 |
| `brick` | `#A63D14` | the one accent: promo price 750 zł and the promo slip stamp only | a stamp colour for the single moment that matters; 5.55:1 on paper |

Checked with antislop-human `contrast-check.py`: ink on paper 13.84:1, ink-soft on paper 6.94:1, white on forest 8.06:1, forest on paper 7.02:1, brick on paper 5.55:1, paper on ink 13.84:1. Input borders and the focus ring use `forest` or `ink-soft` (both above 3:1 against paper).

Core colours: forest + ink on paper. Accent: brick, used in at most two places. No gradients, no glass, no glow.

## Typography (2 fonts)

- Headings: **Bricolage Grotesque** (600-700). A grotesque with slightly irregular, hand-set shapes: confident like a shop sign, not the default Inter/Geist look. Supports Polish (latin-ext).
- Body and UI: **Atkinson Hyperlegible** (400, 700). Designed for legibility; the audience reads on phones in a workshop or kitchen. Supports Polish (latin-ext).
- Loaded with `next/font/google`, `display: swap`, subsets `latin` + `latin-ext`.
- Scale (fluid with `clamp`): body 1.0625rem; h3 1.25rem; h2 clamp(1.75rem, 1.2rem + 2.4vw, 2.75rem); h1 clamp(2.25rem, 1.4rem + 4vw, 4rem). Line height 1.6 body, 1.1 headings.
- No uppercase wide-tracked labels. Section labels are plain sentence-case numbers like "01" next to the heading.

## Spacing scale

4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96 (Tailwind 1, 2, 3, 4, 6, 8, 12, 16, 24).
Section padding: 48px top/bottom on phones, 96px from 1024px. Content width max 72rem; reading text max 38rem.

## Radius

- 2px: inputs, offer rows, the promo slip (paper does not have round corners).
- 6px: buttons (just enough to feel pressable).
- No pill shapes anywhere.

## Identity motif

The **dashed perforation rule** of a paper estimate: a 1px dashed `line` rule separates offer rows, sits on the promo slip's tear-off edge and above the footer. The promo price carries the only `brick` colour, like a stamp on the quote.

## Visuals

No photos, no illustrations, no icons from a library. The hero visual is an HTML/CSS estimate slip showing what a site for a local firm contains (phone, address, opening hours, contact form, works on a phone). Small inline SVG marks only where they carry meaning (a tick in lists, drawn by hand in SVG).

## Motion

- Hover/active/focus transitions only, 120-160ms, `ease-out`, colour and 1px translate on buttons.
- Smooth anchor scrolling only under `prefers-reduced-motion: no-preference`.
- Nothing loops, nothing animates on scroll.

## Components

- Primary button: `forest` fill, white text, 6px radius, min height 48px. Hover: `ink` fill. Active: 1px down. Disabled: `ink-soft` 40% fill, `cursor: not-allowed`.
- Secondary link-button: underlined `forest` text, no box.
- Focus: 3px `forest` outline, 3px offset, on every interactive element (`:focus-visible`).
- Inputs: paper background, 1px `ink-soft` border, 2px radius, 48px min height; error text in `brick` with the word "Błąd" or a sentence, never colour alone.
- Header: name as text logo "lets.go.code" in Bricolage, anchor links on desktop, a labelled "Menu" button on phones.
- Footer: one row of links, not four columns.

## Reasons (R-31)

- Colour: paper + forest + one brick stamp = a written quote from a craftsperson, which is what the offer is.
- Layout: each section shaped by its content (rows for an offer list, a single slip for one promo, a track for steps).
- Type: legibility first for owners reading on phones; a characterful grotesque for headings so it does not look like every SaaS page.
- Spacing: one 4px scale, halved on phones so the page does not scroll through empty space.
- Cards: none, except the promo slip, which is one object on purpose.
- Icons: none from a library; a hand-drawn SVG tick only in checklists.
