# Payrun — Singapore SME payroll, run as a service

A payroll bureau console for Singapore SMEs. Manage several client companies from
one screen: keep their employee registers, run monthly payroll with CPF, SDL and
self-help group contributions computed for you, issue itemised payslips that meet
the Employment Act's requirements, and export the schedules you hand to CPF Board,
the bank and the bookkeeper.

Static site — vanilla HTML, CSS and JavaScript. No build step, no dependencies,
no backend.

![Dashboard](screenshots/dashboard.png)

## Running it

Open `index.html` directly in a browser:

```
open index.html          # macOS
xdg-open index.html      # Linux
```

It runs from `file://`. There is no dev server, no `npm install`, nothing to compile.

On first load, click **Load the sample client** to get a seven-person company with
one finalised month behind it, so you can see the whole flow before entering
real data.

## What it does

| Section | What it's for |
| --- | --- |
| **Dashboard** | Headcount, gross wages, CPF payable, net to pay out and total employer cost for the period, plus a compliance calendar counting down to each statutory deadline. |
| **Employees** | The register: NRIC/FIN, date of birth (sets the CPF age band), residency, self-help group, basic salary, recurring allowances, bank details. |
| **Run payroll** | Enter the variable pay — overtime hours, bonus, no-pay days, ad-hoc allowances, other deductions — and watch gross, CPF, SHG and net recompute per line. Finalise to lock the run. |
| **Payslips** | Itemised payslips, on screen and printable, carrying every field the Employment Act requires. |
| **Reports** | CPF submission schedule, bank transfer listing, double-entry payroll journal, and an IR8A-basis annual income summary. All exportable to CSV. |
| **Settings** | Client particulars, the statutory rate tables in force, and backup/restore of your local data. |

## What it computes

- **CPF** — employer and employee shares by age band and residency (Citizen/PR
  3rd year+, PR year 1, PR year 2, foreigner), the Ordinary Wage monthly ceiling,
  the Additional Wage annual ceiling tracked year-to-date across finalised runs,
  the low-wage graduation bands (no CPF below $50; employer-only to $500;
  employee share phasing in to $750), and CPF Board's rounding rule — total to
  the nearest dollar, employee share floored, employer share the remainder.
- **SDL** — 0.25% of total wages, floored at $2 and capped at $11.25, for every
  employee including foreigners.
- **Self-help groups** — CDAC, MBMF, SINDA and ECF, by wage band.
- **Overtime** — at 1.5× the hourly basic rate, where the hourly rate is
  (12 × monthly basic) ÷ (52 × contract hours per week).
- **No-pay leave** — pro-rated on the working days in the month.
- **Foreign worker levy** — entered per employee as a flat monthly amount, since
  it varies by pass type, sector and dependency ratio.

![Payslip](screenshots/payslip.png)

## Verify the rates before you file

Every statutory figure lives in `data/sg-rates.js`, in one clearly-labelled table.
CPF rates, wage ceilings and self-help group bands change most years — usually on
1 January. The tables shipped here are set for the **2026** calendar year.

**Check them against [CPF Board](https://www.cpf.gov.sg/employer) and
[IRAS](https://www.iras.gov.sg) before running a live payroll.** Editing that one
file updates the whole app; nothing else hardcodes a rate.

## Where your data lives

In `localStorage`, in your browser, under the key `payrun.v1`. There is no server
and nothing is uploaded. That means:

- Clearing site data erases everything.
- Another browser or another machine starts empty.
- **Export a backup** (Settings → Export backup) before doing either.

## Tests

```
node tests/engine.test.js
```

Forty-odd assertions over the calculation engine — CPF across age bands and
residency, the OW and AW ceilings, low-wage graduation, rounding, SDL floors and
caps, SHG bands, overtime and no-pay leave. No dependencies; exits non-zero on
failure.

## Files

- `index.html` — app shell: sidebar, top bar, the six section views, modal
- `styles.css` — design tokens and the whole stylesheet, including print rules for payslips
- `app.js` — store, rendering, payroll run workflow, payslips, reports, CSV export
- `payroll.js` — the calculation engine; pure functions, no DOM
- `data/sg-rates.js` — every statutory rate, ceiling and band
- `tests/engine.test.js` — engine smoke tests
