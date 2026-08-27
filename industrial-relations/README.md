# Industrial Relations Advisory — website

Static marketing site for a Malaysian industrial relations consultancy serving
corporate employers. Vanilla HTML/CSS/JS, no build step, no dependencies —
same constraints as the rest of this repository.

## Running

Open `index.html` directly in a browser. It works from `file://`; no dev server
is required.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, form markup, empty containers for JS to fill |
| `styles.css` | Design tokens in `:root`, layout, responsive rules |
| `app.js` | Renders all content from `window.IR_FIRM`, modal, nav, form |
| `data/firm.js` | **All content and configuration lives here** |

Scripts load in this order and must stay plain `<script>` tags (no
`type="module"` — ES modules break `file://` loading):

1. `config.local.js` (optional, gitignored, `onerror` removes it)
2. `data/firm.js` → sets `window.IR_FIRM`
3. `app.js`

## What to edit first

Everything you need to change is in `data/firm.js`, marked `TODO`:

1. **`identity`** — firm name, legal name, SSM number, monogram letter, tagline.
   `heroLead` + `heroEm` form the two lines of the hero headline.
2. **`contact`** — email, phone, WhatsApp (digits only), address, LinkedIn.
3. **`stats`** — four headline numbers. Use figures you can substantiate.
4. **`team`** — replace all four placeholder profiles with real people,
   qualifications and experience.
5. **`matters`** — replace the representative matters, or delete the array and
   the `#matters` section from `index.html` if you would rather not publish any.
6. **`insights`** — every item is a `TODO — VERIFY` stub. Do not publish
   statements about current Malaysian legislation without checking the gazetted
   position first, and set `insights.asAt` to the date you checked.
7. **`faq`** — the "Are you a law firm?" answer must be reworded to match your
   actual qualifications and how you are permitted to appear. This matters.

Nothing else needs touching to get a working site.

## Enquiry form

Submissions are always written to `localStorage` under the key `ir_enquiries`
(an array of enquiry objects). Email delivery is optional:

- **No key configured** — the form saves locally, resets, and shows a setup
  notice telling the visitor to email or call instead.
- **Key configured** — the form also POSTs JSON to
  `https://api.web3forms.com/submit`, which relays the email to the inbox tied
  to that key.

To configure, create `industrial-relations/config.local.js` (gitignored):

```js
window.CONFIG = {
  WEB3FORMS_ACCESS_KEY: "your-access-key-here"
};
```

Never paste a real key into `app.js` — it will get committed.

The form also carries a hidden honeypot field (`website`); a filled value is
treated as a bot and silently dropped.

## Content accuracy

The copy describes Malaysian industrial relations practice in general terms and
deliberately avoids citing section numbers, rates and dates in the marketing
sections — those move, and stale specifics on a professional services site are
a liability. The `insights` section is where specifics belong; it ships as
verification stubs for exactly that reason.

The footer carries a disclaimer stating that the site is not legal advice and
that no adviser–client relationship arises from it. Keep it.
