/* ============================================================
   SG statutory rate tables — Payroll bureau console
   ------------------------------------------------------------
   EVERY figure in this file is editable. Rates change most years
   (usually 1 January, sometimes 1 September). Before running a
   live payroll, verify against:
     · CPF Board   https://www.cpf.gov.sg/employer/employer-obligations
     · IRAS        https://www.iras.gov.sg
     · SkillsFuture SG (SDL)
   Values below are set for the 2026 calendar year.
   ============================================================ */

window.SG_RATES = (function () {
  'use strict';

  /* ---------- Wage ceilings ---------- */
  var CEILINGS = {
    year: 2026,
    // Ordinary Wage ceiling — CPF is payable on OW only up to this, per month.
    owMonthly: 8000,
    // Combined OW + AW ceiling for the calendar year.
    annual: 102000,
    // Below this monthly total wage, no CPF at all.
    noCpfBelow: 50,
    // Employee (not employer) contributions phase in across this band.
    employeePhaseStart: 500,
    employeePhaseEnd: 750,
    // Employee share inside the phase-in band = rate x (TW - 500).
    employeePhaseRate: 0.6
  };

  /* ---------- CPF contribution rates ----------
     Keyed by age band, then by residency status.
       citizen — Singapore Citizen, or PR from the 3rd year onward
       pr1     — Permanent Resident, 1st year  (graduated)
       pr2     — Permanent Resident, 2nd year  (graduated)
     `er` = employer share, `ee` = employee share, both of total wages.
     A foreigner (EP / S Pass / Work Permit) pays no CPF — see FOREIGN below.
     ------------------------------------------------------------------ */
  var CPF_BANDS = [
    {
      id: 'upTo55', label: '55 and below', maxAge: 55,
      citizen: { er: 0.17,  ee: 0.20  },
      pr1:     { er: 0.04,  ee: 0.05  },
      pr2:     { er: 0.09,  ee: 0.15  }
    },
    {
      id: '55to60', label: 'Above 55 to 60', maxAge: 60,
      citizen: { er: 0.16,  ee: 0.18  },
      pr1:     { er: 0.04,  ee: 0.05  },
      pr2:     { er: 0.09,  ee: 0.15  }
    },
    {
      id: '60to65', label: 'Above 60 to 65', maxAge: 65,
      citizen: { er: 0.125, ee: 0.125 },
      pr1:     { er: 0.035, ee: 0.05  },
      pr2:     { er: 0.06,  ee: 0.125 }
    },
    {
      id: '65to70', label: 'Above 65 to 70', maxAge: 70,
      citizen: { er: 0.09,  ee: 0.075 },
      pr1:     { er: 0.035, ee: 0.05  },
      pr2:     { er: 0.035, ee: 0.075 }
    },
    {
      id: 'over70', label: 'Above 70', maxAge: Infinity,
      citizen: { er: 0.075, ee: 0.05  },
      pr1:     { er: 0.035, ee: 0.05  },
      pr2:     { er: 0.035, ee: 0.05  }
    }
  ];

  // Foreigners are outside CPF. Their employer pays a Foreign Worker Levy
  // instead, which varies by pass type, sector, dependency ratio and
  // qualifications — far too variable to table here, so it is entered
  // per employee as a flat monthly amount.
  var FOREIGN = { cpf: false, leviedManually: true };

  /* ---------- Skills Development Levy ----------
     0.25% of each employee's total monthly wages, subject to a floor and
     a cap. Payable for EVERY employee including foreigners. */
  var SDL = {
    rate: 0.0025,
    min: 2.00,      // applies to wages up to $800
    max: 11.25,     // applies to wages from $4,500
    minWageThreshold: 800,
    maxWageThreshold: 4500
  };

  /* ---------- Self-Help Group contributions ----------
     Employee-side, deducted from wages and paid with CPF. Contribution is
     by monthly wage band. Employees may opt out in writing.
     `upTo: Infinity` closes each table. */
  var SHG = {
    cdac: {
      label: 'CDAC', community: 'Chinese',
      bands: [
        { upTo: 2000,     amount: 0.50 },
        { upTo: 3500,     amount: 1.00 },
        { upTo: 5000,     amount: 1.50 },
        { upTo: 7500,     amount: 2.00 },
        { upTo: Infinity, amount: 3.00 }
      ]
    },
    mbmf: {
      label: 'MBMF', community: 'Malay / Muslim',
      bands: [
        { upTo: 1000,     amount: 3.00 },
        { upTo: 2000,     amount: 4.50 },
        { upTo: 3000,     amount: 6.50 },
        { upTo: 4000,     amount: 15.00 },
        { upTo: 6000,     amount: 19.50 },
        { upTo: 8000,     amount: 22.00 },
        { upTo: Infinity, amount: 26.00 }
      ]
    },
    sinda: {
      label: 'SINDA', community: 'Indian',
      bands: [
        { upTo: 1000,     amount: 1.00 },
        { upTo: 1500,     amount: 3.00 },
        { upTo: 2500,     amount: 5.00 },
        { upTo: 4500,     amount: 7.00 },
        { upTo: 7500,     amount: 9.00 },
        { upTo: 10000,    amount: 12.00 },
        { upTo: 15000,    amount: 18.00 },
        { upTo: Infinity, amount: 30.00 }
      ]
    },
    ecf: {
      label: 'ECF', community: 'Eurasian',
      bands: [
        { upTo: 1000,     amount: 2.00 },
        { upTo: 1500,     amount: 4.00 },
        { upTo: 2500,     amount: 6.00 },
        { upTo: 4000,     amount: 9.00 },
        { upTo: 7000,     amount: 12.00 },
        { upTo: 10000,    amount: 16.00 },
        { upTo: Infinity, amount: 20.00 }
      ]
    }
  };

  /* ---------- Working-time defaults (Employment Act) ----------
     Overtime is payable at not less than 1.5x the hourly basic rate to
     workmen earning up to $4,500 and other employees up to $2,600.
     Hourly basic rate = (12 x monthly basic) / (52 x hours per week). */
  var WORK = {
    hoursPerWeek: 44,
    weeksPerYear: 52,
    monthsPerYear: 12,
    otMultiplier: 1.5,
    otEligibilityWorkman: 4500,
    otEligibilityNonWorkman: 2600,
    defaultWorkingDaysPerMonth: 22
  };

  /* ---------- Statutory deadlines, surfaced in the UI ---------- */
  var DEADLINES = {
    cpfDayOfMonth: 14,           // CPF due by the 14th of the following month
    salaryWithinDays: 7,         // salary paid within 7 days of period end
    finalSalaryOnLastDay: true,  // on resignation with notice served
    ir8aDeadline: '1 March'      // annual employee income submission
  };

  return {
    CEILINGS: CEILINGS,
    CPF_BANDS: CPF_BANDS,
    FOREIGN: FOREIGN,
    SDL: SDL,
    SHG: SHG,
    WORK: WORK,
    DEADLINES: DEADLINES,
    RESIDENCY: [
      { id: 'citizen',   label: 'Citizen / PR (3rd yr+)', cpf: true },
      { id: 'pr1',       label: 'PR — 1st year',          cpf: true },
      { id: 'pr2',       label: 'PR — 2nd year',          cpf: true },
      { id: 'foreigner', label: 'Foreigner (EP/SP/WP)',   cpf: false }
    ]
  };
})();
