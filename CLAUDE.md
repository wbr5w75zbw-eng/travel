# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Payrun — a payroll bureau console for Singapore SMEs, built as a static single-page
site in vanilla HTML/CSS/JS. One operator manages several client companies: employee
registers, monthly payroll runs with CPF/SDL/SHG computed, itemised payslips, and
CPF/bank/journal/IR8A exports. No frameworks, no build step, no backend, no package
manager.

## Running

Open `index.html` directly in a browser (`open index.html` on macOS). The site runs
from `file://` — no dev server required.

Tests: `node tests/engine.test.js` (no dependencies, exits non-zero on failure).
There is no lint and no build.

## Architecture

Four scripts, loaded in this exact order from `index.html`:

1. **`data/sg-rates.js`** — declares `window.SG_RATES`. Every statutory figure in the
   app: CPF rate table by age band × residency, OW/AW ceilings, low-wage thresholds,
   SDL, the four self-help group band tables, Employment Act working-time defaults,
   statutory deadlines. Must load **before** `payroll.js`.
2. **`payroll.js`** — declares `window.Payroll`. Pure calculation functions only: no
   DOM, no storage, no side effects. This is where CPF, SDL, SHG, overtime, no-pay
   leave and net pay are computed. Must load **before** `app.js`.
3. **`app.js`** — single IIFE. The store, all rendering, the payroll run workflow,
   payslips, reports and CSV export.
4. **`index.html`** — app shell: sidebar nav, top bar (client switcher + period
   picker), six `.view` sections that JS fills, one modal shell, one print target.

`styles.css` holds design tokens in `:root` plus the print stylesheet.
Inter + JetBrains Mono + Instrument Serif via Google Fonts. Breakpoints at
1180/900/620px.

### Hard constraints (don't break)

- **No ES modules** — scripts are plain `<script>` tags so the site works from
  `file://`. Adding `type="module"` breaks local loading because of CORS.
- **No build tools, no dependencies** — pure HTML/CSS/JS. Don't introduce React,
  bundlers, npm packages, etc.
- **`payroll.js` stays pure.** No DOM access, no `localStorage`, no reads of app
  state. It takes an employee record plus period inputs and returns numbers. This is
  what makes `tests/engine.test.js` possible — it loads the file in Node with nothing
  but a `window` global.
- **Never hardcode a statutory rate outside `data/sg-rates.js`.** Rates change most
  years. One file, one edit.
- **`[hidden] { display: none !important; }`** sits near the top of `styles.css` on
  purpose. Several components set `display: flex/grid`, which would otherwise beat
  the `hidden` attribute that `app.js` toggles. Don't remove it.

## Data model

Everything lives in `localStorage` under the single key **`payrun.v1`**:

```js
{
  version: 1,
  activeCompanyId: 'co-xxxxx',
  companies: [{ id, name, uen, csn, payDay, address }],
  employees: [{ id, companyId, name, employeeNo, nric, designation, dob, joinDate,
                residency, shg, basicSalary, hoursPerWeek, allowances[],
                foreignWorkerLevy, bankAccount, paymentMode, email, status }],
  runs:      [{ id, companyId, period, status, inputs{}, snapshot, finalisedAt }]
}
```

### Draft runs vs. finalised runs

This distinction matters and is easy to break:

- A **draft** run stores only `inputs` (the variable pay keyed by employee id).
  Its lines are recomputed live on every render, so editing an employee's basic
  salary changes the draft.
- A **finalised** run stores a `snapshot` — the computed lines, the totals, and a
  copy of each employee's particulars at that moment. Nothing recomputes. Editing or
  deleting an employee afterwards leaves finalised history and its payslips intact.

`linesFor(period)` is the single entry point that resolves this: snapshot if
finalised, live computation if not. Read from it rather than recomputing anywhere else.

Year-to-date figures for the Additional Wage ceiling (`ytdFor`) come only from
**finalised** snapshots earlier in the same calendar year — drafts are deliberately
excluded so the ceiling reflects what was actually paid.

## CPF specifics worth knowing

- **Rounding is not decorative.** CPF Board rounds the *total* contribution to the
  nearest dollar, floors the *employee* share, and makes the employer share the
  remainder. That is why employer + employee always reconciles to the total on the
  submission. `computeCpf` implements exactly this — don't "fix" it to 2dp.
- **Low-wage graduation** keys off *total* wages, while the contribution is computed
  on *ceiling-capped* wages. These are two different numbers; keep them separate.
- **Non-CPFable allowances** (reimbursements of actual expense) are paid in gross but
  excluded from the CPF-liable slice. `computeLine` tracks `ordinaryWages` and
  `ordinaryWagesCpfable` separately for this reason.
- **Foreigners** are outside CPF entirely. SDL still applies to them; the foreign
  worker levy is entered per employee as a flat monthly amount because it varies by
  pass type, sector, dependency ratio and qualifications — too variable to table.

## Rate maintenance

`data/sg-rates.js` is set for the **2026** calendar year. When rates change (usually
1 January, occasionally 1 September), edit that file only. The senior-worker CPF
rates in particular have been stepping up annually toward parity with the ≤55 band,
so they need checking against CPF Board each year rather than assuming they held.

The Settings view renders these tables live, next to a standing "verify before you
file" banner — that banner is intentional, leave it there.
