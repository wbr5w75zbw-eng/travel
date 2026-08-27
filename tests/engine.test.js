/* Payroll engine smoke tests.
   Run from the repo root:  node tests/engine.test.js
   No dependencies — the engine is plain browser JS that also loads in Node
   once a `window` global exists. Exits non-zero on any failure. */

const path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'data', 'sg-rates.js'));
require(path.join(__dirname, '..', 'payroll.js'));
const P = window.Payroll;
let fails = 0;
function eq(label, got, want) {
  const ok = Math.abs(got - want) < 0.005;
  if (!ok) fails++;
  console.log((ok ? 'PASS ' : 'FAIL ') + label + '  got=' + got + ' want=' + want);
}
const emp = (o) => Object.assign({ id:'e', basicSalary:0, residency:'citizen', shg:'none', allowances:[], dob:'1994-01-01' }, o);

// 1. Citizen 32, $5,000 basic
let l = P.computeLine(emp({ basicSalary:5000 }), {}, '2026-08');
eq('1 gross', l.gross, 5000);
eq('1 cpf total', l.cpf.total, 1850);
eq('1 cpf employee', l.cpf.employee, 1000);
eq('1 cpf employer', l.cpf.employer, 850);
eq('1 sdl (capped)', l.sdl, 11.25);
eq('1 net', l.net, 4000);
eq('1 employer cost', l.employerCost, 5000+850+11.25);

// 2. Above OW ceiling: $10,000 basic
l = P.computeLine(emp({ basicSalary:10000 }), {}, '2026-08');
eq('2 ow subject (ceiling 8000)', l.cpf.owSubject, 8000);
eq('2 cpf total', l.cpf.total, 2960);
eq('2 cpf employee', l.cpf.employee, 1600);
eq('2 net', l.net, 10000-1600);

// 3. Foreigner: no CPF, SDL + levy still apply
l = P.computeLine(emp({ basicSalary:4000, residency:'foreigner', foreignWorkerLevy:450 }), {}, '2026-08');
eq('3 cpf employee', l.cpf.employee, 0);
eq('3 cpf employer', l.cpf.employer, 0);
eq('3 sdl 0.25%', l.sdl, 10);
eq('3 employer cost', l.employerCost, 4000+10+450);

// 4. Low wage $600 -> employer full, employee phased 0.6*(600-500)
l = P.computeLine(emp({ basicSalary:600 }), {}, '2026-08');
eq('4 cpf employee (phase-in)', l.cpf.employee, 60);
eq('4 cpf employer', l.cpf.employer, 102);
eq('4 sdl floor', l.sdl, 2);

// 5. Wage $400 -> employer only
l = P.computeLine(emp({ basicSalary:400 }), {}, '2026-08');
eq('5 cpf employee', l.cpf.employee, 0);
eq('5 cpf employer', l.cpf.employer, 68);

// 6. Age band 62 (dob 1964) -> 12.5 / 12.5
l = P.computeLine(emp({ basicSalary:4000, dob:'1964-03-01' }), {}, '2026-08');
eq('6 age', l.age, 62);
eq('6 cpf total', l.cpf.total, 1000);
eq('6 cpf employee', l.cpf.employee, 500);

// 7. SHG bands
eq('7 cdac @5000', P.computeShg('cdac',5000).amount, 1.50);
eq('7 sinda @3000', P.computeShg('sinda',3000).amount, 7.00);
eq('7 mbmf @3500', P.computeShg('mbmf',3500).amount, 15.00);
eq('7 ecf @800', P.computeShg('ecf',800).amount, 2.00);

// 8. AW ceiling: $8k OW all year already used 88,000; bonus 30,000
let c = P.computeCpf({ ow:8000, aw:30000, age:35, residency:'citizen', ytdOw:88000, ytdAw:0 });
eq('8 aw ceiling remaining', c.awCeilingRemaining, 102000-88000-8000);
eq('8 aw subject', c.awSubject, 6000);
eq('8 cpf total', c.total, Math.round((8000+6000)*0.37));

// 9. OT: $2,600 basic, 10 OT hours, 44h week
l = P.computeLine(emp({ basicSalary:2600 }), { otHours:10 }, '2026-08');
const hourly = (12*2600)/(52*44);
eq('9 ot pay', l.otPay, Math.round(10*hourly*1.5*100)/100);
eq('9 gross incl OT', l.gross, Math.round((2600 + 10*hourly*1.5)*100)/100);

// 10. Unpaid leave reduces OW
const wd = P.workingDaysInMonth('2026-08');
l = P.computeLine(emp({ basicSalary:4400 }), { unpaidLeaveDays:2 }, '2026-08');
eq('10 unpaid deduction', l.unpaidLeaveDeduction, Math.round((2*4400/wd)*100)/100);

// 11. Non-CPFable allowance excluded from CPF but paid in gross
l = P.computeLine(emp({ basicSalary:3000, allowances:[{name:'Transport reimbursement',amount:200,cpfable:false}] }), {}, '2026-08');
eq('11 gross incl allowance', l.gross, 3200);
eq('11 cpf on basic only', l.cpf.employee, 600);

// 12. PR year 1
l = P.computeLine(emp({ basicSalary:3000, residency:'pr1' }), {}, '2026-08');
eq('12 pr1 employee 5%', l.cpf.employee, 150);
eq('12 pr1 employer 4%', l.cpf.employer, 120);

// 13. Rounding: total to nearest dollar, employee floored
c = P.computeCpf({ ow:1234.56, aw:0, age:30, residency:'citizen', ytdOw:0, ytdAw:0 });
eq('13 total rounded', c.total, Math.round(1234.56*0.37));
eq('13 employee floored', c.employee, Math.floor(1234.56*0.20));
eq('13 reconciles', c.employee + c.employer, c.total);

// 14. CPF due date
console.log('14 cpf due for 2026-08:', P.cpfDueDate('2026-08'), '(expect 2026-09-14)');
console.log('14 cpf due for 2026-12:', P.cpfDueDate('2026-12'), '(expect 2027-01-14)');

console.log(fails === 0 ? '\nALL PASS' : '\n' + fails + ' FAILURE(S)');
process.exit(fails === 0 ? 0 : 1);
