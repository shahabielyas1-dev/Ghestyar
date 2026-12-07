// Ghestyar 5.1 UI smoke test — boots the real app in jsdom with a sample
// dataset and asserts the redesigned dashboard contract:
//   • hero = current-month remaining (this month's installments ONLY — prior-
//     month arrears are not rolled in; they surface on the next card instead)
//   • next-installment card names the overdue installment with معوق styling
//   • ring % = paid ÷ due for the current month only; total remaining shown
//   • sparkline SVG exists; no «میلیون» abbreviation anywhere on the dashboard
//   • every main page renders without throwing
// Run: npm test (after tests/run.mjs)
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://localhost/Ghestyar/', runScripts: 'outside-only', pretendToBeVisual: true });
const { window } = dom;
window.matchMedia = window.matchMedia || (q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
window.scrollTo = window.scrollTo || (() => {});

for (const file of ['../ghestyar-config.js', '../assets/app.js', '../assets/install.js']) {
  let src = readFileSync(new URL(file, import.meta.url), 'utf8');
  if (file.endsWith('app.js')) src += '\n;window.__ui={render,state,todayISO,addJMonth,fmt,get data(){return data},set data(v){data=v}};';
  window.eval(src);
}
const ui = window.__ui;
const go = page => { ui.state.page = page; ui.render(); };
if (!ui) { console.error('app did not expose __ui'); process.exit(1); }

let passed = 0, failed = 0;
function check(label, cond) { if (cond) { passed++; } else { failed++; console.error('FAIL:', label); } }

const daysAgoISO = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const t = ui.todayISO;
ui.data = [{
  id: 'ob-smoke-1', type: 'loan', title: 'وام تست الف', party: 'بانک تست', mode: 'manual', providerId: 'saman',
  principal: 35000000, rate: 0, createdAt: t,
  installments: [
    { id: 'i1', number: 1, due: ui.addJMonth(t, -1), amount: 5000000 },
    { id: 'i2', number: 2, due: t, amount: 8000000 },
    { id: 'i3', number: 3, due: ui.addJMonth(t, 1), amount: 4000000 },
    { id: 'i4', number: 4, due: ui.addJMonth(t, 2), amount: 12000000 },
    { id: 'i5', number: 5, due: ui.addJMonth(t, 3), amount: 2000000 },
  ],
  payments: [{ id: 'p1', installmentId: 'i2', amount: 3000000, date: t, note: '' }],
}];
ui.state.page = 'dashboard';
ui.render();
const doc = window.document;
const dashText = doc.querySelector('.dash')?.textContent || '';

check('dashboard renders', !!doc.querySelector('.dash'));
check('hero shows current-month remaining ۵٬۰۰۰٬۰۰۰ in full (arrears excluded)', doc.querySelector('.hero-number')?.textContent.includes('۵٬۰۰۰٬۰۰۰'));
check('hero sub-line shows full month due total ۸٬۰۰۰٬۰۰۰', dashText.includes('۸٬۰۰۰٬۰۰۰'));
check('hero label names the current month with «این ماه»', (doc.querySelector('.hero-label')?.textContent || '').includes('این ماه'));
const next = doc.querySelector('.next-card');
check('next-installment card exists', !!next);
check('next card names the overdue obligation', !!next && next.textContent.includes('وام تست الف'));
check('next card has overdue styling', !!next && next.classList.contains('is-overdue'));
check('next card shows معوق chip with delay', !!next && next.textContent.includes('معوق') && next.textContent.includes('روز تأخیر'));
check('next card shows full remaining ۵٬۰۰۰٬۰۰۰', !!next && next.textContent.includes('۵٬۰۰۰٬۰۰۰'));
check('next card pay button uses data-action="pay"', !!doc.querySelector('.next-card [data-action="pay"]'));
check('ring shows ۳۸٪ (3,000,000 of this month\'s 8,000,000 paid)', (doc.querySelector('.ring-pct')?.textContent || '').includes('۳۸'));
check('ring card shows total remaining ۲۸٬۰۰۰٬۰۰۰ in full', dashText.includes('۲۸٬۰۰۰٬۰۰۰'));
check('sparkline SVG exists', !!doc.querySelector('svg.spark'));
check('sparkline peak dot exists', !!doc.querySelector('.spark-dot'));
const fmonths = doc.querySelectorAll('.fmonth');
check('forecast month cards ≥ 3', fmonths.length >= 3);
check('peak month card is marked', !!doc.querySelector('.fmonth.is-peak'));
check('forecast cards keep the forecast-month drill-down', [...fmonths].every(b => b.dataset.action === 'forecast-month' && b.dataset.monthKey));
check('no «میلیون» abbreviation on the dashboard', !dashText.includes('میلیون'));
check('capsule bottom nav rendered', !!doc.querySelector('.capsule-nav .capsule-add'));

// hide-amounts must mask the hero like every other amount
ui.state.hideAmounts = true;
ui.render();
check('hide-amounts masks the hero number', (doc.querySelector('.hero-number')?.textContent || '').includes('••••••'));
ui.state.hideAmounts = false;

// every main page renders without throwing
for (const page of ['obligations', 'calendar', 'reports', 'reminders', 'settings', 'add']) {
  let ok = true;
  try { go(page); } catch (e) { ok = false; console.error(`render ${page} threw:`, e.message); }
  check(`page "${page}" renders`, ok && doc.querySelector('#app').innerHTML.length > 200);
}
ui.state.selectedId = 'ob-smoke-1';
let detailOk = true;
try { go('detail'); } catch (e) { detailOk = false; console.error('render detail threw:', e.message); }
check('detail page renders with schedule', detailOk && doc.querySelector('#app').textContent.includes('جدول اقساط'));
check('obligations page lists the sample obligation', (() => { go('obligations'); return doc.querySelector('#app').textContent.includes('وام تست الف'); })());
check('provider mark is a local letter tile — no external favicon request', (() => { go('obligations'); const h = doc.querySelector('#app').innerHTML; return h.includes('brand-letters') && !h.includes('s2/favicons') && !h.includes('google.com'); })());

console.log(`\nsmoke: ${passed} passed, ${failed} failed`);
window.close();
process.exit(failed ? 1 : 0);
