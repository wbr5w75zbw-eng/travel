# Foundry HR — industrial HR services site

A static marketing site for an HR services firm serving industrial corporates
(manufacturing, logistics, marine, construction, process, food production).
Vanilla HTML/CSS/JS — no build step, no dependencies, no backend.

![Foundry HR homepage](screenshots/home.png)

## Running

Open `hr/index.html` directly in a browser. It works from `file://` — scripts are
plain `<script>` tags, not ES modules, and there are no external assets beyond
Google Fonts.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: hero, expertise, services, method, outcomes, diagnostic, calculator, contact |
| `styles.css` | Design tokens + all styling. Graphite/steel palette with safety-amber accent |
| `app.js` | Single IIFE — renders every section from `window.HR`, plus the three interactive tools |
| `data/practice.js` | All copy and figures: `window.HR` (proof, sectors, services, phases, cases, diagnostic, credentials, testimonials) |

`data/practice.js` must load **before** `app.js`.

## Content is placeholder — replace before publishing

This is a site for a **new** firm. Every number, case study, client quote and
credential in `data/practice.js` is illustrative copy written to show the layout,
not verified fact. Specifically:

- `HR.proof` — the four hero statistics
- `HR.services[].outcomes` — the metric pairs on each service card
- `HR.cases` — all four case studies, including results and quotes
- `HR.testimonials` — all three quotes
- `HR.credentials` — coverage, languages, commercial model

Publishing those as-is would present invented results as a track record. Edit
`data/practice.js` first; nothing else needs to change, since the whole page
renders from that file. The footer carries a visible placeholder notice
(`.footer-note` in `index.html`) — remove it once the content is real.

## Engagement and outcome focus

Three things on the page exist to make the "engagement and outcome" positioning
concrete rather than asserted:

1. **Cost-of-attrition calculator** (`#calculator`) — headcount, attrition rate,
   salary, replacement-cost factor and a target rate produce an annual cost and
   the savings from hitting the target. Runs entirely client-side; nothing is sent
   anywhere.
2. **People-system diagnostic** (`#diagnostic`) — eight questions scored 0–3,
   banded into Exposed / Reactive / Managed / Leading, each band recommending
   specific services by `id`. Bands and scoring live in `HR.diagnostic`.
3. **Outcome-linked commercial model** (`#method`) — the pledge block states that
   15–30% of fees are tied to agreed metrics, and every case study leads with a
   measured result rather than a description of the work.

## Interactive behaviour

- Case-study modal (`#caseModal`) — one hidden shell, populated on demand, with
  Escape-to-close and focus trapping
- Hero statistics count up on first scroll into view (skipped under
  `prefers-reduced-motion`)
- Scroll progress bar and active-section nav highlighting
- Mobile nav toggle below 900px
- Enquiry form: inline validation, then saved to `localStorage`

## Persistence

Enquiries are stored in `localStorage` under **`foundryhr:enquiries`** as an array
of submission objects. The key is namespaced because this repository serves more
than one site from the same origin. There is no mail backend — the success message
says so explicitly. To add one, POST the `entry` object in `initEnquiry()` to a
form relay and keep the `localStorage` write as a fallback.

## Design notes

- Palette, type and spacing are tokens in `:root` in `styles.css`
- Fonts: Space Grotesk (display), Inter (body), IBM Plex Mono (labels/data)
- **No external images.** Sector icons and the wordmark are inline SVG; the hero
  texture, hazard rule and bar charts are CSS. Nothing can 404
- Responsive at 1040 / 900 / 640 / 420px, with reduced-motion and print styles
