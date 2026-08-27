/* ============================================================
   app.js — Payrun bureau console
   ------------------------------------------------------------
   Single IIFE, no modules, no dependencies. Reads window.SG_RATES
   and window.Payroll (both loaded before this file) and drives the
   whole UI off one object in localStorage.
   ============================================================ */

(function () {
  'use strict';

  var R = window.SG_RATES;
  var P = window.Payroll;
  var STORE_KEY = 'payrun.v1';

  /* ============================================================
     Utilities
     ============================================================ */

  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  function uid(prefix) {
    return (prefix || 'id') + '-' + Math.random().toString(36).slice(2, 9);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(v) {
    var x = parseFloat(v);
    return isFinite(x) ? x : 0;
  }

  /** 1234.5 -> "1,234.50" */
  function money(v) {
    var x = num(v);
    var neg = x < 0;
    var s = Math.abs(x).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s;
  }

  /** Money with a muted currency mark, for headline figures. */
  function moneyTag(v) {
    return '<span class="cur">S$</span>' + money(v);
  }

  function pct(v) {
    return (num(v) * 100).toFixed(2).replace(/\.?0+$/, '') + '%';
  }

  function thisPeriod() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  }

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];

  function periodLabel(period) {
    var p = String(period || '').split('-');
    var m = parseInt(p[1], 10);
    if (!m || !MONTHS[m - 1]) return period || '—';
    return MONTHS[m - 1] + ' ' + p[0];
  }

  function periodYear(period) {
    return parseInt(String(period || '').split('-')[0], 10) || 0;
  }

  function dateLabel(iso) {
    if (!iso) return '—';
    var d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
    if (isNaN(d)) return iso;
    return d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear();
  }

  function lastDayOfPeriod(period) {
    var p = String(period || '').split('-');
    var y = parseInt(p[0], 10), m = parseInt(p[1], 10);
    if (!y || !m) return null;
    return new Date(y, m, 0).toISOString().slice(0, 10);
  }

  function toast(msg, isError) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('is-error', !!isError);
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.hidden = true; }, 3200);
  }

  function download(filename, text, mime) {
    var blob = new Blob([text], { type: (mime || 'text/csv') + ';charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /** Rows -> RFC 4180 CSV. */
  function toCsv(rows) {
    return rows.map(function (row) {
      return row.map(function (cell) {
        var s = cell == null ? '' : String(cell);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(',');
    }).join('\r\n');
  }

  /* ============================================================
     Store
     ============================================================ */

  var state = null;

  function blankState() {
    return { version: 1, activeCompanyId: null, companies: [], employees: [], runs: [] };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return blankState();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return blankState();
      // Tolerate a partially-written or older shape.
      return {
        version: 1,
        activeCompanyId: parsed.activeCompanyId || null,
        companies: Array.isArray(parsed.companies) ? parsed.companies : [],
        employees: Array.isArray(parsed.employees) ? parsed.employees : [],
        runs: Array.isArray(parsed.runs) ? parsed.runs : []
      };
    } catch (e) {
      console.warn('Could not read saved data:', e);
      return blankState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {
      toast('Could not save — browser storage is full or blocked.', true);
    }
  }

  /* ---------- selectors ---------- */

  function activeCompany() {
    return state.companies.filter(function (c) { return c.id === state.activeCompanyId; })[0] || null;
  }

  function companyEmployees(includeResigned) {
    var co = activeCompany();
    if (!co) return [];
    return state.employees.filter(function (e) {
      if (e.companyId !== co.id) return false;
      if (!includeResigned && e.status === 'resigned') return false;
      return true;
    }).sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  function employeeById(id) {
    return state.employees.filter(function (e) { return e.id === id; })[0] || null;
  }

  function companyRuns() {
    var co = activeCompany();
    if (!co) return [];
    return state.runs.filter(function (r) { return r.companyId === co.id; })
      .sort(function (a, b) { return b.period.localeCompare(a.period); });
  }

  function findRun(period) {
    var co = activeCompany();
    if (!co) return null;
    return state.runs.filter(function (r) {
      return r.companyId === co.id && r.period === period;
    })[0] || null;
  }

  /* ---------- current period ---------- */

  var currentPeriod = thisPeriod();

  /**
   * Year-to-date CPF-liable wages for an employee, taken from finalised
   * runs earlier in the same calendar year. Drives the Additional Wage
   * ceiling, so bonuses stop attracting CPF once $102,000 is reached.
   */
  function ytdFor(employeeId, period) {
    var year = periodYear(period);
    var co = activeCompany();
    var acc = { ow: 0, aw: 0 };
    if (!co) return acc;
    state.runs.forEach(function (r) {
      if (r.companyId !== co.id) return;
      if (r.status !== 'finalised' || !r.snapshot) return;
      if (periodYear(r.period) !== year) return;
      if (r.period >= period) return;
      r.snapshot.lines.forEach(function (l) {
        if (l.employeeId !== employeeId) return;
        acc.ow += l.cpf.owSubject;
        acc.aw += l.cpf.awSubject;
      });
    });
    return acc;
  }

  /** Compute the lines for a period: snapshot if finalised, live if not. */
  function linesFor(period) {
    var run = findRun(period);
    if (run && run.status === 'finalised' && run.snapshot) {
      return { run: run, lines: run.snapshot.lines, totals: run.snapshot.totals, locked: true };
    }
    var inputs = (run && run.inputs) || {};
    var lines = companyEmployees().map(function (emp) {
      var i = inputs[emp.id] || {};
      var ytd = ytdFor(emp.id, period);
      return P.computeLine(emp, {
        otHours: i.otHours,
        bonus: i.bonus,
        unpaidLeaveDays: i.unpaidLeaveDays,
        adhocAllowance: i.adhocAllowance,
        adhocAllowanceLabel: i.adhocAllowanceLabel,
        otherDeduction: i.otherDeduction,
        otherDeductionLabel: i.otherDeductionLabel,
        ytdOw: ytd.ow,
        ytdAw: ytd.aw
      }, period);
    });
    return { run: run, lines: lines, totals: P.summarise(lines), locked: false };
  }

  function ensureRun(period) {
    var run = findRun(period);
    if (run) return run;
    var co = activeCompany();
    if (!co) return null;
    run = { id: uid('run'), companyId: co.id, period: period, status: 'draft', inputs: {}, snapshot: null };
    state.runs.push(run);
    return run;
  }

  /* ============================================================
     Navigation
     ============================================================ */

  var currentView = 'dashboard';

  function go(view) {
    currentView = view;
    $$('.view').forEach(function (v) { v.classList.toggle('is-active', v.dataset.view === view); });
    $$('.nav-item').forEach(function (b) { b.classList.toggle('is-active', b.dataset.nav === view); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  }

  /* ============================================================
     Render — dispatcher
     ============================================================ */

  function render() {
    renderCompanySwitcher();
    $('#nav-emp-count').textContent = companyEmployees().length;

    var co = activeCompany();
    if (!co) {
      renderNoCompany();
      return;
    }

    if (currentView === 'dashboard') renderDashboard();
    if (currentView === 'employees') renderEmployees();
    if (currentView === 'run')       renderRun();
    if (currentView === 'payslips')  renderPayslips();
    if (currentView === 'reports')   renderReport();
    if (currentView === 'settings')  renderSettings();
  }

  function renderNoCompany() {
    $('#dash-company').textContent = 'No client yet';
    $('#dash-sub').textContent = 'Add your first client company, or load the sample to look around.';
    $('#kpi-row').innerHTML = '';
    $('#compliance-list').innerHTML =
      '<li class="check-item"><span class="check-dot is-idle"></span>' +
      '<span class="check-text"><span class="check-title">Nothing to track yet</span>' +
      '<span class="check-meta">Add a client to start a compliance calendar.</span></span></li>';
    $('#cost-breakdown').innerHTML =
      '<div class="empty" style="border:0;padding:22px 0">' +
      '<p class="empty-body" style="margin:0 0 14px">No payroll to break down.</p>' +
      '<button class="btn btn-primary" onclick="document.getElementById(\'btn-add-company\').click()">+ New client</button> ' +
      '</div>';
    $('#runs-table').querySelector('tbody').innerHTML =
      '<tr><td colspan="8" style="color:var(--faint)">No runs yet.</td></tr>';
  }

  function renderCompanySwitcher() {
    var sel = $('#company-switcher');
    if (!state.companies.length) {
      sel.innerHTML = '<option value="">— no clients —</option>';
      return;
    }
    sel.innerHTML = state.companies.map(function (c) {
      return '<option value="' + esc(c.id) + '"' +
        (c.id === state.activeCompanyId ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');
  }

  /* ============================================================
     Dashboard
     ============================================================ */

  function renderDashboard() {
    var co = activeCompany();
    var data = linesFor(currentPeriod);
    var t = data.totals;

    $('#dash-company').textContent = co.name;
    $('#dash-sub').innerHTML = 'Payroll position for <strong>' + esc(periodLabel(currentPeriod)) + '</strong>' +
      (co.uen ? ' · UEN ' + esc(co.uen) : '');

    var statusPill = !data.run ? '<span class="pill pill-grey">Not started</span>'
      : data.locked ? '<span class="pill pill-teal">Finalised</span>'
      : '<span class="pill pill-amber">Draft</span>';

    $('#kpi-row').innerHTML = [
      kpi('Headcount', t.headcount, 'teal', companyEmployees(true).length + ' on file, ' +
        companyEmployees().length + ' active'),
      kpi('Gross wages', moneyTag(t.gross), 'navy', 'Ordinary + additional wages'),
      kpi('CPF payable', moneyTag(t.cpfTotal), 'amber',
        'Employee ' + money(t.cpfEmployee) + ' · employer ' + money(t.cpfEmployer)),
      kpi('Net to pay out', moneyTag(t.net), 'teal', 'Across ' + t.headcount + ' payslip' + (t.headcount === 1 ? '' : 's')),
      kpi('Total employer cost', moneyTag(t.employerCost), 'red', 'Gross + CPF + SDL + levy'),
      kpi('Run status', statusPill, '', periodLabel(currentPeriod))
    ].join('');

    renderCompliance(data);
    renderCostBreakdown(t);
    renderRunsTable();
  }

  function kpi(label, value, tone, meta) {
    return '<div class="kpi' + (tone ? ' is-' + tone : '') + '">' +
      '<div class="kpi-label">' + esc(label) + '</div>' +
      '<div class="kpi-value">' + value + '</div>' +
      (meta ? '<div class="kpi-meta">' + esc(meta) + '</div>' : '') +
      '</div>';
  }

  function renderCompliance(data) {
    var co = activeCompany();
    $('#compliance-period').textContent = periodLabel(currentPeriod);

    var today = new Date().toISOString().slice(0, 10);
    var periodEnd = lastDayOfPeriod(currentPeriod);
    var cpfDue = P.cpfDueDate(currentPeriod);

    // Salary must be paid within 7 days of the end of the salary period.
    var salaryDue = periodEnd
      ? new Date(new Date(periodEnd + 'T00:00:00').getTime() + 7 * 864e5).toISOString().slice(0, 10)
      : null;

    function status(done, dueISO) {
      if (done) return 'is-done';
      if (!dueISO) return 'is-idle';
      if (today > dueISO) return 'is-overdue';
      return 'is-due';
    }
    function when(done, dueISO, doneWord) {
      if (done) return doneWord;
      if (!dueISO) return 'No deadline set';
      if (today > dueISO) return 'Overdue — was due ' + dateLabel(dueISO);
      var days = Math.ceil((new Date(dueISO + 'T00:00:00') - new Date(today + 'T00:00:00')) / 864e5);
      return 'Due ' + dateLabel(dueISO) + ' · ' + days + ' day' + (days === 1 ? '' : 's') + ' away';
    }

    var finalised = data.locked;
    var items = [
      {
        title: 'Finalise the ' + periodLabel(currentPeriod) + ' run',
        done: finalised,
        due: periodEnd,
        doneWord: 'Finalised ' + dateLabel((data.run && data.run.finalisedAt || '').slice(0, 10))
      },
      {
        title: 'Pay salaries — S$' + money(data.totals.net) + ' across ' + data.totals.headcount + ' employees',
        done: finalised,
        due: salaryDue,
        doneWord: 'Ready to pay · pay day is the ' + (co.payDay || 25) + 'th'
      },
      {
        title: 'Submit and pay CPF — S$' + money(data.totals.cpfTotal) +
               (co.csn ? ' (CSN ' + co.csn + ')' : ''),
        done: false,
        due: cpfDue,
        doneWord: ''
      },
      {
        title: 'Pay SDL — S$' + money(data.totals.sdl),
        done: false,
        due: cpfDue,
        doneWord: ''
      },
      {
        title: 'Submit employee income (IR8A) for ' + periodYear(currentPeriod),
        done: false,
        due: (periodYear(currentPeriod) + 1) + '-03-01',
        doneWord: ''
      }
    ];

    $('#compliance-list').innerHTML = items.map(function (it) {
      var cls = status(it.done, it.due);
      return '<li class="check-item">' +
        '<span class="check-dot ' + cls + '">' + (it.done ? '✓' : '') + '</span>' +
        '<span class="check-text">' +
        '<span class="check-title">' + esc(it.title) + '</span>' +
        '<span class="check-meta">' + esc(when(it.done, it.due, it.doneWord)) + '</span>' +
        '</span></li>';
    }).join('');
  }

  function renderCostBreakdown(t) {
    var total = t.employerCost || 1;
    var rows = [
      { name: 'Net paid to employees', val: t.net, tone: 'teal' },
      { name: 'Employee CPF (withheld)', val: t.cpfEmployee, tone: 'navy' },
      { name: 'Employer CPF', val: t.cpfEmployer, tone: 'amber' },
      { name: 'Skills Development Levy', val: t.sdl, tone: 'grey' },
      { name: 'Foreign worker levy', val: t.levy, tone: 'grey' },
      { name: 'Self-help group (withheld)', val: t.shg, tone: 'grey' }
    ].filter(function (r) { return r.val > 0; });

    if (!rows.length) {
      $('#cost-breakdown').innerHTML = '<p class="prose" style="margin:0;color:var(--faint)">' +
        'Nothing computed for ' + esc(periodLabel(currentPeriod)) + ' yet.</p>';
      return;
    }

    $('#cost-breakdown').innerHTML = rows.map(function (r) {
      var w = Math.max(1.5, (r.val / total) * 100);
      return '<div class="cost-row">' +
        '<div class="cost-head"><span class="cost-name">' + esc(r.name) + '</span>' +
        '<span class="cost-val">' + money(r.val) + '</span></div>' +
        '<div class="cost-bar"><div class="cost-fill is-' + r.tone + '" style="width:' + w.toFixed(1) + '%"></div></div>' +
        '</div>';
    }).join('') +
      '<div class="cost-row" style="margin-top:16px;padding-top:13px;border-top:1px solid var(--line)">' +
      '<div class="cost-head"><span class="cost-name" style="font-weight:600;color:var(--ink)">Total cost to employer</span>' +
      '<span class="cost-val" style="font-size:14px">S$' + money(t.employerCost) + '</span></div></div>';
  }

  function renderRunsTable() {
    var body = $('#runs-table').querySelector('tbody');
    var runs = companyRuns();
    if (!runs.length) {
      body.innerHTML = '<tr><td colspan="8" style="color:var(--faint)">' +
        'No runs yet. Open <strong>Run payroll</strong> to start one.</td></tr>';
      return;
    }
    body.innerHTML = runs.map(function (r) {
      var d = r.status === 'finalised' && r.snapshot
        ? { totals: r.snapshot.totals }
        : { totals: (r.period === currentPeriod ? linesFor(r.period).totals : P.summarise([])) };
      var t = d.totals;
      var pill = r.status === 'finalised'
        ? '<span class="pill pill-teal">Finalised</span>'
        : '<span class="pill pill-amber">Draft</span>';
      return '<tr>' +
        '<td class="cell-primary">' + esc(periodLabel(r.period)) + '</td>' +
        '<td>' + pill + '</td>' +
        '<td class="num">' + t.headcount + '</td>' +
        '<td class="num">' + money(t.gross) + '</td>' +
        '<td class="num">' + money(t.cpfTotal) + '</td>' +
        '<td class="num">' + money(t.net) + '</td>' +
        '<td class="num">' + money(t.employerCost) + '</td>' +
        '<td class="cell-actions">' +
        '<button class="btn-link" data-open-run="' + esc(r.period) + '">Open</button>' +
        '</td></tr>';
    }).join('');
  }

  /* ============================================================
     Employees
     ============================================================ */

  function residencyLabel(id) {
    var r = R.RESIDENCY.filter(function (x) { return x.id === id; })[0];
    return r ? r.label : id;
  }

  function renderEmployees() {
    var list = companyEmployees(true);
    var table = $('#employees-table');
    var empty = $('#employees-empty');

    table.parentNode.hidden = !list.length;
    empty.hidden = !!list.length;
    if (!list.length) return;

    table.querySelector('tbody').innerHTML = list.map(function (e) {
      var age = P.ageAt(e.dob, currentPeriod + '-01');
      var rates = P.ratesFor(age, e.residency);
      var allowTotal = (e.allowances || []).reduce(function (s, a) { return s + num(a.amount); }, 0);
      var band = e.residency === 'foreigner'
        ? '<span class="pill pill-grey">No CPF</span>'
        : '<span class="cell-primary">' + esc(rates.band.label) + '</span>' +
          '<div class="cell-sub">' + pct(rates.er) + ' er · ' + pct(rates.ee) + ' ee</div>';
      var statusPill = e.status === 'resigned'
        ? '<span class="pill pill-grey">Resigned</span>'
        : '<span class="pill pill-navy">' + esc(residencyLabel(e.residency).split(' ')[0]) + '</span>';

      return '<tr>' +
        '<td><div class="cell-primary">' + esc(e.name) + '</div>' +
        '<div class="cell-sub">' + esc(e.employeeNo || e.nric || '—') +
        (age != null ? ' · age ' + age : '') + '</div></td>' +
        '<td>' + esc(e.designation || '—') + '</td>' +
        '<td>' + statusPill + '</td>' +
        '<td>' + band + '</td>' +
        '<td class="num">' + money(e.basicSalary) + '</td>' +
        '<td class="num' + (allowTotal ? '' : ' cell-zero') + '">' + money(allowTotal) + '</td>' +
        '<td>' + (e.shg && e.shg !== 'none'
          ? '<span class="pill pill-grey">' + esc(R.SHG[e.shg].label) + '</span>'
          : '<span class="cell-zero">—</span>') + '</td>' +
        '<td class="cell-actions">' +
        '<button class="btn-link" data-edit-emp="' + esc(e.id) + '">Edit</button>' +
        '<button class="btn-link is-danger" data-del-emp="' + esc(e.id) + '">Remove</button>' +
        '</td></tr>';
    }).join('');
  }

  /* ---------- employee modal ---------- */

  function openEmployeeModal(empId) {
    var e = empId ? employeeById(empId) : null;
    var isNew = !e;
    e = e || {
      id: uid('emp'), companyId: state.activeCompanyId, name: '', employeeNo: '', nric: '',
      email: '', designation: '', joinDate: '', dob: '', residency: 'citizen', shg: 'none',
      basicSalary: 0, hoursPerWeek: R.WORK.hoursPerWeek, allowances: [],
      foreignWorkerLevy: 0, bankAccount: '', paymentMode: 'Bank transfer (GIRO)',
      status: 'active', resignDate: ''
    };

    var residencyOpts = R.RESIDENCY.map(function (r) {
      return '<option value="' + r.id + '"' + (e.residency === r.id ? ' selected' : '') + '>' +
        esc(r.label) + '</option>';
    }).join('');

    var shgOpts = ['<option value="none"' + (!e.shg || e.shg === 'none' ? ' selected' : '') + '>None / opted out</option>']
      .concat(Object.keys(R.SHG).map(function (k) {
        return '<option value="' + k + '"' + (e.shg === k ? ' selected' : '') + '>' +
          esc(R.SHG[k].label + ' — ' + R.SHG[k].community) + '</option>';
      })).join('');

    openModal(isNew ? 'Add employee' : 'Edit ' + e.name,
      '<form id="employee-form" class="form-grid">' +
        '<label class="field"><span class="field-label">Full name (as per NRIC/FIN)</span>' +
          '<input class="input" name="name" required value="' + esc(e.name) + '" /></label>' +
        '<label class="field"><span class="field-label">NRIC / FIN</span>' +
          '<input class="input" name="nric" value="' + esc(e.nric) + '" placeholder="S1234567A" /></label>' +
        '<label class="field"><span class="field-label">Employee no.</span>' +
          '<input class="input" name="employeeNo" value="' + esc(e.employeeNo) + '" /></label>' +
        '<label class="field"><span class="field-label">Designation</span>' +
          '<input class="input" name="designation" value="' + esc(e.designation) + '" /></label>' +
        '<label class="field"><span class="field-label">Date of birth</span>' +
          '<input class="input" name="dob" type="date" value="' + esc(e.dob) + '" />' +
          '<span class="field-hint">Sets the CPF age band.</span></label>' +
        '<label class="field"><span class="field-label">Date joined</span>' +
          '<input class="input" name="joinDate" type="date" value="' + esc(e.joinDate) + '" /></label>' +

        '<div class="section-rule">Statutory status</div>' +
        '<label class="field"><span class="field-label">Residency</span>' +
          '<select class="select" name="residency">' + residencyOpts + '</select>' +
          '<span class="field-hint">Foreigners are outside CPF; a levy applies instead.</span></label>' +
        '<label class="field"><span class="field-label">Self-help group</span>' +
          '<select class="select" name="shg">' + shgOpts + '</select>' +
          '<span class="field-hint">Deducted from wages, paid with CPF.</span></label>' +
        '<label class="field"><span class="field-label">Foreign worker levy (monthly)</span>' +
          '<input class="input" name="foreignWorkerLevy" type="number" step="0.01" min="0" value="' +
          num(e.foreignWorkerLevy) + '" />' +
          '<span class="field-hint">Only for EP/S Pass/Work Permit holders.</span></label>' +
        '<label class="field"><span class="field-label">Employment status</span>' +
          '<select class="select" name="status">' +
          '<option value="active"' + (e.status !== 'resigned' ? ' selected' : '') + '>Active</option>' +
          '<option value="resigned"' + (e.status === 'resigned' ? ' selected' : '') + '>Resigned</option>' +
          '</select></label>' +

        '<div class="section-rule">Pay</div>' +
        '<label class="field"><span class="field-label">Basic monthly salary (S$)</span>' +
          '<input class="input" name="basicSalary" type="number" step="0.01" min="0" required value="' +
          num(e.basicSalary) + '" /></label>' +
        '<label class="field"><span class="field-label">Contract hours per week</span>' +
          '<input class="input" name="hoursPerWeek" type="number" step="0.5" min="1" max="84" value="' +
          (num(e.hoursPerWeek) || R.WORK.hoursPerWeek) + '" />' +
          '<span class="field-hint">Sets the hourly rate used for overtime.</span></label>' +

        '<div class="section-rule">Recurring allowances</div>' +
        '<div class="field-wide">' +
          '<div class="allowance-list" id="allowance-list"></div>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="btn-add-allowance">+ Add allowance</button>' +
          '<p class="field-hint" style="margin-top:8px">' +
            'Untick <em>CPF</em> for payments outside Ordinary Wages — reimbursements of ' +
            'actual expenses, for instance. Everything else attracts CPF.</p>' +
        '</div>' +

        '<div class="section-rule">Payment</div>' +
        '<label class="field"><span class="field-label">Bank account</span>' +
          '<input class="input" name="bankAccount" value="' + esc(e.bankAccount) + '" /></label>' +
        '<label class="field"><span class="field-label">Mode of payment</span>' +
          '<input class="input" name="paymentMode" value="' + esc(e.paymentMode || 'Bank transfer (GIRO)') + '" /></label>' +
        '<label class="field field-wide"><span class="field-label">Email (for payslip delivery)</span>' +
          '<input class="input" name="email" type="email" value="' + esc(e.email) + '" /></label>' +

        '<div class="form-actions field-wide">' +
          '<button type="button" class="btn btn-ghost" data-close="1">Cancel</button>' +
          '<button type="submit" class="btn btn-primary">' + (isNew ? 'Add employee' : 'Save changes') + '</button>' +
        '</div>' +
      '</form>');

    // allowance repeater
    var allowances = (e.allowances || []).slice();
    function drawAllowances() {
      var list = $('#allowance-list');
      if (!allowances.length) {
        list.innerHTML = '<p class="field-hint" style="margin:0">No recurring allowances.</p>';
        return;
      }
      list.innerHTML = allowances.map(function (a, i) {
        return '<div class="allowance-row">' +
          '<input class="input" data-al="name" data-i="' + i + '" placeholder="Transport allowance" value="' +
            esc(a.name) + '" />' +
          '<input class="input num" data-al="amount" data-i="' + i + '" type="number" step="0.01" min="0" value="' +
            num(a.amount) + '" />' +
          '<label class="allowance-cpf"><input type="checkbox" data-al="cpfable" data-i="' + i + '"' +
            (a.cpfable !== false ? ' checked' : '') + ' /> CPF</label>' +
          '<button type="button" class="allowance-remove" data-al-remove="' + i + '" aria-label="Remove">×</button>' +
          '</div>';
      }).join('');
    }
    drawAllowances();

    $('#btn-add-allowance').addEventListener('click', function () {
      allowances.push({ name: '', amount: 0, cpfable: true });
      drawAllowances();
    });

    $('#allowance-list').addEventListener('input', function (ev) {
      var t = ev.target;
      if (!t.dataset.al) return;
      var i = parseInt(t.dataset.i, 10);
      if (!allowances[i]) return;
      if (t.dataset.al === 'name') allowances[i].name = t.value;
      if (t.dataset.al === 'amount') allowances[i].amount = num(t.value);
      if (t.dataset.al === 'cpfable') allowances[i].cpfable = t.checked;
    });

    $('#allowance-list').addEventListener('click', function (ev) {
      var idx = ev.target.dataset.alRemove;
      if (idx == null) return;
      allowances.splice(parseInt(idx, 10), 1);
      drawAllowances();
    });

    $('#employee-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var fd = new FormData(ev.target);
      var rec = {
        id: e.id,
        companyId: state.activeCompanyId,
        name: String(fd.get('name') || '').trim(),
        nric: String(fd.get('nric') || '').trim(),
        employeeNo: String(fd.get('employeeNo') || '').trim(),
        designation: String(fd.get('designation') || '').trim(),
        dob: fd.get('dob') || '',
        joinDate: fd.get('joinDate') || '',
        residency: fd.get('residency') || 'citizen',
        shg: fd.get('shg') || 'none',
        foreignWorkerLevy: num(fd.get('foreignWorkerLevy')),
        status: fd.get('status') || 'active',
        basicSalary: num(fd.get('basicSalary')),
        hoursPerWeek: num(fd.get('hoursPerWeek')) || R.WORK.hoursPerWeek,
        allowances: allowances
          .filter(function (a) { return String(a.name).trim() || num(a.amount); })
          .map(function (a) {
            return { name: String(a.name).trim() || 'Allowance', amount: num(a.amount), cpfable: a.cpfable !== false };
          }),
        bankAccount: String(fd.get('bankAccount') || '').trim(),
        paymentMode: String(fd.get('paymentMode') || '').trim() || 'Bank transfer (GIRO)',
        email: String(fd.get('email') || '').trim(),
        resignDate: e.resignDate || ''
      };

      if (!rec.name) { toast('Give the employee a name.', true); return; }

      if (isNew) {
        state.employees.push(rec);
      } else {
        state.employees = state.employees.map(function (x) { return x.id === rec.id ? rec : x; });
      }
      save();
      closeModal();
      render();
      toast(isNew ? rec.name + ' added.' : 'Saved ' + rec.name + '.');
    });
  }

  /* ============================================================
     Run payroll
     ============================================================ */

  function renderRun() {
    var data = linesFor(currentPeriod);
    var employees = companyEmployees();
    var table = $('#run-table');
    var empty = $('#run-empty');

    $('#run-sub').innerHTML = 'Variable pay for <strong>' + esc(periodLabel(currentPeriod)) +
      '</strong> · ' + data.totals.headcount + ' employee' + (data.totals.headcount === 1 ? '' : 's') +
      ' · CPF due ' + esc(dateLabel(P.cpfDueDate(currentPeriod)));

    $('#run-locked-banner').hidden = !data.locked;
    table.parentNode.hidden = !employees.length;
    empty.hidden = !!employees.length;

    // Action buttons
    $('#run-actions').innerHTML = !employees.length ? '' : (data.locked
      ? '<button class="btn btn-ghost" id="btn-reopen-run">Reopen run</button>' +
        '<button class="btn btn-primary" id="btn-goto-payslips">View payslips</button>'
      : '<button class="btn btn-ghost" id="btn-clear-inputs">Clear entries</button>' +
        '<button class="btn btn-primary" id="btn-finalise-run">Finalise run</button>');

    if (!employees.length) return;

    var run = findRun(currentPeriod);
    var inputs = (run && run.inputs) || {};
    var dis = data.locked ? ' disabled' : '';

    table.querySelector('tbody').innerHTML = data.lines.map(function (l) {
      var e = employeeById(l.employeeId) || { name: '—' };
      var i = inputs[l.employeeId] || {};
      function cell(field, val, step) {
        return '<td class="num"><input class="cell-input" type="number" step="' + (step || '0.01') +
          '" min="0" data-run-input="' + esc(l.employeeId) + '" data-field="' + field +
          '" value="' + (num(val) || '') + '" placeholder="0"' + dis + ' /></td>';
      }
      var snapshotName = data.locked && run.snapshot && run.snapshot.employees
        ? (run.snapshot.employees[l.employeeId] || {}).name || e.name
        : e.name;

      return '<tr>' +
        '<td class="sticky-col"><div class="cell-primary">' + esc(snapshotName) + '</div>' +
        '<div class="cell-sub">' + esc(l.cpf.applies ? l.cpf.bandLabel : 'No CPF (foreigner)') + '</div></td>' +
        '<td class="num cell-derived">' + money(l.basic) + '</td>' +
        cell('otHours', i.otHours, '0.5') +
        cell('bonus', i.bonus) +
        cell('unpaidLeaveDays', i.unpaidLeaveDays, '0.5') +
        cell('adhocAllowance', i.adhocAllowance) +
        cell('otherDeduction', i.otherDeduction) +
        '<td class="num cell-derived">' + money(l.gross) + '</td>' +
        '<td class="num ' + (l.cpf.employee ? 'cell-deduct' : 'cell-zero') + '">' + money(l.cpf.employee) + '</td>' +
        '<td class="num ' + (l.shg.amount ? 'cell-deduct' : 'cell-zero') + '">' + money(l.shg.amount) + '</td>' +
        '<td class="num cell-net">' + money(l.net) + '</td>' +
        '<td class="num cell-derived">' + money(l.cpf.employer) + '</td>' +
        '</tr>';
    }).join('');

    var t = data.totals;
    $('#run-foot').innerHTML = '<tr>' +
      '<td class="sticky-col">Totals · ' + t.headcount + ' employee' + (t.headcount === 1 ? '' : 's') + '</td>' +
      '<td class="num" colspan="6">SDL ' + money(t.sdl) +
        (t.levy ? ' · levy ' + money(t.levy) : '') + '</td>' +
      '<td class="num">' + money(t.gross) + '</td>' +
      '<td class="num">' + money(t.cpfEmployee) + '</td>' +
      '<td class="num">' + money(t.shg) + '</td>' +
      '<td class="num cell-net">' + money(t.net) + '</td>' +
      '<td class="num">' + money(t.cpfEmployer) + '</td>' +
      '</tr>';
  }

  function onRunInput(ev) {
    var t = ev.target;
    if (!t.dataset || !t.dataset.runInput) return;
    var run = ensureRun(currentPeriod);
    if (!run || run.status === 'finalised') return;
    run.inputs[t.dataset.runInput] = run.inputs[t.dataset.runInput] || {};
    run.inputs[t.dataset.runInput][t.dataset.field] = num(t.value);
    save();

    // Recompute without losing focus or caret position.
    var focusId = t.dataset.runInput, focusField = t.dataset.field, caret = t.selectionStart;
    renderRun();
    var again = document.querySelector('[data-run-input="' + focusId + '"][data-field="' + focusField + '"]');
    if (again) {
      again.focus();
      try { again.setSelectionRange(caret, caret); } catch (e) { /* number inputs may refuse */ }
    }
  }

  function finaliseRun() {
    var data = linesFor(currentPeriod);
    if (!data.lines.length) { toast('Nobody to pay in this period.', true); return; }

    var run = ensureRun(currentPeriod);
    var snapshotEmployees = {};
    companyEmployees().forEach(function (e) {
      snapshotEmployees[e.id] = {
        name: e.name, nric: e.nric, employeeNo: e.employeeNo, designation: e.designation,
        residency: e.residency, bankAccount: e.bankAccount, paymentMode: e.paymentMode,
        email: e.email, joinDate: e.joinDate
      };
    });

    run.status = 'finalised';
    run.finalisedAt = new Date().toISOString();
    run.snapshot = { lines: data.lines, totals: data.totals, employees: snapshotEmployees };
    save();
    render();
    toast(periodLabel(currentPeriod) + ' finalised — S$' + money(data.totals.net) + ' to pay out.');
  }

  function reopenRun() {
    var run = findRun(currentPeriod);
    if (!run) return;
    if (!confirm('Reopen ' + periodLabel(currentPeriod) +
      '? Payslips already issued for this period will no longer match until you finalise again.')) return;
    run.status = 'draft';
    run.snapshot = null;
    run.finalisedAt = null;
    save();
    render();
    toast(periodLabel(currentPeriod) + ' reopened for editing.');
  }

  /* ============================================================
     Payslips
     ============================================================ */

  function payslipHtml(line, opts) {
    opts = opts || {};
    var co = activeCompany();
    var run = findRun(currentPeriod);
    var snap = run && run.snapshot && run.snapshot.employees && run.snapshot.employees[line.employeeId];
    var e = snap || employeeById(line.employeeId) || {};

    var earnings = [
      { name: 'Basic salary', val: line.basic }
    ];
    line.allowances.forEach(function (a) {
      earnings.push({
        name: a.name,
        val: a.amount,
        note: a.cpfable ? null : 'not CPF-liable'
      });
    });
    if (line.otPay > 0) {
      earnings.push({
        name: 'Overtime',
        val: line.otPay,
        note: line.otHours + ' hrs × S$' + money(line.otHourlyRate) + ' (1.5×)'
      });
    }
    if (line.bonus > 0) earnings.push({ name: 'Bonus / additional wages', val: line.bonus });
    if (line.unpaidLeaveDeduction > 0) {
      earnings.push({
        name: 'No-pay leave',
        val: -line.unpaidLeaveDeduction,
        note: line.unpaidLeaveDays + ' of ' + line.workingDays + ' working days',
        negative: true
      });
    }

    var deductions = [];
    if (line.cpf.employee > 0) {
      deductions.push({
        name: 'CPF (employee share)',
        val: line.cpf.employee,
        note: line.cpf.lowWage === 'phaseIn' ? 'graduated — low wage band' : pct(line.cpf.rateEe) +
          (line.cpf.cappedOw ? ' · capped at S$' + money(line.cpf.owCeilingUsed) + ' OW' : '')
      });
    }
    if (line.shg.amount > 0) deductions.push({ name: line.shg.label + ' contribution', val: line.shg.amount });
    if (line.otherDeduction > 0) deductions.push({ name: line.otherDeductionLabel, val: line.otherDeduction });
    if (!deductions.length) deductions.push({ name: 'No deductions', val: 0, muted: true });

    function lineHtml(item, negative) {
      return '<div class="slip-line' + (item.negative || negative ? ' is-negative' : '') + '">' +
        '<span class="slip-line-name">' + esc(item.name) +
        (item.note ? '<div class="slip-line-note">' + esc(item.note) + '</div>' : '') + '</span>' +
        '<span class="slip-line-val">' + money(item.val) + '</span></div>';
    }

    return '<article class="payslip" data-payslip="' + esc(line.employeeId) + '">' +
      '<header class="payslip-head">' +
        '<div><div class="payslip-co">' + esc(co.name) + '</div>' +
        '<div class="payslip-co-meta">' +
          (co.uen ? 'UEN ' + esc(co.uen) : '') +
          (co.address ? '<br>' + esc(co.address) : '') +
        '</div></div>' +
        '<div class="payslip-tag">Itemised payslip' +
        '<div class="payslip-period">' + esc(periodLabel(line.period)) + '</div></div>' +
      '</header>' +

      '<div class="payslip-who">' +
        who('Employee', e.name) +
        who('Employee no.', e.employeeNo || '—') +
        who('NRIC / FIN', e.nric || '—') +
        who('Designation', e.designation || '—') +
        who('Date joined', e.joinDate ? dateLabel(e.joinDate) : '—') +
        who('Salary period', dateLabel(line.period + '-01') + ' – ' + dateLabel(lastDayOfPeriod(line.period))) +
        who('Payment date', dateLabel(paymentDate(line.period))) +
        who('Mode of payment', e.paymentMode || 'Bank transfer (GIRO)') +
      '</div>' +

      '<div class="payslip-cols">' +
        '<section class="payslip-col">' +
          '<h3 class="payslip-col-title">Earnings</h3>' +
          earnings.map(function (i) { return lineHtml(i); }).join('') +
          '<div class="slip-line is-total"><span class="slip-line-name">Gross pay</span>' +
          '<span class="slip-line-val">' + money(line.gross) + '</span></div>' +
        '</section>' +
        '<section class="payslip-col">' +
          '<h3 class="payslip-col-title">Deductions</h3>' +
          deductions.map(function (i) { return lineHtml(i, !i.muted); }).join('') +
          '<div class="slip-line is-total"><span class="slip-line-name">Total deductions</span>' +
          '<span class="slip-line-val">' + money(line.deductionTotal) + '</span></div>' +
        '</section>' +
      '</div>' +

      '<div class="payslip-net">' +
        '<div><div class="net-label">Net pay</div>' +
        '<div class="net-value"><span class="cur">S$</span>' + money(line.net) + '</div></div>' +
        '<div class="net-side">' +
          'Employer CPF <b>' + money(line.cpf.employer) + '</b><br>' +
          'Total CPF to Board <b>' + money(line.cpf.total) + '</b><br>' +
          'SDL <b>' + money(line.sdl) + '</b>' +
          (line.foreignWorkerLevy ? '<br>Foreign worker levy <b>' + money(line.foreignWorkerLevy) + '</b>' : '') +
        '</div>' +
      '</div>' +

      '<footer class="payslip-foot">' +
        '<span>' +
          (line.cpf.applies
            ? 'CPF at ' + esc(line.cpf.bandLabel) + ' rates · employer ' + pct(line.cpf.rateEr) +
              ', employee ' + pct(line.cpf.rateEe) + '.'
            : 'Foreigner — outside CPF. Employer pays a foreign worker levy instead.') +
          (line.cpf.cappedAw ? ' Additional wages capped by the annual CPF ceiling.' : '') +
        '</span>' +
        (opts.print ? '' : '<button class="btn-link" data-print-one="' + esc(line.employeeId) + '">Print this payslip</button>') +
      '</footer>' +
      '</article>';
  }

  function who(label, value) {
    return '<div><div class="who-label">' + esc(label) + '</div>' +
      '<div class="who-value">' + esc(value == null ? '—' : value) + '</div></div>';
  }

  function paymentDate(period) {
    var co = activeCompany();
    var day = Math.min(num(co && co.payDay) || 25, 28);
    var p = String(period).split('-');
    return p[0] + '-' + p[1] + '-' + String(day).padStart(2, '0');
  }

  function renderPayslips() {
    var data = linesFor(currentPeriod);
    var stack = $('#payslip-stack');
    var empty = $('#payslips-empty');

    if (!data.lines.length) {
      stack.innerHTML = '';
      empty.hidden = false;
      $('#payslips-empty-period').textContent = periodLabel(currentPeriod);
      return;
    }
    empty.hidden = true;

    var notice = data.locked ? '' :
      '<div class="banner banner-warn"><strong>Draft figures.</strong>' +
      '<span>This run has not been finalised, so these payslips can still change. ' +
      'Finalise the run before issuing them.</span></div>';

    stack.innerHTML = notice + data.lines.map(function (l) { return payslipHtml(l); }).join('');
  }

  function printPayslips(onlyEmployeeId) {
    var data = linesFor(currentPeriod);
    var lines = onlyEmployeeId
      ? data.lines.filter(function (l) { return l.employeeId === onlyEmployeeId; })
      : data.lines;
    if (!lines.length) { toast('Nothing to print.', true); return; }
    $('#print-area').innerHTML = lines.map(function (l) {
      return payslipHtml(l, { print: true });
    }).join('');
    window.print();
  }

  /* ============================================================
     Reports
     ============================================================ */

  var currentReport = 'cpf';

  var REPORTS = {
    cpf: {
      title: 'CPF submission schedule',
      note: function () {
        return 'Due ' + dateLabel(P.cpfDueDate(currentPeriod)) +
          (activeCompany().csn ? ' · CSN ' + activeCompany().csn : '');
      },
      build: buildCpfReport
    },
    bank: {
      title: 'Bank transfer listing',
      note: function () { return 'Pay by ' + dateLabel(paymentDate(currentPeriod)); },
      build: buildBankReport
    },
    journal: {
      title: 'Payroll journal',
      note: function () { return 'Double entry for ' + periodLabel(currentPeriod); },
      build: buildJournalReport
    },
    ir8a: {
      title: 'Annual employee income (IR8A basis)',
      note: function () {
        return 'Calendar year ' + periodYear(currentPeriod) + ' · finalised runs only · due ' +
          R.DEADLINES.ir8aDeadline;
      },
      build: buildIr8aReport
    }
  };

  function renderReport() {
    var def = REPORTS[currentReport];
    $('#report-title').textContent = def.title;
    $('#report-note').textContent = def.note();
    var built = def.build();
    renderReport.rows = built.rows;
    renderReport.filename = built.filename;
    $('#report-body').innerHTML = built.html;
  }

  function tableFromRows(rows, numericFrom) {
    var head = rows[0], body = rows.slice(1);
    function cls(i) { return i >= numericFrom ? ' class="num"' : ''; }
    return '<table class="table">' +
      '<thead><tr>' + head.map(function (h, i) {
        return '<th' + cls(i) + '>' + esc(h) + '</th>';
      }).join('') + '</tr></thead>' +
      '<tbody>' + body.map(function (r, ri) {
        var isTotal = ri === body.length - 1 && String(r[0]).toLowerCase().indexOf('total') === 0;
        return '<tr' + (isTotal ? ' style="font-weight:600;background:var(--surface-2)"' : '') + '>' +
          r.map(function (c, i) {
            return '<td' + cls(i) + '>' + esc(c) + '</td>';
          }).join('') + '</tr>';
      }).join('') + '</tbody></table>';
  }

  function buildCpfReport() {
    var data = linesFor(currentPeriod);
    var run = findRun(currentPeriod);
    var rows = [['Employee', 'NRIC / FIN', 'Status', 'CPF band', 'Ordinary wages',
                 'Additional wages', 'Employee CPF', 'Employer CPF', 'Total CPF', 'SHG', 'SDL']];
    data.lines.forEach(function (l) {
      var snap = run && run.snapshot && run.snapshot.employees && run.snapshot.employees[l.employeeId];
      var e = snap || employeeById(l.employeeId) || {};
      rows.push([
        e.name || '—', e.nric || '—', residencyLabel(e.residency),
        l.cpf.applies ? l.cpf.bandLabel : 'No CPF',
        money(l.cpf.owSubject), money(l.cpf.awSubject),
        money(l.cpf.employee), money(l.cpf.employer), money(l.cpf.total),
        money(l.shg.amount), money(l.sdl)
      ]);
    });
    var t = data.totals;
    rows.push(['Total', '', '', '', '', '', money(t.cpfEmployee), money(t.cpfEmployer),
               money(t.cpfTotal), money(t.shg), money(t.sdl)]);
    return {
      html: data.lines.length ? tableFromRows(rows, 4) : emptyReport(),
      rows: rows,
      filename: 'cpf-submission-' + currentPeriod + '.csv'
    };
  }

  function buildBankReport() {
    var data = linesFor(currentPeriod);
    var run = findRun(currentPeriod);
    var rows = [['Employee', 'Employee no.', 'Bank account', 'Mode', 'Net pay (SGD)']];
    data.lines.forEach(function (l) {
      var snap = run && run.snapshot && run.snapshot.employees && run.snapshot.employees[l.employeeId];
      var e = snap || employeeById(l.employeeId) || {};
      rows.push([
        e.name || '—', e.employeeNo || '—',
        e.bankAccount || '— not on file —',
        e.paymentMode || 'Bank transfer (GIRO)',
        money(l.net)
      ]);
    });
    rows.push(['Total', '', '', '', money(data.totals.net)]);
    return {
      html: data.lines.length ? tableFromRows(rows, 4) : emptyReport(),
      rows: rows,
      filename: 'bank-transfer-' + currentPeriod + '.csv'
    };
  }

  function buildJournalReport() {
    var data = linesFor(currentPeriod);
    var entries = P.journal(data.totals);
    var rows = [['Account code', 'Account', 'Debit', 'Credit']];
    var dr = 0, cr = 0;
    entries.forEach(function (j) {
      dr += j.dr; cr += j.cr;
      rows.push([j.code, j.account, j.dr ? money(j.dr) : '', j.cr ? money(j.cr) : '']);
    });
    rows.push(['Total', '', money(dr), money(cr)]);
    var warn = Math.abs(dr - cr) > 0.005
      ? '<div class="banner banner-warn" style="margin:16px 18px"><strong>Out of balance by S$' +
        money(Math.abs(dr - cr)) + '.</strong><span>Rounding of CPF to whole dollars can do this; ' +
        'post the difference to a rounding account.</span></div>'
      : '';
    return {
      html: data.lines.length ? tableFromRows(rows, 2) + warn : emptyReport(),
      rows: rows,
      filename: 'payroll-journal-' + currentPeriod + '.csv'
    };
  }

  function buildIr8aReport() {
    var year = periodYear(currentPeriod);
    var co = activeCompany();
    var acc = {};
    state.runs.forEach(function (r) {
      if (r.companyId !== co.id || r.status !== 'finalised' || !r.snapshot) return;
      if (periodYear(r.period) !== year) return;
      r.snapshot.lines.forEach(function (l) {
        var a = acc[l.employeeId] || (acc[l.employeeId] = {
          months: 0, gross: 0, basic: 0, allowances: 0, ot: 0, bonus: 0,
          cpfEmployee: 0, cpfEmployer: 0
        });
        a.months++;
        a.gross += l.gross;
        a.basic += l.basic - l.unpaidLeaveDeduction;
        a.allowances += l.allowanceTotal;
        a.ot += l.otPay;
        a.bonus += l.bonus;
        a.cpfEmployee += l.cpf.employee;
        a.cpfEmployer += l.cpf.employer;
        a.name = (r.snapshot.employees && r.snapshot.employees[l.employeeId] || {}).name;
        a.nric = (r.snapshot.employees && r.snapshot.employees[l.employeeId] || {}).nric;
      });
    });

    var rows = [['Employee', 'NRIC / FIN', 'Months paid', 'Salary', 'Allowances',
                 'Overtime', 'Bonus', 'Gross income', 'Employee CPF', 'Employer CPF']];
    var totals = { gross: 0, ee: 0, er: 0 };
    Object.keys(acc).forEach(function (id) {
      var a = acc[id];
      var e = employeeById(id) || {};
      totals.gross += a.gross; totals.ee += a.cpfEmployee; totals.er += a.cpfEmployer;
      rows.push([
        a.name || e.name || '—', a.nric || e.nric || '—', a.months,
        money(a.basic), money(a.allowances), money(a.ot), money(a.bonus),
        money(a.gross), money(a.cpfEmployee), money(a.cpfEmployer)
      ]);
    });
    rows.push(['Total', '', '', '', '', '', '', money(totals.gross), money(totals.ee), money(totals.er)]);

    var html = Object.keys(acc).length
      ? tableFromRows(rows, 2) +
        '<div class="banner banner-info" style="margin:16px 18px"><strong>Finalised runs only.</strong>' +
        '<span>Draft periods are excluded, so this reconciles to what was actually paid. ' +
        'Employee income for a year must reach IRAS by ' + R.DEADLINES.ir8aDeadline + '.</span></div>'
      : '<div class="empty" style="border:0;margin:18px"><p class="empty-title">No finalised runs in ' + year + '</p>' +
        '<p class="empty-body">Finalise at least one payroll run to build the annual summary.</p></div>';

    return { html: html, rows: rows, filename: 'ir8a-summary-' + year + '.csv' };
  }

  function emptyReport() {
    return '<div class="empty" style="border:0;margin:18px">' +
      '<p class="empty-title">Nothing to report for ' + esc(periodLabel(currentPeriod)) + '</p>' +
      '<p class="empty-body">Add employees and run payroll for this period first.</p></div>';
  }

  /* ============================================================
     Settings
     ============================================================ */

  function renderSettings() {
    var co = activeCompany();
    var f = $('#company-form');
    f.name.value = co.name || '';
    f.uen.value = co.uen || '';
    f.csn.value = co.csn || '';
    f.payDay.value = co.payDay || 25;
    f.address.value = co.address || '';

    $('#rates-year').textContent = R.CEILINGS.year;

    $('#rates-table').querySelector('tbody').innerHTML = R.CPF_BANDS.map(function (b) {
      return '<tr>' +
        '<td class="cell-primary">' + esc(b.label) + '</td>' +
        '<td class="num">' + pct(b.citizen.er) + '</td>' +
        '<td class="num">' + pct(b.citizen.ee) + '</td>' +
        '<td class="num cell-primary">' + pct(b.citizen.er + b.citizen.ee) + '</td>' +
        '<td class="num">' + pct(b.pr1.er) + ' / ' + pct(b.pr1.ee) + '</td>' +
        '<td class="num">' + pct(b.pr2.er) + ' / ' + pct(b.pr2.ee) + '</td>' +
        '</tr>';
    }).join('');

    $('#rate-facts').innerHTML = [
      fact('Ordinary Wage ceiling', 'S$' + money(R.CEILINGS.owMonthly), 'Per month, per employee'),
      fact('Annual CPF ceiling', 'S$' + money(R.CEILINGS.annual), 'Ordinary + additional wages'),
      fact('SDL', pct(R.SDL.rate), 'Min S$' + money(R.SDL.min) + ' · max S$' + money(R.SDL.max) +
        ' · all employees'),
      fact('No CPF below', 'S$' + money(R.CEILINGS.noCpfBelow), 'Total wages per month'),
      fact('Employee CPF phases in', 'S$' + money(R.CEILINGS.employeePhaseStart) + '–' +
        money(R.CEILINGS.employeePhaseEnd), R.CEILINGS.employeePhaseRate + ' × (wages − S$' +
        R.CEILINGS.employeePhaseStart + ')'),
      fact('Overtime', R.WORK.otMultiplier + '×', 'Of the hourly basic rate, ' +
        R.WORK.hoursPerWeek + 'h week'),
      fact('CPF due', 'Day ' + R.DEADLINES.cpfDayOfMonth, 'Of the month after the wage period'),
      fact('Salary payment', 'Within ' + R.DEADLINES.salaryWithinDays + ' days', 'Of the salary period ending')
    ].join('');
  }

  function fact(label, value, note) {
    return '<div class="rate-fact">' +
      '<div class="rate-fact-label">' + esc(label) + '</div>' +
      '<div class="rate-fact-value">' + esc(value) + '</div>' +
      (note ? '<div class="rate-fact-note">' + esc(note) + '</div>' : '') +
      '</div>';
  }

  /* ============================================================
     Company create / delete
     ============================================================ */

  function openCompanyModal() {
    openModal('New client company',
      '<form id="new-company-form" class="form-grid">' +
        '<label class="field field-wide"><span class="field-label">Company name</span>' +
          '<input class="input" name="name" required placeholder="Kopi & Co Pte Ltd" autofocus /></label>' +
        '<label class="field"><span class="field-label">UEN</span>' +
          '<input class="input" name="uen" placeholder="202512345A" /></label>' +
        '<label class="field"><span class="field-label">CPF Submission No.</span>' +
          '<input class="input" name="csn" placeholder="202512345A-PTE-01" /></label>' +
        '<label class="field"><span class="field-label">Pay day (day of month)</span>' +
          '<input class="input" name="payDay" type="number" min="1" max="31" value="25" /></label>' +
        '<label class="field"><span class="field-label">Registered address</span>' +
          '<input class="input" name="address" /></label>' +
        '<div class="form-actions field-wide">' +
          '<button type="button" class="btn btn-ghost" data-close="1">Cancel</button>' +
          '<button type="submit" class="btn btn-primary">Add client</button>' +
        '</div>' +
      '</form>');

    $('#new-company-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var fd = new FormData(ev.target);
      var name = String(fd.get('name') || '').trim();
      if (!name) { toast('Give the client a name.', true); return; }
      var co = {
        id: uid('co'), name: name,
        uen: String(fd.get('uen') || '').trim(),
        csn: String(fd.get('csn') || '').trim(),
        payDay: num(fd.get('payDay')) || 25,
        address: String(fd.get('address') || '').trim()
      };
      state.companies.push(co);
      state.activeCompanyId = co.id;
      save();
      closeModal();
      go('employees');
      toast(name + ' added. Add employees next.');
    });
  }

  function deleteCompany() {
    var co = activeCompany();
    if (!co) return;
    var empCount = state.employees.filter(function (e) { return e.companyId === co.id; }).length;
    var runCount = state.runs.filter(function (r) { return r.companyId === co.id; }).length;
    if (!confirm('Delete ' + co.name + '? This removes ' + empCount + ' employee record' +
      (empCount === 1 ? '' : 's') + ' and ' + runCount + ' payroll run' +
      (runCount === 1 ? '' : 's') + '. This cannot be undone.')) return;

    state.employees = state.employees.filter(function (e) { return e.companyId !== co.id; });
    state.runs = state.runs.filter(function (r) { return r.companyId !== co.id; });
    state.companies = state.companies.filter(function (c) { return c.id !== co.id; });
    state.activeCompanyId = state.companies.length ? state.companies[0].id : null;
    save();
    go('dashboard');
    toast(co.name + ' deleted.');
  }

  /* ============================================================
     Modal plumbing
     ============================================================ */

  function openModal(title, html) {
    $('#modal-title').textContent = title;
    $('#modal-body').innerHTML = html;
    $('#modal').hidden = false;
    document.body.style.overflow = 'hidden';
    var first = $('#modal-body').querySelector('input, select, textarea');
    if (first) first.focus();
  }

  function closeModal() {
    $('#modal').hidden = true;
    $('#modal-body').innerHTML = '';
    document.body.style.overflow = '';
  }

  /* ============================================================
     Sample data
     ============================================================ */

  function loadSample() {
    var coId = uid('co');
    state.companies.push({
      id: coId,
      name: 'Kopi & Co Pte Ltd',
      uen: '202418823M',
      csn: '202418823M-PTE-01',
      payDay: 25,
      address: '18 Boon Tat Street, #03-01, Singapore 069618'
    });

    var people = [
      { name: 'Tan Wei Ming', no: 'E001', nric: 'S8412345A', role: 'Operations Manager',
        dob: '1984-06-12', join: '2019-03-01', res: 'citizen', shg: 'cdac', basic: 6200,
        allow: [{ name: 'Transport allowance', amount: 300, cpfable: true }], bank: '123-45678-9' },
      { name: 'Nurul Aisyah Binte Rahim', no: 'E002', nric: 'S9203311B', role: 'Head Barista',
        dob: '1992-03-31', join: '2021-07-15', res: 'citizen', shg: 'mbmf', basic: 3400,
        allow: [{ name: 'Shift allowance', amount: 200, cpfable: true }], bank: '234-56789-0' },
      { name: 'Rajesh Kumar', no: 'E003', nric: 'S7508122C', role: 'Kitchen Supervisor',
        dob: '1975-08-12', join: '2018-01-10', res: 'citizen', shg: 'sinda', basic: 4100,
        allow: [], bank: '345-67890-1' },
      { name: 'Lim Ah Huat', no: 'E004', nric: 'S5811299D', role: 'Storeman',
        dob: '1958-11-29', join: '2016-05-02', res: 'citizen', shg: 'cdac', basic: 2600,
        allow: [], bank: '456-78901-2' },
      { name: 'Maria Santos', no: 'E005', nric: 'G7712345K', role: 'Service Crew',
        dob: '1994-02-18', join: '2023-09-01', res: 'foreigner', shg: 'none', basic: 1900,
        allow: [{ name: 'Meal reimbursement', amount: 120, cpfable: false }], bank: '567-89012-3', levy: 450 },
      { name: 'Chen Xiaoli', no: 'E006', nric: 'S9612345E', role: 'Barista',
        dob: '1996-12-03', join: '2025-02-01', res: 'pr2', shg: 'cdac', basic: 2800,
        allow: [], bank: '678-90123-4' },
      { name: 'Priya Devi', no: 'E007', nric: 'S0134567F', role: 'Part-time Server',
        dob: '2001-04-22', join: '2026-01-05', res: 'citizen', shg: 'sinda', basic: 680,
        allow: [], bank: '789-01234-5' }
    ];

    people.forEach(function (p) {
      state.employees.push({
        id: uid('emp'), companyId: coId, name: p.name, employeeNo: p.no, nric: p.nric,
        designation: p.role, dob: p.dob, joinDate: p.join, residency: p.res, shg: p.shg,
        basicSalary: p.basic, hoursPerWeek: R.WORK.hoursPerWeek, allowances: p.allow,
        foreignWorkerLevy: p.levy || 0, bankAccount: p.bank,
        paymentMode: 'Bank transfer (GIRO)', status: 'active',
        email: '', resignDate: ''
      });
    });

    state.activeCompanyId = coId;

    // A finalised run for the month before, so history and IR8A have something in them.
    var prev = previousPeriod(currentPeriod);
    save();
    var saved = currentPeriod;
    currentPeriod = prev;
    var run = ensureRun(prev);
    var emps = companyEmployees();
    if (emps[1]) run.inputs[emps[1].id] = { otHours: 8 };
    if (emps[3]) run.inputs[emps[3].id] = { otHours: 12 };
    var d = linesFor(prev);
    var snapEmployees = {};
    emps.forEach(function (e) {
      snapEmployees[e.id] = {
        name: e.name, nric: e.nric, employeeNo: e.employeeNo, designation: e.designation,
        residency: e.residency, bankAccount: e.bankAccount, paymentMode: e.paymentMode,
        email: e.email, joinDate: e.joinDate
      };
    });
    run.status = 'finalised';
    run.finalisedAt = new Date().toISOString();
    run.snapshot = { lines: d.lines, totals: d.totals, employees: snapEmployees };
    currentPeriod = saved;

    save();
    go('dashboard');
    toast('Sample client loaded — 7 employees and one finalised run.');
  }

  function previousPeriod(period) {
    var p = String(period).split('-');
    var y = parseInt(p[0], 10), m = parseInt(p[1], 10);
    m -= 1;
    if (m < 1) { m = 12; y -= 1; }
    return y + '-' + String(m).padStart(2, '0');
  }

  /* ============================================================
     Data import / export
     ============================================================ */

  function exportData() {
    download('payrun-backup-' + new Date().toISOString().slice(0, 10) + '.json',
      JSON.stringify(state, null, 2), 'application/json');
    toast('Backup downloaded.');
  }

  function importData(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        if (!parsed || !Array.isArray(parsed.companies)) throw new Error('not a Payrun backup');
        if (!confirm('Replace everything currently in this browser with the backup? ' +
          'This cannot be undone.')) return;
        state = {
          version: 1,
          activeCompanyId: parsed.activeCompanyId || (parsed.companies[0] && parsed.companies[0].id) || null,
          companies: parsed.companies,
          employees: Array.isArray(parsed.employees) ? parsed.employees : [],
          runs: Array.isArray(parsed.runs) ? parsed.runs : []
        };
        save();
        go('dashboard');
        toast('Backup restored — ' + state.companies.length + ' client(s), ' +
          state.employees.length + ' employees.');
      } catch (err) {
        toast('That file is not a Payrun backup.', true);
      }
    };
    reader.readAsText(file);
  }

  function exportEmployees() {
    var rows = [['Name', 'Employee no.', 'NRIC/FIN', 'Designation', 'Date of birth', 'Date joined',
                 'Residency', 'SHG', 'Basic salary', 'Allowances', 'Bank account', 'Status']];
    companyEmployees(true).forEach(function (e) {
      rows.push([
        e.name, e.employeeNo, e.nric, e.designation, e.dob, e.joinDate,
        residencyLabel(e.residency), e.shg === 'none' ? '' : (R.SHG[e.shg] || {}).label,
        money(e.basicSalary),
        (e.allowances || []).map(function (a) { return a.name + ' ' + money(a.amount); }).join('; '),
        e.bankAccount, e.status
      ]);
    });
    download('employees-' + (activeCompany().name || 'client').replace(/\W+/g, '-').toLowerCase() + '.csv',
      toCsv(rows));
    toast('Employee list exported.');
  }

  function resetData() {
    if (!confirm('Erase every client, employee and payroll run stored in this browser?')) return;
    if (!confirm('Last check — this is permanent. Export a backup first if you need one. Continue?')) return;
    localStorage.removeItem(STORE_KEY);
    state = blankState();
    currentPeriod = thisPeriod();
    $('#period-picker').value = currentPeriod;
    go('dashboard');
    toast('Everything erased.');
  }

  /* ============================================================
     Events
     ============================================================ */

  function bind() {
    // Nav
    $$('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        go(b.dataset.nav);
      });
    });

    // Company switcher / period
    $('#company-switcher').addEventListener('change', function (ev) {
      state.activeCompanyId = ev.target.value || null;
      save();
      render();
    });
    $('#btn-add-company').addEventListener('click', openCompanyModal);

    $('#period-picker').addEventListener('change', function (ev) {
      currentPeriod = ev.target.value || thisPeriod();
      render();
    });

    // Employees
    $('#btn-add-employee').addEventListener('click', function () { openEmployeeModal(null); });
    $('#btn-empty-add').addEventListener('click', function () { openEmployeeModal(null); });
    $('#btn-export-employees').addEventListener('click', exportEmployees);

    document.addEventListener('click', function (ev) {
      var t = ev.target;

      if (t.dataset.editEmp) { openEmployeeModal(t.dataset.editEmp); return; }

      if (t.dataset.delEmp) {
        var e = employeeById(t.dataset.delEmp);
        if (!e) return;
        if (!confirm('Remove ' + e.name + '? Finalised payslips keep their own copy of the ' +
          'figures, so history stays intact.')) return;
        state.employees = state.employees.filter(function (x) { return x.id !== e.id; });
        // Drop their draft entries; finalised runs keep their snapshot.
        state.runs.forEach(function (r) {
          if (r.inputs) delete r.inputs[e.id];
        });
        save();
        render();
        toast(e.name + ' removed.');
        return;
      }

      if (t.dataset.openRun) {
        currentPeriod = t.dataset.openRun;
        $('#period-picker').value = currentPeriod;
        go('run');
        return;
      }

      if (t.dataset.printOne) { printPayslips(t.dataset.printOne); return; }

      if (t.id === 'btn-finalise-run') { finaliseRun(); return; }
      if (t.id === 'btn-reopen-run') { reopenRun(); return; }
      if (t.id === 'btn-goto-payslips') { go('payslips'); return; }
      if (t.id === 'btn-clear-inputs') {
        var run = findRun(currentPeriod);
        if (!run || !Object.keys(run.inputs || {}).length) { toast('Nothing entered yet.'); return; }
        if (!confirm('Clear all variable pay entered for ' + periodLabel(currentPeriod) + '?')) return;
        run.inputs = {};
        save();
        renderRun();
        toast('Entries cleared.');
        return;
      }

      // Modal close
      if (t.dataset.close) { closeModal(); return; }
    });

    // Run inputs
    $('#run-table').addEventListener('input', onRunInput);

    // Payslips
    $('#btn-print-all').addEventListener('click', function () { printPayslips(null); });

    // Reports
    $('#report-tabs').addEventListener('click', function (ev) {
      var tab = ev.target.closest('.tab');
      if (!tab) return;
      currentReport = tab.dataset.report;
      $$('.tab').forEach(function (x) { x.classList.toggle('is-active', x === tab); });
      renderReport();
    });
    $('#btn-export-report').addEventListener('click', function () {
      if (!renderReport.rows || renderReport.rows.length < 2) { toast('Nothing to export.', true); return; }
      download(renderReport.filename, toCsv(renderReport.rows));
      toast('Report exported.');
    });

    // Settings
    $('#company-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var co = activeCompany();
      if (!co) return;
      var fd = new FormData(ev.target);
      co.name = String(fd.get('name') || '').trim() || co.name;
      co.uen = String(fd.get('uen') || '').trim();
      co.csn = String(fd.get('csn') || '').trim();
      co.payDay = num(fd.get('payDay')) || 25;
      co.address = String(fd.get('address') || '').trim();
      save();
      render();
      toast('Client particulars saved.');
    });
    $('#btn-delete-company').addEventListener('click', deleteCompany);
    $('#btn-export-data').addEventListener('click', exportData);
    $('#btn-import-data').addEventListener('click', function () { $('#import-file').click(); });
    $('#import-file').addEventListener('change', function (ev) {
      if (ev.target.files && ev.target.files[0]) importData(ev.target.files[0]);
      ev.target.value = '';
    });
    $('#btn-load-sample').addEventListener('click', loadSample);
    $('#btn-reset-data').addEventListener('click', resetData);

    // Keyboard
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !$('#modal').hidden) closeModal();
    });
  }

  /* ============================================================
     Boot
     ============================================================ */

  function init() {
    if (!R || !P) {
      document.body.innerHTML =
        '<div style="padding:60px;font-family:system-ui;max-width:60ch;margin:0 auto">' +
        '<h1>Scripts did not load</h1><p>Open <code>index.html</code> directly from disk. ' +
        '<code>data/sg-rates.js</code> and <code>payroll.js</code> must load before ' +
        '<code>app.js</code>.</p></div>';
      return;
    }

    state = load();
    if (state.companies.length && !activeCompany()) {
      state.activeCompanyId = state.companies[0].id;
    }

    $('#period-picker').value = currentPeriod;
    $('#rate-year').textContent = R.CEILINGS.year;

    bind();
    render();

    // First visit: point at the sample rather than a blank screen.
    if (!state.companies.length) {
      $('#dash-sub').innerHTML =
        'Nothing here yet. <button class="btn-link" id="boot-sample">Load the sample client</button> ' +
        'to see a full month, or add your own from the top bar.';
      var b = $('#boot-sample');
      if (b) b.addEventListener('click', loadSample);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
