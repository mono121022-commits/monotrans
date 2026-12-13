window.finishMonoIntro = function finishMonoIntro() {
  const ov = document.getElementById('monoIntroOverlay');
  if (!ov || ov.dataset.done === '1') return;
  ov.dataset.done = '1';
  if (window.gsap) {
    gsap.to(ov, {
      opacity: 0, duration: 0.45, ease: 'power2.out',
      onComplete: () => { ov.style.display = 'none'; }
    });
  } else {
    ov.style.display = 'none';
  }
};

function runMonoIntro() {
  const ov = document.getElementById('monoIntroOverlay');
  if (!ov || ov.dataset.started === '1' || ov.dataset.done === '1') return;
  ov.dataset.started = '1';
  if (!window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.finishMonoIntro();
    return;
  }
  const sig = document.getElementById('monoSig');
  if (sig && !sig.dataset.split) {
    sig.dataset.split = '1';
    sig.innerHTML = sig.textContent.trim().split('').map((c) =>
      c === ' ' ? '<span class="mchar">&nbsp;&nbsp;</span>' : '<span class="mchar">' + c + '</span>'
    ).join('');
  }
  const chars = document.querySelectorAll('#monoSig .mchar');
  ['monoPathM', 'monoPathO1', 'monoPathN', 'monoPathO2'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      const len = el.getTotalLength();
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
    }
  });
  gsap.set('#monoCamera', { scale: 1.12, y: 8 });
  gsap.set('#monoBgGrid', { opacity: 0, scale: 1.15 });
  gsap.set('#monoBloom', { scale: 0.2, opacity: 0 });
  gsap.set('#monoBeam', { scaleX: 0, transformOrigin: 'center center', opacity: 0.85 });
  gsap.set('#monoShockRing', { scale: 0.2, opacity: 0, transformOrigin: 'center center' });
  gsap.set('#monoCoreDot', { scale: 0, y: -140, transformOrigin: 'center center' });
  gsap.set('#monoRule', { scaleX: 0 });
  gsap.set(chars, { y: 24, opacity: 0 });
  gsap.set('#monoSub', { opacity: 0, y: 8, letterSpacing: '0.42em' });

  const tl = gsap.timeline({ onComplete: () => setTimeout(window.finishMonoIntro, 1000) });
  tl.to('#monoBgGrid', { opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out' }, 0)
    .to('#monoBloom', { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.05)
    .to('#monoCoreDot', { scale: 1.2, y: 0, duration: 0.4, ease: 'power4.in' }, 0.05)
    .to('#monoCoreDot', { scaleY: 0.65, scaleX: 1.35, duration: 0.08 }, 0.45)
    .to('#monoCoreDot', { scaleY: 1, scaleX: 1, duration: 0.4, ease: 'elastic.out(1.2, 0.45)' }, 0.53)
    .to('#monoShockRing', { scale: 2.3, opacity: 0.85, duration: 0.18 }, 0.45)
    .to('#monoShockRing', { scale: 3.4, opacity: 0, duration: 0.5, ease: 'power3.out' }, 0.63)
    .to('#monoBeam', { scaleX: 1, duration: 0.3, ease: 'expo.out' }, 0.46)
    .to('#monoBeam', { opacity: 0, duration: 0.35 }, 0.78)
    .to('#monoCamera', { scale: 1, y: 0, duration: 1.3, ease: 'expo.out' }, 0.42)
    .to('#monoPathM', { strokeDashoffset: 0, duration: 0.5, ease: 'power3.inOut' }, 0.48)
    .to('#monoPathO1', { strokeDashoffset: 0, duration: 0.45, ease: 'power3.inOut' }, 0.6)
    .to('#monoPathN', { strokeDashoffset: 0, duration: 0.5, ease: 'power3.inOut' }, 0.72)
    .to('#monoPathO2', { strokeDashoffset: 0, duration: 0.45, ease: 'power3.inOut' }, 0.84)
    .to('#monoRule', { scaleX: 1, duration: 0.5, ease: 'expo.out' }, 1.25)
    .to(chars, { y: 0, opacity: 1, duration: 0.4, stagger: 0.025, ease: 'back.out(1.8)' }, 1.35)
    .to('#monoSub', { opacity: 1, y: 0, letterSpacing: '0.24em', duration: 0.5, ease: 'power3.out' }, 1.7);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', runMonoIntro);
} else {
  runMonoIntro();
}

(() => {
  const SUPABASE_URL = 'https://tnyoyyiubdgrenuncwex.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRueW95eWl1YmRncmVudW5jd2V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwNzkzODYsImV4cCI6MjExMjY1NTM4Nn0.b4go356qfXORvMhI8sFPPal_7qrxdiDXGJYTpsX5D9M';

  const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
  const PHARMACIES = Array.isArray(window.ALDAWAA_PHARMACIES) ? window.ALDAWAA_PHARMACIES : [];
  const PHARMACY_MAP = new Map(PHARMACIES.map((p) => [String(p.b), p]));

  const LS_COURIER = 'mono_tr_courier';
  const LS_COURIERS_DIR = 'mono_tr_couriers_dir';
  const LS_PHARMACY_SESSION = 'mono_tr_pharmacy_session';
  const LS_CUSTOM_BRANCHES = 'mono_tr_custom_branches';
  const LS_LOCAL_REQS = 'mono_tr_local_requests';
  const LS_LOCAL_CASES = 'mono_tr_local_cases';

  let activeBranch = null;
  let courierProfile = null;
  let allRequests30d = [];
  let allCases30d = [];
  let selectedItemIds = new Set();
  let zxingReader = null;
  let zoomScale = 1;

  const $ = (id) => document.getElementById(id);

  // ==================== BILINGUAL I18N (AR / EN) ====================
  const LS_LANG = 'mono_tr_lang';
  let currentLang = localStorage.getItem(LS_LANG) === 'en' ? 'en' : 'ar';

  const I18N = {
    ar: {
      logout: 'تسجيل خروج',
      exit: 'خروج',
      location: 'اللوكيشن',
      open_location: 'فتح اللوكيشن',
      tab_new_req: 'طلب جديد',
      tab_incoming: 'طلبات مطلوبة مني',
      tab_order_lookup: 'فحص برقم الأوردر',
      tab_history: 'السجل (30 يوم)',
      tab_cr_main: 'المتابعة والأكياس',
      courier_sub: 'إدارة الصيدليات المخصصة، الاحتياجات اليومية، الأكياس والتقارير',
      manage_branches: 'تعديل صيدلياتي',
      alerts_enable: 'تفعيل الإشعارات',
      alerts_enabled: 'الإشعارات مفعّلة ✓',
      alerts_denied: 'الإشعارات محظورة',
      today: 'اليوم',
      yesterday: 'أمس',
      item_unit: 'صنف',
      case_unit: 'كيس',
      delete: 'حذف',
      delete_day: 'حذف اليوم',
      delete_group: 'حذف المجموعة',
      order_num: 'رقم الطلب',
      code_lbl: 'الكود',
      requested_lbl: 'المطلوب',
      fulfilled_lbl: 'تم',
      remaining_lbl: 'متبقي',
      bring_lbl: 'إحضار:',
      needed_box: 'المطلوب',
      cases_box: 'الأكياس',
      not_found_short: 'ناقص / لم يجده',
      reopen_item: 'إعادة فتح الصنف',
      status_fulfilled: 'تم التسليم ✓',
      status_fulfilled_cr: 'مكتمل ✓',
      status_pending: 'قيد الانتظار',
      status_needed: 'مطلوب',
      status_not_found: 'لم يجد / ناقص ✕',
      status_closed: 'مغلق',
      quick_orders_title: 'أحدث {n} طلبات للصيدلية (اختصار سريع)',
      legend_fulfilled: 'مكتمل',
      legend_pending: 'قيد التنفيذ',
      legend_not_found: 'لم يجد / ناقص',
      quick_jump_ph: 'انتقال سريع للصيدلية:',
      quick_jump_src: 'الأكياس حسب الصيدلية المصدر:',
      ph_req_banner: 'طلب من صيدلية #{b} ({name})',
      from_ph: 'من صيدلية #{b}',
      to_ph: 'إلى صيدلية #{b}',
      direct_order: 'طلب مباشر',
      no_needs: 'لا توجد نواقص',
      show_items: 'عرض الأصناف',
      show_ph_orders: 'عرض طلبات الصيدلية',
      city_lbl: 'المدينة',
      branch_num_lbl: 'رقم الفرع',
      addr_lbl: 'العنوان',
      not_recorded: 'غير مسجل',
      order_link: 'رابط الطلب',
      bag_num: 'كيس #{n}',
      ph_badge: 'صيدلية #{b}',
      cr_badge: 'مندوب: {c}',
      welcome_cr: 'أهلاً، مندوب #{c}',
      refresh: 'تحديث',
      report_wa: 'تقرير وواتساب',
      save_case: 'حفظ الكيس والـ OTP',
      register_case_btn: 'تسجيل كيس / سحب برقم الأوردر',
      copy_report: 'نسخ التقرير',
      send_wa: 'إرسال واتساب للصيدلية',
      search: 'بحث',
      scan_barcode: 'سكان باركود',
      clear_all: 'مسح الكل',
      send_ph: 'إرسال للصيدليات المحددة',
      send_cr: 'إرسال للمندوب',
      mark_prepared: 'تم التجهيز',
      mark_prepared_otp: 'تم التجهيز ✓ (حفظ OTP)',
      no_incoming: 'لا توجد أصناف مطلوبة من صيدليتك حالياً.',
      no_history: 'لا توجد طلبات مسجلة لهذه الصيدلية خلال آخر 30 يوماً.',
      no_cases: 'لا توجد أكياس مسجلة بعد.',
      no_cr_items: 'لا توجد طلبات لهذه الصيدليات حالياً.',
      all_branches: 'الكل ({n} صيدلية)'
    },
    en: {
      logout: 'Logout',
      exit: 'Exit',
      location: 'Location',
      open_location: 'Open Location',
      tab_new_req: 'New Request',
      tab_incoming: 'Incoming Requests',
      tab_order_lookup: 'Order Lookup',
      tab_history: 'History (30d)',
      tab_cr_main: 'Tracking & Cases',
      courier_sub: 'Manage assigned pharmacies, daily needs, cases & reports',
      manage_branches: 'My Pharmacies',
      alerts_enable: 'Enable Alerts',
      alerts_enabled: 'Alerts Enabled ✓',
      alerts_denied: 'Alerts Blocked',
      today: 'Today',
      yesterday: 'Yesterday',
      item_unit: 'item',
      case_unit: 'case',
      delete: 'Delete',
      delete_day: 'Delete Day',
      delete_group: 'Delete Group',
      order_num: 'Order #',
      code_lbl: 'Code',
      requested_lbl: 'Requested',
      fulfilled_lbl: 'Fulfilled',
      remaining_lbl: 'Remaining',
      bring_lbl: 'Bring:',
      needed_box: 'Needed',
      cases_box: 'Cases',
      not_found_short: 'Not Found / Missing',
      reopen_item: 'Reopen Item',
      status_fulfilled: 'Delivered ✓',
      status_fulfilled_cr: 'Completed ✓',
      status_pending: 'Pending',
      status_needed: 'Needed',
      status_not_found: 'Not Found ✕',
      status_closed: 'Closed',
      quick_orders_title: 'Latest {n} Orders (Quick Jump)',
      legend_fulfilled: 'Completed',
      legend_pending: 'In Progress',
      legend_not_found: 'Not Found',
      quick_jump_ph: 'Quick Jump to Pharmacy:',
      quick_jump_src: 'Cases by Source Pharmacy:',
      ph_req_banner: 'Requested by Pharmacy #{b} ({name})',
      from_ph: 'From Pharmacy #{b}',
      to_ph: 'To Pharmacy #{b}',
      direct_order: 'Direct Order',
      no_needs: 'No shortages',
      show_items: 'View Items',
      show_ph_orders: 'View Pharmacy Orders',
      city_lbl: 'City',
      branch_num_lbl: 'Branch #',
      addr_lbl: 'Address',
      not_recorded: 'Not recorded',
      order_link: 'Order Link',
      bag_num: 'Case #{n}',
      ph_badge: 'Pharmacy #{b}',
      cr_badge: 'Courier: {c}',
      welcome_cr: 'Welcome, Courier #{c}',
      refresh: 'Refresh',
      report_wa: 'Report & WhatsApp',
      save_case: 'Save Case & OTP',
      register_case_btn: 'Register Case / Pull by Order #',
      copy_report: 'Copy Report',
      send_wa: 'Send via WhatsApp',
      search: 'Search',
      scan_barcode: 'Scan Barcode',
      clear_all: 'Clear All',
      send_ph: 'Send to Selected Pharmacies',
      send_cr: 'Send to Courier',
      mark_prepared: 'Prepared',
      mark_prepared_otp: 'Prepared ✓ (Save OTP)',
      no_incoming: 'No items requested from your pharmacy right now.',
      no_history: 'No requests recorded for this pharmacy in the last 30 days.',
      no_cases: 'No cases recorded yet.',
      no_cr_items: 'No requests for these pharmacies right now.',
      all_branches: 'All ({n} pharmacies)'
    }
  };

  function t(key, vars = {}) {
    let str = (I18N[currentLang] && I18N[currentLang][key]) || I18N.ar[key] || key;
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replaceAll(`{${k}}`, v);
    });
    return str;
  }

  function fmtLocale() {
    return currentLang === 'en' ? 'en-US' : 'ar-EG';
  }

  function applyLanguage() {
    const isEn = currentLang === 'en';
    document.documentElement.lang = isEn ? 'en' : 'ar';
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    if ($('lang-toggle-btn')) $('lang-toggle-btn').textContent = isEn ? 'عربي' : 'EN';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    // Translate key static UI elements across Landing, Pharmacy, Courier & Modals
    const textMap = isEn ? {
      'submit-pharmacy-login': 'Pharmacy Login',
      'submit-courier-login': 'Courier Login',
      'ph-clear-draft-btn': 'Clear All',
      'ph-send-pharmacies-btn': 'Send to Pharmacies',
      'ph-send-courier-btn': 'Send to Courier',
      'med-search-btn': 'Search',
      'open-barcode-btn': 'Scan Barcode',
      'refresh-ph-incoming': 'Refresh',
      'refresh-ph-history': 'Refresh',
      'open-report-modal-btn': 'Report & WhatsApp',
      'refresh-courier-btn': 'Refresh',
      'open-direct-otp-modal-btn': 'Register Case / Pull Order #',
      'save-case-btn': 'Save Case & OTP',
      'copy-report-btn': 'Copy Report',
      'whatsapp-report-link': 'Send WhatsApp to Pharmacy'
    } : {
      'submit-pharmacy-login': 'دخول الصيدلية',
      'submit-courier-login': 'دخول المندوب',
      'ph-clear-draft-btn': 'مسح الكل',
      'ph-send-pharmacies-btn': 'إرسال للصيدليات المحددة',
      'ph-send-courier-btn': 'إرسال للمندوب',
      'med-search-btn': 'بحث',
      'open-barcode-btn': 'سكان باركود',
      'refresh-ph-incoming': 'تحديث',
      'refresh-ph-history': 'تحديث',
      'open-report-modal-btn': 'تقرير وواتساب',
      'refresh-courier-btn': 'تحديث',
      'open-direct-otp-modal-btn': 'تسجيل كيس / سحب برقم الأوردر',
      'save-case-btn': 'حفظ الكيس والـ OTP',
      'copy-report-btn': 'نسخ التقرير',
      'whatsapp-report-link': 'إرسال واتساب للصيدلية'
    };
    Object.entries(textMap).forEach(([id, txt]) => {
      const el = $(id);
      if (!el) return;
      const sp = el.querySelector('span');
      if (sp) sp.textContent = txt;
      else el.textContent = txt;
    });

    // Placeholders
    if ($('login-pharmacy-input')) $('login-pharmacy-input').placeholder = isEn ? 'Enter pharmacy # (e.g. 66) or search by name...' : 'اكتب رقم الصيدلية (مثال: 66) أو ابحث بالاسم...';
    if ($('med-search-input')) $('med-search-input').placeholder = isEn ? 'Search by medicine name, code, or barcode...' : 'ابحث باسم الدواء أو الكود أو الباركود...';
    if ($('ph-draft-source-branch')) $('ph-draft-source-branch').placeholder = isEn ? 'e.g. 741' : 'مثال: 741';

    // Section headings
    const heroH1 = document.querySelector('#view-landing h1');
    if (heroH1) heroH1.innerHTML = isEn ? 'Smart Inter-Pharmacy Transfers Across <span class="accent-text">969</span> Branches' : 'نظام تنقلات الأدوية الذكي بين <span class="accent-text">969</span> صيدلية';
    const crItemsH3 = document.querySelector('#cr-tab-main .panel:nth-of-type(2) h3');
    if (crItemsH3) crItemsH3.textContent = isEn ? 'Requested Items' : 'الأصناف المطلوبة';
    const crCasesH3 = document.querySelector('#cr-tab-main .panel:nth-of-type(3) h3');
    if (crCasesH3) crCasesH3.textContent = isEn ? 'Recorded Cases & OTP Codes' : 'الأكياس ورموز الـ OTP المسجلة';
    const histH3 = document.querySelector('#ph-tab-history h3');
    if (histH3) histH3.textContent = isEn ? '30-Day Order History' : 'سجل طلبات آخر 30 يوماً';
    const incH3 = document.querySelector('#ph-tab-incoming h3');
    if (incH3) incH3.textContent = isEn ? 'Items Requested From Your Pharmacy' : 'طلبات مطلوبة من صيدليتك للتحضير';

    syncAlertsButtonState();
    if (activeBranch) {
      updateTopbarSession(t('ph_badge', { b: activeBranch.b }));
      resolveBranchCourier(activeBranch.b);
      loadPharmacyIncoming();
      loadPharmacyHistory();
    }
    if (courierProfile) {
      updateTopbarSession(t('cr_badge', { c: courierProfile.courier_code }));
      if ($('courier-welcome')) $('courier-welcome').textContent = t('welcome_cr', { c: `${courierProfile.courier_code}${courierProfile.name ? ` (${courierProfile.name})` : ''}` });
      renderCourierDashboard();
    }
  }

  if ($('lang-toggle-btn')) {
    $('lang-toggle-btn').addEventListener('click', () => {
      currentLang = currentLang === 'ar' ? 'en' : 'ar';
      localStorage.setItem(LS_LANG, currentLang);
      applyLanguage();
    });
  }

  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 2800);
  }

  function normBranch(val) {
    return String(val || '').replace(/^P0*/i, '').trim();
  }

  function formatImgUrl(code) {
    return `https://placehold.co/240x240/F4F1EA/18181B?text=${encodeURIComponent(code || 'MED')}`;
  }

  function getBranchInfo(branchNum) {
    const b = String(branchNum || '').replace(/^P0*/i, '').trim();
    if (PHARMACY_MAP.has(b)) return PHARMACY_MAP.get(b);
    const custom = JSON.parse(localStorage.getItem(LS_CUSTOM_BRANCHES) || '{}');
    if (custom[b]) return custom[b];
    return {
      b,
      t: `صيدلية #${b}`,
      c: 'فرع يدوي',
      a: `فرع رقم ${b}`,
      m: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('صيدلية الدواء ' + b)}`
    };
  }

  function saveCustomBranch(branchNum, title = '') {
    const b = String(branchNum || '').replace(/^P0*/i, '').trim();
    if (!b) return null;
    if (PHARMACY_MAP.has(b)) return PHARMACY_MAP.get(b);
    const custom = JSON.parse(localStorage.getItem(LS_CUSTOM_BRANCHES) || '{}');
    custom[b] = {
      b,
      t: title || `صيدلية #${b} (مضافة يدوياً)`,
      c: 'يدوي',
      a: `فرع رقم ${b}`,
      m: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('صيدلية الدواء ' + b)}`
    };
    localStorage.setItem(LS_CUSTOM_BRANCHES, JSON.stringify(custom));
    return custom[b];
  }

  // ==================== NAVIGATION, LOGIN GATE & THEME ====================
  function getActiveAvatar() {
    if (courierProfile && $('view-courier')?.classList.contains('active')) {
      return courierProfile.avatar || '🚚';
    }
    if (activeBranch) {
      return localStorage.getItem(`mono_tr_ph_avatar_${activeBranch.b}`) || '🏥';
    }
    return '';
  }

  function updateTopbarSession(label) {
    const badge = $('topbar-session-badge');
    const logoutBtn = $('topbar-logout-btn');
    const settingsBtn = $('open-settings-btn');
    if (label) {
      const av = getActiveAvatar();
      badge.textContent = av ? `${av} ${label}` : label;
      badge.classList.remove('hidden');
      logoutBtn.classList.remove('hidden');
      if (settingsBtn) settingsBtn.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
      logoutBtn.classList.add('hidden');
      if (settingsBtn) settingsBtn.classList.add('hidden');
    }
  }

  function switchView(name) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    $(`view-${name}`)?.classList.add('active');
    const subbar = $('topbar-subbar');
    const phBar = $('header-pharmacy-bar');
    const crBar = $('header-courier-bar');
    if (subbar && phBar && crBar) {
      if (name === 'pharmacy') {
        subbar.classList.remove('hidden');
        phBar.classList.remove('hidden');
        crBar.classList.add('hidden');
      } else if (name === 'courier') {
        subbar.classList.remove('hidden');
        crBar.classList.remove('hidden');
        phBar.classList.add('hidden');
      } else {
        subbar.classList.add('hidden');
        phBar.classList.add('hidden');
        crBar.classList.add('hidden');
      }
    }
    if (name !== 'courier' && $('floating-otp-btn')) {
      $('floating-otp-btn').classList.add('hidden');
    }
    if (name === 'courier') loadCourierSession();
    if (name === 'landing') {
      updateTopbarSession(null);
      refreshKPIs();
    }
  }

  $('go-landing-btn').addEventListener('click', () => {
    localStorage.removeItem(LS_PHARMACY_SESSION);
    localStorage.removeItem(LS_COURIER);
    switchView('landing');
  });

  $('topbar-logout-btn').addEventListener('click', () => {
    localStorage.removeItem(LS_PHARMACY_SESSION);
    localStorage.removeItem(LS_COURIER);
    activeBranch = null;
    courierProfile = null;
    switchView('landing');
    showToast('تم تسجيل الخروج');
  });

  // Login Role Tabs (Pharmacy vs Courier)
  document.querySelectorAll('[data-login-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-login-role]').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.login-pane').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      $(`login-pane-${btn.dataset.loginRole}`).classList.add('active');
    });
  });

  function saveCourierToDir(profile) {
    if (!profile || !profile.courier_code) return;
    try {
      const dir = JSON.parse(localStorage.getItem(LS_COURIERS_DIR) || '{}');
      dir[profile.courier_code] = profile;
      localStorage.setItem(LS_COURIERS_DIR, JSON.stringify(dir));
    } catch (_) {}
  }

  let pendingLoginBranch = null;
  bindBranchSearch('login-pharmacy-input', 'login-pharmacy-dropdown', (bObj) => {
    pendingLoginBranch = bObj;
    $('login-pharmacy-input').value = bObj.b;
    doPharmacyLogin();
  });

  async function doPharmacyLogin() {
    const raw = $('login-pharmacy-input').value.trim().replace(/^P0*/i, '');
    if (!raw) return showToast('أدخل رقم الصيدلية');
    const branchObj = pendingLoginBranch && pendingLoginBranch.b === raw
      ? pendingLoginBranch
      : saveCustomBranch(raw);
    if (!branchObj) return;

    if (sb) {
      try {
        await sb.from('pharmacy_logins').upsert([{
          branch_number: branchObj.b,
          title: branchObj.t,
          last_login_at: new Date().toISOString()
        }], { onConflict: 'branch_number' });
      } catch (_) {}
    }

    localStorage.setItem(LS_PHARMACY_SESSION, JSON.stringify(branchObj));
    localStorage.removeItem(LS_COURIER);
    selectActivePharmacy(branchObj);
    updateTopbarSession(`صيدلية #${branchObj.b}`);
    switchView('pharmacy');
    showToast(`تم دخول صيدلية #${branchObj.b}`);
  }

  $('submit-pharmacy-login').addEventListener('click', doPharmacyLogin);
  $('login-pharmacy-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doPharmacyLogin();
  });

  async function doCourierLoginFromGate() {
    const code = $('login-courier-id').value.trim();
    const rawName = $('login-courier-name').value.trim();
    if (!code) return showToast('رقم الـ ID أساسي للدخول');
    const displayName = rawName || `مندوب #${code}`;

    let profile = { courier_code: code, name: displayName, assigned_branches: [] };
    if (sb) {
      try {
        const { data } = await sb.from('couriers').select('*').eq('courier_code', code).maybeSingle();
        if (data) {
          profile = data;
          if (rawName && rawName !== data.name) {
            profile.name = rawName;
            await sb.from('couriers').update({ name: rawName }).eq('courier_code', code);
          }
        } else {
          await sb.from('couriers').upsert([profile], { onConflict: 'courier_code' });
        }
      } catch (_) {}
    }
    localStorage.setItem(LS_COURIER, JSON.stringify(profile));
    saveCourierToDir(profile);
    localStorage.removeItem(LS_PHARMACY_SESSION);
    updateTopbarSession(`مندوب: ${profile.courier_code}`);
    switchView('courier');
    showToast(`أهلاً ${profile.name}`);
  }

  $('submit-courier-login').addEventListener('click', doCourierLoginFromGate);
  $('login-courier-id').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doCourierLoginFromGate();
  });

  $('theme-toggle-btn').addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });

  // ==================== SUPABASE DATA LAYER (30-DAY RETENTION) ====================
  function thirtyDaysAgoIso() {
    return new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url, fallback = '#') {
    const raw = String(url || '').trim();
    if (!raw) return fallback;
    if (/^(https?:\/\/|data:image\/(png|jpeg|jpg|webp|svg\+xml);)/i.test(raw)) return escHtml(raw);
    return fallback;
  }

  let _fetchInFlight = null;
  let _lastFetchTs = 0;
  let _lastFetchScope = '';

  async function fetch30DayData(force = false) {
    const isCr = Boolean(courierProfile && ($('view-courier')?.classList.contains('active') || !activeBranch));
    const isPh = Boolean(activeBranch && !isCr);
    const myB = isPh ? normBranch(activeBranch.b) : '';
    const crBranches = isCr ? (courierProfile.assigned_branches || []).map(normBranch).filter(Boolean) : [];
    const scopeKey = isPh ? `PH:${myB}` : (isCr ? `CR:${crBranches.join(',')}` : 'ALL');

    const now = Date.now();
    if (!force && _fetchInFlight && _lastFetchScope === scopeKey) {
      return _fetchInFlight;
    }
    if (!force && _lastFetchScope === scopeKey && (now - _lastFetchTs) < 2000 && (allRequests30d.length > 0 || allCases30d.length > 0)) {
      return;
    }

    _lastFetchScope = scopeKey;
    _fetchInFlight = (async () => {
      const cutoff = thirtyDaysAgoIso();
      let reqs = [];
      let cases = [];
      if (sb) {
        try {
          if (isCr && crBranches.length === 0) {
            allRequests30d = [];
            allCases30d = [];
            _lastFetchTs = Date.now();
            return;
          }
          let rQ = sb.from('transfer_requests').select('*').gte('created_at', cutoff).order('created_at', { ascending: false });
          let cQ = sb.from('transfer_cases').select('*').gte('created_at', cutoff).order('created_at', { ascending: false });

          if (isPh && myB) {
            rQ = rQ.or(`dest_branch.eq.${myB},source_branch.eq.${myB}`);
            cQ = cQ.or(`dest_branch.eq.${myB},source_branch.eq.${myB}`);
          } else if (isCr && crBranches.length > 0) {
            rQ = rQ.in('dest_branch', crBranches);
            cQ = cQ.in('dest_branch', crBranches);
          }

          const [rRes, cRes] = await Promise.all([rQ, cQ]);
          if (!rRes.error && rRes.data) reqs = rRes.data;
          if (!cRes.error && cRes.data) cases = cRes.data;
        } catch (e) {
          console.warn('Supabase fallback to local cache:', e);
        }
      }
      if (reqs.length === 0) {
        const localR = JSON.parse(localStorage.getItem(LS_LOCAL_REQS) || '[]');
        reqs = localR.filter((r) => r.created_at >= cutoff);
      }
      if (cases.length === 0) {
        const localC = JSON.parse(localStorage.getItem(LS_LOCAL_CASES) || '[]');
        cases = localC.filter((c) => c.created_at >= cutoff);
      }
      allRequests30d = reqs;
      allCases30d = cases;
      _lastFetchTs = Date.now();
    })();

    try {
      await _fetchInFlight;
    } finally {
      _fetchInFlight = null;
    }
  }

  async function refreshKPIs() {
    $('kpi-branches').textContent = PHARMACIES.length || 969;
    const cutoff = thirtyDaysAgoIso();
    if (sb) {
      try {
        const [rCnt, cCnt] = await Promise.all([
          sb.from('transfer_requests').select('id', { count: 'exact', head: true }).gte('created_at', cutoff).neq('status', 'fulfilled').neq('status', 'not_found'),
          sb.from('transfer_cases').select('id', { count: 'exact', head: true }).gte('created_at', cutoff)
        ]);
        if (typeof rCnt.count === 'number') $('kpi-pending').textContent = rCnt.count;
        if (typeof cCnt.count === 'number') $('kpi-cases').textContent = cCnt.count;
        return;
      } catch (_) {}
    }
    const localR = JSON.parse(localStorage.getItem(LS_LOCAL_REQS) || '[]').filter((r) => r.created_at >= cutoff);
    const localC = JSON.parse(localStorage.getItem(LS_LOCAL_CASES) || '[]').filter((c) => c.created_at >= cutoff);
    $('kpi-pending').textContent = localR.filter((r) => r.status !== 'fulfilled' && r.status !== 'not_found').length;
    $('kpi-cases').textContent = localC.length;
  }

  // ==================== PHARMACY SEARCH DROPDOWN ====================
  function bindBranchSearch(inputId, dropdownId, onSelect) {
    const inp = $(inputId);
    const dd = $(dropdownId);

    const renderList = (q) => {
      const clean = q.trim().toLowerCase();
      const matches = PHARMACIES.filter((p) =>
        !clean || p.b.toLowerCase().includes(clean) || p.t.toLowerCase().includes(clean) || p.c.toLowerCase().includes(clean)
      ).slice(0, 35);

      if (matches.length === 0) {
        dd.innerHTML = `<div class="dropdown-item"><span>غير موجود في القائمة — اضغط إضافة يدوية لرقم "${escHtml(q)}"</span></div>`;
      } else {
        dd.innerHTML = matches.map((p) => `
          <div class="dropdown-item" data-branch="${p.b}">
            <div>
              <strong>${p.t}</strong>
              <div class="muted">${p.c} · ${p.a}</div>
            </div>
            <span class="mono">#${p.b}</span>
          </div>
        `).join('');
      }
      dd.classList.add('open');
    };

    inp.addEventListener('focus', () => renderList(inp.value));
    inp.addEventListener('input', () => renderList(inp.value));
    const pickBranchFromDd = (e) => {
      if (!dd.classList.contains('open')) return;
      const item = e.target.closest('[data-branch]');
      if (!item) return;
      e.preventDefault();
      e.stopPropagation();
      const b = getBranchInfo(item.dataset.branch);
      dd.classList.remove('open');
      onSelect(b);
    };
    dd.addEventListener('pointerdown', pickBranchFromDd);
    dd.addEventListener('click', pickBranchFromDd);
    document.addEventListener('click', (e) => {
      if (!inp.contains(e.target) && !dd.contains(e.target)) dd.classList.remove('open');
    });
  }

  let assignedCouriersForBranch = [];
  let draftOrderItems = [];
  let draftOrderCode = '';

  function draftStorageKey(branchNum) {
    return `mono_tr_draft_${branchNum}`;
  }

  function orderSeqKey(branchNum) {
    return `mono_tr_order_seq_${normBranch(branchNum)}`;
  }

  async function computeNextOrderCode(branchNum) {
    const b = normBranch(branchNum);
    let maxSeq = Number(localStorage.getItem(orderSeqKey(b)) || '0');
    const prefix = `MONO-${b}-`;
    const scanRows = (rows) => {
      (rows || []).forEach((r) => {
        if (r.order_code && String(r.order_code).startsWith(prefix)) {
          const n = Number(String(r.order_code).slice(prefix.length));
          if (Number.isFinite(n) && n > maxSeq) maxSeq = n;
        }
      });
    };
    scanRows(allRequests30d);
    if (sb) {
      try {
        const { data } = await sb.from('transfer_requests').select('order_code').eq('dest_branch', b);
        scanRows(data);
      } catch (_) {}
    }
    const nextSeq = maxSeq + 1;
    return `${prefix}${nextSeq}`;
  }

  function commitOrderSeq(branchNum, orderCode) {
    const b = normBranch(branchNum);
    const prefix = `MONO-${b}-`;
    if (orderCode && orderCode.startsWith(prefix)) {
      const n = Number(orderCode.slice(prefix.length));
      if (Number.isFinite(n)) {
        const prev = Number(localStorage.getItem(orderSeqKey(b)) || '0');
        if (n > prev) localStorage.setItem(orderSeqKey(b), String(n));
      }
    }
  }

  async function loadDraftOrderForBranch(branchNum) {
    try {
      const saved = JSON.parse(localStorage.getItem(draftStorageKey(branchNum)) || '{}');
      draftOrderItems = Array.isArray(saved.items) ? saved.items : [];
      draftOrderCode = saved.orderCode || await computeNextOrderCode(branchNum);
    } catch (_) {
      draftOrderItems = [];
      draftOrderCode = await computeNextOrderCode(branchNum);
    }
    renderDraftOrder();
  }

  function saveDraftOrderForBranch() {
    if (!activeBranch) return;
    localStorage.setItem(draftStorageKey(activeBranch.b), JSON.stringify({
      orderCode: draftOrderCode,
      items: draftOrderItems
    }));
  }

  async function resolveBranchCourier(branchNum) {
    const badge = $('ph-courier-badge');
    if (!badge) return;
    assignedCouriersForBranch = [];
    badge.className = 'courier-assigned-pill unassigned';
    badge.textContent = 'جاري التحقق من المندوب المسؤول...';

    const bStr = normBranch(branchNum);
    const parseBranches = (val) => {
      if (Array.isArray(val)) return val.map(normBranch);
      if (typeof val === 'string') {
        try { const p = JSON.parse(val); if (Array.isArray(p)) return p.map(normBranch); } catch (_) {}
      }
      return [];
    };

    if (sb) {
      try {
        const timeout = new Promise((res) => setTimeout(() => res({ data: null }), 4000));
        const res = await Promise.race([
          sb.from('couriers').select('courier_code, name, assigned_branches'),
          timeout
        ]);
        if (res && Array.isArray(res.data)) {
          res.data.forEach(saveCourierToDir);
          assignedCouriersForBranch = res.data.filter((c) => parseBranches(c.assigned_branches).includes(bStr));
        }
      } catch (_) {}
    }

    if (assignedCouriersForBranch.length === 0) {
      try {
        const dir = JSON.parse(localStorage.getItem(LS_COURIERS_DIR) || '{}');
        assignedCouriersForBranch = Object.values(dir).filter((c) => parseBranches(c.assigned_branches).includes(bStr));
      } catch (_) {}
    }

    if (assignedCouriersForBranch.length > 0) {
      badge.className = 'courier-assigned-pill';
      const labels = assignedCouriersForBranch.map((c) => `${c.name || 'مندوب'} (ID: ${c.courier_code})`).join(' · ');
      badge.textContent = assignedCouriersForBranch.length > 1
        ? `المناديب المسؤولون: ${labels}`
        : `المندوب المسؤول: ${labels}`;
    } else {
      badge.className = 'courier-assigned-pill unassigned';
      badge.textContent = 'لم يتم ربط مندوب بهذا الفرع بعد';
    }
    renderDraftOrder();
  }

  function selectActivePharmacy(branchObj) {
    activeBranch = branchObj;
    $('ph-selected-title').textContent = `${branchObj.t} — فرع #${branchObj.b}`;
    $('ph-selected-addr').textContent = `${branchObj.c} · ${branchObj.a}`;
    $('ph-selected-map').href = branchObj.m || `https://www.google.com/maps/search/?api=1&query=${branchObj.lat},${branchObj.lng}`;
    $('ph-selected-banner')?.classList.remove('hidden');
    syncAlertsButtonState();
    loadDraftOrderForBranch(branchObj.b);
    resolveBranchCourier(branchObj.b);
    loadPharmacyIncoming();
    loadPharmacyHistory();
  }

  // Pharmacy Tabs
  document.querySelectorAll('[data-ph-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-ph-tab]').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.ph-tab-pane').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      $(`ph-tab-${btn.dataset.phTab}`).classList.add('active');
      if (btn.dataset.phTab === 'history') loadPharmacyHistory();
      if (btn.dataset.phTab === 'incoming') loadPharmacyIncoming();
    });
  });

  // ==================== MEDICINE SEARCH (LOCAL MASTER + SILENT IMAGE HYDRATION) ====================
  const silentImgCache = new Map();
  const MASTER_GITHUB_URLS = [
    'https://raw.githubusercontent.com/meralmohamed121022-cyber/updatedmaster/refs/heads/main/UPDATED%20MASTER%201.json',
    'https://raw.githubusercontent.com/meralmohamed121022-cyber/updatedmaster/refs/heads/main/UPDATED%20MASTER%202.json',
    'https://raw.githubusercontent.com/meralmohamed121022-cyber/updatedmaster/refs/heads/main/UPDATED%20MASTER%203.json'
  ];
  let masterItemsList = Array.isArray(window.MASTER_ITEMS) ? window.MASTER_ITEMS : [];
  let masterBarcodeMap = new Map();
  let masterLoadPromise = null;
  let masterReady = masterItemsList.length > 0;

  function parseBarcodeGS1(rawText) {
    if (!rawText) return { gtin: '', gtin14: '', gtin13: '', digitsOnly: '', exp: '', lot: '', sn: '', raw: '' };
    let str = String(rawText).trim();
    if (/^\][a-zA-Z0-9]{2}/.test(str)) str = str.substring(3);
    str = str.replace(/[\x1d\x1e\x1f]/g, '|').replace(/^[|]+/, '').trim();

    let gtin14 = '';
    let exp = '';
    let lot = '';
    let sn = '';

    const urlMatch = str.match(/\/01\/(\d{14})/);
    if (urlMatch) gtin14 = urlMatch[1];

    if (!gtin14 && /\(01\)(\d{14})/.test(str)) {
      const mG = str.match(/\(01\)(\d{14})/);
      if (mG) gtin14 = mG[1];
      const mE = str.match(/\(17\)(\d{6})/);
      if (mE) exp = mE[1];
      const mL = str.match(/\(10\)([^()|]+)/);
      if (mL) lot = mL[1].trim();
      const mS = str.match(/\(21\)([^()|]+)/);
      if (mS) sn = mS[1].trim();
    }

    if (!gtin14 && str.startsWith('01') && /^\d{16}/.test(str)) {
      gtin14 = str.substring(2, 16);
      let rem = str.substring(16);
      while (rem.length > 0) {
        if (rem.startsWith('|')) { rem = rem.substring(1); continue; }
        if (rem.startsWith('17') && rem.length >= 8 && /^\d{6}/.test(rem.substring(2, 8))) {
          exp = rem.substring(2, 8); rem = rem.substring(8);
        } else if (rem.startsWith('10')) {
          rem = rem.substring(2);
          const endIdx = rem.indexOf('|');
          if (endIdx === -1) {
            const nextAi = rem.search(/(?:17\d{6}|21[A-Za-z0-9]+)/);
            if (nextAi > 0) { lot = rem.substring(0, nextAi); rem = rem.substring(nextAi); }
            else { lot = rem; rem = ''; }
          } else { lot = rem.substring(0, endIdx); rem = rem.substring(endIdx + 1); }
        } else if (rem.startsWith('21')) {
          rem = rem.substring(2);
          const endIdx = rem.indexOf('|');
          if (endIdx === -1) { sn = rem; rem = ''; }
          else { sn = rem.substring(0, endIdx); rem = rem.substring(endIdx + 1); }
        } else break;
      }
    }

    if (!gtin14) {
      const anyG = str.match(/(?:^|\D)01(\d{14})(?:17\d{6}|10|21|\D|$)/);
      if (anyG) gtin14 = anyG[1];
    }

    const digitsOnly = str.replace(/\D/g, '');
    if (!gtin14) {
      if (digitsOnly.length === 14) gtin14 = digitsOnly;
      else if (digitsOnly.length === 13) gtin14 = '0' + digitsOnly;
      else if (digitsOnly.length >= 16 && digitsOnly.startsWith('01')) gtin14 = digitsOnly.substring(2, 16);
      else if (digitsOnly.length >= 14) gtin14 = digitsOnly.substring(0, 14);
    }

    let gtin13 = '';
    if (gtin14) gtin13 = gtin14.startsWith('0') ? gtin14.substring(1) : gtin14;
    else if (digitsOnly.length === 13) { gtin13 = digitsOnly; gtin14 = '0' + digitsOnly; }

    return {
      gtin: gtin13 || gtin14 || digitsOnly || str,
      gtin14,
      gtin13,
      digitsOnly,
      exp,
      lot,
      sn,
      raw: rawText
    };
  }

  function buildMasterBarcodeIndex() {
    masterBarcodeMap.clear();
    for (let i = 0; i < masterItemsList.length; i++) {
      const it = masterItemsList[i];
      if (!it) continue;
      if (it.c) {
        masterBarcodeMap.set(it.c, it);
        const cNoZ = it.c.replace(/^0+/, '');
        if (cNoZ) masterBarcodeMap.set(cNoZ, it);
      }
      if (it.g) {
        const parts = it.g.split(',');
        for (let j = 0; j < parts.length; j++) {
          const g = parts[j].trim();
          if (!g) continue;
          masterBarcodeMap.set(g, it);
          const gNoZ = g.replace(/^0+/, '');
          if (gNoZ) masterBarcodeMap.set(gNoZ, it);
        }
      }
    }
  }
  if (masterReady) buildMasterBarcodeIndex();

  function openMasterIdb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('no idb'));
      const req = indexedDB.open('mono_transfers_db', 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('master_store')) db.createObjectStore('master_store');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function readMasterCache() {
    try {
      const db = await openMasterIdb();
      return await new Promise((resolve) => {
        const tx = db.transaction('master_store', 'readonly');
        const getReq = tx.objectStore('master_store').get('items_v2');
        getReq.onsuccess = () => resolve(getReq.result || null);
        getReq.onerror = () => resolve(null);
      });
    } catch (_) { return null; }
  }

  async function writeMasterCache(items) {
    try {
      const db = await openMasterIdb();
      await new Promise((resolve) => {
        const tx = db.transaction('master_store', 'readwrite');
        tx.objectStore('master_store').put({ ts: Date.now(), items }, 'items_v2');
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    } catch (_) {}
  }

  function compactMasterArrays(arrays) {
    const out = [];
    const seen = new Set();
    for (const arr of arrays) {
      if (!Array.isArray(arr)) continue;
      for (const x of arr) {
        if (!x || x['Item Class'] === 'OFER') continue;
        const code = String(x.Code || '').trim();
        if (!code || seen.has(code)) continue;
        seen.add(code);
        const obj = {
          c: code,
          e: (x['Item Description'] || '').trim(),
          a: (x['أسم المنتج'] || '').trim(),
          k: (x['Category Level A'] || '').trim(),
          p: Number(x['Unit Price']) || 0
        };
        if (Array.isArray(x.GTIN) && x.GTIN.length) obj.g = x.GTIN.join(',');
        if (x.itemurl && x.itemurl !== 'No Image') obj.i = x.itemurl;
        out.push(obj);
      }
    }
    return out;
  }

  function populateCategoryFilter() {
    const sel = $('med-class-filter');
    if (!sel) return;
    const prev = sel.value || 'ALL';
    const cats = new Set();
    for (let i = 0; i < masterItemsList.length; i++) {
      const k = masterItemsList[i].k;
      if (k) cats.add(k);
    }
    const sorted = Array.from(cats).sort((a, b) => a.localeCompare(b));
    sel.innerHTML = '<option value="ALL">جميع الأصناف</option>' +
      sorted.map((c) => `<option value="${c}">${c}</option>`).join('');
    sel.value = (prev === 'ALL' || cats.has(prev)) ? prev : 'ALL';
  }

  async function fetchMasterFromGitHub() {
    const arrays = await Promise.all(
      MASTER_GITHUB_URLS.map(async (u) => {
        const r = await fetch(u, { cache: 'no-store' });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
    );
    const compacted = compactMasterArrays(arrays);
    if (compacted.length > 0) {
      masterItemsList = compacted;
      masterReady = true;
      buildMasterBarcodeIndex();
      populateCategoryFilter();
      writeMasterCache(compacted);
      const q = $('med-search-input')?.value.trim();
      if (q && q.length >= 2) renderMedDropdown(q);
    }
    return masterItemsList;
  }

  function ensureMasterLoaded() {
    if (masterReady && masterItemsList.length > 0) return Promise.resolve(masterItemsList);
    if (masterLoadPromise) return masterLoadPromise;

    masterLoadPromise = (async () => {
      const cached = await readMasterCache();
      if (cached && Array.isArray(cached.items) && cached.items.length > 0) {
        masterItemsList = cached.items;
        masterReady = true;
        buildMasterBarcodeIndex();
        populateCategoryFilter();
        // Refresh in background if cache is older than 12 hours
        if (!cached.ts || Date.now() - cached.ts > 12 * 60 * 60 * 1000) {
          fetchMasterFromGitHub().catch(() => {});
        }
        return masterItemsList;
      }
      return await fetchMasterFromGitHub();
    })();
    return masterLoadPromise;
  }
  ensureMasterLoaded().catch(() => {});

  function placeholderImg(code) {
    return `https://placehold.co/240x240/F4F1EA/18181B?text=${encodeURIComponent(code || 'ITEM')}`;
  }

  function tryLoadImageUrl(url) {
    return new Promise((resolve) => {
      if (!url || url === 'No Image') return resolve(null);
      const probe = new Image();
      probe.onload = () => resolve(url);
      probe.onerror = () => resolve(null);
      probe.src = url;
    });
  }

  async function hydrateMissingImageSilently(code, imgEl) {
    if (!imgEl) return;
    if (silentImgCache.has(code)) {
      const cached = silentImgCache.get(code);
      if (cached) {
        imgEl.src = cached;
        imgEl.dataset.zoomSrc = cached;
      }
      return;
    }

    let resolvedUrl = null;
    try {
      const r1 = await fetch(`https://online.meralmohamed121022.workers.dev/api/product?code=${encodeURIComponent(code)}&t=${Date.now()}`);
      if (r1.ok) {
        const d1 = await r1.json();
        const item = d1.product || d1.data || d1;
        const cand = item && (item.image || item.Image || item.itemurl);
        resolvedUrl = await tryLoadImageUrl(cand);
      }
    } catch (_) {}

    if (!resolvedUrl) {
      try {
        const r2 = await fetch(`https://monosystem.vercel.app/api/se7en?q=${encodeURIComponent(code)}`);
        if (r2.ok) {
          const d2 = await r2.json();
          const arr = Array.isArray(d2) ? d2 : (d2.data || d2.products || []);
          const exact = arr.find((x) => String(x.code || x.Code || '') === String(code)) || arr[0];
          if (exact && (exact.image || exact.Image)) {
            resolvedUrl = await tryLoadImageUrl(exact.image || exact.Image);
          }
        }
      } catch (_) {}
    }

    silentImgCache.set(code, resolvedUrl || '');
    if (resolvedUrl && imgEl.isConnected) {
      imgEl.src = resolvedUrl;
      imgEl.dataset.zoomSrc = resolvedUrl;
    }
  }

  function mapMasterItem(it) {
    const en = it.e || '';
    const ar = it.a || '';
    return {
      code: it.c,
      name: en || ar || `صنف #${it.c}`,
      enName: en,
      arName: ar,
      itemClass: it.k || '',
      price: it.p || 0,
      image: it.i || '',
      needsSilentImage: !it.i
    };
  }

  function formatItemTitleHtml(code, fallbackName) {
    const m = masterBarcodeMap.get(String(code || ''));
    const en = escHtml((m && m.e) || fallbackName || `صنف #${code}`);
    const ar = escHtml((m && m.a) || '');
    return `
      <strong dir="ltr" style="display:block;text-align:start;">${en}</strong>
      ${ar && ar !== en ? `<div class="med-en-name" dir="auto">${ar}</div>` : ''}
    `;
  }

  function buildQtyBoxesAndProgressHtml(r, inlineInputHtml = '') {
    const reqQty = Math.max(1, Number(r.qty_requested) || 1);
    const fulQty = Math.max(0, Number(r.qty_fulfilled) || 0);
    const remQty = Math.max(0, reqQty - fulQty);
    const pct = Math.min(100, Math.round((fulQty / reqQty) * 100));
    const isNotFound = r.status === 'not_found';
    const isFull = r.status === 'fulfilled' || fulQty >= reqQty;
    const fillCls = isFull ? 'prog-full' : (isNotFound ? 'prog-missing' : (fulQty > 0 ? 'prog-partial' : 'prog-zero'));
    const remLabel = isNotFound ? (currentLang === 'en' ? 'Missing' : 'ناقص') : t('remaining_lbl');

    return `
      <div class="qty-pills-row" style="margin-top:6px;">
        <span class="qty-box-req mono">${t('requested_lbl')}: ${reqQty}</span>
        <span class="qty-box-done mono">${t('fulfilled_lbl')}: ${fulQty}</span>
        ${remQty > 0 ? `<span class="${isNotFound ? 'qty-box-missing' : 'qty-box-rem'} mono">${remLabel}: ${remQty}</span>` : ''}
        ${inlineInputHtml}
      </div>
      <div class="item-progress-wrap">
        <div class="item-progress-track">
          <div class="item-progress-fill ${fillCls}" style="width:${pct}%"></div>
        </div>
        <span class="item-progress-pct mono">${fulQty}/${reqQty} (${pct}%)</span>
      </div>
    `;
  }

  function buildVisualItemsStripHtml(rows, { showBranchTag = false, title = '' } = {}) {
    if (!rows || rows.length === 0) return '';
    const R = 15;
    const C = 2 * Math.PI * R;
    const tilesHtml = rows.map((r) => {
      const reqQty = Math.max(1, Number(r.qty_requested) || 1);
      const fulQty = Math.max(0, Number(r.qty_fulfilled) || 0);
      const pct = Math.min(1, fulQty / reqQty);
      const offset = (C * (1 - pct)).toFixed(2);
      const isNotFound = r.status === 'not_found';
      const isFull = r.status === 'fulfilled' || fulQty >= reqQty;
      const tileCls = isFull ? 'tile-full' : (isNotFound ? 'tile-missing' : 'tile-pending');
      const strokeCol = isFull ? '#15803D' : (isNotFound ? '#DC2626' : '#D97706');
      return `
        <button type="button" class="visual-item-tile ${tileCls}" data-scroll-item="${r.id}" title="${r.item_name} (${fulQty}/${reqQty})">
          <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}" />
          <div class="tile-ring-box">
            <svg class="tile-ring-svg" viewBox="0 0 38 38">
              <circle class="tile-ring-bg" cx="19" cy="19" r="${R}"></circle>
              <circle class="tile-ring-fg" cx="19" cy="19" r="${R}" stroke="${strokeCol}"
                stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${offset}"></circle>
            </svg>
            <span class="tile-ring-text mono" style="color:${strokeCol};">${fulQty}/${reqQty}</span>
          </div>
          ${showBranchTag ? `<span class="tile-branch-tag mono">#${r.dest_branch}</span>` : ''}
        </button>
      `;
    }).join('');

    return `
      <div class="visual-items-strip-wrap">
        <div class="visual-items-strip-head">
          <strong>${title}</strong>
          <div class="quick-orders-legend">
            <span><i class="legend-dot green"></i> ${t('legend_fulfilled')}</span>
            <span><i class="legend-dot amber"></i> ${currentLang === 'en' ? 'Searching / Partial' : 'قيد البحث / جزئي'}</span>
            <span><i class="legend-dot red"></i> ${t('legend_not_found')}</span>
          </div>
        </div>
        <div class="visual-items-strip">${tilesHtml}</div>
      </div>
    `;
  }

  function lookupMasterProducts(query) {
    const clean = query.trim();
    if (!clean) return [];
    const master = masterItemsList;
    const classFilter = $('med-class-filter') ? $('med-class-filter').value : 'ALL';
    const parsedGS1 = parseBarcodeGS1(clean);
    const gs1Candidates = [
      clean,
      parsedGS1.gtin14,
      parsedGS1.gtin13,
      parsedGS1.gtin14 ? parsedGS1.gtin14.replace(/^0+/, '') : '',
      parsedGS1.digitsOnly,
      parsedGS1.digitsOnly ? parsedGS1.digitsOnly.replace(/^0+/, '') : ''
    ].filter(Boolean);

    const exactMatches = [];
    const exactSeen = new Set();
    for (const cand of gs1Candidates) {
      const hit = masterBarcodeMap.get(cand);
      if (hit && !exactSeen.has(hit.c)) {
        exactSeen.add(hit.c);
        exactMatches.push(hit);
      }
    }
    if (exactMatches.length > 0) {
      return exactMatches.slice(0, 20).map(mapMasterItem);
    }

    const qLower = clean.toLowerCase();
    const tokens = qLower.split(/\s+/).filter(Boolean);
    const isNumeric = /^\d+$/.test(clean);

    const prefixMatches = [];
    const otherMatches = [];

    for (let i = 0; i < master.length; i++) {
      const it = master[i];
      const codeMatch = it.c === clean;
      const gtinMatch = isNumeric && it.g && (it.g === clean || it.g.split(',').includes(clean));

      if (codeMatch || gtinMatch) {
        exactMatches.push(it);
        if (exactMatches.length >= 20) break;
        continue;
      }

      if (classFilter !== 'ALL' && it.k !== classFilter) continue;

      const aLow = (it.a || '').toLowerCase();
      const eLow = (it.e || '').toLowerCase();
      const cLow = it.c.toLowerCase();
      const haystack = `${cLow} ${aLow} ${eLow} ${it.g || ''}`;

      let allHit = true;
      for (let t = 0; t < tokens.length; t++) {
        if (!haystack.includes(tokens[t])) {
          allHit = false;
          break;
        }
      }
      if (!allHit) continue;

      if (cLow.startsWith(qLower) || aLow.startsWith(qLower) || eLow.startsWith(qLower)) {
        prefixMatches.push(it);
      } else {
        otherMatches.push(it);
      }
      if (prefixMatches.length + otherMatches.length >= 80) break;
    }

    const rankByClass = (a, b) => (a.k === 'PHARMA-RX' ? -1 : 1) - (b.k === 'PHARMA-RX' ? -1 : 1);
    prefixMatches.sort(rankByClass);
    otherMatches.sort(rankByClass);

    return [...exactMatches, ...prefixMatches, ...otherMatches].slice(0, 36).map(mapMasterItem);
  }

  function renderMedCards(items) {
    const grid = $('med-results-grid');
    if (items.length === 0) {
      grid.innerHTML = '<div class="empty-state">لم يتم العثور على أصناف مطابقة في قاعدة البيانات.</div>';
      return;
    }

    grid.innerHTML = items.map((item) => {
      const initialSrc = item.image || placeholderImg(item.code);
      const classLabel = item.itemClass || 'غير مصنف';
      const priceHtml = item.price ? `<span class="mono muted">${item.price} SAR</span>` : '';
      const mainTitle = item.enName || item.name;
      const subAr = item.arName && item.arName !== mainTitle ? item.arName : '';
      return `
      <article class="med-card" data-code="${item.code}">
        <img class="med-thumb" src="${initialSrc}" alt="${mainTitle}"
          onerror="this.src='${placeholderImg(item.code)}'"
          data-zoom-src="${initialSrc}" data-zoom-title="${mainTitle}" data-zoom-meta="CODE: ${item.code}"
          data-needs-img="${item.needsSilentImage ? '1' : '0'}" />
        <div class="med-meta-row">
          <span class="mono muted">#${item.code}</span>
          <span class="med-class-badge">${classLabel}</span>
          ${priceHtml}
        </div>
        <h4 dir="ltr" style="text-align:start;">${mainTitle}</h4>
        ${subAr ? `<div class="med-en-name" dir="auto">${subAr}</div>` : ''}
        <div class="med-foot" style="flex-wrap:wrap;">
          <input type="text" class="source-branch-mini card-source-branch mono" placeholder="من صيدلية #" title="رقم الصيدلية المطلوب منها الصنف (اختياري)" />
          <div class="qty-box">
            <button type="button" class="qty-dec">-</button>
            <span class="mono qty-val">1</span>
            <button type="button" class="qty-inc">+</button>
          </div>
          <button type="button" class="btn-primary add-req-btn">إضافة للطلب</button>
        </div>
      </article>
    `;
    }).join('');

    grid.querySelectorAll('img[data-needs-img="1"]').forEach((imgEl) => {
      const card = imgEl.closest('.med-card');
      if (card) hydrateMissingImageSilently(card.dataset.code, imgEl);
    });
  }

  async function runMedicineSearch() {
    const q = $('med-search-input').value.trim();
    if (!q) return showToast('اكتب اسم الدواء أو الكود أو الباركود أولاً');
    const dd = $('med-search-dropdown');
    if (dd) dd.classList.remove('open');
    if (!masterReady) {
      $('med-results-grid').innerHTML = '<div class="empty-state">جاري تحميل قاعدة بيانات الأصناف...</div>';
      try { await ensureMasterLoaded(); } catch (_) {}
    }
    const items = lookupMasterProducts(q);
    renderMedCards(items);
  }

  function renderMedDropdown(q) {
    const dd = $('med-search-dropdown');
    if (!dd) return;
    const clean = q.trim();
    if (clean.length < 2) {
      dd.classList.remove('open');
      return;
    }
    if (!masterReady) {
      dd.innerHTML = '<div class="med-dd-item"><span class="muted">جاري تحميل الأصناف...</span></div>';
      dd.classList.add('open');
      ensureMasterLoaded().then(() => {
        if ($('med-search-input').value.trim() === clean) renderMedDropdown(clean);
      }).catch(() => {});
      return;
    }
    const matches = lookupMasterProducts(clean).slice(0, 12);
    if (matches.length === 0) {
      dd.innerHTML = '<div class="med-dd-item"><span class="muted">لا توجد اقتراحات مطابقة</span></div>';
      dd.classList.add('open');
      return;
    }
    dd._itemsMap = new Map(matches.map((m) => [m.code, m]));
    dd.innerHTML = matches.map((item) => {
      const initialSrc = item.image || placeholderImg(item.code);
      const classLabel = item.itemClass || 'غير مصنف';
      const ddTitle = item.enName || item.name;
      const ddAr = item.arName && item.arName !== ddTitle ? item.arName : '';
      return `
        <div class="med-dd-item" data-dd-code="${item.code}">
          <img class="med-dd-thumb" src="${initialSrc}" alt="${ddTitle}"
            onerror="this.src='${placeholderImg(item.code)}'"
            data-needs-img="${item.needsSilentImage ? '1' : '0'}" data-code="${item.code}" />
          <div class="med-dd-info">
            <strong dir="ltr" style="text-align:start;">${ddTitle}</strong>
            ${ddAr ? `<div class="med-dd-en" dir="auto">${ddAr}</div>` : ''}
            <div class="med-dd-sub">
              <span class="mono">#${item.code}</span>
              <span>${classLabel}</span>
              ${item.price ? `<span class="mono">${item.price} SAR</span>` : ''}
            </div>
          </div>
          <span class="badge badge-pending">+ إضافة</span>
        </div>
      `;
    }).join('');
    dd.classList.add('open');

    dd.querySelectorAll('img[data-needs-img="1"]').forEach((imgEl) => {
      hydrateMissingImageSilently(imgEl.dataset.code, imgEl);
    });
  }

  const medInputEl = $('med-search-input');
  const medDdEl = $('med-search-dropdown');
  let medDdTimer = null;
  medInputEl.addEventListener('input', () => {
    clearTimeout(medDdTimer);
    medDdTimer = setTimeout(() => renderMedDropdown(medInputEl.value), 120);
  });
  medInputEl.addEventListener('focus', () => {
    if (medInputEl.value.trim().length >= 2) renderMedDropdown(medInputEl.value);
  });
  if (medDdEl) {
    medDdEl.addEventListener('click', (e) => {
      const row = e.target.closest('[data-dd-code]');
      if (!row) return;
      const item = medDdEl._itemsMap && medDdEl._itemsMap.get(row.dataset.ddCode);
      if (!item) return;
      const thumbImg = row.querySelector('img');
      if (thumbImg && thumbImg.src) item.image = thumbImg.src;
      medDdEl.classList.remove('open');
      renderMedCards([item]);
      addToDraftOrder(item, 1, null);
    });
    document.addEventListener('click', (e) => {
      if (!medInputEl.contains(e.target) && !medDdEl.contains(e.target)) {
        medDdEl.classList.remove('open');
      }
    });
  }

  $('med-search-btn').addEventListener('click', runMedicineSearch);
  if ($('med-class-filter')) {
    $('med-class-filter').addEventListener('change', () => {
      if ($('med-search-input').value.trim()) {
        renderMedDropdown($('med-search-input').value);
        runMedicineSearch();
      }
    });
  }
  $('med-search-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runMedicineSearch();
  });

  function renderDraftOrder() {
    const panel = $('ph-draft-panel');
    if (!panel) return;
    if (!activeBranch || draftOrderItems.length === 0) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    if (!draftOrderCode) draftOrderCode = `MONO-${normBranch(activeBranch.b)}-1`;
    $('ph-draft-order-code').textContent = draftOrderCode;
    const noteEl = $('ph-draft-courier-note');
    if (noteEl) {
      noteEl.textContent = assignedCouriersForBranch.length > 0
        ? `المندوبون: ${assignedCouriersForBranch.map((c) => `${c.name} (${c.courier_code})`).join(' · ')} · الأصناف: ${draftOrderItems.length}`
        : `إجمالي الأصناف في الطلب: ${draftOrderItems.length} — راجع الكميات أو حدد الصيدلية المطلوب منها`;
    }

    $('ph-draft-list').innerHTML = draftOrderItems.map((it) => `
      <div class="item-row" data-draft-code="${it.code}">
        <img src="${it.image || placeholderImg(it.code)}" alt="${it.name}"
          data-zoom-src="${it.image || placeholderImg(it.code)}" data-zoom-title="${it.name}" data-zoom-meta="CODE: ${it.code}" />
        <div class="item-row-info">
          ${formatItemTitleHtml(it.code, it.name)}
          <div class="muted mono">#${it.code}</div>
        </div>
        <input type="text" class="source-branch-mini draft-source-input mono" value="${it.sourceBranch || ''}" placeholder="من صيدلية #" title="رقم الصيدلية المطلوب منها" />
        <div class="qty-box">
          <button type="button" class="draft-dec">-</button>
          <span class="mono qty-val">${it.qty}</span>
          <button type="button" class="draft-inc">+</button>
        </div>
        <button type="button" class="btn-danger-outline draft-del">حذف</button>
      </div>
    `).join('');
  }

  function addToDraftOrder(item, qty, sourceBtn) {
    if (!activeBranch) return showToast('اختر رقم الصيدلية أولاً من الأعلى');
    const addQty = Math.max(1, Number(qty) || 1);
    const srcB = normBranch(item.sourceBranch || '');
    const existing = draftOrderItems.find((x) => x.code === item.code);
    if (existing) {
      existing.qty += addQty;
      if (srcB) existing.sourceBranch = srcB;
      if (item.image && !item.image.includes('placehold.co')) existing.image = item.image;
    } else {
      draftOrderItems.push({
        code: item.code,
        name: item.name,
        image: item.image || placeholderImg(item.code),
        qty: addQty,
        sourceBranch: srcB
      });
    }
    saveDraftOrderForBranch();
    renderDraftOrder();

    if (sourceBtn) {
      const orig = sourceBtn.dataset.origText || sourceBtn.textContent;
      sourceBtn.dataset.origText = orig;
      sourceBtn.classList.add('added-feedback');
      sourceBtn.textContent = '✓ تمت الإضافة';
      clearTimeout(sourceBtn._fbTimer);
      sourceBtn._fbTimer = setTimeout(() => {
        sourceBtn.classList.remove('added-feedback');
        sourceBtn.textContent = orig;
      }, 1200);
    }
    const mergedItem = draftOrderItems.find((x) => x.code === item.code);
    showToast(`في الطلب الآن: ${item.name} (الكمية: ${mergedItem.qty})`);
  }

  $('ph-draft-list').addEventListener('input', (e) => {
    const inp = e.target.closest('.draft-source-input');
    if (!inp) return;
    const row = inp.closest('[data-draft-code]');
    if (!row) return;
    const it = draftOrderItems.find((x) => x.code === row.dataset.draftCode);
    if (it) {
      it.sourceBranch = normBranch(inp.value);
      saveDraftOrderForBranch();
    }
  });

  $('ph-draft-list').addEventListener('click', (e) => {
    const zoomEl = e.target.closest('[data-zoom-src]');
    if (zoomEl) return openZoomModal(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomTitle, zoomEl.dataset.zoomMeta);
    const row = e.target.closest('[data-draft-code]');
    if (!row) return;
    const code = row.dataset.draftCode;
    const idx = draftOrderItems.findIndex((x) => x.code === code);
    if (idx === -1) return;
    if (e.target.closest('.draft-dec')) {
      draftOrderItems[idx].qty = Math.max(1, draftOrderItems[idx].qty - 1);
    } else if (e.target.closest('.draft-inc')) {
      draftOrderItems[idx].qty += 1;
    } else if (e.target.closest('.draft-del')) {
      draftOrderItems.splice(idx, 1);
    } else {
      return;
    }
    saveDraftOrderForBranch();
    renderDraftOrder();
  });

  $('ph-clear-draft-btn').addEventListener('click', () => {
    if (!draftOrderItems.length) return;
    draftOrderItems = [];
    saveDraftOrderForBranch();
    renderDraftOrder();
    showToast('تم مسح المسودة');
  });

  async function sendDraftOrder(mode) {
    if (!activeBranch) return showToast('اختر رقم الصيدلية أولاً');
    if (draftOrderItems.length === 0) return showToast('أضف صنفاً واحداً على الأقل قبل الإرسال');
    const orderSourceBranch = normBranch($('ph-draft-source-branch') ? $('ph-draft-source-branch').value : '');
    if (mode === 'pharmacy' && !orderSourceBranch && draftOrderItems.every((x) => !x.sourceBranch)) {
      return showToast('أدخل رقم الصيدلية المطلوب منها الطلب أولاً');
    }

    const courierBtn = $('ph-send-courier-btn');
    const phBtn = $('ph-send-pharmacies-btn');
    if (courierBtn) courierBtn.disabled = true;
    if (phBtn) phBtn.disabled = true;

    const orderCode = draftOrderCode || await computeNextOrderCode(activeBranch.b);
    const courierCode = assignedCouriersForBranch.length > 0 ? assignedCouriersForBranch[0].courier_code : null;

    for (const item of draftOrderItems) {
      const itemSource = normBranch(item.sourceBranch || orderSourceBranch);
      const targetType = mode === 'pharmacy' ? 'pharmacy' : (itemSource ? 'both' : 'courier');
      await upsertOrMergePendingRequest({
        id: crypto.randomUUID ? crypto.randomUUID() : `req-${Date.now()}-${item.code}`,
        order_code: orderCode,
        dest_branch: activeBranch.b,
        dest_title: activeBranch.t,
        source_branch: itemSource || null,
        target_type: targetType,
        courier_code: courierCode,
        item_code: item.code,
        item_name: item.name,
        item_image: item.image,
        qty_requested: item.qty,
        qty_fulfilled: 0,
        status: 'pending',
        created_at: new Date().toISOString()
      });
    }

    commitOrderSeq(activeBranch.b, orderCode);
    draftOrderItems = [];
    draftOrderCode = await computeNextOrderCode(activeBranch.b);
    if ($('ph-draft-source-branch')) $('ph-draft-source-branch').value = '';
    saveDraftOrderForBranch();
    renderDraftOrder();
    if (courierBtn) courierBtn.disabled = false;
    if (phBtn) phBtn.disabled = false;

    showToast(mode === 'pharmacy'
      ? `تم إرسال الطلب (${orderCode}) للصيدليات المحددة بنجاح`
      : `تم إرسال الطلب (${orderCode}) للمندوب والصيدليات المحددة`);
    loadPharmacyHistory();
    loadPharmacyIncoming();
    refreshKPIs();
  }

  if ($('ph-send-courier-btn')) $('ph-send-courier-btn').addEventListener('click', () => sendDraftOrder('courier'));
  if ($('ph-send-pharmacies-btn')) $('ph-send-pharmacies-btn').addEventListener('click', () => sendDraftOrder('pharmacy'));

  $('med-results-grid').addEventListener('click', async (e) => {
    const zoomEl = e.target.closest('[data-zoom-src]');
    if (zoomEl) return openZoomModal(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomTitle, zoomEl.dataset.zoomMeta);

    const card = e.target.closest('.med-card');
    if (!card) return;
    const qtyEl = card.querySelector('.qty-val');
    let qty = Number(qtyEl.textContent) || 1;
    if (e.target.closest('.qty-dec')) { qtyEl.textContent = Math.max(1, qty - 1); return; }
    if (e.target.closest('.qty-inc')) { qtyEl.textContent = qty + 1; return; }

    const addBtn = e.target.closest('.add-req-btn');
    if (addBtn) {
      const srcInput = card.querySelector('.card-source-branch');
      addToDraftOrder({
        code: card.dataset.code,
        name: card.querySelector('h4').textContent,
        image: card.querySelector('.med-thumb').src,
        sourceBranch: srcInput ? srcInput.value : ''
      }, qty, addBtn);
      qtyEl.textContent = '1';
      if (srcInput) srcInput.value = '';
    }
  });

  async function upsertOrMergePendingRequest(payload) {
    const local = JSON.parse(localStorage.getItem(LS_LOCAL_REQS) || '[]');
    const localExisting = local.find((r) =>
      String(r.dest_branch) === String(payload.dest_branch) &&
      String(r.item_code) === String(payload.item_code) &&
      r.status === 'pending'
    );
    if (localExisting) {
      localExisting.qty_requested = (Number(localExisting.qty_requested) || 0) + payload.qty_requested;
      localExisting.order_code = payload.order_code || localExisting.order_code;
      localExisting.courier_code = payload.courier_code || localExisting.courier_code;
      localExisting.created_at = payload.created_at;
    } else {
      local.unshift(payload);
    }
    localStorage.setItem(LS_LOCAL_REQS, JSON.stringify(local));

    if (sb) {
      try {
        const { data: existingRows } = await sb
          .from('transfer_requests')
          .select('id, qty_requested')
          .eq('dest_branch', payload.dest_branch)
          .eq('item_code', payload.item_code)
          .eq('status', 'pending')
          .limit(1);

        if (existingRows && existingRows.length > 0) {
          const newQty = (Number(existingRows[0].qty_requested) || 0) + payload.qty_requested;
          await sb.from('transfer_requests').update({
            qty_requested: newQty,
            order_code: payload.order_code,
            courier_code: payload.courier_code
          }).eq('id', existingRows[0].id);
        } else {
          const { id, ...rest } = payload;
          await sb.from('transfer_requests').insert([rest]);
        }
      } catch (e) { console.warn(e); }
    }
  }

  function getCourierDisplayName(courierCode) {
    if (!courierCode) return 'غير محدد';
    const cStr = String(courierCode).trim();
    try {
      const dir = JSON.parse(localStorage.getItem(LS_COURIERS_DIR) || '{}');
      const found = dir[cStr] || Object.values(dir).find((c) => String(c.courier_code) === cStr);
      if (found && found.name) return `${found.name} (ID: ${cStr})`;
    } catch (_) {}
    const inBranch = assignedCouriersForBranch.find((c) => String(c.courier_code) === cStr);
    if (inBranch && inBranch.name) return `${inBranch.name} (ID: ${cStr})`;
    return `مندوب #${cStr}`;
  }

  async function loadPharmacyIncoming() {
    const list = $('ph-incoming-list');
    const badge = $('ph-incoming-badge');
    if (!list || !activeBranch) return;
    await fetch30DayData();
    const myB = normBranch(activeBranch.b);
    const rows = allRequests30d.filter((r) => normBranch(r.source_branch) === myB && r.status !== 'fulfilled' && r.status !== 'not_found' && r.status !== 'prepared');
    if (badge) {
      badge.textContent = rows.length;
      badge.classList.toggle('hidden', rows.length === 0);
    }
    if (rows.length === 0) {
      list.innerHTML = `<div class="empty-state">${t('no_incoming')}</div>`;
      return;
    }

    // Group by requesting pharmacy (dest_branch) with wide header box
    const byDest = new Map();
    rows.forEach((r) => {
      const db = normBranch(r.dest_branch) || '-';
      if (!byDest.has(db)) byDest.set(db, []);
      byDest.get(db).push(r);
    });

    list.innerHTML = Array.from(byDest.entries()).map(([db, dRows]) => {
      const dInfo = getBranchInfo(db);
      const rowsHtml = dRows.map((r) => {
        const isPrep = r.status === 'prepared';
        const prepVal = (Number(r.qty_fulfilled) > 0) ? Number(r.qty_fulfilled) : (Number(r.qty_requested) || 1);
        const timeStr = r.created_at ? new Date(r.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
        return `
          <div class="item-row" data-inc-id="${r.id}" style="${isPrep ? 'border-inline-start:4px solid var(--emerald);background:rgba(21,128,61,0.05);' : ''}">
            <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
              data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
            <div class="item-row-info">
              ${formatItemTitleHtml(r.item_code, r.item_name)}
              <div class="history-meta-grid" style="margin-top:6px;">
                <span class="history-meta-pill mono">${t('code_lbl')}: <b>#${r.item_code}</b></span>
                <span class="history-meta-pill mono">${t('requested_lbl')}: <b>${r.qty_requested}</b></span>
                ${isPrep ? `<span class="qty-box-done mono">${t('fulfilled_lbl')}: ${prepVal}</span>` : ''}
                ${r.order_code ? `<span class="history-meta-pill mono">${t('order_num')}: <b>${r.order_code}</b></span>` : ''}
                ${timeStr ? `<span class="history-meta-pill">🕒 <b>${timeStr}</b></span>` : ''}
              </div>
            </div>
            <div class="prep-otp-group" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <label class="qty-pill" title="${currentLang === 'en' ? 'Prepared quantity' : 'عدد العبوات التي تم تجهيزها'}">
                <span>${currentLang === 'en' ? 'Qty:' : 'المحضّر:'}</span>
                <input type="number" class="inline-take-input prep-qty-input mono" min="0" value="${prepVal}" />
              </label>
              <input type="text" class="source-branch-mini prep-otp-input mono" value="${r.source_otp || ''}" placeholder="OTP" title="OTP" />
              ${isPrep
                ? `<button type="button" class="btn-outline btn-prepared-active save-prep-otp-btn" data-req-id="${r.id}">${t('mark_prepared_otp')}</button>`
                : `<button type="button" class="btn-primary mark-prepared-btn" data-req-id="${r.id}">${t('mark_prepared')}</button>`}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="cr-pharmacy-order-group">
          <div class="cr-pharmacy-order-banner">
            <div class="cr-banner-title">
              <span class="cr-banner-branch-num mono">${t('ph_badge', { b: db })}</span>
              <strong style="font-size:1rem;">${dInfo.t}</strong>
            </div>
            <div class="cr-banner-meta">
              <span class="cr-order-pill mono">${dRows.length} ${t('item_unit')}</span>
            </div>
          </div>
          ${rowsHtml}
        </div>
      `;
    }).join('');
  }

  function wireRefreshWithFeedback(btnId, fn) {
    const btn = $(btnId);
    if (!btn) return;
    btn.addEventListener('click', async () => {
      btn.classList.add('btn-spin-active');
      try {
        await fn();
        showToast(currentLang === 'en' ? 'Updated ✓' : 'تم التحديث ✓');
      } finally {
        setTimeout(() => btn.classList.remove('btn-spin-active'), 350);
      }
    });
  }

  wireRefreshWithFeedback('refresh-ph-incoming', async () => { await fetch30DayData(true); await loadPharmacyIncoming(); });
  if ($('ph-incoming-list')) {
    $('ph-incoming-list').addEventListener('click', async (e) => {
      const zoomEl = e.target.closest('[data-zoom-src]');
      if (zoomEl) return openZoomModal(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomTitle, zoomEl.dataset.zoomMeta);
      const btn = e.target.closest('.mark-prepared-btn, .save-prep-otp-btn');
      if (!btn) return;
      const reqId = btn.dataset.reqId;
      const rowEl = btn.closest('[data-inc-id]');
      const otpInp = rowEl ? rowEl.querySelector('.prep-otp-input') : null;
      const qtyInp = rowEl ? rowEl.querySelector('.prep-qty-input') : null;
      const sourceOtp = otpInp ? otpInp.value.trim() : '';
      const curRow = allRequests30d.find((r) => r.id === reqId);
      const prepQty = qtyInp ? Math.max(0, Number(qtyInp.value) || 0) : (Number(curRow?.qty_requested) || 1);

      const local = JSON.parse(localStorage.getItem(LS_LOCAL_REQS) || '[]');
      const idx = local.findIndex((r) => r.id === reqId);
      if (idx !== -1) {
        local[idx].status = 'prepared';
        local[idx].qty_fulfilled = prepQty;
        if (sourceOtp) local[idx].source_otp = sourceOtp;
        localStorage.setItem(LS_LOCAL_REQS, JSON.stringify(local));
      }
      if (sb) {
        try {
          const patch = { status: 'prepared', qty_fulfilled: prepQty };
          if (sourceOtp) patch.source_otp = sourceOtp;
          await sb.from('transfer_requests').update(patch).eq('id', reqId);
        } catch (_) {}
      }
      showToast(currentLang === 'en'
        ? `Prepared ${prepQty}${sourceOtp ? ` · OTP: ${sourceOtp}` : ''}`
        : (sourceOtp ? `تم تأكيد التجهيز (${prepQty} عبوة) وحفظ OTP (${sourceOtp})` : `تم تأكيد تجهيز (${prepQty} عبوة) للصيدلية الطالبة`));
      loadPharmacyIncoming();
    });
  }

  let phHistoryShowAllOrders = false;
  const phDeckIndexMap = new Map();
  let phHistoryViewMode = 'deck'; // 'deck' (default) | 'list'

  async function loadPharmacyHistory() {
    const list = $('ph-history-list');
    const quickWrap = $('ph-history-quick-orders');
    if (!activeBranch) {
      if (quickWrap) quickWrap.classList.add('hidden');
      list.innerHTML = '<div class="empty-state">اختر الصيدلية لعرض سجل آخر 30 يوماً.</div>';
      return;
    }
    await fetch30DayData();
    const myB = normBranch(activeBranch.b);
    const rows = allRequests30d
      .filter((r) => normBranch(r.dest_branch) === myB)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    const branchCases = allCases30d
      .filter((c) => normBranch(c.dest_branch) === myB)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    if (rows.length === 0 && branchCases.length === 0) {
      if (quickWrap) quickWrap.classList.add('hidden');
      list.innerHTML = `<div class="empty-state">${t('no_history')}</div>`;
      return;
    }

    // Build Latest 10 Orders Quick Boxes
    if (quickWrap) {
      const orderGroups = new Map();
      rows.forEach((r) => {
        const oKey = r.order_code || `BATCH-${(r.created_at || '').slice(0, 16)}`;
        if (!orderGroups.has(oKey)) orderGroups.set(oKey, []);
        orderGroups.get(oKey).push(r);
      });
      const allOrderEntries = Array.from(orderGroups.entries());
      const latest10 = phHistoryShowAllOrders ? allOrderEntries : allOrderEntries.slice(0, 10);
      let courierOrdCnt = 0;
      let pharmacyOrdCnt = 0;
      const boxesHtml = latest10.map(([oKey, oRows]) => {
        const allFulfilled = oRows.every((x) =>
          x.status === 'fulfilled' || (x.status === 'prepared' && (Number(x.qty_fulfilled) || 0) >= (Number(x.qty_requested) || 1))
        );
        const hasNotFound = oRows.some((x) => x.status === 'not_found');
        const boxCls = allFulfilled ? 'status-fulfilled' : (hasNotFound ? 'status-not-found' : 'status-pending');
        const boxStatusTxt = allFulfilled
          ? 'مكتمل ✓'
          : (hasNotFound ? 'لم يجد / ناقص ✕' : 'قيد التنفيذ ⏳');
        const firstDate = oRows[0]?.created_at ? new Date(oRows[0].created_at) : null;
        const timeStr = firstDate ? firstDate.toLocaleDateString(fmtLocale(), { month: 'short', day: 'numeric' }) + ' · ' + firstDate.toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
        const displayCode = oRows[0]?.order_code || oKey.replace('BATCH-', '');

        const hasPh = oRows.some((x) => x.target_type === 'pharmacy' || x.target_type === 'both' || x.source_branch);
        const hasCr = oRows.some((x) => x.target_type !== 'pharmacy');
        if (hasPh && !hasCr) pharmacyOrdCnt++;
        else if (hasCr && !hasPh) courierOrdCnt++;
        else { pharmacyOrdCnt++; courierOrdCnt++; }

        const typeCls = (hasPh && !hasCr) ? 'route-pill-pharmacy' : ((hasPh && hasCr) ? 'route-pill-both' : 'route-pill-courier');
        const srcBranches = [...new Set(oRows.map((x) => normBranch(x.source_branch)).filter(Boolean))];
        const typeTxt = (hasPh && !hasCr)
          ? (currentLang === 'en' ? `🏪 Pharmacy #${srcBranches.join(',') || '-'}` : `🏪 صيدلية #${srcBranches.join(',') || '-'}`)
          : ((hasPh && hasCr)
            ? (currentLang === 'en' ? `🚚+🏪 Courier & #${srcBranches.join(',')}` : `🚚+🏪 مندوب وصيدلية #${srcBranches.join(',')}`)
            : (currentLang === 'en' ? '🚚 Courier' : '🚚 طلب مندوب'));

        return `
          <button type="button" class="quick-order-box ${boxCls}" data-jump-order="${oKey}">
            <span class="quick-order-code mono">${displayCode}</span>
            <span class="quick-order-type-tag ${typeCls}">${typeTxt}</span>
            <span class="quick-order-meta">${oRows.length} ${t('item_unit')} · ${timeStr}</span>
            <span class="quick-order-status">${boxStatusTxt}</span>
          </button>
        `;
      }).join('');
      const toggleOrdersBtnHtml = allOrderEntries.length > 10 ? `
        <button type="button" class="btn-outline" id="toggle-all-history-orders-btn" style="padding:4px 10px;font-size:0.76rem;">
          ${phHistoryShowAllOrders
            ? (currentLang === 'en' ? 'Show Latest 10 Only' : 'إظهار أحدث 10 فقط')
            : (currentLang === 'en' ? `Show All (${allOrderEntries.length} Orders · 30d)` : `عرض كل الطلبات (${allOrderEntries.length} · 30 يوم)`)}
        </button>
      ` : '';
      quickWrap.innerHTML = `
        <div class="quick-orders-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${phHistoryShowAllOrders
              ? (currentLang === 'en' ? `All Orders (${allOrderEntries.length} · 30 Days)` : `كل طلبات آخر 30 يوماً (${allOrderEntries.length})`)
              : t('quick_orders_title', { n: latest10.length })}</strong>
            <span class="quick-order-type-tag route-pill-courier">${currentLang === 'en' ? `🚚 Courier (${courierOrdCnt})` : `🚚 طلبات المندوب (${courierOrdCnt})`}</span>
            <span class="quick-order-type-tag route-pill-pharmacy">${currentLang === 'en' ? `🏪 Pharmacies (${pharmacyOrdCnt})` : `🏪 طلبات الصيدليات (${pharmacyOrdCnt})`}</span>
            ${toggleOrdersBtnHtml}
          </div>
          <div class="quick-orders-legend">
            <span><i class="legend-dot green"></i> ${t('legend_fulfilled')}</span>
            <span><i class="legend-dot amber"></i> ${t('legend_pending')}</span>
            <span><i class="legend-dot red"></i> ${t('legend_not_found')}</span>
          </div>
        </div>
        <div class="quick-orders-strip">${boxesHtml}</div>
      `;
      quickWrap.classList.remove('hidden');
    }

    const groups = new Map();
    const todayKey = new Date().toISOString().slice(0, 10);
    const yestKey = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

    rows.forEach((r) => {
      const dayKey = (r.created_at || '').slice(0, 10) || 'غير محدد';
      if (!groups.has(dayKey)) groups.set(dayKey, []);
      groups.get(dayKey).push(r);
    });

    list.innerHTML = Array.from(groups.entries()).map(([dayKey, dayRows]) => {
      const isToday = dayKey === todayKey;
      const dayLabel = isToday
        ? `${t('today')} (${dayKey})`
        : (dayKey === yestKey ? `${t('yesterday')} (${dayKey})` : new Date(dayKey).toLocaleDateString(fmtLocale(), { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }));

      const buildPhItemMeta = (r) => {
        const oKey = r.order_code || `BATCH-${(r.created_at || '').slice(0, 16)}`;
        const reqQty = Number(r.qty_requested) || 1;
        const fulQty = Number(r.qty_fulfilled) || 0;
        const remQty = Math.max(0, reqQty - fulQty);
        const isPrepFull = r.status === 'prepared' && fulQty >= reqQty;
        const statusKey = (r.status === 'fulfilled' || isPrepFull)
          ? 'fulfilled'
          : (r.status === 'not_found'
            ? 'not-found'
            : (r.status === 'prepared' ? 'prepared' : (r.status === 'partial' ? 'partial' : 'pending')));
        const badgeCls = `badge-${statusKey}`;
        let statusTxt = t('status_pending');
        if (r.status === 'fulfilled') statusTxt = t('status_fulfilled');
        else if (r.status === 'not_found') {
          statusTxt = fulQty > 0
            ? (currentLang === 'en' ? `Prepared ${fulQty}, missing ${remQty} not found (${t('status_closed')})` : `تم تحضير ${fulQty} وناقص ${remQty} لم يجده المندوب (مغلق)`)
            : `${t('status_not_found')} (${t('status_closed')})`;
        } else if (r.status === 'prepared') {
          statusTxt = currentLang === 'en'
            ? `Prepared by #${r.source_branch || '-'}${r.source_otp ? ` · OTP: ${r.source_otp}` : ''}${isPrepFull ? ' ✓' : ''}`
            : `تم التجهيز من صيدلية #${r.source_branch || '-'}${r.source_otp ? ` · OTP: ${r.source_otp}` : ''}${isPrepFull ? ' ✓' : ''}`;
        } else if (r.status === 'partial') {
          statusTxt = currentLang === 'en' ? `Partial (${fulQty}/${reqQty})` : `جزئي (${fulQty}/${reqQty})`;
        }

        const courierText = r.courier_code
          ? getCourierDisplayName(r.courier_code)
          : (assignedCouriersForBranch.length > 0 ? assignedCouriersForBranch.map((c) => `${c.name || (currentLang === 'en' ? 'Courier' : 'مندوب')} (ID: ${c.courier_code})`).join(' · ') : (currentLang === 'en' ? 'Courier' : 'المندوب'));
        let routeLabel = currentLang === 'en' ? `🚚 Sent to: ${courierText}` : `🚚 مرسل إلى: ${courierText}`;
        let routePillCls = 'route-pill-courier';
        if (r.target_type === 'pharmacy') {
          routeLabel = currentLang === 'en' ? `🏪 Requested from: Pharmacy #${r.source_branch || '-'}` : `🏪 مطلوب من: صيدلية #${r.source_branch || '-'}`;
          routePillCls = 'route-pill-pharmacy';
        } else if (r.target_type === 'both' || r.source_branch) {
          routeLabel = currentLang === 'en' ? `🚚+🏪 Sent to: ${courierText} + Pharmacy #${r.source_branch}` : `🚚+🏪 مرسل إلى: ${courierText} + صيدلية #${r.source_branch}`;
          routePillCls = 'route-pill-both';
        }
        const timeStr = r.created_at ? new Date(r.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '-';
        const itemDay = (r.created_at || '').slice(0, 10);
        const itemCases = branchCases.filter((c) => {
          if (r.case_id && c.id === r.case_id) return true;
          const hasCode = (c.items_summary || []).some((it) => String(it.code) === String(r.item_code));
          return hasCode && (!itemDay || (c.created_at || '').slice(0, 10) >= itemDay);
        });
        const deliveryStripHtml = itemCases.length > 0 ? `
          <div class="history-delivery-strip">
            <strong style="width:100%;color:var(--emerald);font-size:0.78rem;">📦 ${currentLang === 'en' ? `Delivery Cases (${itemCases.length}):` : `تفاصيل التسليم والأكياس (${itemCases.length} كيس):`}</strong>
            ${itemCases.map((c) => {
              const srcB = normBranch(c.source_branch) || '-';
              const matchIt = (c.items_summary || []).find((it) => String(it.code) === String(r.item_code));
              const qtyInBag = matchIt ? matchIt.qty : '';
              const srcOtpAttr = c.source_otp ? `data-copy-otp="${c.source_otp}" title="${currentLang === 'en' ? 'Click to copy OTP' : 'اضغط لنسخ الـ OTP'}"` : '';
              const destOtpAttr = c.dest_otp ? `data-copy-otp="${c.dest_otp}" title="${currentLang === 'en' ? 'Click to copy OTP' : 'اضغط لنسخ الـ OTP'}"` : '';
              return `
                <span class="otp-box-src mono" ${srcOtpAttr}>${currentLang === 'en' ? `From #${srcB}` : `من صيدلية #${srcB}`}${qtyInBag ? ` (×${qtyInBag})` : ''} · Src OTP: ${c.source_otp || '-'} ${c.source_otp ? '📋' : ''}</span>
                <span class="otp-box-dest mono" ${destOtpAttr}>${currentLang === 'en' ? `Dest OTP: ${c.dest_otp || '-'}` : `OTP الاستلام: ${c.dest_otp || '-'}`} ${c.dest_otp ? '📋' : ''}</span>
              `;
            }).join('')}
          </div>
        ` : '';
        return { oKey, statusKey, badgeCls, statusTxt, routeLabel, routePillCls, timeStr, deliveryStripHtml };
      };

      const deckId = `ph-deck-${dayKey}`;
      let bodyHtml = '';
      if (phHistoryViewMode === 'deck') {
        const curIdx = Math.min(dayRows.length - 1, Math.max(0, phDeckIndexMap.get(deckId) || 0));
        phDeckIndexMap.set(deckId, curIdx);
        const r = dayRows[curIdx];
        const m = buildPhItemMeta(r);
        bodyHtml = `
          <div class="inline-swipe-deck" data-ph-deck-id="${deckId}" data-order-key="${m.oKey}" data-item-card-id="${r.id}">
            <div class="inline-deck-topbar">
              <strong class="mono">${curIdx + 1} / ${dayRows.length}</strong>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="badge ${m.badgeCls}" ${r.status === 'prepared' && r.source_otp ? `data-copy-otp="${r.source_otp}"` : ''}>${m.statusTxt}${r.status === 'prepared' && r.source_otp ? ' 📋' : ''}</span>
                <button type="button" class="btn-danger-outline del-req-btn" data-del-req="${r.id}">${t('delete')}</button>
              </div>
            </div>
            <div class="inline-deck-stage" data-ph-deck-stage="${deckId}">
              ${dayRows.length > 1 ? `<button type="button" class="swipe-nav-btn prev" data-ph-deck-nav="${deckId}" data-dir="-1">‹</button>` : ''}
              <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
                data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
              ${dayRows.length > 1 ? `<button type="button" class="swipe-nav-btn next" data-ph-deck-nav="${deckId}" data-dir="1">›</button>` : ''}
            </div>
            <div class="inline-deck-info">
              ${formatItemTitleHtml(r.item_code, r.item_name)}
              ${buildQtyBoxesAndProgressHtml(r)}
              ${m.deliveryStripHtml}
              <div class="history-meta-grid">
                ${r.order_code ? `<span class="history-meta-pill mono">${t('order_num')}: <b>${r.order_code}</b></span>` : ''}
                <span class="history-meta-pill mono">${t('code_lbl')}: <b>#${r.item_code}</b></span>
                <span class="history-meta-pill">🕒 <b>${m.timeStr}</b></span>
                <span class="history-meta-pill ${m.routePillCls}" dir="auto">${m.routeLabel}</span>
              </div>
            </div>
            ${dayRows.length > 1 ? `
              <div class="swipe-thumbs-strip">
                ${dayRows.map((it, idx) => `
                  <button type="button" class="swipe-thumb-card ${idx === curIdx ? 'active' : ''}" data-ph-deck-jump="${deckId}" data-idx="${idx}">
                    <img src="${it.item_image || formatImgUrl(it.item_code)}" alt="${it.item_name}" />
                    <span class="swipe-thumb-qty mono">Qty: ${it.qty_requested || 1}</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `;
      } else {
        bodyHtml = dayRows.map((r) => {
          const m = buildPhItemMeta(r);
          return `
            <div class="history-card status-${m.statusKey}" data-order-key="${m.oKey}" data-item-card-id="${r.id}">
              <div class="history-card-top">
                <div class="history-card-main">
                  <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
                    data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
                  <div class="item-row-info">
                    ${formatItemTitleHtml(r.item_code, r.item_name)}
                    ${buildQtyBoxesAndProgressHtml(r)}
                  </div>
                </div>
                <div class="history-card-actions">
                  <span class="badge ${m.badgeCls}" ${r.status === 'prepared' && r.source_otp ? `data-copy-otp="${r.source_otp}" title="${currentLang === 'en' ? 'Click to copy OTP' : 'اضغط لنسخ الـ OTP'}"` : ''}>${m.statusTxt}${r.status === 'prepared' && r.source_otp ? ' 📋' : ''}</span>
                  <button type="button" class="btn-danger-outline del-req-btn" data-del-req="${r.id}" title="${t('delete')}">${t('delete')}</button>
                </div>
              </div>
              ${m.deliveryStripHtml}
              <div class="history-meta-grid">
                ${r.order_code ? `<span class="history-meta-pill mono">${t('order_num')}: <b>${r.order_code}</b></span>` : ''}
                <span class="history-meta-pill mono">${t('code_lbl')}: <b>#${r.item_code}</b></span>
                <span class="history-meta-pill">🕒 <b>${m.timeStr}</b></span>
                <span class="history-meta-pill ${m.routePillCls}" dir="auto">${m.routeLabel}</span>
              </div>
            </div>
          `;
        }).join('');
      }

      return `
        <div class="history-day-group" data-day-key="${dayKey}">
          <div class="history-day-header ${isToday ? 'is-today' : ''}">
            <span>${dayLabel}</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="mono muted">${dayRows.length} ${t('item_unit')}</span>
              <button type="button" class="btn-danger-outline del-day-btn" data-del-day="${dayKey}" data-del-branch="${activeBranch.b}">${t('delete_day')}</button>
            </div>
          </div>
          ${bodyHtml}
        </div>
      `;
    }).join('');

    const uniqueSrcBranches = new Set(branchCases.map((c) => normBranch(c.source_branch)).filter(Boolean));
    const premiumReportHtml = branchCases.length > 0 ? `
      <details class="ph-premium-report-card">
        <summary class="ph-premium-report-head" style="cursor:pointer;list-style:none;">
          <div>
            <strong style="font-size:1rem;">📦 ${currentLang === 'en' ? 'Incoming Delivery & Cases Report' : 'تقرير الأكياس والتسليمات القادمة للصيدلية'}</strong>
            <div class="muted" style="font-size:0.8rem;">${currentLang === 'en' ? 'Click to view all cases, source branches & receiving OTPs' : 'اضغط لعرض تفاصيل الأكياس، الصيدليات المحوّلة، ورموز الـ OTP للاستلام'}</div>
          </div>
          <div class="ph-premium-stats-row">
            <span class="ph-premium-stat-pill mono" style="color:var(--emerald);">${currentLang === 'en' ? `${branchCases.length} Cases` : `${branchCases.length} كيس`}</span>
            <span class="ph-premium-stat-pill mono" style="color:#2563EB;">${currentLang === 'en' ? `From ${uniqueSrcBranches.size} Pharmacies` : `من ${uniqueSrcBranches.size} صيدلية`}</span>
            <span class="ph-premium-stat-pill">${currentLang === 'en' ? 'Details ▾' : 'عرض التفاصيل ▾'}</span>
          </div>
        </summary>
        <div class="ph-report-cases-grid" style="margin-top:10px;">
          ${branchCases.map((c) => {
            const srcB = normBranch(c.source_branch) || '-';
            const srcInfo = getBranchInfo(srcB);
            const cTime = c.created_at ? new Date(c.created_at).toLocaleDateString(fmtLocale(), { month: 'short', day: 'numeric' }) + ' · ' + new Date(c.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
            return `
              <div class="ph-report-case-mini">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong style="font-size:0.86rem;">${currentLang === 'en' ? `From #${srcB}` : `من صيدلية #${srcB}`} (${srcInfo.t})</strong>
                  <span class="muted mono" style="font-size:0.72rem;">${cTime}</span>
                </div>
                <div class="case-otp-boxes-row" style="margin:2px 0;">
                  <span class="otp-box-dest mono" ${c.dest_otp ? `data-copy-otp="${c.dest_otp}" title="${currentLang === 'en' ? 'Click to copy OTP' : 'اضغط لنسخ الـ OTP'}"` : ''}>${currentLang === 'en' ? `Dest OTP: ${c.dest_otp || '-'}` : `OTP الاستلام: ${c.dest_otp || '-'}`} ${c.dest_otp ? '📋' : ''}</span>
                  <span class="otp-box-src mono" ${c.source_otp ? `data-copy-otp="${c.source_otp}" title="${currentLang === 'en' ? 'Click to copy OTP' : 'اضغط لنسخ الـ OTP'}"` : ''}>${currentLang === 'en' ? `Src OTP: ${c.source_otp || '-'}` : `OTP المصدر: ${c.source_otp || '-'}`} ${c.source_otp ? '📋' : ''}</span>
                </div>
                <div class="muted" style="font-size:0.76rem;">${(c.items_summary || []).map((x) => `${escHtml(x.name)} (×${Number(x.qty) || 1})`).join(' · ')}</div>
                ${c.order_url ? `<a href="${safeUrl(c.order_url)}" target="_blank" rel="noopener" class="btn-outline" style="padding:4px 8px;font-size:0.75rem;align-self:flex-start;">${t('order_link')}</a>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </details>
    ` : '';

    const visualStrip = buildVisualItemsStripHtml(phHistoryShowAllOrders ? rows : rows.slice(0, 24), {
      showBranchTag: false,
      title: currentLang === 'en' ? 'Quick Item Status Overview (Click to jump)' : 'ملخص سريع لحالة الأصناف (اضغط للانتقال للصنف)'
    });
    const myPreparedRows = allRequests30d
      .filter((r) => normBranch(r.source_branch) === myB && (r.status === 'prepared' || r.status === 'fulfilled'))
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    const myPreparedHtml = myPreparedRows.length > 0 ? `
      <details class="ph-premium-report-card" style="margin-top:10px;border-color:rgba(37,99,235,0.32);background:linear-gradient(135deg,rgba(37,99,235,0.08),rgba(21,128,61,0.04));">
        <summary class="ph-premium-report-head" style="cursor:pointer;list-style:none;">
          <div>
            <strong style="font-size:0.96rem;">🔒 ${currentLang === 'en' ? 'Prepared & Locked Requests (Sent to Other Pharmacies)' : 'طلبات قمت بتجهيزها وإغلاقها لصيدليات أخرى'}</strong>
            <div class="muted" style="font-size:0.78rem;">${currentLang === 'en' ? 'Click to view prepared items, quantities & OTPs' : 'اضغط لعرض الأصناف المحضّرة والكميات ورموز الـ OTP'}</div>
          </div>
          <div class="ph-premium-stats-row">
            <span class="ph-premium-stat-pill mono" style="color:var(--emerald);">${myPreparedRows.length} ${t('item_unit')}</span>
            <span class="ph-premium-stat-pill">${currentLang === 'en' ? 'Details ▾' : 'عرض التفاصيل ▾'}</span>
          </div>
        </summary>
        <div class="courier-items-list" style="margin-top:10px;">
          ${myPreparedRows.map((r) => {
            const pTime = r.created_at ? new Date(r.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
            return `
              <div class="item-row" style="border-inline-start:4px solid var(--emerald);">
                <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
                  data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
                <div class="item-row-info">
                  ${formatItemTitleHtml(r.item_code, r.item_name)}
                  <div class="history-meta-grid" style="margin-top:6px;">
                    <span class="history-meta-pill mono">${t('to_ph', { b: r.dest_branch })}</span>
                    <span class="qty-box-done mono">${t('fulfilled_lbl')}: ${r.qty_fulfilled || r.qty_requested}</span>
                    ${r.source_otp ? `<span class="otp-box-src mono" data-copy-otp="${r.source_otp}">OTP: ${r.source_otp} 📋</span>` : ''}
                    ${r.order_code ? `<span class="history-meta-pill mono">${r.order_code}</span>` : ''}
                    ${pTime ? `<span class="history-meta-pill">🕒 ${pTime}</span>` : ''}
                  </div>
                </div>
                <span class="badge badge-fulfilled">🔒 ${currentLang === 'en' ? 'Locked / Prepared' : 'مغلق · تم التجهيز'}</span>
              </div>
            `;
          }).join('')}
        </div>
      </details>
    ` : '';

    const viewToggleHtml = `
      <div style="display:flex;justify-content:flex-end;margin-bottom:8px;">
        <button type="button" class="btn-outline" id="toggle-ph-view-mode" style="padding:5px 11px;font-size:0.78rem;">
          ${phHistoryViewMode === 'deck'
            ? (currentLang === 'en' ? '☰ List View' : '☰ عرض كقائمة')
            : (currentLang === 'en' ? '🃏 Swipe View' : '🃏 عرض سويب')}
        </button>
      </div>
    `;
    list.innerHTML = visualStrip + premiumReportHtml + myPreparedHtml + viewToggleHtml + list.innerHTML;
  }
  wireRefreshWithFeedback('refresh-ph-history', async () => { await fetch30DayData(true); await loadPharmacyHistory(); });
  if ($('ph-history-quick-orders')) {
    $('ph-history-quick-orders').addEventListener('click', (e) => {
      if (e.target.closest('#toggle-all-history-orders-btn')) {
        phHistoryShowAllOrders = !phHistoryShowAllOrders;
        loadPharmacyHistory();
        return;
      }
      const btn = e.target.closest('[data-jump-order]');
      if (!btn) return;
      const oKey = btn.dataset.jumpOrder;
      const matches = [...document.querySelectorAll(`#ph-history-list [data-order-key="${CSS.escape(oKey)}"]`)];
      if (matches.length === 0) return;
      matches[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      matches.forEach((el) => {
        el.classList.add('flash-highlight');
        setTimeout(() => el.classList.remove('flash-highlight'), 1800);
      });
    });
  }

  async function deleteRequestsByIds(ids) {
    if (!ids || ids.length === 0) return;
    const idSet = new Set(ids);
    const local = JSON.parse(localStorage.getItem(LS_LOCAL_REQS) || '[]').filter((r) => !idSet.has(r.id));
    localStorage.setItem(LS_LOCAL_REQS, JSON.stringify(local));
    if (sb) {
      try { await sb.from('transfer_requests').delete().in('id', ids); } catch (_) {}
    }
    showToast(ids.length > 1 ? `تم حذف ${ids.length} أصناف` : 'تم حذف الصنف');
  }

  $('ph-history-list').addEventListener('click', async (e) => {
    if (e.target.closest('#toggle-ph-view-mode')) {
      phHistoryViewMode = phHistoryViewMode === 'deck' ? 'list' : 'deck';
      loadPharmacyHistory();
      return;
    }
    const phNav = e.target.closest('[data-ph-deck-nav]');
    if (phNav) {
      const did = phNav.dataset.phDeckNav;
      const dir = Number(phNav.dataset.dir) || 1;
      const thumbs = document.querySelectorAll(`[data-ph-deck-jump="${CSS.escape(did)}"]`).length;
      const cur = phDeckIndexMap.get(did) || 0;
      phDeckIndexMap.set(did, (cur + dir + Math.max(1, thumbs)) % Math.max(1, thumbs));
      loadPharmacyHistory();
      return;
    }
    const phJump = e.target.closest('[data-ph-deck-jump]');
    if (phJump) {
      phDeckIndexMap.set(phJump.dataset.phDeckJump, Number(phJump.dataset.idx) || 0);
      loadPharmacyHistory();
      return;
    }
    const delOne = e.target.closest('.del-req-btn');
    if (delOne) {
      if (!confirm('هل تريد حذف هذا الصنف من السجل؟')) return;
      await deleteRequestsByIds([delOne.dataset.delReq]);
      loadPharmacyHistory();
      refreshKPIs();
      return;
    }
    const delDay = e.target.closest('.del-day-btn');
    if (delDay) {
      const dayKey = delDay.dataset.delDay;
      const br = delDay.dataset.delBranch;
      const ids = allRequests30d
        .filter((r) => String(r.dest_branch) === String(br) && (r.created_at || '').slice(0, 10) === dayKey)
        .map((r) => r.id);
    if (ids.length === 0 || !confirm(`هل تريد حذف جميع طلبات يوم ${dayKey} (${ids.length} صنف)؟`)) return;
    await deleteRequestsByIds(ids);
    loadPharmacyHistory();
    refreshKPIs();
  }
});

  let phSwipeStartX = 0;
  $('ph-history-list').addEventListener('touchstart', (e) => {
    phSwipeStartX = e.target.closest('[data-ph-deck-stage]') ? e.changedTouches[0].clientX : 0;
  }, { passive: true });
  $('ph-history-list').addEventListener('touchend', (e) => {
    const stage = e.target.closest('[data-ph-deck-stage]');
    if (!stage || !phSwipeStartX) return;
    const dx = e.changedTouches[0].clientX - phSwipeStartX;
    phSwipeStartX = 0;
    if (Math.abs(dx) < 40) return;
    const did = stage.dataset.phDeckStage;
    const thumbs = document.querySelectorAll(`[data-ph-deck-jump="${CSS.escape(did)}"]`).length;
    if (thumbs <= 1) return;
    const dir = dx > 0 ? -1 : 1;
    const cur = phDeckIndexMap.get(did) || 0;
    phDeckIndexMap.set(did, (cur + dir + thumbs) % thumbs);
    loadPharmacyHistory();
  }, { passive: true });

  // ==================== FAST DUAL-ENGINE BARCODE SCANNER (Hardware BarcodeDetector + ZXing TRY_HARDER) ====================
  let scannerBoostTimer = null;
  let scannerHandled = false;

  function handleScannedRawCode(raw) {
    if (scannerHandled || !raw) return;
    scannerHandled = true;
    const parsed = parseBarcodeGS1(raw);
    const cleanCode = parsed.gtin13 || parsed.gtin14 || parsed.gtin || raw;
    closeScanner();
    $('med-search-input').value = cleanCode;
    if (parsed.exp || parsed.lot) {
      showToast(`تم قراءة الباركود: ${cleanCode}${parsed.exp ? ` · EXP: ${parsed.exp}` : ''}`);
    }
    runMedicineSearch();
  }

  $('open-barcode-btn').addEventListener('click', async () => {
    const modal = $('scanner-modal');
    modal.classList.remove('hidden');
    scannerHandled = false;
    $('scanner-status').textContent = 'جاري تشغيل الكاميرا عالية السرعة...';

    try {
      const hints = new Map();
      hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
      hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [
        ZXing.BarcodeFormat.DATA_MATRIX,
        ZXing.BarcodeFormat.QR_CODE,
        ZXing.BarcodeFormat.EAN_13,
        ZXing.BarcodeFormat.EAN_8,
        ZXing.BarcodeFormat.CODE_128,
        ZXing.BarcodeFormat.CODE_39,
        ZXing.BarcodeFormat.UPC_A,
        ZXing.BarcodeFormat.UPC_E
      ]);
      zxingReader = new ZXing.BrowserMultiFormatReader(hints, 120);

      const constraints = {
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
          focusMode: { ideal: 'continuous' }
        }
      };

      const onZxing = (result) => {
        if (result) handleScannedRawCode(result.getText());
      };

      try {
        await zxingReader.decodeFromConstraints(constraints, 'scanner-video', onZxing);
      } catch (_) {
        await zxingReader.decodeFromVideoDevice(null, 'scanner-video', onZxing);
      }

      // Parallel Hardware BarcodeDetector (360° instant DataMatrix & QR)
      if ('BarcodeDetector' in window) {
        try {
          const supported = await BarcodeDetector.getSupportedFormats();
          const wanted = ['data_matrix', 'qr_code', 'ean_13', 'ean_8', 'code_128', 'code_39', 'upc_a', 'upc_e'];
          const active = wanted.filter((f) => supported.includes(f));
          const detector = new BarcodeDetector(active.length ? { formats: active } : undefined);
          let busy = false;
          scannerBoostTimer = setInterval(async () => {
            if (scannerHandled || busy) return;
            const vid = $('scanner-video');
            if (!vid || vid.readyState < 2 || !vid.videoWidth) return;
            busy = true;
            try {
              const codes = await detector.detect(vid);
              if (codes && codes.length > 0) {
                const match = codes.find((b) => b.format === 'data_matrix' || b.format === 'qr_code') || codes[0];
                if (match && match.rawValue) handleScannedRawCode(match.rawValue);
              }
            } catch (_) {}
            busy = false;
          }, 90);
        } catch (_) {}
      }

      $('scanner-status').textContent = 'وجّه الكاميرا نحو الباركود أو الـ DataMatrix (القراءة 360°)...';
    } catch (e) {
      $('scanner-status').textContent = 'تعذر فتح الكاميرا — تأكد من إعطاء صلاحية الكاميرا.';
    }
  });

  function closeScanner() {
    if (scannerBoostTimer) { clearInterval(scannerBoostTimer); scannerBoostTimer = null; }
    if (zxingReader) { try { zxingReader.reset(); } catch (_) {} zxingReader = null; }
    $('scanner-modal').classList.add('hidden');
  }
  $('close-scanner-btn').addEventListener('click', closeScanner);

  // ==================== ZOOM MODAL ====================
  function openZoomModal(src, title, meta) {
    zoomScale = 1;
    $('zoom-img').src = src;
    $('zoom-img').style.transform = 'scale(1)';
    $('zoom-level').textContent = '100%';
    $('zoom-title').textContent = title || 'صورة الصنف';
    $('zoom-meta').textContent = meta || '';
    $('zoom-modal').classList.remove('hidden');
  }
  $('close-zoom-btn').addEventListener('click', () => $('zoom-modal').classList.add('hidden'));
  $('zoom-in-btn').addEventListener('click', () => {
    zoomScale = Math.min(3, zoomScale + 0.35);
    $('zoom-img').style.transform = `scale(${zoomScale})`;
    $('zoom-level').textContent = `${Math.round(zoomScale * 100)}%`;
  });
  $('zoom-out-btn').addEventListener('click', () => {
    zoomScale = Math.max(0.7, zoomScale - 0.35);
    $('zoom-img').style.transform = `scale(${zoomScale})`;
    $('zoom-level').textContent = `${Math.round(zoomScale * 100)}%`;
  });

  // ==================== COURIER PORTAL ====================
  function loadCourierSession() {
    const raw = localStorage.getItem(LS_COURIER);
    if (!raw) {
      $('courier-login-card').classList.remove('hidden');
      $('courier-dashboard').classList.add('hidden');
      return;
    }
    courierProfile = JSON.parse(raw);
    $('courier-login-card').classList.add('hidden');
    $('courier-dashboard').classList.remove('hidden');
    $('courier-welcome').textContent = `أهلاً، ${courierProfile.name} (${courierProfile.courier_code})`;
    renderCourierDashboard();
  }

  $('courier-login-btn').addEventListener('click', async () => {
    const code = $('courier-code-input').value.trim();
    const name = $('courier-name-input').value.trim();
    if (!code || !name) return showToast('أدخل كود المندوب والاسم');
    let profile = { courier_code: code, name, assigned_branches: ['66'] };
    if (sb) {
      try {
        const { data } = await sb.from('couriers').select('*').eq('courier_code', code).maybeSingle();
        if (data) profile = data;
        else await sb.from('couriers').upsert([profile], { onConflict: 'courier_code' });
      } catch (_) {}
    }
    localStorage.setItem(LS_COURIER, JSON.stringify(profile));
    loadCourierSession();
  });

  if ($('courier-logout-btn')) {
    $('courier-logout-btn').addEventListener('click', () => {
      localStorage.removeItem(LS_COURIER);
      courierProfile = null;
      loadCourierSession();
    });
  }

  async function saveCourierBranches() {
    courierProfile.assigned_branches = [...new Set((courierProfile.assigned_branches || []).map(normBranch).filter(Boolean))];
    localStorage.setItem(LS_COURIER, JSON.stringify(courierProfile));
    saveCourierToDir(courierProfile);
    if (sb) {
      try {
        await sb.from('couriers').upsert([{
          courier_code: courierProfile.courier_code,
          name: courierProfile.name || '',
          assigned_branches: courierProfile.assigned_branches,
          updated_at: new Date().toISOString()
        }], { onConflict: 'courier_code' });
      } catch (_) {}
    }
  }

  const SETTINGS_AVATARS = ['🚚', '🛵', '📦', '⚡', '🏥', '💊', '🩺', '⚕️', '🧬', '🦸‍♂️', '🌟', '🔥'];
  let selectedSettingsAvatar = '🚚';

  function openSettingsModal() {
    const isCourier = $('view-courier')?.classList.contains('active') && courierProfile;
    const isPh = $('view-pharmacy')?.classList.contains('active') && activeBranch;
    if (!isCourier && !isPh) return;

    const brSec = $('settings-courier-branches-section');
    if (isCourier) {
      $('settings-modal-title').textContent = currentLang === 'en' ? 'Courier Settings & Pharmacies' : 'إعدادات المندوب والصيدليات';
      $('settings-name-label').textContent = currentLang === 'en' ? 'Courier Name' : 'اسم المندوب';
      $('settings-name-input').value = courierProfile.name || '';
      selectedSettingsAvatar = courierProfile.avatar || '🚚';
      if (brSec) {
        brSec.classList.remove('hidden');
        renderAssignedChips();
      }
    } else {
      $('settings-modal-title').textContent = currentLang === 'en' ? 'Pharmacy Settings & Avatar' : 'إعدادات الصيدلية والأفاتار';
      $('settings-name-label').textContent = currentLang === 'en' ? 'Display Title (Optional)' : 'اسم العرض (اختياري)';
      $('settings-name-input').value = localStorage.getItem(`mono_tr_ph_name_${activeBranch.b}`) || activeBranch.t || '';
      selectedSettingsAvatar = localStorage.getItem(`mono_tr_ph_avatar_${activeBranch.b}`) || '🏥';
      if (brSec) brSec.classList.add('hidden');
    }

    $('settings-avatar-grid').innerHTML = SETTINGS_AVATARS.map((av) => `
      <button type="button" class="avatar-option-btn ${av === selectedSettingsAvatar ? 'active' : ''}" data-pick-avatar="${av}">${av}</button>
    `).join('');
    $('settings-modal').classList.remove('hidden');
  }

  if ($('open-settings-btn')) $('open-settings-btn').addEventListener('click', openSettingsModal);
  if ($('close-settings-btn')) $('close-settings-btn').addEventListener('click', () => $('settings-modal').classList.add('hidden'));
  if ($('settings-modal')) {
    $('settings-modal').addEventListener('click', (e) => {
      if (e.target === $('settings-modal')) $('settings-modal').classList.add('hidden');
      const avBtn = e.target.closest('[data-pick-avatar]');
      if (avBtn) {
        selectedSettingsAvatar = avBtn.dataset.pickAvatar;
        $('settings-avatar-grid').querySelectorAll('.avatar-option-btn').forEach((b) => b.classList.remove('active'));
        avBtn.classList.add('active');
      }
    });
  }

  if ($('save-settings-btn')) {
    $('save-settings-btn').addEventListener('click', async () => {
      const isCourier = $('view-courier')?.classList.contains('active') && courierProfile;
      const newName = $('settings-name-input').value.trim();

      if (isCourier) {
        courierProfile.name = newName;
        courierProfile.avatar = selectedSettingsAvatar;
        localStorage.setItem(LS_COURIER, JSON.stringify(courierProfile));
        saveCourierToDir(courierProfile);
        if (sb) {
          try {
            await sb.from('couriers').upsert([{
              courier_code: courierProfile.courier_code,
              name: courierProfile.name,
              avatar: courierProfile.avatar,
              assigned_branches: courierProfile.assigned_branches || [],
              updated_at: new Date().toISOString()
            }], { onConflict: 'courier_code' });
          } catch (_) {
            try {
              await sb.from('couriers').upsert([{
                courier_code: courierProfile.courier_code,
                name: courierProfile.name,
                assigned_branches: courierProfile.assigned_branches || [],
                updated_at: new Date().toISOString()
              }], { onConflict: 'courier_code' });
            } catch (_) {}
          }
        }
        $('courier-welcome').textContent = `${selectedSettingsAvatar} ${t('welcome_cr', { c: `${courierProfile.courier_code}${newName ? ` (${newName})` : ''}` })}`;
        updateTopbarSession(t('cr_badge', { c: courierProfile.courier_code }));
        renderCourierDashboard();
      } else if (activeBranch) {
        localStorage.setItem(`mono_tr_ph_avatar_${activeBranch.b}`, selectedSettingsAvatar);
        if (newName) localStorage.setItem(`mono_tr_ph_name_${activeBranch.b}`, newName);
        if (sb) {
          try {
            await sb.from('pharmacy_logins').upsert([{
              branch_number: String(activeBranch.b),
              title: activeBranch.t,
              display_name: newName || activeBranch.t,
              avatar: selectedSettingsAvatar,
              last_login_at: new Date().toISOString()
            }], { onConflict: 'branch_number' });
          } catch (_) {}
        }
        $('ph-selected-title').textContent = `${selectedSettingsAvatar} ${newName || activeBranch.t} — فرع #${activeBranch.b}`;
        updateTopbarSession(t('ph_badge', { b: activeBranch.b }));
      }
      $('settings-modal').classList.add('hidden');
      showToast(currentLang === 'en' ? 'Settings saved ✓' : 'تم حفظ الإعدادات ✓');
    });
  }

  if ($('manage-branches-btn')) {
    $('manage-branches-btn').addEventListener('click', openSettingsModal);
  }
  if ($('close-branches-btn')) {
    $('close-branches-btn').addEventListener('click', () => {
      $('branches-modal').classList.add('hidden');
      renderCourierDashboard();
    });
  }

  bindBranchSearch('courier-add-branch-input', 'courier-branch-dropdown', (bObj) => {
    if (!courierProfile.assigned_branches.includes(bObj.b)) {
      courierProfile.assigned_branches.push(bObj.b);
      renderAssignedChips();
      showToast(`تمت إضافة صيدلية #${bObj.b}`);
      saveCourierBranches();
    } else {
      showToast(`صيدلية #${bObj.b} مضافة بالفعل`);
    }
    $('courier-add-branch-input').value = '';
  });

  $('courier-add-manual-btn').addEventListener('click', () => {
    const val = $('courier-add-branch-input').value.trim();
    if (!val) return showToast('اكتب رقم الصيدلية أولاً');
    const obj = saveCustomBranch(val);
    if (obj && !courierProfile.assigned_branches.includes(obj.b)) {
      courierProfile.assigned_branches.push(obj.b);
      renderAssignedChips();
      showToast(`تمت إضافة صيدلية #${obj.b}`);
      saveCourierBranches();
    } else if (obj) {
      showToast(`صيدلية #${obj.b} مضافة بالفعل`);
    }
    $('courier-branch-dropdown').classList.remove('open');
    $('courier-add-branch-input').value = '';
  });

  function renderAssignedChips() {
    const list = courierProfile?.assigned_branches || [];
    if (list.length === 0) {
      $('courier-assigned-chips').innerHTML = '<span class="muted">لا توجد صيدليات مضافة بعد.</span>';
      return;
    }
    $('courier-assigned-chips').innerHTML = list.map((b) => {
      const info = getBranchInfo(b);
      return `<span class="branch-chip">${info.t} (#${b}) <button type="button" data-del-branch="${b}" title="حذف">×</button></span>`;
    }).join('');
  }

  const removeBranchFromChip = (e) => {
    const btn = e.target.closest('[data-del-branch]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const targetB = btn.dataset.delBranch;
    courierProfile.assigned_branches = courierProfile.assigned_branches.filter((x) => x !== targetB);
    renderAssignedChips();
    showToast(`تم حذف صيدلية #${targetB}`);
    saveCourierBranches();
  };
  $('courier-assigned-chips').addEventListener('click', removeBranchFromChip);

  let courierStatusFilter = 'ALL'; // ALL | NEEDS | CLEAR

  $('courier-branch-filter').addEventListener('change', renderCourierFilteredData);
  wireRefreshWithFeedback('refresh-courier-btn', async () => { await fetch30DayData(true); await renderCourierDashboard(); });

  document.querySelector('.status-legend')?.addEventListener('click', (e) => {
    const needsBadge = e.target.closest('.dot-badge.needs');
    const clearBadge = e.target.closest('.dot-badge.clear');
    if (!needsBadge && !clearBadge) return;
    const next = needsBadge ? 'NEEDS' : 'CLEAR';
    courierStatusFilter = courierStatusFilter === next ? 'ALL' : next;
    document.querySelector('.dot-badge.needs')?.classList.toggle('active', courierStatusFilter === 'NEEDS');
    document.querySelector('.dot-badge.clear')?.classList.toggle('active', courierStatusFilter === 'CLEAR');
    $('courier-branch-filter').value = 'ALL';
    renderCourierDashboard();
    if (courierStatusFilter !== 'ALL') {
      $('courier-branches-grid')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  function openPharmacyDetailModal(b) {
    const info = getBranchInfo(b);
    const pending = allRequests30d.filter((r) => String(r.dest_branch) === String(b) && r.status !== 'fulfilled' && r.status !== 'not_found' && r.target_type !== 'pharmacy');
    const notFound = allRequests30d.filter((r) => String(r.dest_branch) === String(b) && r.status === 'not_found' && r.target_type !== 'pharmacy');
    const cases = allCases30d.filter((c) => String(c.dest_branch) === String(b));
    const mapHref = info.m || `https://www.google.com/maps/search/?api=1&query=${info.lat},${info.lng}`;
    $('ph-detail-title').textContent = `${info.t} — فرع #${b}`;
    $('ph-detail-body').innerHTML = `
      <div class="history-meta-grid" style="border-top:none;padding-top:0;">
        <span class="history-meta-pill">المدينة: <b>${info.c || '-'}</b></span>
        <span class="history-meta-pill">رقم الفرع: <b class="mono">#${b}</b></span>
      </div>
      <div class="muted" style="font-size:0.88rem;">العنوان: ${info.a || 'غير مسجل'}</div>
      <div class="ph-detail-grid">
        <div class="branch-stat-box ${pending.length > 0 ? 'has-needs' : ''}">
          <span class="branch-stat-label">الأصناف المطلوبة</span>
          <strong class="branch-stat-val mono">${pending.length} صنف</strong>
        </div>
        <div class="branch-stat-box ${cases.length > 0 ? 'has-cases' : ''}">
          <span class="branch-stat-label">الأكياس المسجلة</span>
          <strong class="branch-stat-val mono">${cases.length} كيس</strong>
        </div>
        <div class="branch-stat-box">
          <span class="branch-stat-label">ناقص / لم يجد</span>
          <strong class="branch-stat-val mono" style="color:${notFound.length > 0 ? '#DC2626' : 'inherit'};">${notFound.length} صنف</strong>
        </div>
      </div>
      <div class="modal-actions-row">
        <a href="${mapHref}" target="_blank" rel="noopener" class="btn-map" style="flex:1;">
          <i data-lucide="map-pin"></i><span>فتح اللوكيشن</span>
        </a>
        <button type="button" class="btn-primary" id="ph-detail-show-items-btn" data-pick="${b}" style="flex:1;">
          <i data-lucide="package-search"></i><span>عرض طلبات الصيدلية</span>
        </button>
      </div>
    `;
    $('pharmacy-detail-modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  if ($('close-ph-detail-btn')) {
    $('close-ph-detail-btn').addEventListener('click', () => $('pharmacy-detail-modal').classList.add('hidden'));
  }
  if ($('pharmacy-detail-modal')) {
    $('pharmacy-detail-modal').addEventListener('click', (e) => {
      if (e.target === $('pharmacy-detail-modal')) $('pharmacy-detail-modal').classList.add('hidden');
      const showBtn = e.target.closest('#ph-detail-show-items-btn');
      if (showBtn) {
        const b = showBtn.dataset.pick;
        $('pharmacy-detail-modal').classList.add('hidden');
        $('courier-branch-filter').value = b;
        renderCourierFilteredData();
        $('courier-items-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  async function renderCourierDashboard() {
    await fetch30DayData();
    const assigned = courierProfile?.assigned_branches || [];
    const sel = $('courier-branch-filter');
    const prev = sel.value;
    sel.innerHTML = `<option value="ALL">الكل (${assigned.length} صيدلية)</option>` +
      assigned.map((b) => `<option value="${b}">${getBranchInfo(b).t} (#${b})</option>`).join('');
    if ([...sel.options].some((o) => o.value === prev)) sel.value = prev;

    let needsCount = 0;
    let clearCount = 0;
    const cardsHtml = assigned.map((b) => {
      const info = getBranchInfo(b);
      const pending = allRequests30d.filter((r) => String(r.dest_branch) === String(b) && r.status !== 'fulfilled' && r.status !== 'not_found' && r.target_type !== 'pharmacy');
      const notFound = allRequests30d.filter((r) => String(r.dest_branch) === String(b) && r.status === 'not_found' && r.target_type !== 'pharmacy');
      const cases = allCases30d.filter((c) => String(c.dest_branch) === String(b));
      const needsToday = pending.length > 0;
      if (needsToday) needsCount++; else clearCount++;
      if (courierStatusFilter === 'NEEDS' && !needsToday) return '';
      if (courierStatusFilter === 'CLEAR' && needsToday) return '';
      const mapHref = info.m || `https://www.google.com/maps/search/?api=1&query=${info.lat},${info.lng}`;
      return `
        <div class="branch-status-card clickable ${needsToday ? 'needs' : 'clear'}" data-branch-detail="${b}" title="اضغط لعرض تفاصيل الصيدلية">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong>${info.t}</strong>
            <span class="cr-banner-branch-num mono">#${b}</span>
          </div>
          <span class="muted" style="font-size:0.78rem;">${info.c || ''}</span>
          <div class="branch-stat-boxes">
            <div class="branch-stat-box ${needsToday ? 'has-needs' : ''}">
              <span class="branch-stat-label">المطلوب</span>
              <strong class="branch-stat-val mono">${pending.length} صنف</strong>
            </div>
            <div class="branch-stat-box ${cases.length > 0 ? 'has-cases' : ''}">
              <span class="branch-stat-label">الأكياس</span>
              <strong class="branch-stat-val mono">${cases.length} كيس</strong>
            </div>
          </div>
          ${notFound.length > 0 ? `<span class="mono" style="font-size:0.74rem;color:#DC2626;font-weight:700;">✕ لم يجد: ${notFound.length} صنف</span>` : ''}
          <div style="display:flex;gap:8px;margin-top:4px;">
            <a href="${mapHref}" target="_blank" rel="noopener" class="btn-map btn-map-icon-only" title="${t('open_location')}">
              <i data-lucide="map-pin"></i>
            </a>
            <button type="button" class="btn-outline filter-pick-btn" data-pick="${b}" style="flex:1;padding:7px;">${t('show_items')}</button>
          </div>
        </div>
      `;
    }).join('');
    $('courier-branches-grid').innerHTML = cardsHtml || '<div class="empty-state">لا توجد صيدليات مطابقة للتصفية المحددة.</div>';

    const carouselHead = $('courier-branches-carousel-head');
    if (carouselHead) {
      if (assigned.length > 0) {
        carouselHead.innerHTML = `
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${currentLang === 'en' ? 'My Pharmacies' : 'صيدلياتي'}</strong>
            <span class="cr-order-pill mono">${assigned.length} ${currentLang === 'en' ? 'Branches' : 'صيدلية'}</span>
            <span class="muted" style="font-size:0.78rem;">↔ ${currentLang === 'en' ? 'Swipe left / right' : 'اسحب يمين وشمال للتنقل'}</span>
          </div>
          <div class="branches-carousel-nav">
            <button type="button" class="carousel-arrow-btn" id="branches-scroll-prev" title="${currentLang === 'en' ? 'Previous' : 'السابق'}">‹</button>
            <button type="button" class="carousel-arrow-btn" id="branches-scroll-next" title="${currentLang === 'en' ? 'Next' : 'التالي'}">›</button>
          </div>
        `;
        carouselHead.classList.remove('hidden');
        $('branches-scroll-prev')?.addEventListener('click', () => {
          $('courier-branches-grid')?.scrollBy({ left: currentLang === 'ar' ? 290 : -290, behavior: 'smooth' });
        });
        $('branches-scroll-next')?.addEventListener('click', () => {
          $('courier-branches-grid')?.scrollBy({ left: currentLang === 'ar' ? -290 : 290, behavior: 'smooth' });
        });
      } else {
        carouselHead.classList.add('hidden');
      }
    }

    // Active-requests-only pharmacy quick boxes
    const activeStrip = $('courier-active-branches-strip');
    if (activeStrip) {
      const branchesWithNeeds = assigned
        .map((b) => ({
          b,
          cnt: allRequests30d.filter((r) => normBranch(r.dest_branch) === normBranch(b) && r.status !== 'fulfilled' && r.status !== 'not_found' && r.target_type !== 'pharmacy').length
        }))
        .filter((x) => x.cnt > 0);
      if (branchesWithNeeds.length > 0) {
        const curF = sel.value;
        activeStrip.innerHTML = `
          <span class="quick-jump-label">${currentLang === 'en' ? 'Pharmacies with Requests:' : 'صيدليات ليها طلبات:'}</span>
          <button type="button" class="active-branch-chip ${curF === 'ALL' ? 'active' : ''}" data-active-pick="ALL">
            <span>${currentLang === 'en' ? 'All' : 'الكل'}</span>
          </button>
          ${branchesWithNeeds.map((x) => `
            <button type="button" class="active-branch-chip ${normBranch(curF) === normBranch(x.b) ? 'active' : ''}" data-active-pick="${x.b}">
              <span class="mono">#${x.b}</span>
              <span class="chip-cnt mono">${x.cnt}</span>
            </button>
          `).join('')}
        `;
        activeStrip.classList.remove('hidden');
      } else {
        activeStrip.classList.add('hidden');
      }
    }

    $('count-needs').textContent = needsCount;
    $('count-clear').textContent = clearCount;
    if (window.lucide) lucide.createIcons();
    renderCourierFilteredData();
  }

  if ($('courier-active-branches-strip')) {
    $('courier-active-branches-strip').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-active-pick]');
      if (!chip) return;
      const b = chip.dataset.activePick;
      $('courier-branch-filter').value = b;
      $('courier-active-branches-strip').querySelectorAll('.active-branch-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderCourierFilteredData();
      if (b !== 'ALL') {
        $('courier-items-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  $('courier-branches-grid').addEventListener('click', (e) => {
    if (e.target.closest('.btn-map')) return;
    const btn = e.target.closest('.filter-pick-btn');
    const card = e.target.closest('[data-branch-detail]');
    const b = btn ? btn.dataset.pick : (card ? card.dataset.branchDetail : null);
    if (!b) return;
    $('courier-branch-filter').value = b;
    renderCourierFilteredData();
    const count = allRequests30d.filter((r) => normBranch(r.dest_branch) === normBranch(b) && r.target_type !== 'pharmacy').length;
    if (count === 0) {
      showToast(currentLang === 'en' ? `No requested items for #${b} right now` : `لا توجد أصناف مطلوبة لفرع #${b} حالياً`);
    } else {
      showToast(currentLang === 'en' ? `Showing ${count} item(s) for #${b}` : `عرض ${count} صنف لفرع #${b}`);
      $('courier-items-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  const inlineTakeQtyMap = new Map();
  const inlineDeckIndexMap = new Map();
  let courierItemsViewMode = 'deck'; // 'deck' (default inline swipe) | 'list'
  const PH_COLORS = ['#D94E28', '#2563EB', '#15803D', '#7C3AED', '#0D9488', '#DB2777'];

  function renderCourierFilteredData() {
    const filterVal = $('courier-branch-filter').value;
    const assigned = courierProfile?.assigned_branches || [];
    let targetBranches = filterVal === 'ALL' ? assigned : [filterVal];
    if (filterVal === 'ALL' && courierStatusFilter !== 'ALL') {
      targetBranches = assigned.filter((b) => {
        const hasPending = allRequests30d.some((r) => String(r.dest_branch) === String(b) && r.status !== 'fulfilled' && r.status !== 'not_found' && r.target_type !== 'pharmacy');
        return courierStatusFilter === 'NEEDS' ? hasPending : !hasPending;
      });
    }

    const items = allRequests30d
      .filter((r) => targetBranches.includes(normBranch(r.dest_branch)) && r.target_type !== 'pharmacy')
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    const cases = allCases30d
      .filter((c) => targetBranches.includes(normBranch(c.dest_branch)))
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const todayKey = new Date().toISOString().slice(0, 10);
    const yestKey = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const fmtDayLabel = (dk) => dk === todayKey
      ? `اليوم (${dk})`
      : (dk === yestKey ? `أمس (${dk})` : new Date(dk).toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }));

    const listEl = $('courier-items-list');
    if (assigned.length === 0) {
      listEl.innerHTML = '<div class="empty-state">لم تقم بإضافة أي صيدليات بعد — اضغط "تعديل صيدلياتي" بالأعلى لإضافة أرقام الفروع.</div>';
    } else if (items.length === 0) {
      listEl.innerHTML = '<div class="empty-state">لا توجد طلبات لهذه الصيدليات حالياً.</div>';
    } else {
      // Group by Pharmacy (dest_branch), sorted by branch number
      const branchGroups = new Map();
      items.forEach((r) => {
        const bKey = normBranch(r.dest_branch) || 'غير محدد';
        if (!branchGroups.has(bKey)) branchGroups.set(bKey, []);
        branchGroups.get(bKey).push(r);
      });
      const sortedBranchEntries = Array.from(branchGroups.entries()).sort((a, b) => {
        const na = Number(a[0]);
        const nb = Number(b[0]);
        if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
        return String(a[0]).localeCompare(String(b[0]));
      });

      // Quick Jump Boxes at the top + View Mode toggle
      const quickJumpHtml = `
        <div class="courier-quick-jump-bar" style="justify-content:space-between;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="quick-jump-label">${t('quick_jump_ph')}</span>
            ${sortedBranchEntries.map(([bKey, bRows], idx) => {
              const col = PH_COLORS[idx % PH_COLORS.length];
              return `
                <button type="button" class="quick-ph-jump-btn" data-jump-branch="${bKey}" style="border-color:${col};">
                  <span class="mono">${t('ph_badge', { b: bKey })}</span>
                  <span class="quick-ph-jump-count mono" style="color:${col};">${bRows.length}</span>
                </button>
              `;
            }).join('')}
          </div>
          <button type="button" class="btn-outline" id="toggle-cr-view-mode" style="padding:5px 11px;font-size:0.78rem;">
            ${courierItemsViewMode === 'deck'
              ? (currentLang === 'en' ? '☰ List View' : '☰ عرض كقائمة')
              : (currentLang === 'en' ? '🃏 Swipe View' : '🃏 عرض سويب')}
          </button>
        </div>
      `;

      // Render each Pharmacy -> grouped by Order Code + Date with Wide Header Box + Distinct Color
      const groupsHtml = sortedBranchEntries.map(([bKey, bRows], bIdx) => {
        const phColor = PH_COLORS[bIdx % PH_COLORS.length];
        const bInfo = getBranchInfo(bKey);
        const orderMap = new Map();
        bRows.forEach((r) => {
          const dk = (r.created_at || '').slice(0, 10) || 'غير محدد';
          const oKey = r.order_code ? `${r.order_code}__${dk}` : `DATE__${dk}`;
          if (!orderMap.has(oKey)) orderMap.set(oKey, { orderCode: r.order_code || 'طلب مباشر', dk, createdAt: r.created_at, rows: [] });
          orderMap.get(oKey).rows.push(r);
        });

        const ordersHtml = Array.from(orderMap.values()).map((grp, gIdx) => {
          const dt = grp.createdAt ? new Date(grp.createdAt) : null;
          const dateLabel = fmtDayLabel(grp.dk);
          const timeLabel = dt ? dt.toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
          const isTodayGrp = grp.dk === todayKey;
          const deckId = `deck-${bKey}-${gIdx}`;

          const renderDeckContent = () => {
            const curIdx = Math.min(grp.rows.length - 1, Math.max(0, inlineDeckIndexMap.get(deckId) || 0));
            inlineDeckIndexMap.set(deckId, curIdx);
            const r = grp.rows[curIdx];
            const reqQty = Number(r.qty_requested) || 1;
            const fulQty = Number(r.qty_fulfilled) || 0;
            const remQty = Math.max(0, reqQty - fulQty);
            const isNotFound = r.status === 'not_found';
            const badgeCls = r.status === 'fulfilled'
              ? 'badge-fulfilled'
              : (isNotFound
                ? 'badge-not-found'
                : (r.status === 'prepared' ? 'badge-prepared' : (r.status === 'partial' ? 'badge-partial' : 'badge-pending')));
            let statusTxt = t('status_needed');
            if (r.status === 'fulfilled') statusTxt = t('status_fulfilled_cr');
            else if (isNotFound) {
              statusTxt = fulQty > 0
                ? (currentLang === 'en' ? `Prepared ${fulQty}, missing ${remQty} (${t('status_closed')})` : `تم تحضير ${fulQty} وناقص ${remQty} لم يجده المندوب (مغلق)`)
                : `${t('status_not_found')} (${t('status_closed')})`;
            } else if (r.status === 'prepared') {
              statusTxt = currentLang === 'en' ? `Ready${r.source_otp ? ` · OTP: ${r.source_otp}` : ''}` : `جاهز للاستلام${r.source_otp ? ` · OTP: ${r.source_otp}` : ''}`;
            } else if (r.status === 'partial') {
              statusTxt = currentLang === 'en' ? `Partial (${fulQty}/${reqQty})` : `جزئي (${fulQty}/${reqQty})`;
            }
            const checked = selectedItemIds.has(r.id) ? 'checked' : '';
            const takeVal = inlineTakeQtyMap.get(r.id) ?? (remQty || reqQty);
            const reqTime = new Date(r.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' });
            const srcTxt = r.source_branch ? ` · ${t('from_ph', { b: r.source_branch })}` : '';

            return `
              <div class="inline-swipe-deck" data-deck-id="${deckId}" data-item-card-id="${r.id}">
                <div class="inline-deck-topbar">
                  <div style="display:flex;align-items:center;gap:8px;">
                    ${(r.status !== 'fulfilled' && !isNotFound) ? `<input type="checkbox" class="item-check" data-id="${r.id}" ${checked} />` : ''}
                    <strong class="mono">${curIdx + 1} / ${grp.rows.length}</strong>
                  </div>
                  <span class="badge ${badgeCls}">${statusTxt}</span>
                </div>
                <div class="inline-deck-stage" data-deck-stage="${deckId}">
                  ${grp.rows.length > 1 ? `<button type="button" class="swipe-nav-btn prev" data-deck-nav="${deckId}" data-dir="-1">‹</button>` : ''}
                  <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
                    data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
                  ${grp.rows.length > 1 ? `<button type="button" class="swipe-nav-btn next" data-deck-nav="${deckId}" data-dir="1">›</button>` : ''}
                </div>
                <div class="inline-deck-info">
                  ${formatItemTitleHtml(r.item_code, r.item_name)}
                  <div class="muted mono">${t('code_lbl')} #${r.item_code}${srcTxt} · 🕒 ${reqTime}</div>
                  ${buildQtyBoxesAndProgressHtml(r, (r.status !== 'fulfilled' && !isNotFound) ? `
                    <label class="qty-pill">
                      <span>${t('bring_lbl')}</span>
                      <input type="number" class="inline-take-input mono" min="1" value="${takeVal}" data-inline-qty="${r.id}" />
                    </label>
                  ` : '')}
                  <div class="inline-deck-actions">
                    ${(r.status !== 'fulfilled' && !isNotFound) ? `<button type="button" class="cr-quick-otp-btn" data-otp-item="${r.id}">🔑 OTP</button>` : ''}
                    ${r.status !== 'fulfilled' ? `<button type="button" class="btn-not-found-outline cr-not-found-btn ${isNotFound ? 'is-active' : ''}" data-not-found="${r.id}">${isNotFound ? t('reopen_item') : t('not_found_short')}</button>` : ''}
                    <button type="button" class="btn-danger-outline cr-del-req-btn" data-del-req="${r.id}">${t('delete')}</button>
                  </div>
                </div>
                ${grp.rows.length > 1 ? `
                  <div class="swipe-thumbs-strip">
                    ${grp.rows.map((it, idx) => `
                      <button type="button" class="swipe-thumb-card ${idx === curIdx ? 'active' : ''}" data-deck-jump="${deckId}" data-idx="${idx}">
                        <img src="${it.item_image || formatImgUrl(it.item_code)}" alt="${it.item_name}" />
                        <span class="swipe-thumb-qty mono">Qty: ${it.qty_requested || 1}</span>
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          };

          const rowsHtml = courierItemsViewMode === 'deck'
            ? renderDeckContent()
            : grp.rows.map((r) => {
            const reqQty = Number(r.qty_requested) || 1;
            const fulQty = Number(r.qty_fulfilled) || 0;
            const remQty = Math.max(0, reqQty - fulQty);
            const isNotFound = r.status === 'not_found';
            const badgeCls = r.status === 'fulfilled'
              ? 'badge-fulfilled'
              : (isNotFound
                ? 'badge-not-found'
                : (r.status === 'prepared' ? 'badge-prepared' : (r.status === 'partial' ? 'badge-partial' : 'badge-pending')));
            let statusTxt = t('status_needed');
            if (r.status === 'fulfilled') statusTxt = t('status_fulfilled_cr');
            else if (isNotFound) {
              statusTxt = fulQty > 0
                ? (currentLang === 'en'
                  ? `Prepared ${fulQty}, missing ${remQty} not found (${t('status_closed')})`
                  : `تم تحضير ${fulQty} وناقص ${remQty} لم يجده المندوب (مغلق)`)
                : `${t('status_not_found')} (${t('status_closed')})`;
            } else if (r.status === 'prepared') {
              statusTxt = currentLang === 'en'
                ? `Ready${r.source_otp ? ` · OTP: ${r.source_otp}` : ''}`
                : `جاهز للاستلام${r.source_otp ? ` · OTP: ${r.source_otp}` : ''}`;
            } else if (r.status === 'partial') {
              statusTxt = currentLang === 'en' ? `Partial (${fulQty}/${reqQty})` : `جزئي (${fulQty}/${reqQty})`;
            }
            const checked = selectedItemIds.has(r.id) ? 'checked' : '';
            const srcTxt = r.source_branch ? ` · ${t('from_ph', { b: r.source_branch })}` : '';
            const reqTime = new Date(r.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' });
            const takeVal = inlineTakeQtyMap.get(r.id) ?? (remQty || reqQty);

            const inlineTakeHtml = (r.status !== 'fulfilled' && !isNotFound) ? `
              <label class="qty-pill">
                <span>${t('bring_lbl')}</span>
                <input type="number" class="inline-take-input mono" min="1" value="${takeVal}" data-inline-qty="${r.id}" />
              </label>
            ` : '';

            return `
              <div class="item-row" data-item-card-id="${r.id}" style="${isNotFound ? 'opacity:0.85;border-inline-start:4px solid #DC2626;' : ''}">
                ${(r.status !== 'fulfilled' && !isNotFound) ? `<input type="checkbox" class="item-check" data-id="${r.id}" ${checked} />` : ''}
                <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
                  data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code} · #${r.dest_branch}" />
                <div class="item-row-info">
                  ${formatItemTitleHtml(r.item_code, r.item_name)}
                  <div class="muted mono">${t('code_lbl')} #${r.item_code}${srcTxt} · 🕒 ${reqTime}</div>
                  ${buildQtyBoxesAndProgressHtml(r, inlineTakeHtml)}
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="badge ${badgeCls}">${statusTxt}</span>
                  ${(r.status !== 'fulfilled' && !isNotFound) ? `
                    <button type="button" class="cr-quick-otp-btn" data-otp-item="${r.id}" title="${currentLang === 'en' ? 'Open OTP / Case Modal' : 'فتح مودال الـ OTP والكيس'}">
                      🔑 OTP
                    </button>
                  ` : ''}
                  ${r.status !== 'fulfilled' ? `
                    <button type="button" class="btn-not-found-outline cr-not-found-btn ${isNotFound ? 'is-active' : ''}" data-not-found="${r.id}">
                      ${isNotFound ? t('reopen_item') : t('not_found_short')}
                    </button>
                  ` : ''}
                  <button type="button" class="btn-danger-outline cr-del-req-btn" data-del-req="${r.id}" title="${t('delete')}">${t('delete')}</button>
                </div>
              </div>
            `;
          }).join('');

          return `
            <div class="cr-pharmacy-order-group" id="cr-branch-group-${bKey}" style="border-inline-start:6px solid ${phColor};">
              <div class="cr-pharmacy-order-banner" style="border-color:${phColor}55;background:linear-gradient(135deg,${phColor}1f,${phColor}08);">
                <div class="cr-banner-title">
                  <span class="cr-banner-branch-num mono" style="background:${phColor};">${t('ph_badge', { b: bKey })}</span>
                  <strong style="font-size:1rem;">${bInfo.t}</strong>
                </div>
                <div class="cr-banner-meta">
                  <span class="cr-order-pill mono">${t('order_num')}: ${grp.orderCode === 'طلب مباشر' ? t('direct_order') : grp.orderCode}</span>
                  <span class="cr-order-pill ${isTodayGrp ? 'is-today' : ''}" style="${isTodayGrp ? 'background:rgba(21,128,61,0.14);border-color:var(--emerald);color:var(--emerald);font-weight:800;' : ''}">📅 ${dateLabel}${timeLabel ? ` · 🕒 ${timeLabel}` : ''}</span>
                  <span class="cr-order-pill mono">${grp.rows.length} ${t('item_unit')}</span>
                  <button type="button" class="btn-danger-outline cr-del-day-btn" data-del-day="${grp.dk}" data-del-branch="${bKey}">${t('delete_group')}</button>
                </div>
              </div>
              ${rowsHtml}
            </div>
          `;
        }).join('');

        return ordersHtml;
      }).join('');

      const crVisualStrip = buildVisualItemsStripHtml(items.filter((x) => x.status !== 'fulfilled').slice(0, 30), {
        showBranchTag: true,
        title: currentLang === 'en' ? 'Items Needing Action / Search (Click to jump)' : 'ملخص الأصناف المطلوبة والمشاكل (اضغط للانتقال للصنف)'
      });
      listEl.innerHTML = quickJumpHtml + crVisualStrip + groupsHtml;
    }

    const casesEl = $('courier-cases-list');
    if (cases.length === 0) {
      casesEl.innerHTML = `<div class="empty-state">${t('no_cases')}</div>`;
    } else {
      const cDays = new Map();
      cases.forEach((c) => {
        const dk = (c.created_at || '').slice(0, 10) || 'غير محدد';
        if (!cDays.has(dk)) cDays.set(dk, new Map());
        const srcKey = normBranch(c.source_branch) || 'غير محدد';
        if (!cDays.get(dk).has(srcKey)) cDays.get(dk).set(srcKey, []);
        cDays.get(dk).get(srcKey).push(c);
      });

      casesEl.innerHTML = Array.from(cDays.entries()).map(([dk, srcMap]) => {
        const isToday = dk === todayKey;
        const totalBags = Array.from(srcMap.values()).reduce((s, a) => s + a.length, 0);
        const jumpBoxesHtml = Array.from(srcMap.entries()).map(([srcBranch, srcCases]) => `
          <button type="button" class="case-source-jump-box" data-jump-case="cr-case-src-${dk}-${srcBranch}">
            <span class="mono">${t('from_ph', { b: srcBranch })}</span>
            <span class="case-source-jump-count mono">${srcCases.length} ${t('case_unit')}</span>
          </button>
        `).join('');

        const srcHtml = Array.from(srcMap.entries()).map(([srcBranch, srcCases]) => {
          const srcInfo = getBranchInfo(srcBranch);
          const bagsHtml = srcCases.map((c, idx) => {
            const cTime = new Date(c.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' });
            const srcNum = c.source_branch || srcBranch;
            const srcOtpBox = currentLang === 'en'
              ? `From #${srcNum} · OTP: ${c.source_otp || '-'}`
              : `من صيدلية #${srcNum} · OTP: ${c.source_otp || '-'}`;
            const destOtpBox = currentLang === 'en'
              ? `To #${c.dest_branch || '-'} · OTP: ${c.dest_otp || '-'}`
              : `إلى صيدلية #${c.dest_branch || '-'} · OTP: ${c.dest_otp || '-'}`;
            return `
              <div class="item-row">
                <div class="item-row-info">
                  <strong>${t('bag_num', { n: srcCases.length - idx })} — ${t('to_ph', { b: c.dest_branch })} · 🕒 ${cTime}</strong>
                  <div class="case-otp-boxes-row">
                    <span class="otp-box-src mono" ${c.source_otp ? `data-copy-otp="${c.source_otp}" title="${currentLang === 'en' ? 'Click to copy OTP' : 'اضغط لنسخ الـ OTP'}"` : ''}>${srcOtpBox} ${c.source_otp ? '📋' : ''}</span>
                    <span class="otp-box-dest mono" ${c.dest_otp ? `data-copy-otp="${c.dest_otp}" title="${currentLang === 'en' ? 'Click to copy OTP' : 'اضغط لنسخ الـ OTP'}"` : ''}>${destOtpBox} ${c.dest_otp ? '📋' : ''}</span>
                  </div>
                  <div class="muted">${(c.items_summary || []).map((x) => `${escHtml(x.name)} (×${Number(x.qty) || 1})`).join(' · ')}</div>
                </div>
                <div style="display:flex;gap:6px;align-items:center;">
                  ${c.order_url ? `<a href="${safeUrl(c.order_url)}" target="_blank" rel="noopener" class="btn-outline">${t('order_link')}</a>` : ''}
                  <button type="button" class="btn-danger-outline del-case-btn" data-del-case="${c.id}">${t('delete')}</button>
                </div>
              </div>
            `;
          }).join('');
          return `
            <div class="case-source-group" id="cr-case-src-${dk}-${srcBranch}">
              <div class="case-source-title">${t('from_ph', { b: srcBranch })} (${srcInfo.t}) — ${srcCases.length} ${t('case_unit')}</div>
              ${bagsHtml}
            </div>
          `;
        }).join('');

        return `
          <div class="history-day-group">
            <div class="history-day-header ${isToday ? 'is-today' : ''}">
              <span>${fmtDayLabel(dk)}</span>
              <span class="mono muted">${totalBags} ${t('case_unit')}</span>
            </div>
            <div class="case-source-jump-strip">
              <span class="quick-jump-label">${t('quick_jump_src')}</span>
              ${jumpBoxesHtml}
            </div>
            ${srcHtml}
          </div>
        `;
      }).join('');
    }
    updateSelectionBar();
  }

  $('courier-items-list').addEventListener('input', (e) => {
    const qInp = e.target.closest('[data-inline-qty]');
    if (!qInp) return;
    inlineTakeQtyMap.set(qInp.dataset.inlineQty, Math.max(1, Number(qInp.value) || 1));
  });

  $('courier-items-list').addEventListener('click', async (e) => {
    if (e.target.closest('#toggle-cr-view-mode')) {
      courierItemsViewMode = courierItemsViewMode === 'deck' ? 'list' : 'deck';
      renderCourierFilteredData();
      return;
    }
    const deckNav = e.target.closest('[data-deck-nav]');
    if (deckNav) {
      const did = deckNav.dataset.deckNav;
      const dir = Number(deckNav.dataset.dir) || 1;
      const thumbs = document.querySelectorAll(`[data-deck-jump="${CSS.escape(did)}"]`).length;
      const cur = inlineDeckIndexMap.get(did) || 0;
      inlineDeckIndexMap.set(did, (cur + dir + Math.max(1, thumbs)) % Math.max(1, thumbs));
      renderCourierFilteredData();
      return;
    }
    const deckJump = e.target.closest('[data-deck-jump]');
    if (deckJump) {
      inlineDeckIndexMap.set(deckJump.dataset.deckJump, Number(deckJump.dataset.idx) || 0);
      renderCourierFilteredData();
      return;
    }
    const otpBtn = e.target.closest('.cr-quick-otp-btn');
    if (otpBtn) {
      openOtpModalForSelection(otpBtn.dataset.otpItem);
      return;
    }
    const jumpBtn = e.target.closest('.quick-ph-jump-btn');
    if (jumpBtn) {
      const targetEl = $(`cr-branch-group-${jumpBtn.dataset.jumpBranch}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        targetEl.classList.add('flash-highlight');
        setTimeout(() => targetEl.classList.remove('flash-highlight'), 1800);
      }
      return;
    }
    const nfBtn = e.target.closest('.cr-not-found-btn');
    if (nfBtn) {
      const reqId = nfBtn.dataset.notFound;
      const curRow = allRequests30d.find((r) => r.id === reqId);
      const reqQty = Number(curRow?.qty_requested) || 1;
      const fulQty = Number(curRow?.qty_fulfilled) || 0;
      let nextStatus = 'not_found';
      if (curRow?.status === 'not_found') {
        nextStatus = fulQty >= reqQty ? 'fulfilled' : (fulQty > 0 ? 'partial' : 'pending');
      }
      const local = JSON.parse(localStorage.getItem(LS_LOCAL_REQS) || '[]');
      const idx = local.findIndex((r) => r.id === reqId);
      if (idx !== -1) {
        local[idx].status = nextStatus;
        localStorage.setItem(LS_LOCAL_REQS, JSON.stringify(local));
      }
      if (sb) {
        try { await sb.from('transfer_requests').update({ status: nextStatus }).eq('id', reqId); } catch (_) {}
      }
      if (nextStatus === 'not_found') selectedItemIds.delete(reqId);
      if (nextStatus === 'not_found') {
        showToast(fulQty > 0
          ? (currentLang === 'en' ? `Closed: ${fulQty} prepared, ${reqQty - fulQty} not found` : `تم الإغلاق: تحضير ${fulQty} وناقص ${reqQty - fulQty} لم يجده المندوب`)
          : (currentLang === 'en' ? 'Marked as Not Found (Closed)' : 'تم تسجيل الصنف كـ «ناقص / لم يجده» وإغلاقه'));
      } else {
        showToast(currentLang === 'en' ? 'Item reopened' : 'تمت إعادة فتح الصنف');
      }
      renderCourierDashboard();
      return;
    }
    const delBtn = e.target.closest('.cr-del-req-btn');
    if (delBtn) {
      if (!confirm('هل تريد حذف هذا الصنف؟')) return;
      await deleteRequestsByIds([delBtn.dataset.delReq]);
      selectedItemIds.delete(delBtn.dataset.delReq);
      renderCourierDashboard();
      return;
    }
    const delDayBtn = e.target.closest('.cr-del-day-btn');
    if (delDayBtn) {
      const dk = delDayBtn.dataset.delDay;
      const brOnly = delDayBtn.dataset.delBranch;
      const filterVal = $('courier-branch-filter').value;
      const assigned = courierProfile?.assigned_branches || [];
      const targetBranches = brOnly ? [normBranch(brOnly)] : (filterVal === 'ALL' ? assigned : [filterVal]);
      const ids = allRequests30d
        .filter((r) => targetBranches.includes(normBranch(r.dest_branch)) && r.target_type !== 'pharmacy' && (r.created_at || '').slice(0, 10) === dk)
        .map((r) => r.id);
      if (ids.length === 0 || !confirm(`هل تريد حذف جميع طلبات يوم ${dk} (${ids.length} صنف)؟`)) return;
      await deleteRequestsByIds(ids);
      ids.forEach((id) => selectedItemIds.delete(id));
      renderCourierDashboard();
    }
  });

  let inlineSwipeStartX = 0;
  $('courier-items-list').addEventListener('touchstart', (e) => {
    if (e.target.closest('[data-deck-stage]')) {
      inlineSwipeStartX = e.changedTouches[0].clientX;
    } else {
      inlineSwipeStartX = 0;
    }
  }, { passive: true });
  $('courier-items-list').addEventListener('touchend', (e) => {
    const stage = e.target.closest('[data-deck-stage]');
    if (!stage || !inlineSwipeStartX) return;
    const dx = e.changedTouches[0].clientX - inlineSwipeStartX;
    inlineSwipeStartX = 0;
    if (Math.abs(dx) < 40) return;
    const did = stage.dataset.deckStage;
    const thumbs = document.querySelectorAll(`[data-deck-jump="${CSS.escape(did)}"]`).length;
    if (thumbs <= 1) return;
    const dir = dx > 0 ? -1 : 1;
    const cur = inlineDeckIndexMap.get(did) || 0;
    inlineDeckIndexMap.set(did, (cur + dir + thumbs) % thumbs);
    renderCourierFilteredData();
  }, { passive: true });

  $('courier-cases-list').addEventListener('click', async (e) => {
    const jumpCase = e.target.closest('.case-source-jump-box');
    if (jumpCase) {
      const targetEl = $(jumpCase.dataset.jumpCase);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.classList.add('flash-highlight');
        setTimeout(() => targetEl.classList.remove('flash-highlight'), 1800);
      }
      return;
    }
    const btn = e.target.closest('.del-case-btn');
    if (!btn) return;
    if (!confirm('هل تريد حذف هذا الكيس؟')) return;
    const cid = btn.dataset.delCase;
    const localC = JSON.parse(localStorage.getItem(LS_LOCAL_CASES) || '[]').filter((c) => c.id !== cid);
    localStorage.setItem(LS_LOCAL_CASES, JSON.stringify(localC));
    if (sb) {
      try { await sb.from('transfer_cases').delete().eq('id', cid); } catch (_) {}
    }
    showToast('تم حذف الكيس');
    renderCourierDashboard();
  });

  // ==================== SWIPEABLE ITEM GALLERY MODAL ====================
  let swipeItems = [];
  let swipeIdx = 0;
  let swipeMode = 'pharmacy';

  function renderSwipeSlide() {
    if (swipeItems.length === 0) return;
    const r = swipeItems[swipeIdx];
    const reqQty = Math.max(1, Number(r.qty_requested) || 1);
    const fulQty = Math.max(0, Number(r.qty_fulfilled) || 0);
    const isNotFound = r.status === 'not_found';
    const isFull = r.status === 'fulfilled' || (r.status === 'prepared' && fulQty >= reqQty);
    const stCls = isFull ? 'fulfilled' : (isNotFound ? 'not-found' : (r.status === 'prepared' ? 'prepared' : 'pending'));
    const stTxt = isFull ? t('status_fulfilled') : (isNotFound ? t('status_not_found') : (r.status === 'prepared' ? (currentLang === 'en' ? 'Prepared' : 'تم التجهيز') : t('status_pending')));
    const imgUrl = r.item_image || formatImgUrl(r.item_code);

    $('swipe-modal-counter').textContent = `${swipeIdx + 1} / ${swipeItems.length}`;
    $('swipe-main-img').src = imgUrl;
    $('swipe-info-card').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
        <div style="flex:1;min-width:160px;">${formatItemTitleHtml(r.item_code, r.item_name)}</div>
        <span class="badge badge-${stCls}">${stTxt}</span>
      </div>
      ${buildQtyBoxesAndProgressHtml(r)}
      <div class="history-meta-grid" style="margin-top:4px;">
        <span class="history-meta-pill mono">${t('ph_badge', { b: r.dest_branch || '-' })}</span>
        <span class="history-meta-pill mono">${t('code_lbl')}: <b>#${r.item_code}</b></span>
        ${r.order_code ? `<span class="history-meta-pill mono">${r.order_code}</span>` : ''}
      </div>
      ${swipeMode === 'courier' && !isFull && !isNotFound ? `
        <div style="display:flex;gap:8px;margin-top:4px;">
          <button type="button" class="cr-quick-otp-btn" id="swipe-otp-action" style="flex:1;justify-content:center;">🔑 OTP</button>
          <button type="button" class="btn-not-found-outline" id="swipe-nf-action" style="flex:1;justify-content:center;">${t('not_found_short')}</button>
        </div>
      ` : ''}
    `;

    $('swipe-thumbs-strip').innerHTML = swipeItems.map((it, idx) => `
      <button type="button" class="swipe-thumb-card ${idx === swipeIdx ? 'active' : ''}" data-swipe-idx="${idx}">
        <img src="${it.item_image || formatImgUrl(it.item_code)}" alt="${it.item_name}" />
        <span class="swipe-thumb-qty mono">Qty: ${it.qty_requested || 1}</span>
      </button>
    `).join('');

    const activeThumb = $('swipe-thumbs-strip').querySelector('.swipe-thumb-card.active');
    activeThumb?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function openSwipeGallery(items, startId, mode = 'pharmacy') {
    if (!items || items.length === 0) return;
    swipeItems = items;
    swipeMode = mode;
    const foundIdx = items.findIndex((x) => x.id === startId);
    swipeIdx = foundIdx >= 0 ? foundIdx : 0;
    renderSwipeSlide();
    $('swipe-gallery-modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  if ($('close-swipe-modal-btn')) {
    $('close-swipe-modal-btn').addEventListener('click', () => $('swipe-gallery-modal').classList.add('hidden'));
  }
  if ($('swipe-gallery-modal')) {
    $('swipe-gallery-modal').addEventListener('click', async (e) => {
      if (e.target === $('swipe-gallery-modal')) return $('swipe-gallery-modal').classList.add('hidden');
      const th = e.target.closest('[data-swipe-idx]');
      if (th) { swipeIdx = Number(th.dataset.swipeIdx); renderSwipeSlide(); return; }
      if (e.target.closest('#swipe-otp-action')) {
        const cur = swipeItems[swipeIdx];
        $('swipe-gallery-modal').classList.add('hidden');
        if (cur) openOtpModalForSelection(cur.id);
        return;
      }
      if (e.target.closest('#swipe-nf-action')) {
        const cur = swipeItems[swipeIdx];
        if (!cur) return;
        const btn = document.querySelector(`#courier-items-list .cr-not-found-btn[data-not-found="${CSS.escape(cur.id)}"]`);
        $('swipe-gallery-modal').classList.add('hidden');
        if (btn) btn.click();
      }
    });
  }
  if ($('swipe-prev-btn')) $('swipe-prev-btn').addEventListener('click', () => { swipeIdx = (swipeIdx - 1 + swipeItems.length) % swipeItems.length; renderSwipeSlide(); });
  if ($('swipe-next-btn')) $('swipe-next-btn').addEventListener('click', () => { swipeIdx = (swipeIdx + 1) % swipeItems.length; renderSwipeSlide(); });

  // Touch swipe left/right on swipe-stage
  let swipeTouchX = 0;
  if ($('swipe-stage')) {
    $('swipe-stage').addEventListener('touchstart', (e) => { swipeTouchX = e.changedTouches[0].clientX; }, { passive: true });
    $('swipe-stage').addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - swipeTouchX;
      if (Math.abs(dx) > 40 && swipeItems.length > 1) {
        swipeIdx = dx > 0
          ? (swipeIdx - 1 + swipeItems.length) % swipeItems.length
          : (swipeIdx + 1) % swipeItems.length;
        renderSwipeSlide();
      }
    }, { passive: true });
  }

  document.addEventListener('click', (e) => {
    const copyOtpEl = e.target.closest('[data-copy-otp]');
    if (copyOtpEl) {
      const val = copyOtpEl.dataset.copyOtp;
      if (val && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(val);
        showToast(currentLang === 'en' ? `Copied OTP: ${val}` : `تم نسخ OTP: ${val}`);
      }
      return;
    }
    const tile = e.target.closest('.visual-item-tile[data-scroll-item]');
    if (tile) {
      const card = document.querySelector(`[data-item-card-id="${CSS.escape(tile.dataset.scrollItem)}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('flash-highlight');
        setTimeout(() => card.classList.remove('flash-highlight'), 1800);
      }
      return;
    }
    const zoomCr = e.target.closest('#courier-items-list [data-zoom-src]');
    if (zoomCr) {
      const card = zoomCr.closest('[data-item-card-id]');
      const visibleIds = [...document.querySelectorAll('#courier-items-list [data-item-card-id]')].map((el) => el.dataset.itemCardId);
      const list = visibleIds.map((id) => allRequests30d.find((r) => r.id === id)).filter(Boolean);
      if (list.length > 0) return openSwipeGallery(list, card?.dataset.itemCardId, 'courier');
      return openZoomModal(zoomCr.dataset.zoomSrc, zoomCr.dataset.zoomTitle, zoomCr.dataset.zoomMeta);
    }
    const zoomPh = e.target.closest('#ph-history-list [data-zoom-src]');
    if (zoomPh) {
      const card = zoomPh.closest('[data-item-card-id]');
      const visibleIds = [...document.querySelectorAll('#ph-history-list [data-item-card-id]')].map((el) => el.dataset.itemCardId);
      const list = visibleIds.map((id) => allRequests30d.find((r) => r.id === id)).filter(Boolean);
      if (list.length > 0) return openSwipeGallery(list, card?.dataset.itemCardId, 'pharmacy');
      return openZoomModal(zoomPh.dataset.zoomSrc, zoomPh.dataset.zoomTitle, zoomPh.dataset.zoomMeta);
    }
  });

  $('courier-items-list').addEventListener('change', (e) => {
    const cb = e.target.closest('.item-check');
    if (!cb) return;
    if (cb.checked) selectedItemIds.add(cb.dataset.id);
    else selectedItemIds.delete(cb.dataset.id);
    updateSelectionBar();
  });

  let selectionJumpIdx = 0;
  if ($('selection-count-label')) {
    $('selection-count-label').addEventListener('click', () => {
      const ids = Array.from(selectedItemIds);
      if (ids.length === 0) return;
      const targetId = ids[selectionJumpIdx % ids.length];
      selectionJumpIdx = (selectionJumpIdx + 1) % ids.length;
      const el = document.querySelector(`#courier-items-list [data-item-card-id="${CSS.escape(targetId)}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('flash-highlight');
        setTimeout(() => el.classList.remove('flash-highlight'), 1800);
      }
    });
  }

  function updateSelectionBar() {
    const bar = $('courier-selection-bar');
    const floatBtn = $('floating-otp-btn');
    const floatCount = $('floating-otp-count');
    const isCourierActive = $('view-courier')?.classList.contains('active');
    if (selectedItemIds.size > 0) {
      bar.classList.remove('hidden');
      $('selection-count-label').textContent = currentLang === 'en'
        ? `${selectedItemIds.size} item(s) selected`
        : `تم تحديد ${selectedItemIds.size} صنف`;
      if (floatBtn && isCourierActive) {
        floatBtn.classList.remove('hidden');
        if (floatCount) floatCount.textContent = selectedItemIds.size;
      }
    } else {
      bar.classList.add('hidden');
      if (floatBtn) floatBtn.classList.add('hidden');
    }
  }

  // ==================== OTP / CASE MODAL & DRS SMS PARSER ====================
  async function tryAutoPasteClipboard(silent = false) {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      if (!silent) showToast('المتصفح لا يدعم القراءة التلقائية للحافظة — الصق يدوياً');
      return;
    }
    try {
      const clip = (await navigator.clipboard.readText() || '').trim();
      if (!clip) {
        if (!silent) showToast('الحافظة فارغة');
        return;
      }
      const looksLikeDrs = /OTP|dawaa\.link|orderId=|^\d{6,12}$/i.test(clip);
      if (silent && !looksLikeDrs) return;
      $('drs-sms-input').value = clip;
      parseSmsAndFetch(clip);
    } catch (_) {
      if (!silent) showToast('اسمح للمتصفح بقراءة الحافظة أو الصق الرسالة يدوياً');
    }
  }

  function resetOtpModalFields() {
    if ($('drs-sms-input')) $('drs-sms-input').value = '';
    if ($('case-source-branch')) $('case-source-branch').value = '';
    if ($('case-source-otp')) $('case-source-otp').value = '';
    if ($('case-dest-branch')) $('case-dest-branch').value = '';
    if ($('case-dest-otp')) $('case-dest-otp').value = '';
    if ($('case-order-url')) $('case-order-url').value = '';
    if ($('otp-selected-items-qty')) $('otp-selected-items-qty').innerHTML = '';
    drsExtractedItems = [];
  }

  function openOtpModalForSelection(fallbackItemId = null) {
    resetOtpModalFields();
    if (selectedItemIds.size === 0 && fallbackItemId) {
      selectedItemIds.add(fallbackItemId);
      const cb = document.querySelector(`#courier-items-list .item-check[data-id="${CSS.escape(fallbackItemId)}"]`);
      if (cb) cb.checked = true;
      updateSelectionBar();
    }
    const chosen = allRequests30d.filter((r) => selectedItemIds.has(r.id));
    if (chosen.length > 0) {
      const destSet = new Set(chosen.map((c) => normBranch(c.dest_branch)).filter(Boolean));
      if (destSet.size === 1) $('case-dest-branch').value = [...destSet][0];
      const srcSet = new Set(chosen.map((c) => normBranch(c.source_branch)).filter(Boolean));
      if (srcSet.size === 1) $('case-source-branch').value = [...srcSet][0];

      $('otp-selected-items-qty').innerHTML = chosen.map((r) => {
        const rem = Math.max(1, (r.qty_requested || 1) - (r.qty_fulfilled || 0));
        const val = inlineTakeQtyMap.get(r.id) ?? rem;
        return `
          <div class="otp-qty-row">
            <span dir="auto">${r.item_name} (${currentLang === 'en' ? `Rem ${rem}/${r.qty_requested}` : `متبقي ${rem} من ${r.qty_requested}`})</span>
            <input type="number" min="1" value="${val}" data-qty-for="${r.id}" />
          </div>
        `;
      }).join('');
    }
    $('otp-modal').classList.remove('hidden');
    tryAutoPasteClipboard(true);
  }

  $('open-otp-modal-btn').addEventListener('click', () => openOtpModalForSelection());
  if ($('floating-otp-btn')) {
    $('floating-otp-btn').addEventListener('click', () => openOtpModalForSelection());
  }

  if ($('open-direct-otp-modal-btn')) {
    $('open-direct-otp-modal-btn').addEventListener('click', () => {
      resetOtpModalFields();
      $('otp-modal').classList.remove('hidden');
      tryAutoPasteClipboard(true);
    });
  }
  $('close-otp-btn').addEventListener('click', () => $('otp-modal').classList.add('hidden'));

  // Auto-parse DRS TRANSFER ORDER SMS:
  // DRS TRANSER ORDER / 1251 OTP:2148 / P066 OTP:7780 / https://dawaa.link/drs/?10345649?1
  let drsExtractedItems = [];

  function extractDrsOrderId(str) {
    const raw = String(str || '').trim();
    const m1 = raw.match(/orderId=(\d{5,12})/i);
    if (m1) return m1[1];
    const m2 = raw.match(/dawaa\.link\/drs\/\?(\d{5,12})/i);
    if (m2) return m2[1];
    const m3 = raw.match(/^\d{6,12}$/);
    if (m3) return m3[0];
    const m4 = raw.match(/(?:^|\s)(\d{6,12})(?:\s|$)/);
    if (m4) return m4[1];
    return '';
  }

  function parseDrsPdfLines(lines) {
    const clean = lines.map((l) => l.trim()).filter(Boolean);
    let fromBranch = '';
    let toBranch = '';
    let driverId = '';
    let driverMobile = '';
    const itemsMap = new Map();

    for (let i = 0; i < clean.length; i++) {
      if (/^FROM$/i.test(clean[i]) && clean[i + 1]) fromBranch = normBranch(clean[i + 1]);
      if (/^TO$/i.test(clean[i]) && clean[i + 1]) toBranch = normBranch(clean[i + 1]);
      if (/^DRIVER NAME$/i.test(clean[i]) && clean[i + 1]) driverId = clean[i + 1].trim();
      if (/^DRIVER MOBILE$/i.test(clean[i]) && clean[i + 1]) driverMobile = clean[i + 1].trim();
      if (/^ITEM QUANTITY$/i.test(clean[i])) {
        for (let j = i + 1; j + 2 < clean.length; j += 3) {
          const code = clean[j].trim();
          const desc = clean[j + 1].trim();
          const qty = Number(clean[j + 2]) || 1;
          if (!/^\d{4,10}$/.test(code)) break;
          if (itemsMap.has(code)) {
            itemsMap.get(code).qty += qty;
          } else {
            itemsMap.set(code, { code, name: desc, qty });
          }
        }
        break;
      }
    }
    return { fromBranch, toBranch, driverId, driverMobile, items: Array.from(itemsMap.values()) };
  }

  async function fetchDrsPdfData(orderId) {
    if (!orderId) { showToast('أدخل رقم الأوردر أو رابط DRS صحيحاً'); return null; }
    if (!window.pdfjsLib) { showToast('مكتبة قراءة PDF غير محملة'); return null; }
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    const endpoints = [];
    if (location.protocol.startsWith('http')) {
      endpoints.push(`/api/drs-pdf?orderId=${orderId}`);
    }
    endpoints.push(`https://monotrans.vercel.app/api/drs-pdf?orderId=${orderId}`);
    endpoints.push(`https://corsproxy.io/?${encodeURIComponent(`https://webservices.al-dawaa.com/drs/pdf.transfer.php?orderId=${orderId}`)}`);
    endpoints.push(`https://webservices.al-dawaa.com/drs/pdf.transfer.php?orderId=${orderId}`);

    let pdfBytes = null;
    for (const ep of endpoints) {
      try {
        const r = await fetch(ep);
        if (r.ok) {
          const ab = await r.arrayBuffer();
          if (ab.byteLength > 200) {
            const head = new TextDecoder().decode(ab.slice(0, 5));
            if (head.startsWith('%PDF')) { pdfBytes = ab; break; }
          }
        }
      } catch (_) {}
    }
    if (!pdfBytes) {
      showToast('تعذر سحب ملف DRS — تأكد من النشر على Vercel أو اتصالك بالإنترنت');
      return null;
    }

    const pdf = await pdfjsLib.getDocument({ data: pdfBytes }).promise;
    const allLines = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      tc.items.forEach((it) => { if (it.str && it.str.trim()) allLines.push(it.str.trim()); });
    }
    const parsed = parseDrsPdfLines(allLines);
    return { orderId, ...parsed };
  }

  async function fetchAndParseDrsPdf(orderId) {
    if (!orderId) return showToast('لم يتم العثور على رقم طلب DRS في الرابط');
    showToast(`جاري سحب بيانات الطلب #${orderId}...`);
    const parsed = await fetchDrsPdfData(orderId);
    if (!parsed) return;
    if (parsed.fromBranch && !$('case-source-branch').value.trim()) $('case-source-branch').value = parsed.fromBranch;
    if (parsed.toBranch && !$('case-dest-branch').value.trim()) $('case-dest-branch').value = parsed.toBranch;

    drsExtractedItems = parsed.items;
    if (parsed.items.length > 0 && selectedItemIds.size === 0) {
      $('otp-selected-items-qty').innerHTML = parsed.items.map((it) => `
        <div class="otp-qty-row">
          <div style="flex:1;">${formatItemTitleHtml(it.code, it.name)}<span class="mono muted">#${it.code}</span></div>
          <input type="number" min="1" value="${it.qty}" data-drs-qty-for="${it.code}" />
        </div>
      `).join('');
    }
    showToast(`تم سحب ${parsed.items.length} صنف من DRS (من #${parsed.fromBranch || '-'} إلى #${parsed.toBranch || '-'})`);
  }

  // ==================== STANDALONE ORDER ID LOOKUP (PHARMACY & COURIER) ====================
  document.querySelectorAll('[data-cr-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-cr-tab]').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.cr-tab-pane').forEach((p) => p.classList.add('hidden'));
      btn.classList.add('active');
      const target = $(`cr-tab-${btn.dataset.crTab}`);
      if (target) target.classList.remove('hidden');
    });
  });

  async function runStandaloneOrderLookup(inputId, resultId, mode) {
    const inp = $(inputId);
    const out = $(resultId);
    if (!inp || !out) return;
    const orderId = extractDrsOrderId(inp.value);
    if (!orderId) return showToast('أدخل رقم أوردر صحيحاً (مثال: 10345649)');
    out.innerHTML = `<div class="empty-state">جاري سحب بيانات الأوردر #${orderId}...</div>`;

    const data = await fetchDrsPdfData(orderId);
    if (!data || data.items.length === 0) {
      out.innerHTML = `<div class="empty-state">لم يتم العثور على أصناف للأوردر #${orderId}.</div>`;
      return;
    }

    const fromInfo = data.fromBranch ? getBranchInfo(data.fromBranch) : null;
    const toInfo = data.toBranch ? getBranchInfo(data.toBranch) : null;
    const totalQty = data.items.reduce((s, it) => s + (Number(it.qty) || 1), 0);
    const actionBtnHtml = mode === 'courier'
      ? `<button type="button" class="btn-primary drs-use-for-case-btn">${currentLang === 'en' ? 'Register Case with Order' : 'تسجيل كيس بهذا الأوردر'}</button>`
      : `<button type="button" class="btn-primary drs-add-all-draft-btn">${currentLang === 'en' ? '+ Add All to Draft' : '+ إضافة الكل للطلب الحالي'}</button>`;

    const itemsHtml = data.items.map((it) => {
      const m = masterBarcodeMap.get(String(it.code));
      const imgUrl = (m && m.i) ? m.i : formatImgUrl(it.code);
      const needImg = !(m && m.i);
      const enTitle = (m && m.e) || it.name;
      return `
        <div class="item-row" data-drs-code="${it.code}" data-drs-qty="${it.qty}" data-drs-name="${enTitle}" style="border-inline-start:4px solid var(--accent);">
          <img src="${imgUrl}" alt="${enTitle}"
            data-zoom-src="${imgUrl}" data-zoom-title="${enTitle}" data-zoom-meta="CODE: ${it.code}"
            data-needs-img="${needImg ? '1' : '0'}" data-code="${it.code}" />
          <div class="item-row-info">
            ${formatItemTitleHtml(it.code, it.name)}
            <div class="history-meta-grid" style="margin-top:6px;" dir="ltr">
              <span class="history-meta-pill mono">ITEM CODE: <b>#${it.code}</b></span>
              <span class="qty-box-req mono">QTY: ${it.qty}</span>
            </div>
          </div>
          ${mode === 'pharmacy' ? `<button type="button" class="btn-outline drs-add-one-btn">${currentLang === 'en' ? '+ Add' : '+ إضافة'}</button>` : `<span class="badge badge-pending mono">×${it.qty}</span>`}
        </div>
      `;
    }).join('');

    out._lastDrsData = data;
    out.innerHTML = `
      <div class="ph-premium-report-card" dir="ltr" style="text-align:left;margin-bottom:14px;">
        <div class="ph-premium-report-head">
          <div>
            <strong class="mono" style="font-size:1.05rem;">DRS ORDER #${data.orderId}</strong>
            <div class="muted mono" style="font-size:0.78rem;">${data.items.length} Item(s) · Total Qty: ${totalQty}</div>
          </div>
          ${actionBtnHtml}
        </div>
        <div class="history-meta-grid" style="border-top:1px dashed var(--border);padding-top:10px;">
          <span class="otp-box-src mono">FROM: #${escHtml(data.fromBranch || '-')}${fromInfo ? ` (${escHtml(fromInfo.c || fromInfo.t)})` : ''}</span>
          <span class="otp-box-dest mono">TO: #${escHtml(data.toBranch || '-')}${toInfo ? ` (${escHtml(toInfo.c || toInfo.t)})` : ''}</span>
          ${data.driverId ? `<span class="history-meta-pill mono">DRIVER ID: <b>${escHtml(data.driverId)}</b></span>` : ''}
          ${data.driverMobile ? `<span class="history-meta-pill mono">MOBILE: <b>${escHtml(data.driverMobile)}</b></span>` : ''}
        </div>
      </div>
      <div class="courier-items-list">${itemsHtml}</div>
    `;

    out.querySelectorAll('img[data-needs-img="1"]').forEach((imgEl) => {
      hydrateMissingImageSilently(imgEl.dataset.code, imgEl);
    });
  }

  async function runItemCodeLookup(rawCode, fromDate, toDate, out, mode) {
    const code = String(rawCode || '').replace(/^#/, '').trim();
    if (!code) return showToast(currentLang === 'en' ? 'Enter a 6-digit item code' : 'أدخل كود الصنف السداسي');
    out.innerHTML = `<div class="empty-state">${currentLang === 'en' ? 'Searching...' : 'جاري البحث...'}</div>`;
    await fetch30DayData();

    const inRange = (iso) => {
      const dk = (iso || '').slice(0, 10);
      return (!fromDate || dk >= fromDate) && (!toDate || dk <= toDate);
    };
    const myB = activeBranch ? normBranch(activeBranch.b) : '';
    const assigned = courierProfile?.assigned_branches || [];

    const reqs = allRequests30d.filter((r) => {
      if (String(r.item_code || '').trim() !== code) return false;
      if (!inRange(r.created_at)) return false;
      if (mode === 'pharmacy' && myB) {
        return normBranch(r.dest_branch) === myB || normBranch(r.source_branch) === myB;
      }
      if (mode === 'courier' && assigned.length > 0) {
        return assigned.includes(normBranch(r.dest_branch)) || assigned.includes(normBranch(r.source_branch));
      }
      return true;
    }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const cases = allCases30d.filter((c) => {
      if (!inRange(c.created_at)) return false;
      const hasItem = (c.items_summary || []).some((it) => String(it.code) === code);
      if (!hasItem) return false;
      if (mode === 'pharmacy' && myB) {
        return normBranch(c.dest_branch) === myB || normBranch(c.source_branch) === myB;
      }
      if (mode === 'courier' && assigned.length > 0) {
        return assigned.includes(normBranch(c.dest_branch)) || assigned.includes(normBranch(c.source_branch));
      }
      return true;
    }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    if (reqs.length === 0 && cases.length === 0) {
      out.innerHTML = `<div class="empty-state">${currentLang === 'en' ? `No transfers found for item #${code} in this date range.` : `لا توجد طلبات أو تحويلات للصنف #${code} في الفترة المحددة.`}</div>`;
      return;
    }

    const sampleName = reqs[0]?.item_name || '';
    const reqsHtml = reqs.map((r) => {
      const timeStr = r.created_at ? new Date(r.created_at).toLocaleDateString(fmtLocale(), { month: 'short', day: 'numeric' }) + ' · ' + new Date(r.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
      const routePill = r.target_type === 'pharmacy'
        ? `<span class="history-meta-pill route-pill-pharmacy">🏪 ${t('from_ph', { b: r.source_branch || '-' })} ← ${t('to_ph', { b: r.dest_branch })}</span>`
        : `<span class="history-meta-pill route-pill-courier">🚚 ${t('to_ph', { b: r.dest_branch })}${r.source_branch ? ` · ${t('from_ph', { b: r.source_branch })}` : ''}</span>`;
      const isPrepFull = r.status === 'prepared' && (Number(r.qty_fulfilled) || 0) >= (Number(r.qty_requested) || 1);
      const stCls = (r.status === 'fulfilled' || isPrepFull) ? 'fulfilled' : (r.status === 'not_found' ? 'not-found' : (r.status === 'prepared' ? 'prepared' : 'pending'));
      const stTxt = (r.status === 'fulfilled' || isPrepFull)
        ? t('status_fulfilled')
        : (r.status === 'not_found' ? t('status_not_found') : (r.status === 'prepared' ? (currentLang === 'en' ? 'Prepared' : 'تم التجهيز') : t('status_pending')));
      return `
        <div class="history-card status-${stCls}" data-item-card-id="${r.id}">
          <div class="history-card-top">
            <div class="history-card-main">
              <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
                data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
              <div class="item-row-info">
                ${formatItemTitleHtml(r.item_code, r.item_name)}
                ${buildQtyBoxesAndProgressHtml(r)}
              </div>
            </div>
            <span class="badge badge-${stCls}">${stTxt}</span>
          </div>
          <div class="history-meta-grid">
            ${routePill}
            ${r.order_code ? `<span class="history-meta-pill mono">${t('order_num')}: <b>${r.order_code}</b></span>` : ''}
            ${r.source_otp ? `<span class="otp-box-src mono" data-copy-otp="${r.source_otp}">OTP: ${r.source_otp} 📋</span>` : ''}
            <span class="history-meta-pill">🕒 <b>${timeStr}</b></span>
          </div>
        </div>
      `;
    }).join('');

    const casesHtml = cases.map((c) => {
      const cTime = c.created_at ? new Date(c.created_at).toLocaleDateString(fmtLocale(), { month: 'short', day: 'numeric' }) + ' · ' + new Date(c.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
      const matchIt = (c.items_summary || []).find((it) => String(it.code) === code);
      return `
        <div class="item-row" style="border-inline-start:4px solid var(--emerald);">
          <div class="item-row-info">
            <strong>📦 ${currentLang === 'en' ? 'Case' : 'كيس'} — ${matchIt ? `${matchIt.name} (×${matchIt.qty})` : `#${code}`} · 🕒 ${cTime}</strong>
            <div class="case-otp-boxes-row">
              <span class="otp-box-src mono" ${c.source_otp ? `data-copy-otp="${c.source_otp}"` : ''}>${t('from_ph', { b: c.source_branch })} · OTP: ${c.source_otp || '-'} ${c.source_otp ? '📋' : ''}</span>
              <span class="otp-box-dest mono" ${c.dest_otp ? `data-copy-otp="${c.dest_otp}"` : ''}>${t('to_ph', { b: c.dest_branch })} · OTP: ${c.dest_otp || '-'} ${c.dest_otp ? '📋' : ''}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    out.innerHTML = `
      <div class="ph-premium-report-card" style="margin-bottom:14px;">
        <div class="ph-premium-report-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="${formatImgUrl(code)}" alt="${sampleName}" style="width:48px;height:48px;object-fit:contain;background:#fff;border-radius:10px;padding:3px;border:1px solid var(--border);" />
            <div>
              ${formatItemTitleHtml(code, sampleName)}
              <span class="muted mono">#${code} · ${fromDate} → ${toDate}</span>
            </div>
          </div>
          <div class="ph-premium-stats-row">
            <span class="ph-premium-stat-pill mono">${reqs.length} ${currentLang === 'en' ? 'Requests' : 'طلب'}</span>
            <span class="ph-premium-stat-pill mono" style="color:var(--emerald);">${cases.length} ${t('case_unit')}</span>
          </div>
        </div>
      </div>
      <div class="courier-items-list">${reqsHtml}${casesHtml}</div>
    `;
  }

  async function runBranchTransferLookup(rawBranch, fromDate, toDate, out, mode) {
    const targetB = normBranch(rawBranch);
    if (!targetB) return showToast(currentLang === 'en' ? 'Enter a pharmacy number' : 'أدخل رقم الصيدلية');
    out.innerHTML = `<div class="empty-state">${currentLang === 'en' ? 'Searching...' : 'جاري البحث...'}</div>`;
    await fetch30DayData();

    const inRange = (iso) => {
      const dk = (iso || '').slice(0, 10);
      return (!fromDate || dk >= fromDate) && (!toDate || dk <= toDate);
    };
    const myB = activeBranch ? normBranch(activeBranch.b) : '';

    const reqs = allRequests30d.filter((r) => {
      if (!inRange(r.created_at)) return false;
      const src = normBranch(r.source_branch);
      const dst = normBranch(r.dest_branch);
      if (mode === 'pharmacy' && myB) {
        return (src === targetB && dst === myB) || (dst === targetB && src === myB) || (targetB === myB && (src === myB || dst === myB));
      }
      return src === targetB || dst === targetB;
    }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const cases = allCases30d.filter((c) => {
      if (!inRange(c.created_at)) return false;
      const src = normBranch(c.source_branch);
      const dst = normBranch(c.dest_branch);
      if (mode === 'pharmacy' && myB) {
        return (src === targetB && dst === myB) || (dst === targetB && src === myB) || (targetB === myB && (src === myB || dst === myB));
      }
      return src === targetB || dst === targetB;
    }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    if (reqs.length === 0 && cases.length === 0) {
      out.innerHTML = `<div class="empty-state">${currentLang === 'en' ? `No transfers found for Pharmacy #${targetB} in this date range.` : `لا توجد تحويلات للصيدلية #${targetB} في الفترة المحددة.`}</div>`;
      return;
    }

    const bInfo = getBranchInfo(targetB);
    const fromTargetCases = cases.filter((c) => normBranch(c.source_branch) === targetB);
    const toTargetCases = cases.filter((c) => normBranch(c.dest_branch) === targetB);
    const fromTargetReqs = reqs.filter((r) => normBranch(r.source_branch) === targetB);
    const toTargetReqs = reqs.filter((r) => normBranch(r.dest_branch) === targetB);
    const fromCount = fromTargetCases.length + fromTargetReqs.length;
    const toCount = toTargetCases.length + toTargetReqs.length;

    const renderBranchResults = (dirFilter = 'ALL') => {
      const fCases = dirFilter === 'FROM' ? fromTargetCases : (dirFilter === 'TO' ? toTargetCases : cases);
      const fReqs = dirFilter === 'FROM' ? fromTargetReqs : (dirFilter === 'TO' ? toTargetReqs : reqs);

      const casesHtml = fCases.map((c) => {
        const cTime = c.created_at ? new Date(c.created_at).toLocaleDateString(fmtLocale(), { month: 'short', day: 'numeric' }) + ' · ' + new Date(c.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
        return `
          <div class="item-row" style="border-inline-start:4px solid var(--emerald);">
            <div class="item-row-info">
              <strong>📦 ${currentLang === 'en' ? 'Completed Case' : 'كيس تحويل مكتمل'} · 🕒 ${cTime}</strong>
              <div class="case-otp-boxes-row">
                <span class="otp-box-src mono" ${c.source_otp ? `data-copy-otp="${c.source_otp}"` : ''}>${t('from_ph', { b: c.source_branch })} · OTP: ${c.source_otp || '-'} ${c.source_otp ? '📋' : ''}</span>
                <span class="otp-box-dest mono" ${c.dest_otp ? `data-copy-otp="${c.dest_otp}"` : ''}>${t('to_ph', { b: c.dest_branch })} · OTP: ${c.dest_otp || '-'} ${c.dest_otp ? '📋' : ''}</span>
              </div>
              <div class="muted">${(c.items_summary || []).map((x) => `${x.name} (×${x.qty})`).join(' · ')}</div>
            </div>
            ${c.order_url ? `<a href="${c.order_url}" target="_blank" rel="noopener" class="btn-outline">${t('order_link')}</a>` : ''}
          </div>
        `;
      }).join('');

      const reqsHtml = fReqs.map((r) => {
        const timeStr = r.created_at ? new Date(r.created_at).toLocaleDateString(fmtLocale(), { month: 'short', day: 'numeric' }) + ' · ' + new Date(r.created_at).toLocaleTimeString(fmtLocale(), { hour: '2-digit', minute: '2-digit' }) : '';
        const isPrepFull = r.status === 'prepared' && (Number(r.qty_fulfilled) || 0) >= (Number(r.qty_requested) || 1);
        const stCls = (r.status === 'fulfilled' || isPrepFull) ? 'fulfilled' : (r.status === 'not_found' ? 'not-found' : (r.status === 'prepared' ? 'prepared' : 'pending'));
        const stTxt = (r.status === 'fulfilled' || isPrepFull)
          ? t('status_fulfilled')
          : (r.status === 'not_found' ? t('status_not_found') : (r.status === 'prepared' ? (currentLang === 'en' ? 'Prepared' : 'تم التجهيز') : t('status_pending')));

        const relCase = r.case_id ? cases.find((c) => c.id === r.case_id) : null;
        const srcOtp = r.source_otp || relCase?.source_otp || '';
        const destOtp = relCase?.dest_otp || '';

        return `
          <div class="history-card status-${stCls}">
            <div class="history-card-top">
              <div class="history-card-main">
                <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
                  data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
                <div class="item-row-info">
                  ${formatItemTitleHtml(r.item_code, r.item_name)}
                  ${buildQtyBoxesAndProgressHtml(r)}
                </div>
              </div>
              <span class="badge badge-${stCls}">${stTxt}</span>
            </div>
            <div class="history-meta-grid">
              <span class="otp-box-src mono" ${srcOtp ? `data-copy-otp="${srcOtp}"` : ''}>${t('from_ph', { b: r.source_branch || '-' })}${srcOtp ? ` · OTP: ${srcOtp} 📋` : ''}</span>
              <span class="otp-box-dest mono" ${destOtp ? `data-copy-otp="${destOtp}"` : ''}>${t('to_ph', { b: r.dest_branch })}${destOtp ? ` · OTP: ${destOtp} 📋` : ''}</span>
              ${r.order_code ? `<span class="history-meta-pill mono">${t('order_num')}: <b>${r.order_code}</b></span>` : ''}
              <span class="history-meta-pill">🕒 <b>${timeStr}</b></span>
            </div>
          </div>
        `;
      }).join('');

      const listContainer = out.querySelector('.branch-lookup-results-list');
      if (listContainer) {
        listContainer.innerHTML = (casesHtml + reqsHtml) || `<div class="empty-state">${currentLang === 'en' ? 'No transfers in this direction.' : 'لا توجد تحويلات في هذا الاتجاه.'}</div>`;
      }
    };

    const fromBoxLabel = mode === 'pharmacy' && myB
      ? (currentLang === 'en' ? `📥 From #${targetB} → To You (#${myB})` : `📥 تحويلات من صيدلية #${targetB} ← إليك (#${myB})`)
      : (currentLang === 'en' ? `📥 From #${targetB}` : `📥 تحويلات من صيدلية #${targetB}`);
    const toBoxLabel = mode === 'pharmacy' && myB
      ? (currentLang === 'en' ? `📤 From You (#${myB}) → To #${targetB}` : `📤 تحويلات منك (#${myB}) ← إلى صيدلية #${targetB}`)
      : (currentLang === 'en' ? `📤 To #${targetB}` : `📤 تحويلات إلى صيدلية #${targetB}`);

    out.innerHTML = `
      <div class="ph-premium-report-card" style="margin-bottom:14px;">
        <div class="ph-premium-report-head">
          <div>
            <strong style="font-size:1rem;">🏥 ${bInfo.t} (#${targetB})</strong>
            <div class="muted mono" style="font-size:0.78rem;">${fromDate} → ${toDate}</div>
          </div>
          <div class="tabs lookup-dir-tabs" style="background:var(--surface);border:1px solid var(--border);">
            <button type="button" class="tab-btn active" data-dir="ALL">${currentLang === 'en' ? `All (${fromCount + toCount})` : `الكل (${fromCount + toCount})`}</button>
            <button type="button" class="tab-btn" data-dir="FROM">${fromBoxLabel} (${fromCount})</button>
            <button type="button" class="tab-btn" data-dir="TO">${toBoxLabel} (${toCount})</button>
          </div>
        </div>
      </div>
      <div class="courier-items-list branch-lookup-results-list"></div>
    `;
    renderBranchResults('ALL');

    out.querySelector('.lookup-dir-tabs')?.addEventListener('click', (e) => {
      const dBtn = e.target.closest('[data-dir]');
      if (!dBtn) return;
      out.querySelectorAll('.lookup-dir-tabs [data-dir]').forEach((b) => b.classList.remove('active'));
      dBtn.classList.add('active');
      renderBranchResults(dBtn.dataset.dir);
    });
  }

  function wireOrderLookupTab(prefix, mode) {
    const inp = $(`${prefix}-order-lookup-input`);
    const btn = $(`${prefix}-order-lookup-btn`);
    const pasteBtn = $(`${prefix}-order-paste-btn`);
    const out = $(`${prefix}-order-lookup-result`);
    const modesWrap = $(`${prefix}-lookup-modes`);
    const fromEl = $(`${prefix}-lookup-from`);
    const toEl = $(`${prefix}-lookup-to`);
    if (!inp || !btn || !out) return;

    const todayIso = new Date().toISOString().slice(0, 10);
    const minIso = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
    if (fromEl) { fromEl.min = minIso; fromEl.max = todayIso; fromEl.value = minIso; }
    if (toEl) { toEl.min = minIso; toEl.max = todayIso; toEl.value = todayIso; }

    let activeLookupMode = 'drs';
    if (modesWrap) {
      modesWrap.addEventListener('click', (e) => {
        const mBtn = e.target.closest('[data-lookup-mode]');
        if (!mBtn) return;
        modesWrap.querySelectorAll('[data-lookup-mode]').forEach((b) => b.classList.remove('active'));
        mBtn.classList.add('active');
        activeLookupMode = mBtn.dataset.lookupMode;
        if (activeLookupMode === 'drs') inp.placeholder = currentLang === 'en' ? 'e.g. 10345649' : 'مثال: 10345649';
        else if (activeLookupMode === 'item') inp.placeholder = currentLang === 'en' ? 'e.g. 105039' : 'مثال: 105039';
        else inp.placeholder = currentLang === 'en' ? 'e.g. 443' : 'مثال: 443';
      });
    }

    const executeLookup = () => {
      const val = inp.value.trim();
      const fDate = fromEl ? fromEl.value : minIso;
      const tDate = toEl ? toEl.value : todayIso;
      if (activeLookupMode === 'item') return runItemCodeLookup(val, fDate, tDate, out, mode);
      if (activeLookupMode === 'branch') return runBranchTransferLookup(val, fDate, tDate, out, mode);
      return runStandaloneOrderLookup(`${prefix}-order-lookup-input`, `${prefix}-order-lookup-result`, mode);
    };

    btn.addEventListener('click', executeLookup);
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeLookup();
      }
    });
    if (pasteBtn) {
      pasteBtn.addEventListener('click', async () => {
        try {
          const clip = (await navigator.clipboard.readText() || '').trim();
          if (!clip) return showToast('الحافظة فارغة');
          inp.value = clip;
          executeLookup();
        } catch (_) {
          showToast('اسمح للمتصفح بقراءة الحافظة أو الصق الرقم يدوياً');
        }
      });
    }

    out.addEventListener('click', (e) => {
      const zoomEl = e.target.closest('[data-zoom-src]');
      if (zoomEl) return openZoomModal(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomTitle, zoomEl.dataset.zoomMeta);

      const d = out._lastDrsData;
      if (!d) return;

      if (e.target.closest('.drs-add-one-btn')) {
        const row = e.target.closest('[data-drs-code]');
        const img = row.querySelector('img')?.src || '';
        addToDraftOrder({
          code: row.dataset.drsCode,
          name: row.dataset.drsName,
          image: img,
          sourceBranch: d.fromBranch || ''
        }, Number(row.dataset.drsQty) || 1, e.target.closest('.drs-add-one-btn'));
      } else if (e.target.closest('.drs-add-all-draft-btn')) {
        out.querySelectorAll('[data-drs-code]').forEach((row) => {
          addToDraftOrder({
            code: row.dataset.drsCode,
            name: row.dataset.drsName,
            image: row.querySelector('img')?.src || '',
            sourceBranch: d.fromBranch || ''
          }, Number(row.dataset.drsQty) || 1, null);
        });
        showToast(`تمت إضافة ${d.items.length} صنف إلى الطلب الحالي`);
      } else if (e.target.closest('.drs-use-for-case-btn')) {
        $('case-source-branch').value = d.fromBranch || '';
        $('case-dest-branch').value = d.toBranch || '';
        $('case-order-url').value = `https://webservices.al-dawaa.com/drs/pdf.transfer.php?orderId=${d.orderId}`;
        drsExtractedItems = d.items;
        $('otp-selected-items-qty').innerHTML = d.items.map((it) => `
          <div class="otp-qty-row">
            <div style="flex:1;">${formatItemTitleHtml(it.code, it.name)}<span class="mono muted">#${it.code}</span></div>
            <input type="number" min="1" value="${it.qty}" data-drs-qty-for="${it.code}" />
          </div>
        `).join('');
        $('otp-modal').classList.remove('hidden');
      }
    });
  }
  wireOrderLookupTab('ph', 'pharmacy');
  wireOrderLookupTab('cr', 'courier');

  function parseSmsAndFetch(txtInput) {
    const txt = String(txtInput !== undefined ? txtInput : $('drs-sms-input').value);
    const lines = txt.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const otpPairs = [];
    for (const line of lines) {
      const m = line.match(/^([A-Za-z]?\d{1,5})\s+OTP\s*[:：]\s*(\d{3,8})/i);
      if (m) otpPairs.push({ branch: m[1].replace(/^P0*/i, ''), otp: m[2] });
    }
    if (otpPairs.length >= 1) {
      $('case-source-branch').value = otpPairs[0].branch;
      $('case-source-otp').value = otpPairs[0].otp;
    }
    if (otpPairs.length >= 2) {
      $('case-dest-branch').value = otpPairs[1].branch;
      $('case-dest-otp').value = otpPairs[1].otp;
    }
    const urlMatch = txt.match(/https?:\/\/\S+/i);
    const oid = extractDrsOrderId(urlMatch ? urlMatch[0] : txt);
    if (urlMatch) {
      $('case-order-url').value = urlMatch[0];
    } else if (oid) {
      $('case-order-url').value = `https://webservices.al-dawaa.com/drs/pdf.transfer.php?orderId=${oid}`;
    }
    if (oid) {
      fetchAndParseDrsPdf(oid);
    } else {
      showToast('تم استخراج أرقام الصيدليات والـ OTP تلقائياً');
    }
  }

  if ($('fetch-drs-pdf-btn')) {
    $('fetch-drs-pdf-btn').addEventListener('click', () => {
      const orderId = extractDrsOrderId($('case-order-url').value || $('drs-sms-input').value);
      fetchAndParseDrsPdf(orderId);
    });
  }
  if ($('case-order-url')) {
    $('case-order-url').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const orderId = extractDrsOrderId($('case-order-url').value);
        fetchAndParseDrsPdf(orderId);
      }
    });
  }
  if ($('paste-clipboard-btn')) {
    $('paste-clipboard-btn').addEventListener('click', () => tryAutoPasteClipboard(false));
  }
  $('parse-sms-btn').addEventListener('click', () => parseSmsAndFetch());

  $('save-case-btn').addEventListener('click', async () => {
    const srcBranch = $('case-source-branch').value.trim();
    const srcOtp = $('case-source-otp').value.trim();
    const destBranch = $('case-dest-branch').value.trim();
    const destOtp = $('case-dest-otp').value.trim();
    const orderUrl = $('case-order-url').value.trim();
    if (!srcBranch || !destBranch) return showToast('أدخل صيدلية المصدر والوجهة');

    const chosen = allRequests30d.filter((r) => selectedItemIds.has(r.id));
    let summary = chosen.map((r) => {
      const qInp = document.querySelector(`[data-qty-for="${r.id}"]`);
      const qtyTaken = Number(qInp?.value) || r.qty_requested;
      return { id: r.id, code: r.item_code, name: r.item_name, qty: qtyTaken };
    });
    if (summary.length === 0 && drsExtractedItems.length > 0) {
      summary = drsExtractedItems.map((it) => {
        const qInp = document.querySelector(`[data-drs-qty-for="${it.code}"]`);
        return { id: null, code: it.code, name: it.name, qty: Number(qInp?.value) || it.qty };
      });
    }

    // Deduplicate: check if a case with same (dest_branch, source_branch, source_otp, dest_otp) already exists
    const dupCase = allCases30d.find((c) =>
      normBranch(c.dest_branch) === normBranch(destBranch) &&
      normBranch(c.source_branch) === normBranch(srcBranch) &&
      String(c.source_otp || '') === String(srcOtp || '') &&
      String(c.dest_otp || '') === String(destOtp || '')
    );

    if (dupCase) {
      const mergedSummary = [...(dupCase.items_summary || [])];
      summary.forEach((s) => {
        const hit = mergedSummary.find((x) => String(x.code) === String(s.code));
        if (hit) hit.qty = Math.max(Number(hit.qty) || 0, Number(s.qty) || 0);
        else mergedSummary.push(s);
      });
      if (sb) {
        try {
          await sb.from('transfer_cases').update({ items_summary: mergedSummary }).eq('id', dupCase.id);
          for (const s of summary) {
            const orig = chosen.find((c) => c.id === s.id);
            if (!orig) continue;
            const newFulfilled = (orig.qty_fulfilled || 0) + s.qty;
            const newStatus = newFulfilled >= orig.qty_requested ? 'fulfilled' : 'partial';
            await sb.from('transfer_requests').update({ qty_fulfilled: newFulfilled, status: newStatus, case_id: dupCase.id }).eq('id', orig.id);
          }
        } catch (_) {}
      }
      selectedItemIds.clear();
      $('otp-modal').classList.add('hidden');
      showToast('تم دمج الأصناف في الكيس المسجل بنفس الـ OTP (بدون تكرار)');
      renderCourierDashboard();
      return;
    }

    const caseObj = {
      id: crypto.randomUUID ? crypto.randomUUID() : `case-${Date.now()}`,
      dest_branch: destBranch,
      source_branch: srcBranch,
      source_otp: srcOtp,
      dest_otp: destOtp,
      order_url: orderUrl,
      raw_sms: $('drs-sms-input').value.trim(),
      courier_code: courierProfile?.courier_code || '',
      items_summary: summary,
      created_at: new Date().toISOString()
    };

    // Save locally + Supabase
    const localC = JSON.parse(localStorage.getItem(LS_LOCAL_CASES) || '[]');
    localC.unshift(caseObj);
    localStorage.setItem(LS_LOCAL_CASES, JSON.stringify(localC));

    const localR = JSON.parse(localStorage.getItem(LS_LOCAL_REQS) || '[]');
    for (const s of summary) {
      const idx = localR.findIndex((x) => x.id === s.id);
      if (idx !== -1) {
        localR[idx].qty_fulfilled = (localR[idx].qty_fulfilled || 0) + s.qty;
        localR[idx].status = localR[idx].qty_fulfilled >= localR[idx].qty_requested ? 'fulfilled' : 'partial';
        localR[idx].case_id = caseObj.id;
      }
    }
    localStorage.setItem(LS_LOCAL_REQS, JSON.stringify(localR));

    if (sb) {
      try {
        const { data: insertedCase } = await sb.from('transfer_cases').insert([{
          dest_branch: caseObj.dest_branch,
          source_branch: caseObj.source_branch,
          source_otp: caseObj.source_otp,
          dest_otp: caseObj.dest_otp,
          order_url: caseObj.order_url,
          raw_sms: caseObj.raw_sms,
          courier_code: caseObj.courier_code,
          items_summary: caseObj.items_summary
        }]).select().single();

        for (const s of summary) {
          const orig = chosen.find((c) => c.id === s.id);
          if (!orig) continue;
          const newFulfilled = (orig.qty_fulfilled || 0) + s.qty;
          const newStatus = newFulfilled >= orig.qty_requested ? 'fulfilled' : 'partial';
          await sb.from('transfer_requests').update({
            qty_fulfilled: newFulfilled,
            status: newStatus,
            case_id: insertedCase?.id || null
          }).eq('id', orig.id);
        }
      } catch (e) { console.warn(e); }
    }

    selectedItemIds.clear();
    $('otp-modal').classList.add('hidden');
    showToast('تم حفظ الكيس والـ OTP بنجاح');
    renderCourierDashboard();
  });

  // ==================== REPORT & WHATSAPP ====================
  $('open-report-modal-btn').addEventListener('click', () => {
    const filterVal = $('courier-branch-filter').value;
    const branch = filterVal === 'ALL' ? (courierProfile?.assigned_branches?.[0] || '') : filterVal;
    const info = getBranchInfo(branch);
    const cases = allCases30d.filter((c) => String(c.dest_branch) === String(branch));
    const pending = allRequests30d.filter((r) => String(r.dest_branch) === String(branch) && r.status !== 'fulfilled' && r.status !== 'not_found');
    const notFound = allRequests30d.filter((r) => String(r.dest_branch) === String(branch) && r.status === 'not_found');

    let text = `📦 *تقرير تنقلات صيدلية #${branch} (${info.t})*\n`;
    text += `📅 ${new Date().toLocaleDateString('ar-EG')}\n`;
    text += `──────────────\n`;
    text += `✅ *عدد الأكياس الجاهزة:* ${cases.length}\n`;
    cases.forEach((c, i) => {
      text += `\n*كيس ${i + 1}:* من صيدلية #${c.source_branch}\n`;
      if (c.source_otp) text += `• Source OTP: ${c.source_otp}\n`;
      if (c.dest_otp) text += `• Dest OTP: ${c.dest_otp}\n`;
      (c.items_summary || []).forEach((it) => { text += `  - ${it.name} (×${it.qty})\n`; });
    });

    text += `\n⏳ *أصناف لم تصل بعد (${pending.length}):*\n`;
    if (pending.length === 0) {
      text += `لا توجد نواقص متبقية.\n`;
    } else {
      pending.forEach((p) => { text += `• ${p.item_name} (#${p.item_code}) — متبقي ${p.qty_requested - (p.qty_fulfilled || 0)}\n`; });
    }
    if (notFound.length > 0) {
      text += `\n❌ *أصناف لم تتوفر / ناقص (${notFound.length}):*\n`;
      notFound.forEach((p) => { text += `• ${p.item_name} (#${p.item_code})\n`; });
    }

    $('report-preview-text').value = text;
    $('whatsapp-report-link').href = `https://wa.me/?text=${encodeURIComponent(text)}`;
    $('report-modal').classList.remove('hidden');
  });

  $('close-report-btn').addEventListener('click', () => $('report-modal').classList.add('hidden'));
  $('copy-report-btn').addEventListener('click', () => {
    navigator.clipboard?.writeText($('report-preview-text').value);
    showToast('تم نسخ التقرير');
  });

  // ==================== KINETIC MONO LOGO ANIMATION ====================
  if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.from('#logo-dot', { scale: 0, y: -40, duration: 0.6, ease: 'back.out(2)' });
    gsap.from(['#logo-m', '#logo-o1', '#logo-n', '#logo-o2'], {
      opacity: 0, y: -18, duration: 0.45, stagger: 0.06, ease: 'power3.out'
    });
  }

  if (window.lucide) lucide.createIcons();

  // ==================== NOTIFICATIONS, CAMERA & CHIME SOUND ====================
  function playIncomingChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const notes = [1046.5, 1318.5, 1568.0]; // C6 -> E6 -> G6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.11);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.11 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.11 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.11);
        osc.stop(ctx.currentTime + i * 0.11 + 0.36);
      });
    } catch (_) {}
  }

  async function requestBrowserPermissions(withCamera = false) {
    if ('Notification' in window && Notification.permission === 'default') {
      try { await Notification.requestPermission(); } catch (_) {}
    }
    if (withCamera && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        stream.getTracks().forEach((t) => t.stop());
      } catch (_) {}
    }
  }

  function syncAlertsButtonState(forceActive = false) {
    const btn = $('enable-alerts-btn');
    if (!btn) return;
    const nPerm = 'Notification' in window ? Notification.permission : 'unsupported';
    const savedOn = localStorage.getItem('mono_alerts_enabled') === '1';
    btn.classList.remove('alerts-active', 'alerts-denied');
    if (nPerm === 'granted' || (forceActive && nPerm !== 'denied') || (savedOn && nPerm !== 'denied')) {
      btn.classList.add('alerts-active');
      btn.title = currentLang === 'en' ? 'Alerts Enabled ✓' : 'الإشعارات مفعّلة ✓';
    } else if (nPerm === 'denied') {
      btn.classList.add('alerts-denied');
      btn.title = currentLang === 'en' ? 'Alerts Blocked' : 'الإشعارات محظورة';
    } else {
      btn.title = currentLang === 'en' ? 'Enable Alerts' : 'تفعيل الإشعارات';
    }
  }

  if ($('enable-alerts-btn')) {
    syncAlertsButtonState();
    $('enable-alerts-btn').addEventListener('click', async () => {
      await requestBrowserPermissions(true);
      playIncomingChime();
      localStorage.setItem('mono_alerts_enabled', '1');
      syncAlertsButtonState(true);
      const nStatus = 'Notification' in window ? Notification.permission : 'unsupported';
      showToast(nStatus === 'granted' ? 'تم تفعيل الإشعارات والصوت والكاميرا بنجاح' : 'تم تفعيل التنبيهات الصوتية والكاميرا');
    });
  }

  // Request Notification permission on first user click/tap anywhere
  const oncePerm = () => {
    requestBrowserPermissions(false);
    document.removeEventListener('pointerdown', oncePerm);
  };
  document.addEventListener('pointerdown', oncePerm, { once: true });

  function notifyIncomingRequest(row) {
    playIncomingChime();
    const msg = `طلب جديد من صيدلية #${row.dest_branch}: ${row.item_name} (الكمية: ${row.qty_requested})`;
    showToast(msg);
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification('MONO TRANSFERS — طلب دواء جديد', { body: msg });
      } catch (_) {}
    }
  }

  // ==================== SUPABASE REALTIME LIVE SYNC ====================
  let _rtTimer = null;
  function scheduleRealtimeRefresh(fn) {
    clearTimeout(_rtTimer);
    _rtTimer = setTimeout(fn, 300);
  }

  function initRealtimeSync() {
    if (!sb || typeof sb.channel !== 'function') return;
    sb.channel('mono-transfers-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'couriers' }, () => {
        if (activeBranch) resolveBranchCourier(activeBranch.b);
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transfer_requests' }, (payload) => {
        const row = (payload && (payload.new || payload.old)) || {};
        const dst = normBranch(row.dest_branch);
        const src = normBranch(row.source_branch);
        if (activeBranch && payload?.new && src === normBranch(activeBranch.b) && payload.new.status === 'pending') {
          notifyIncomingRequest(payload.new);
        }
        if ($('view-courier')?.classList.contains('active') && courierProfile) {
          const assigned = (courierProfile.assigned_branches || []).map(normBranch);
          if (!dst || assigned.includes(dst)) {
            scheduleRealtimeRefresh(() => fetch30DayData(true).then(renderCourierDashboard));
          }
        } else if ($('view-pharmacy')?.classList.contains('active') && activeBranch) {
          const myB = normBranch(activeBranch.b);
          if (!dst || dst === myB || src === myB) {
            scheduleRealtimeRefresh(() => fetch30DayData(true).then(() => { loadPharmacyHistory(); loadPharmacyIncoming(); }));
          }
        } else if ($('view-landing')?.classList.contains('active')) {
          scheduleRealtimeRefresh(refreshKPIs);
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transfer_cases' }, (payload) => {
        const row = (payload && (payload.new || payload.old)) || {};
        const dst = normBranch(row.dest_branch);
        const src = normBranch(row.source_branch);
        if ($('view-courier')?.classList.contains('active') && courierProfile) {
          const assigned = (courierProfile.assigned_branches || []).map(normBranch);
          if (!dst || assigned.includes(dst)) {
            scheduleRealtimeRefresh(() => fetch30DayData(true).then(renderCourierDashboard));
          }
        } else if ($('view-pharmacy')?.classList.contains('active') && activeBranch) {
          const myB = normBranch(activeBranch.b);
          if (!dst || dst === myB || src === myB) {
            scheduleRealtimeRefresh(() => fetch30DayData(true).then(loadPharmacyHistory));
          }
        } else if ($('view-landing')?.classList.contains('active')) {
          scheduleRealtimeRefresh(refreshKPIs);
        }
      })
      .subscribe();
  }
  initRealtimeSync();
  applyLanguage();

  // Auto-resume existing session if logged in (with strict validation)
  try {
    const savedPh = localStorage.getItem(LS_PHARMACY_SESSION);
    const savedCr = localStorage.getItem(LS_COURIER);
    if (savedPh) {
      const bObj = JSON.parse(savedPh);
      if (bObj && normBranch(bObj.b)) {
        const cleanBranch = getBranchInfo(normBranch(bObj.b));
        selectActivePharmacy(cleanBranch);
        updateTopbarSession(t('ph_badge', { b: cleanBranch.b }));
        switchView('pharmacy');
      } else {
        localStorage.removeItem(LS_PHARMACY_SESSION);
        refreshKPIs();
      }
    } else if (savedCr) {
      const cObj = JSON.parse(savedCr);
      if (cObj && cObj.courier_code) {
        updateTopbarSession(t('cr_badge', { c: String(cObj.courier_code).trim() }));
        switchView('courier');
      } else {
        localStorage.removeItem(LS_COURIER);
        refreshKPIs();
      }
    } else {
      refreshKPIs();
    }
  } catch (_) {
    localStorage.removeItem(LS_PHARMACY_SESSION);
    localStorage.removeItem(LS_COURIER);
    refreshKPIs();
  }
})();
