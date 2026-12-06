/* PWA installation UX — does not read/write financial records or cloud storage. */
(function () {
  'use strict';
  const root = document.getElementById('gh-install-root');
  const key = 'ghestyar_install_offer_dismissed_v391';
  const cooldown = 21 * 24 * 60 * 60 * 1000;
  const ua = navigator.userAgent || '';
  const ios = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const mobile = ios || android;
  const safari = ios && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
  let shown = false, autoEligible = false, installedFlag = false;
  let priorFocus = null, priorOverflow = '';

  const installed = () => installedFlag || !!navigator.standalone ||
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    document.referrer.startsWith('android-app://');
  function postponed() {
    try { return Date.now() - Number(localStorage.getItem(key) || 0) < cooldown; }
    catch (_) { return false; }
  }
  function postpone() {
    try { localStorage.setItem(key, String(Date.now())); } catch (_) {}
  }
  function mode() {
    if (window.__ghestyarDeferredInstall) return 'native';
    if (ios) return safari ? 'ios' : 'ios-alt';
    return 'android-manual';
  }
  function stepsFor(current) {
    if (current === 'ios-alt') return [
      'آدرس همین سایت را در Safari باز کن؛ روی آیفون نصب مستقیم از این مرورگر انجام نمی‌شود.',
      'در Safari دکمه «اشتراک‌گذاری» یا «… ← Share» را بزن.',
      'گزینه «افزودن به صفحه اصلی» و سپس «افزودن» را انتخاب کن.'
    ];
    if (current === 'ios') return [
      'در Safari روی آیکون اشتراک‌گذاری یا «… ← Share» بزن.',
      'گزینه «افزودن به صفحه اصلی» (Add to Home Screen) را انتخاب کن.',
      'گزینه «باز کردن به‌صورت وب‌اپ» را فعال کن و روی «افزودن» بزن.'
    ];
    return [
      'منوی مرورگر (سه‌نقطه ⋮ یا منوی پایین مرورگر) را باز کن.',
      'گزینه «نصب برنامه» یا «افزودن به صفحه اصلی» را انتخاب کن.',
      'در پنجره تأیید روی «نصب» یا «افزودن» بزن.'
    ];
  }
  function renderSheet(manualMode) {
    const current = manualMode || mode();
    const direct = current === 'native';
    const guided = !direct;
    root.innerHTML = `<div class="gh-install-dim" data-gh-install-dismiss></div>
      <section class="gh-install-sheet" role="dialog" aria-modal="true" aria-labelledby="gh-install-title" aria-describedby="gh-install-description" dir="rtl" tabindex="-1">
        <button type="button" class="gh-install-close" data-gh-install-dismiss aria-label="بستن پنجره نصب">×</button>
        <div class="gh-install-brand"><span class="gh-install-mark" aria-hidden="true"><img src="./logo.svg" alt="" /></span>
          <div><strong id="gh-install-title">دسترسی سریع به قسط‌یار</strong><span>همیشه در دسترس، ساده و سریع</span></div></div>
        <p class="gh-install-caption" id="gh-install-description">قسط‌یار را به صفحه اصلی گوشی اضافه کن تا هر زمان خواستی سریع به اقساط و پرداخت‌هایت دسترسی داشته باشی.</p>
        ${guided ? `<ol class="gh-install-steps">${stepsFor(current).map(s=>`<li>${s}</li>`).join('')}</ol>` :
          `<div class="gh-install-features"><div class="gh-install-feature"><span>✓</span>بازکردن سریع از صفحه اصلی</div><div class="gh-install-feature"><span>✓</span>نمایش ساده و تمام‌صفحه</div></div>`}
        <button type="button" class="gh-install-primary" data-gh-install-primary>${direct ? 'نصب برنامه روی گوشی' : 'متوجه شدم'}</button>
        <button type="button" class="gh-install-secondary" data-gh-install-dismiss>فعلاً نه</button>
        <p class="gh-install-note">اطلاعات مالی‌ات تغییر نمی‌کنند. برای به‌روز ماندن اطلاعات و دریافت یادآوری‌ها، اتصال اینترنت لازم است.</p>
      </section>`;
  }
  function close(remember = true) {
    if (!shown) return;
    if (remember) postpone();
    shown = false;
    root.hidden = true;
    root.innerHTML = '';
    document.body.style.overflow = priorOverflow;
    if (priorFocus && priorFocus.isConnected) priorFocus.focus({preventScroll:true});
  }
  function show(manual = false) {
    if (!mobile || installed() || shown) return false;
    if (!manual && (postponed() || !autoEligible)) return false;
    if (!manual && (document.hidden || (typeof state !== 'undefined' &&
      (state.page !== 'dashboard' || state.payment || state.edit || state.draft ||
       state.providerOpen || state.datePicker || (typeof cloud !== 'undefined' && cloud.accountOpen))))) return false;
    if (!manual && document.querySelector('.modal-backdrop, .picker-backdrop')) return false;
    priorFocus = document.activeElement;
    priorOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    shown = true;
    root.hidden = false;
    renderSheet();
    root.querySelector('.gh-install-sheet')?.focus({preventScroll:true});
    return true;
  }
  root.addEventListener('click', async e => {
    if (e.target.closest('[data-gh-install-dismiss]')) { close(); return; }
    if (!e.target.closest('[data-gh-install-primary]')) return;
    const event = window.__ghestyarDeferredInstall;
    if (!event) { close(); return; }
    window.__ghestyarDeferredInstall = null;
    // Must be called from this direct click gesture; do not await before prompt().
    try {
      const choicePromise = event.prompt();
      const choice = await (event.userChoice || choicePromise);
      if (choice?.outcome === 'accepted') { close(); return; }
    } catch (error) {
      console.warn('PWA install not available:', error);
      renderSheet('android-manual');
      return;
    }
    close();
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-gh-install-open]')) {
      e.preventDefault();
      show(true);
    }
  });
  document.addEventListener('keydown', e => {
    if (!shown) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') {
      const focusables = Array.from(root.querySelectorAll('button:not([disabled])'));
      const first = focusables[0], last = focusables[focusables.length-1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault();last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault();first.focus(); }
    }
  });
  window.addEventListener('appinstalled', () => {
    installedFlag = true;
    window.__ghestyarDeferredInstall = null;
    close(false);
  });
  window.addEventListener('ghestyar-install-available', () => {
    if (shown) { renderSheet(); }
    else if (autoEligible) show();
  });
  // Register the existing push-only worker early. It does not cache financial records
  // and does not request notification permission by itself.
  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./reminder-sw.js', {scope:'./'})
        .catch(error => console.warn('Ghestyar service worker registration:', error));
    }, {once:true});
  }
  if (mobile && !installed()) {
    setTimeout(() => { autoEligible = true; show(); }, 9000);
    // If the first offer was deferred because a form was open, retry only on dashboard.
    let tries = 0;
    const handle = setInterval(() => {
      tries++;
      if (shown || installed() || postponed() || tries > 50) { clearInterval(handle); return; }
      show();
    }, 3000);
  }
})();
