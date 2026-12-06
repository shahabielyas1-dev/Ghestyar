// Ghestyar regression tests — load the real app scripts in jsdom and exercise
// the pure calculation/validation functions the UI depends on.
// Run: npm test
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://localhost/Ghestyar/', runScripts: 'outside-only', pretendToBeVisual: true });
const { window } = dom;

// jsdom lacks matchMedia; the app guards most uses, install.js does not.
window.matchMedia = window.matchMedia || (q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));

for (const file of ['../ghestyar-config.js', '../assets/app.js', '../assets/install.js']) {
  let src = readFileSync(new URL(file, import.meta.url), 'utf8');
  // app.js is a strict-mode script, so its top-level functions do not leak to
  // window; expose the pure functions under test from inside the same scope.
  if (file.endsWith('app.js')) src += '\n;window.__ghestyarTest={jalali,jISO,jParse,addJMonth,makeInstallments,validateBackup};';
  window.eval(src);
}

const { jalali, jISO, jParse, addJMonth, makeInstallments, validateBackup } = window.__ghestyarTest || {};
for (const [name, fn] of Object.entries({ jalali, jISO, jParse, addJMonth, makeInstallments, validateBackup })) {
  if (typeof fn !== 'function') { console.error(`missing global: ${name}`); process.exit(1); }
}

let passed = 0, failed = 0;
function check(label, cond) { if (cond) { passed++; } else { failed++; console.error('FAIL:', label); } }
function eq(label, a, b) { check(`${label} (got ${JSON.stringify(a)}, want ${JSON.stringify(b)})`, JSON.stringify(a) === JSON.stringify(b)); }
function throws(label, fn) { try { fn(); failed++; console.error('FAIL (did not throw):', label); } catch { passed++; } }

// --- Jalali calendar conversion ---
{ const j = jalali('2026-12-06'); check('jalali 2026-12-06 = 1405/9/15', j.y === 1405 && j.m === 9 && j.d === 15); }
eq('jISO 1405/9/15', jISO(1405, 9, 15), '2026-12-06');
eq('jParse Persian digits', jParse('۱۴۰۵/۰۹/۱۵'), '2026-12-06');
eq('jParse latin digits', jParse('1405/9/15'), '2026-12-06');
eq('Esfand 30 in non-leap 1405 is null', jISO(1405, 12, 30), null);
check('Esfand 30 exists in leap 1403', typeof jISO(1403, 12, 30) === 'string');

// --- addJMonth: clamping, no drift, year boundary ---
eq('31 Shahrivar +1 clamps to 30 Mehr', addJMonth(jISO(1405, 6, 31), 1), jISO(1405, 7, 30));
eq('31 Shahrivar +2 no drift (30 Aban)', addJMonth(jISO(1405, 6, 31), 2), jISO(1405, 8, 30));
eq('year boundary forward', addJMonth(jISO(1405, 12, 15), 1), jISO(1406, 1, 15));
eq('negative offset', addJMonth(jISO(1405, 10, 15), -1), jISO(1405, 9, 15));

// --- makeInstallments ---
const start = jISO(1405, 10, 1);
const free = makeInstallments(12000000, 12, start, 0);
eq('interest-free count', free.length, 12);
check('interest-free equal amounts', free.every(x => x.amount === 1000000));
eq('interest-free sum', free.reduce((s, x) => s + x.amount, 0), 12000000);
check('interest-free monthly dues', free.every((x, i) => x.due === addJMonth(start, i)));

const loan = makeInstallments(10000000, 10, start, 23);
eq('interest count', loan.length, 10);
check('interest amounts valid', loan.every(x => Number.isSafeInteger(x.amount) && x.amount > 0));
check('interest sum exceeds principal', loan.reduce((s, x) => s + x.amount, 0) > 10000000);
{
  let balance = 10000000; const r = 23 / 1200;
  for (const inst of loan) { const interest = Math.round(balance * r); balance -= (inst.amount - interest); }
  eq('interest amortizes to exactly zero', balance, 0);
}

const qard = makeInstallments(12000000, 12, start, 4, 'qard');
eq('qard count', qard.length, 12);
eq('qard first slot is the annual fee', qard[0].amount, Math.round(12000000 * 4 / 100));
eq('qard principal slots sum to principal', qard.filter((_, i) => i % 12 !== 0).reduce((s, x) => s + x.amount, 0), 12000000);

eq('zero total rejected', makeInstallments(0, 12, start, 0), []);
eq('121 installments rejected', makeInstallments(12000000, 121, start, 0), []);
eq('rate over 100 rejected', makeInstallments(12000000, 12, start, 101), []);

// --- validateBackup ---
const ob = { id: 'ob-test-1', type: 'loan', title: 'وام تست', party: 'بانک', mode: 'auto', principal: 12000000, rate: 0, createdAt: start, installments: free, payments: [] };
eq('valid backup accepted', validateBackup({ version: 1, obligations: [ob] }).length, 1);
throws('wrong version rejected', () => validateBackup({ version: 2, obligations: [] }));
throws('duplicate obligation id rejected', () => validateBackup({ version: 1, obligations: [ob, ob] }));
throws('overpayment rejected', () => validateBackup({ version: 1, obligations: [{ ...ob, payments: [{ id: 'pay-1', installmentId: free[0].id, amount: free[0].amount + 1, date: start, note: '' }] }] }));

// --- 5.0.0: payloads written by older versions carry cash-layer fields;
// they must still load, with the cash data ignored and payment accountId stripped.
{
  const legacy = {
    version: 1, obligations: [ob],
    cashEntries: [{ id: 'cash-entry-1', kind: 'income', title: 'حقوق', amount: 1000, date: start, recurrence: 'once', category: 'حقوق', note: '' }],
    cashTransfers: [],
    cashCategories: [{ id: 'income-salary', name: 'حقوق', kind: 'income', isDefault: true }],
    cashSettings: { balance: 0, configured: false, balanceDate: start },
    cashAccounts: [{ id: 'cash-main', name: 'حساب اصلی', type: 'bank', balance: 0, configured: false, balanceDate: start, archived: false }],
  };
  eq('legacy cash fields in payload are ignored', validateBackup(legacy).length, 1);
  const withAccount = { ...ob, payments: [{ id: 'pay-legacy-1', installmentId: free[0].id, amount: 1000, date: start, note: '', accountId: 'cash-main' }] };
  const cleaned = validateBackup({ version: 1, obligations: [withAccount] });
  eq('payment with legacy accountId accepted', cleaned[0].payments.length, 1);
  check('legacy accountId stripped from payment', !('accountId' in cleaned[0].payments[0]));
}

console.log(`\n${passed} passed, ${failed} failed`);
window.close();
process.exit(failed ? 1 : 0);
