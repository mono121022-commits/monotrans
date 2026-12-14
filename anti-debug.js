(() => {
  // MONO TRANSFERS — Client-Side Anti-Debug & DevTools Protection Layer
  const OVERLAY_ID = 'mono-antidebug-overlay';

  function showLockOverlay() {
    if (document.getElementById(OVERLAY_ID)) return;
    const ov = document.createElement('div');
    ov.id = OVERLAY_ID;
    ov.setAttribute('dir', 'rtl');
    ov.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:999999',
      'background:rgba(10,12,11,0.96)', 'color:#F5F2EB',
      'display:flex', 'flex-direction:column', 'align-items:center',
      'justify-content:center', 'gap:12px', 'padding:24px',
      'text-align:center', 'font-family:Cairo,system-ui,sans-serif'
    ].join(';');
    ov.innerHTML = `
      <div style="font-size:2.4rem;">🛡️</div>
      <strong style="font-size:1.25rem;color:#E85D35;">وضع الحماية مُفعّل — MONO TRANSFERS</strong>
      <p style="max-width:420px;color:#A8A29E;font-size:0.92rem;line-height:1.6;">
        تم اكتشاف فتح أدوات المطور (<span dir="ltr">DevTools</span>). يُرجى إغلاقها وإعادة تحميل الصفحة للمتابعة.
      </p>
      <button type="button" onclick="location.reload()" style="padding:10px 20px;border-radius:12px;border:none;background:#D94E28;color:#fff;font-weight:800;cursor:pointer;font-family:inherit;">
        إعادة التحميل
      </button>
    `;
    (document.body || document.documentElement).appendChild(ov);
  }

  // 1. Block context menu except inside text inputs / textareas (allow Paste)
  document.addEventListener('contextmenu', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    e.preventDefault();
  });

  // 2. Block DevTools & View-Source keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const k = (e.key || '').toUpperCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;
    if (
      k === 'F12' ||
      (ctrlOrMeta && e.shiftKey && (k === 'I' || k === 'J' || k === 'C' || k === 'K')) ||
      (ctrlOrMeta && k === 'U')
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);

  // 3. Periodic debugger timing & docked-DevTools check
  setInterval(() => {
    try {
      const t0 = performance.now();
      // eslint-disable-next-line no-debugger
      debugger;
      if (performance.now() - t0 > 140) {
        showLockOverlay();
      }
    } catch (_) {}
  }, 2500);

  // 4. Silence noisy console methods in production
  if (typeof console !== 'undefined' && location.hostname.includes('vercel.app')) {
    const noop = () => {};
    console.log = noop;
    console.info = noop;
    console.debug = noop;
  }
})();
