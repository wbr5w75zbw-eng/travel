/* ============================================================
   payroll.js — Singapore payroll calculation engine
   ------------------------------------------------------------
   Pure functions only. No DOM, no storage, no side effects.
   Depends on window.SG_RATES (data/sg-rates.js), loaded first.

   Money convention: all inputs and outputs are numbers in SGD.
   CPF is rounded per CPF Board rules (see computeCpf); everything
   else is rounded to cents at the point of display.
   ============================================================ */

window.Payroll = (function () {
  'use strict';

  var R = window.SG_RATES;

  /* ---------------- small numeric helpers ---------------- */

  function n(v) {
    var x = typeof v === 'number' ? v : parseFloat(v);
    return isFinite(x) ? x : 0;
  }

  // Round to 2 dp without binary-float drift (1.005 -> 1.01).
  function cents(v) {
    return Math.round((n(v) + Number.EPSILON) * 100) / 100;
  }

  function clamp(v, lo, hi) {
    return Math.min(Math.max(n(v), lo), hi);
  }

  /* ---------------- age & band selection ---------------- */

  /**
   * Age at a given reference date. CPF uses the employee's age in the
   * month of contribution; a birthday mid-month moves them to the new
   * band from the FOLLOWING month, so we measure at the start of the
   * period and let the next period pick up the change.
   */
  function ageAt(dobISO, refISO) {
    if (!dobISO) return null;
    var dob = new Date(dobISO + 'T00:00:00');
    var ref = new Date((refISO || todayISO()) + 'T00:00:00');
    if (isNaN(dob) || isNaN(ref)) return null;
    var age = ref.getFullYear() - dob.getFullYear();
    var m = ref.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && ref.getDate() < dob.getDate())) age--;
    return age;
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  /** The CPF age band an employee falls into. Defaults to the ≤55 band. */
  function bandForAge(age) {
    var a = age == null ? 30 : age;
    for (var i = 0; i < R.CPF_BANDS.length; i++) {
      if (a <= R.CPF_BANDS[i].maxAge) return R.CPF_BANDS[i];
    }
    return R.CPF_BANDS[R.CPF_BANDS.length - 1];
  }

  /** Employer/employee rate pair for an age + residency combination. */
  function ratesFor(age, residency) {
    var band = bandForAge(age);
    if (residency === 'foreigner') {
      return { er: 0, ee: 0, band: band, cpfApplies: false };
    }
    var key = (residency === 'pr1' || residency === 'pr2') ? residency : 'citizen';
    var r = band[key] || band.citizen;
    return { er: r.er, ee: r.ee, band: band, cpfApplies: true };
  }

  /* ---------------- CPF ---------------- */

  /**
   * CPF contributions for one month.
   *
   * @param {object} o
   * @param {number} o.ow        Ordinary Wages for the month (salary, allowances, OT)
   * @param {number} o.aw        Additional Wages for the month (bonus, backpay, AWS)
   * @param {number} o.age       Age in the contribution month
   * @param {string} o.residency citizen | pr1 | pr2 | foreigner
   * @param {number} o.ytdOw     OW already subject to CPF this calendar year,
   *                             used to size the remaining AW ceiling
   * @param {number} o.ytdAw     AW already subject to CPF this calendar year
   *
   * Rounding follows CPF Board: the TOTAL contribution is rounded to the
   * nearest dollar (an exact half cent rounds up), the EMPLOYEE share is
   * then rounded down to the nearest dollar, and the employer share is
   * the remainder. This is why employer + employee always reconciles to
   * the total on the CPF submission.
   */
  function computeCpf(o) {
    var ow = Math.max(0, n(o.ow));
    var aw = Math.max(0, n(o.aw));
    var rates = ratesFor(o.age, o.residency);

    var out = {
      applies: rates.cpfApplies,
      bandLabel: rates.band.label,
      rateEr: rates.er,
      rateEe: rates.ee,
      owTotal: cents(ow),
      awTotal: cents(aw),
      owSubject: 0,
      awSubject: 0,
      owCeilingUsed: R.CEILINGS.owMonthly,
      awCeilingRemaining: 0,
      total: 0,
      employee: 0,
      employer: 0,
      cappedOw: false,
      cappedAw: false,
      lowWage: null
    };

    if (!rates.cpfApplies) return out;

    // --- Ordinary Wages: capped at the monthly OW ceiling ---
    var owSubject = Math.min(ow, R.CEILINGS.owMonthly);
    out.cappedOw = ow > R.CEILINGS.owMonthly;

    // --- Additional Wages: capped at (annual ceiling - OW subject to CPF for the year) ---
    // The year-to-date OW passed in should already be ceiling-capped per month.
    var awCeiling = Math.max(0, R.CEILINGS.annual - n(o.ytdOw) - owSubject - n(o.ytdAw));
    var awSubject = Math.min(aw, awCeiling);
    out.awCeilingRemaining = cents(awCeiling);
    out.cappedAw = aw > awCeiling;

    out.owSubject = cents(owSubject);
    out.awSubject = cents(awSubject);

    var totalWages = ow + aw;                 // uncapped — drives the low-wage tests
    var subject = owSubject + awSubject;      // capped — drives the contribution

    // --- Low-wage graduation (based on total wages, not capped wages) ---
    if (totalWages <= R.CEILINGS.noCpfBelow) {
      out.lowWage = 'none';                   // no CPF at all
      return out;
    }

    var totalContribution, employeeContribution;

    if (totalWages <= R.CEILINGS.employeePhaseStart) {
      // Employer contributes at full rate; employee contributes nothing.
      out.lowWage = 'employerOnly';
      employeeContribution = 0;
      totalContribution = subject * rates.er;
    } else if (totalWages <= R.CEILINGS.employeePhaseEnd) {
      // Employee share phases in: 0.6 x (total wages - $500).
      out.lowWage = 'phaseIn';
      employeeContribution =
        R.CEILINGS.employeePhaseRate * (totalWages - R.CEILINGS.employeePhaseStart);
      totalContribution = subject * rates.er + employeeContribution;
    } else {
      employeeContribution = subject * rates.ee;
      totalContribution = subject * (rates.er + rates.ee);
    }

    // CPF Board rounding.
    var totalRounded = Math.round(totalContribution);
    var employeeRounded = Math.floor(employeeContribution);
    if (employeeRounded > totalRounded) employeeRounded = totalRounded;

    out.total = totalRounded;
    out.employee = employeeRounded;
    out.employer = totalRounded - employeeRounded;
    return out;
  }

  /* ---------------- SDL ---------------- */

  /**
   * Skills Development Levy — 0.25% of total monthly wages, floored at $2
   * for wages up to $800 and capped at $11.25 from $4,500. Payable for
   * every employee, foreigners included. Rounded down to the nearest cent.
   */
  function computeSdl(totalWages) {
    var w = Math.max(0, n(totalWages));
    if (w <= 0) return 0;
    if (w <= R.SDL.minWageThreshold) return R.SDL.min;
    if (w >= R.SDL.maxWageThreshold) return R.SDL.max;
    return cents(Math.floor(w * R.SDL.rate * 100) / 100);
  }

  /* ---------------- Self-Help Group ---------------- */

  /** SHG contribution for a wage level. `type` is a key of SG_RATES.SHG, or falsy for none. */
  function computeShg(type, totalWages) {
    if (!type || type === 'none' || !R.SHG[type]) return { type: null, label: null, amount: 0 };
    var w = Math.max(0, n(totalWages));
    var bands = R.SHG[type].bands;
    for (var i = 0; i < bands.length; i++) {
      if (w <= bands[i].upTo) {
        return { type: type, label: R.SHG[type].label, amount: bands[i].amount };
      }
    }
    return { type: type, label: R.SHG[type].label, amount: bands[bands.length - 1].amount };
  }

  /* ---------------- hourly / daily rates ---------------- */

  /** Hourly basic rate = (12 x monthly basic) / (52 x hours per week). */
  function hourlyRate(monthlyBasic, hoursPerWeek) {
    var h = n(hoursPerWeek) || R.WORK.hoursPerWeek;
    var denom = R.WORK.weeksPerYear * h;
    if (denom <= 0) return 0;
    return (R.WORK.monthsPerYear * n(monthlyBasic)) / denom;
  }

  /** Daily rate for incomplete months and unpaid leave. */
  function dailyRate(monthlyGross, workingDaysInMonth) {
    var d = n(workingDaysInMonth) || R.WORK.defaultWorkingDaysPerMonth;
    if (d <= 0) return 0;
    return n(monthlyGross) / d;
  }

  /** Working days (Mon–Fri) in a YYYY-MM period. */
  function workingDaysInMonth(period) {
    var parts = String(period || '').split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    if (!y || !m) return R.WORK.defaultWorkingDaysPerMonth;
    var days = new Date(y, m, 0).getDate();
    var count = 0;
    for (var d = 1; d <= days; d++) {
      var dow = new Date(y, m - 1, d).getDay();
      if (dow !== 0 && dow !== 6) count++;
    }
    return count;
  }

  /* ---------------- one payroll line ---------------- */

  /**
   * Compute a complete payslip line for one employee in one period.
   *
   * @param {object} emp    employee record
   * @param {object} input  { otHours, bonus, unpaidLeaveDays, adhocAllowance,
   *                          adhocAllowanceLabel, otherDeduction,
   *                          otherDeductionLabel, ytdOw, ytdAw }
   * @param {string} period YYYY-MM
   */
  function computeLine(emp, input, period) {
    input = input || {};
    var basic = n(emp.basicSalary);
    var workDays = workingDaysInMonth(period);

    // --- recurring allowances ---
    var allowances = (emp.allowances || []).map(function (a) {
      return { name: a.name, amount: cents(a.amount), cpfable: a.cpfable !== false };
    });
    if (n(input.adhocAllowance) > 0) {
      allowances = allowances.concat([{
        name: input.adhocAllowanceLabel || 'Ad-hoc allowance',
        amount: cents(input.adhocAllowance),
        cpfable: true,
        adhoc: true
      }]);
    }
    var allowanceTotal = allowances.reduce(function (s, a) { return s + a.amount; }, 0);
    var allowanceCpfable = allowances.reduce(function (s, a) {
      return s + (a.cpfable ? a.amount : 0);
    }, 0);

    // --- overtime ---
    var otHours = Math.max(0, n(input.otHours));
    var hourly = hourlyRate(basic, emp.hoursPerWeek);
    var otRate = hourly * R.WORK.otMultiplier;
    var otPay = cents(otHours * otRate);

    // --- unpaid leave / no-pay days ---
    var unpaidDays = clamp(input.unpaidLeaveDays, 0, workDays);
    var daily = dailyRate(basic + allowanceTotal, workDays);
    var unpaidDeduction = cents(unpaidDays * daily);

    // --- wage classification ---
    // Ordinary Wages: earned wholly for work done in the month.
    var ow = Math.max(0, cents(basic + allowanceTotal + otPay - unpaidDeduction));
    // The CPF-liable slice excludes non-CPFable allowances (e.g. reimbursements).
    var owCpfable = Math.max(0, cents(basic + allowanceCpfable + otPay - unpaidDeduction));
    // Additional Wages: not earned wholly for the month — bonus, AWS, backpay.
    var aw = Math.max(0, cents(input.bonus));

    var gross = cents(ow + aw);

    // --- statutory ---
    var age = ageAt(emp.dob, period ? period + '-01' : null);
    var cpf = computeCpf({
      ow: owCpfable,
      aw: aw,
      age: age,
      residency: emp.residency,
      ytdOw: n(input.ytdOw),
      ytdAw: n(input.ytdAw)
    });

    var sdl = computeSdl(ow + aw);
    var shg = computeShg(emp.shg, ow + aw);
    var levy = emp.residency === 'foreigner' ? cents(emp.foreignWorkerLevy) : 0;

    // --- deductions & net ---
    var otherDeduction = cents(input.otherDeduction);
    var deductionTotal = cents(cpf.employee + shg.amount + otherDeduction);
    var net = cents(gross - deductionTotal);

    // What the run actually costs the employer.
    var employerCost = cents(gross + cpf.employer + sdl + levy);

    return {
      employeeId: emp.id,
      period: period,
      age: age,
      workingDays: workDays,

      basic: cents(basic),
      allowances: allowances,
      allowanceTotal: cents(allowanceTotal),
      otHours: otHours,
      otHourlyRate: cents(otRate),
      otPay: otPay,
      unpaidLeaveDays: unpaidDays,
      unpaidLeaveDeduction: unpaidDeduction,
      bonus: aw,

      ordinaryWages: ow,
      ordinaryWagesCpfable: owCpfable,
      additionalWages: aw,
      gross: gross,

      cpf: cpf,
      sdl: cents(sdl),
      shg: shg,
      foreignWorkerLevy: levy,

      otherDeduction: otherDeduction,
      otherDeductionLabel: input.otherDeductionLabel || 'Other deduction',
      deductionTotal: deductionTotal,
      net: net,
      employerCost: employerCost
    };
  }

  /* ---------------- run-level totals ---------------- */

  function summarise(lines) {
    var t = {
      headcount: lines.length,
      gross: 0, net: 0,
      cpfEmployee: 0, cpfEmployer: 0, cpfTotal: 0,
      sdl: 0, shg: 0, levy: 0,
      otherDeduction: 0, employerCost: 0
    };
    lines.forEach(function (l) {
      t.gross += l.gross;
      t.net += l.net;
      t.cpfEmployee += l.cpf.employee;
      t.cpfEmployer += l.cpf.employer;
      t.cpfTotal += l.cpf.total;
      t.sdl += l.sdl;
      t.shg += l.shg.amount;
      t.levy += l.foreignWorkerLevy;
      t.otherDeduction += l.otherDeduction;
      t.employerCost += l.employerCost;
    });
    Object.keys(t).forEach(function (k) {
      if (k !== 'headcount') t[k] = cents(t[k]);
    });
    return t;
  }

  /**
   * Journal entry for a finalised run, matching the SFRS-for-SE chart of
   * accounts used by the bookkeeping workbook.
   */
  function journal(totals) {
    return [
      { code: '6000', account: 'Salaries & wages',      dr: totals.gross,       cr: 0 },
      { code: '6010', account: 'Employer CPF',          dr: totals.cpfEmployer, cr: 0 },
      { code: '6020', account: 'SDL',                   dr: totals.sdl,         cr: 0 },
      { code: '6030', account: 'Foreign worker levy',   dr: totals.levy,        cr: 0 },
      { code: '2200', account: 'CPF payable',           dr: 0, cr: totals.cpfTotal },
      { code: '2210', account: 'SDL payable',           dr: 0, cr: totals.sdl },
      { code: '2220', account: 'SHG payable',           dr: 0, cr: totals.shg },
      { code: '2230', account: 'Levy payable',          dr: 0, cr: totals.levy },
      { code: '2100', account: 'Net salaries payable',  dr: 0, cr: totals.net },
      { code: '2240', account: 'Other deductions held', dr: 0, cr: totals.otherDeduction }
    ].filter(function (r) { return r.dr !== 0 || r.cr !== 0; });
  }

  /** CPF contributions are due by the 14th of the month after the period. */
  function cpfDueDate(period) {
    var parts = String(period || '').split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    if (!y || !m) return null;
    var due = new Date(y, m, R.DEADLINES.cpfDayOfMonth); // month index m == next month
    return due.toISOString().slice(0, 10);
  }

  return {
    ageAt: ageAt,
    bandForAge: bandForAge,
    ratesFor: ratesFor,
    computeCpf: computeCpf,
    computeSdl: computeSdl,
    computeShg: computeShg,
    hourlyRate: hourlyRate,
    dailyRate: dailyRate,
    workingDaysInMonth: workingDaysInMonth,
    computeLine: computeLine,
    summarise: summarise,
    journal: journal,
    cpfDueDate: cpfDueDate,
    cents: cents
  };
})();
