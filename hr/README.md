# Foundry IR — industrial relations practice site

A static marketing site for an industrial relations practice serving corporate
employers in **Singapore and Malaysia** — union recognition, collective agreements,
grievance and dispute resolution, domestic inquiries, dismissal claims and
restructuring. Vanilla HTML/CSS/JS — no build step, no dependencies, no backend.

![Foundry IR homepage](screenshots/home.png)

## Running

Open `hr/index.html` directly in a browser. It works from `file://` — scripts are
plain `<script>` tags, not ES modules, and there are no external assets beyond
Google Fonts.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: hero, practice, services, banking, method, outcomes, Malaysia, insights, diagnostic, calculator, contact |
| `styles.css` | Design tokens + all styling. Graphite/steel palette with safety-amber accent |
| `app.js` | Single IIFE — renders every section from `window.HR`, plus the three interactive tools |
| `data/practice.js` | All copy and figures: `window.HR` (proof, sectors, services, phases, cases, banking, insights, malaysia, diagnostic, credentials, testimonials) |

`data/practice.js` must load **before** `app.js`.

## Content is placeholder — replace before publishing

This is a site for a **new** firm. Every number, case study, client quote and
credential in `data/practice.js` is illustrative copy written to show the layout,
not verified fact. Specifically:

- `HR.proof` — the four hero statistics
- `HR.services[].outcomes` — the metric pairs on each service card
- `HR.cases` — all four case studies, including results and quotes
- `HR.testimonials` — all three quotes
- `HR.banking` — the sector context claims and the outcome framing in the use cases
- `HR.insights` — publication dates, and every statutory or regulatory reference
- `HR.credentials` — coverage, frameworks, commercial model
- `HR.malaysia` — **the entire Malaysia capacity section**: headcount, the Kuala
  Lumpur office and its opening year, the inquiry-chairperson panel, response-time
  commitments and corridor coverage. These are capacity claims a client will rely
  on; do not publish them until the team and the office actually exist as described

Publishing those as-is would present invented results as a track record. Edit
`data/practice.js` first; nothing else needs to change, since the whole page
renders from that file. The footer carries a visible placeholder notice
(`.footer-note` in `index.html`) — remove it once the content is real.

## Banking & financial services

The largest single vertical, with its own nav item and section (`#banking`),
rendered from `HR.banking`. It opens with the sector context — the unions on both
sides (SBEU/SIEU in Singapore, NUBE/ABOM and industry-level bargaining through the
MCBA in Malaysia), the regulators whose conduct and reference-check obligations sit
on top of every misconduct exit, and where the headcount actually is.

Then eight use cases, each structured the same way: the situation, what is actually
at stake, and what we do. Conduct exits with a regulatory tail, branch
consolidation, moving a back office across the causeway, bargaining inside a
Malaysian industry agreement, a first union approach at an operations hub,
performance exits challenged as disguised dismissal, return-to-office as a
variation of terms, and reward/clawback disputes. Two of the six case studies are
banking matters.

To add a use case, append to `HR.banking.useCases` — `{ id, tag, title, situation,
stake, whatWeDo[] }`. The grid and anchors handle themselves.

## Insights

`#insights` renders from `HR.insights.posts` — a card grid with category filter
chips, and a full reading view that opens in the shared modal. Each post is
`{ id, category, date, readTime, title, excerpt, body[], takeaway }`, where `body`
is an array of blocks: `{ p }` for a paragraph, `{ h }` for a subheading,
`{ list: [] }` for a bullet list. Adding a post to the array is all that's needed;
the filter chips are derived from the categories present.

**Before publishing any post, have the regulatory and statutory references
checked.** The six drafts are practice commentary grounded in stable structural
facts about industrial relations in Singapore and Malaysia, but they refer to
frameworks, obligations and institutions whose detail changes — and the publication
dates on them are placeholders. Each post carries a footer stating it is general
commentary and not legal advice; keep that.

## Malaysia

Malaysia is a first-class part of the positioning, not a footnote: it has its own
nav item and its own section (`#malaysia`), rendered entirely from `HR.malaysia`.
The section covers resident headcount and the Kuala Lumpur office, industrial
corridors served (Klang Valley, Penang/Kulim, Johor/Iskandar, Melaka/N. Sembilan,
Pahang east coast, Sarawak/Sabah), the statutory frameworks the practice works in
daily, service commitments (languages, bilingual documentation, escalation), and a
cross-border note on running Singapore and Malaysian matters under one engagement.

Malaysian context also runs through the rest of the page — two of the four case
studies are Malaysian, services reference JPP conciliation and the Industrial
Court alongside their Singapore equivalents, and the contact form asks which
jurisdiction the operation sits in.

## Engagement and outcome focus

Three things on the page exist to make the positioning concrete rather than
asserted:

1. **Dismissal claim exposure calculator** (`#calculator`) — monthly salary, years
   of service, months to award, contributory-conduct deduction and the number of
   matters produce an indicative Industrial Court band: backwages (capped at 24
   months for a confirmed employee) plus compensation in lieu of reinstatement at
   one month per completed year. Runs entirely client-side. The cap constant is
   `BACKWAGES_CAP_MONTHS` in `app.js`.

   The section carries an explicit disclaimer that this is an indicative planning
   range on Industrial Court award principles, **not legal advice**, and that
   Singapore claims run a different route (TADM mediation, then the Employment
   Claims Tribunal). Keep that disclaimer if you change the calculator.
2. **IR exposure diagnostic** (`#diagnostic`) — eight questions scored 0–3, banded
   into Exposed / Reactive / Stable / Partnered, each band recommending specific
   services by `id`. Bands and scoring live in `HR.diagnostic`.
3. **Every case study leads with a measured outcome** — what it settled at, days
   lost, claims withdrawn — rather than a description of the work.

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
