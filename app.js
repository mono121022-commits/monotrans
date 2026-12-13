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
  function updateTopbarSession(label) {
    const badge = $('topbar-session-badge');
    const logoutBtn = $('topbar-logout-btn');
    if (label) {
      badge.textContent = label;
      badge.classList.remove('hidden');
      logoutBtn.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
      logoutBtn.classList.add('hidden');
    }
  }

  function switchView(name) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    $(`view-${name}`)?.classList.add('active');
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

  async function fetch30DayData() {
    const cutoff = thirtyDaysAgoIso();
    let reqs = [];
    let cases = [];
    if (sb) {
      try {
        const [rRes, cRes] = await Promise.all([
          sb.from('transfer_requests').select('*').gte('created_at', cutoff).order('created_at', { ascending: false }),
          sb.from('transfer_cases').select('*').gte('created_at', cutoff).order('created_at', { ascending: false })
        ]);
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
  }

  async function refreshKPIs() {
    await fetch30DayData();
    $('kpi-branches').textContent = PHARMACIES.length || 969;
    $('kpi-pending').textContent = allRequests30d.filter((r) => r.status !== 'fulfilled').length;
    $('kpi-cases').textContent = allCases30d.length;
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
        dd.innerHTML = `<div class="dropdown-item"><span>غير موجود في القائمة — اضغط إضافة يدوية لرقم "${q}"</span></div>`;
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
    $('ph-selected-banner').classList.remove('hidden');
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
    const en = (m && m.e) || fallbackName || `صنف #${code}`;
    const ar = (m && m.a) || '';
    return `
      <strong dir="ltr" style="display:block;text-align:start;">${en}</strong>
      ${ar && ar !== en ? `<div class="med-en-name" dir="auto">${ar}</div>` : ''}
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
    const rows = allRequests30d.filter((r) => normBranch(r.source_branch) === myB && r.status !== 'fulfilled');
    if (badge) {
      badge.textContent = rows.length;
      badge.classList.toggle('hidden', rows.length === 0);
    }
    if (rows.length === 0) {
      list.innerHTML = '<div class="empty-state">لا توجد أصناف مطلوبة من صيدليتك حالياً.</div>';
      return;
    }
    list.innerHTML = rows.map((r) => {
      const isPrep = r.status === 'prepared';
      return `
        <div class="item-row" data-inc-id="${r.id}">
          <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
            data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
          <div class="item-row-info">
            ${formatItemTitleHtml(r.item_code, r.item_name)}
            <div class="muted mono">مطلوب لصيدلية #${r.dest_branch} · الكمية: ${r.qty_requested} ${r.order_code ? `· ${r.order_code}` : ''}</div>
          </div>
          <div class="prep-otp-group">
            <input type="text" class="source-branch-mini prep-otp-input mono" value="${r.source_otp || ''}" placeholder="OTP (اختياري)" title="أدخل رمز OTP التحضير (اختياري)" />
            ${isPrep
              ? `<button type="button" class="btn-outline save-prep-otp-btn" data-req-id="${r.id}">تم التجهيز ✓ (حفظ OTP)</button>`
              : `<button type="button" class="btn-primary mark-prepared-btn" data-req-id="${r.id}">تم التجهيز</button>`}
          </div>
        </div>
      `;
    }).join('');
  }

  if ($('refresh-ph-incoming')) $('refresh-ph-incoming').addEventListener('click', loadPharmacyIncoming);
  if ($('ph-incoming-list')) {
    $('ph-incoming-list').addEventListener('click', async (e) => {
      const zoomEl = e.target.closest('[data-zoom-src]');
      if (zoomEl) return openZoomModal(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomTitle, zoomEl.dataset.zoomMeta);
      const btn = e.target.closest('.mark-prepared-btn, .save-prep-otp-btn');
      if (!btn) return;
      const reqId = btn.dataset.reqId;
      const rowEl = btn.closest('[data-inc-id]');
      const otpInp = rowEl ? rowEl.querySelector('.prep-otp-input') : null;
      const sourceOtp = otpInp ? otpInp.value.trim() : '';

      const local = JSON.parse(localStorage.getItem(LS_LOCAL_REQS) || '[]');
      const idx = local.findIndex((r) => r.id === reqId);
      if (idx !== -1) {
        local[idx].status = 'prepared';
        if (sourceOtp) local[idx].source_otp = sourceOtp;
        localStorage.setItem(LS_LOCAL_REQS, JSON.stringify(local));
      }
      if (sb) {
        try {
          const patch = { status: 'prepared' };
          if (sourceOtp) patch.source_otp = sourceOtp;
          await sb.from('transfer_requests').update(patch).eq('id', reqId);
        } catch (_) {}
      }
      showToast(sourceOtp ? `تم تأكيد التجهيز وحفظ OTP (${sourceOtp})` : 'تم تأكيد تجهيز الصنف للصيدلية الطالبة');
      loadPharmacyIncoming();
    });
  }

  async function loadPharmacyHistory() {
    const list = $('ph-history-list');
    if (!activeBranch) {
      list.innerHTML = '<div class="empty-state">اختر الصيدلية لعرض سجل آخر 30 يوماً.</div>';
      return;
    }
    await fetch30DayData();
    const rows = allRequests30d.filter((r) => String(r.dest_branch) === String(activeBranch.b));
    if (rows.length === 0) {
      list.innerHTML = '<div class="empty-state">لا توجد طلبات مسجلة لهذه الصيدلية خلال آخر 30 يوماً.</div>';
      return;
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
      const dayLabel = dayKey === todayKey
        ? `اليوم (${dayKey})`
        : (dayKey === yestKey ? `أمس (${dayKey})` : new Date(dayKey).toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }));

      const rowsHtml = dayRows.map((r) => {
        const badgeCls = r.status === 'fulfilled'
          ? 'badge-fulfilled'
          : (r.status === 'prepared' ? 'badge-prepared' : (r.status === 'partial' ? 'badge-partial' : 'badge-pending'));
        const statusTxt = r.status === 'fulfilled'
          ? 'تم التسليم'
          : (r.status === 'prepared'
            ? `تم التجهيز من صيدلية #${r.source_branch || '-'}${r.source_otp ? ` · OTP: ${r.source_otp}` : ''}`
            : (r.status === 'partial' ? `جزئي (${r.qty_fulfilled}/${r.qty_requested})` : 'قيد الانتظار'));

        const courierText = r.courier_code
          ? getCourierDisplayName(r.courier_code)
          : (assignedCouriersForBranch.length > 0 ? assignedCouriersForBranch.map((c) => `${c.name || 'مندوب'} (ID: ${c.courier_code})`).join(' · ') : 'المندوب');
        let routeLabel = `مُرسل إلى: ${courierText}`;
        if (r.target_type === 'pharmacy') {
          routeLabel = `مطلوب من: صيدلية #${r.source_branch || '-'}`;
        } else if (r.target_type === 'both' || r.source_branch) {
          routeLabel = `مُرسل إلى: ${courierText} + صيدلية #${r.source_branch}`;
        }

        return `
          <div class="item-row">
            <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
              data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code}" />
            <div class="item-row-info">
              ${formatItemTitleHtml(r.item_code, r.item_name)}
              <div class="muted mono">#${r.item_code} · الكمية: ${r.qty_requested} ${r.order_code ? `· ${r.order_code}` : ''} · 🕒 ${new Date(r.created_at).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div>
              <div class="route-box" dir="auto">${routeLabel}</div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="badge ${badgeCls}">${statusTxt}</span>
              <button type="button" class="btn-danger-outline del-req-btn" data-del-req="${r.id}" title="حذف">حذف</button>
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="history-day-group">
          <div class="history-day-header">
            <span>${dayLabel}</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="mono muted">${dayRows.length} صنف</span>
              <button type="button" class="btn-danger-outline del-day-btn" data-del-day="${dayKey}" data-del-branch="${activeBranch.b}">حذف اليوم</button>
            </div>
          </div>
          ${rowsHtml}
        </div>
      `;
    }).join('');
  }
  $('refresh-ph-history').addEventListener('click', loadPharmacyHistory);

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

  $('courier-logout-btn').addEventListener('click', () => {
    localStorage.removeItem(LS_COURIER);
    courierProfile = null;
    loadCourierSession();
  });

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

  $('manage-branches-btn').addEventListener('click', () => {
    renderAssignedChips();
    $('branches-modal').classList.remove('hidden');
  });
  $('close-branches-btn').addEventListener('click', () => {
    $('branches-modal').classList.add('hidden');
    renderCourierDashboard();
  });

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
  $('refresh-courier-btn').addEventListener('click', renderCourierDashboard);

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
      const pending = allRequests30d.filter((r) => String(r.dest_branch) === String(b) && r.status !== 'fulfilled');
      const cases = allCases30d.filter((c) => String(c.dest_branch) === String(b));
      const needsToday = pending.length > 0;
      if (needsToday) needsCount++; else clearCount++;
      if (courierStatusFilter === 'NEEDS' && !needsToday) return '';
      if (courierStatusFilter === 'CLEAR' && needsToday) return '';
      const mapHref = info.m || `https://www.google.com/maps/search/?api=1&query=${info.lat},${info.lng}`;
      return `
        <div class="branch-status-card ${needsToday ? 'needs' : 'clear'}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong>${info.t}</strong>
            <span class="mono muted">#${b}</span>
          </div>
          <span class="muted">${info.c} · ${needsToday ? `محتاجة ${pending.length} صنف` : 'لا توجد نواقص'} · ${cases.length} كيس</span>
          <div style="display:flex;gap:8px;margin-top:4px;">
            <a href="${mapHref}" target="_blank" rel="noopener" class="btn-map" style="flex:1;padding:7px;">
              <i data-lucide="map-pin"></i><span>اللوكيشن</span>
            </a>
            <button type="button" class="btn-outline filter-pick-btn" data-pick="${b}" style="flex:1;padding:7px;">عرض الأصناف</button>
          </div>
        </div>
      `;
    }).join('');
    $('courier-branches-grid').innerHTML = cardsHtml || '<div class="empty-state">لا توجد صيدليات مطابقة للتصفية المحددة.</div>';

    $('count-needs').textContent = needsCount;
    $('count-clear').textContent = clearCount;
    if (window.lucide) lucide.createIcons();
    renderCourierFilteredData();
  }

  $('courier-branches-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pick-btn');
    if (!btn) return;
    const b = btn.dataset.pick;
    $('courier-branch-filter').value = b;
    renderCourierFilteredData();
    const count = allRequests30d.filter((r) => normBranch(r.dest_branch) === normBranch(b) && r.target_type !== 'pharmacy').length;
    if (count === 0) {
      showToast(`لا توجد أصناف مطلوبة لفرع #${b} حالياً`);
    } else {
      showToast(`عرض ${count} صنف لفرع #${b}`);
      $('courier-items-list')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  const inlineTakeQtyMap = new Map();

  function renderCourierFilteredData() {
    const filterVal = $('courier-branch-filter').value;
    const assigned = courierProfile?.assigned_branches || [];
    let targetBranches = filterVal === 'ALL' ? assigned : [filterVal];
    if (filterVal === 'ALL' && courierStatusFilter !== 'ALL') {
      targetBranches = assigned.filter((b) => {
        const hasPending = allRequests30d.some((r) => String(r.dest_branch) === String(b) && r.status !== 'fulfilled');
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
      const dayGroups = new Map();
      items.forEach((r) => {
        const dk = (r.created_at || '').slice(0, 10) || 'غير محدد';
        if (!dayGroups.has(dk)) dayGroups.set(dk, []);
        dayGroups.get(dk).push(r);
      });

      listEl.innerHTML = Array.from(dayGroups.entries()).map(([dk, dayRows]) => {
        const rowsHtml = dayRows.map((r) => {
          const badgeCls = r.status === 'fulfilled'
            ? 'badge-fulfilled'
            : (r.status === 'prepared' ? 'badge-prepared' : (r.status === 'partial' ? 'badge-partial' : 'badge-pending'));
          const statusTxt = r.status === 'fulfilled'
            ? 'مكتمل'
            : (r.status === 'prepared' ? `جاهز للاستلام${r.source_otp ? ` · OTP: ${r.source_otp}` : ''}` : (r.status === 'partial' ? `جزئي (${r.qty_fulfilled}/${r.qty_requested})` : 'مطلوب'));
          const checked = selectedItemIds.has(r.id) ? 'checked' : '';
          const srcTxt = r.source_branch ? ` · من صيدلية #${r.source_branch}` : '';
          const ordTxt = r.order_code ? ` · ${r.order_code}` : '';
          const reqTime = new Date(r.created_at).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
          const reqQty = Number(r.qty_requested) || 1;
          const fulQty = Number(r.qty_fulfilled) || 0;
          const remQty = Math.max(0, reqQty - fulQty);
          const takeVal = inlineTakeQtyMap.get(r.id) ?? (remQty || reqQty);

          return `
            <div class="item-row">
              ${r.status !== 'fulfilled' ? `<input type="checkbox" class="item-check" data-id="${r.id}" ${checked} />` : ''}
              <img src="${r.item_image || formatImgUrl(r.item_code)}" alt="${r.item_name}"
                data-zoom-src="${r.item_image || formatImgUrl(r.item_code)}" data-zoom-title="${r.item_name}" data-zoom-meta="CODE: ${r.item_code} · فرع #${r.dest_branch}" />
              <div class="item-row-info">
                ${formatItemTitleHtml(r.item_code, r.item_name)}
                <div class="muted mono">إلى فرع #${r.dest_branch}${srcTxt} · كود #${r.item_code}${ordTxt} · 🕒 ${reqTime}</div>
                <div class="qty-pills-row">
                  <span class="qty-pill mono">المطلوب: ${reqQty}</span>
                  ${fulQty > 0 ? `<span class="qty-pill done mono">تم: ${fulQty}</span>` : ''}
                  ${remQty > 0 ? `<span class="qty-pill rem mono">متبقي: ${remQty}</span>` : ''}
                  ${r.status !== 'fulfilled' ? `
                    <label class="qty-pill" title="حدد الكمية التي أحضرتها (لو أقل من المطلوب تصبح جزئي)">
                      <span>إحضار:</span>
                      <input type="number" class="inline-take-input mono" min="1" max="${remQty || reqQty}" value="${takeVal}" data-inline-qty="${r.id}" />
                    </label>
                  ` : ''}
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="badge ${badgeCls}">${statusTxt}</span>
                <button type="button" class="btn-danger-outline cr-del-req-btn" data-del-req="${r.id}" title="حذف الصنف">حذف</button>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="history-day-group">
            <div class="history-day-header">
              <span>${fmtDayLabel(dk)}</span>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="mono muted">${dayRows.length} صنف</span>
                <button type="button" class="btn-danger-outline cr-del-day-btn" data-del-day="${dk}">حذف اليوم</button>
              </div>
            </div>
            ${rowsHtml}
          </div>
        `;
      }).join('');
    }

    const casesEl = $('courier-cases-list');
    if (cases.length === 0) {
      casesEl.innerHTML = '<div class="empty-state">لا توجد أكياس مسجلة بعد.</div>';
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
        const srcHtml = Array.from(srcMap.entries()).map(([srcBranch, srcCases]) => {
          const srcInfo = getBranchInfo(srcBranch);
          const bagsHtml = srcCases.map((c, idx) => `
            <div class="item-row">
              <div class="item-row-info">
                <strong>كيس #${srcCases.length - idx} — إلى صيدلية #${c.dest_branch} · 🕒 ${new Date(c.created_at).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</strong>
                <div class="muted mono" dir="ltr">Source OTP: ${c.source_otp || '-'} | Dest OTP: ${c.dest_otp || '-'}</div>
                <div class="muted">${(c.items_summary || []).map((x) => `${x.name} (×${x.qty})`).join(' · ')}</div>
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                ${c.order_url ? `<a href="${c.order_url}" target="_blank" rel="noopener" class="btn-outline">رابط الطلب</a>` : ''}
                <button type="button" class="btn-danger-outline del-case-btn" data-del-case="${c.id}">حذف</button>
              </div>
            </div>
          `).join('');
          return `
            <div class="case-source-group">
              <div class="case-source-title">من صيدلية #${srcBranch} (${srcInfo.t}) — ${srcCases.length} كيس</div>
              ${bagsHtml}
            </div>
          `;
        }).join('');

        return `
          <div class="history-day-group">
            <div class="history-day-header">
              <span>${fmtDayLabel(dk)}</span>
              <span class="mono muted">${Array.from(srcMap.values()).reduce((s, a) => s + a.length, 0)} كيس</span>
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
      const filterVal = $('courier-branch-filter').value;
      const assigned = courierProfile?.assigned_branches || [];
      const targetBranches = filterVal === 'ALL' ? assigned : [filterVal];
      const ids = allRequests30d
        .filter((r) => targetBranches.includes(normBranch(r.dest_branch)) && r.target_type !== 'pharmacy' && (r.created_at || '').slice(0, 10) === dk)
        .map((r) => r.id);
      if (ids.length === 0 || !confirm(`هل تريد حذف جميع طلبات يوم ${dk} (${ids.length} صنف)؟`)) return;
      await deleteRequestsByIds(ids);
      ids.forEach((id) => selectedItemIds.delete(id));
      renderCourierDashboard();
    }
  });

  $('courier-cases-list').addEventListener('click', async (e) => {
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

  document.addEventListener('click', (e) => {
    const zoomEl = e.target.closest('#courier-items-list [data-zoom-src], #ph-history-list [data-zoom-src]');
    if (zoomEl) openZoomModal(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomTitle, zoomEl.dataset.zoomMeta);
  });

  $('courier-items-list').addEventListener('change', (e) => {
    const cb = e.target.closest('.item-check');
    if (!cb) return;
    if (cb.checked) selectedItemIds.add(cb.dataset.id);
    else selectedItemIds.delete(cb.dataset.id);
    updateSelectionBar();
  });

  function updateSelectionBar() {
    const bar = $('courier-selection-bar');
    if (selectedItemIds.size > 0) {
      bar.classList.remove('hidden');
      $('selection-count-label').textContent = `تم تحديد ${selectedItemIds.size} صنف`;
    } else {
      bar.classList.add('hidden');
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

  $('open-otp-modal-btn').addEventListener('click', () => {
    const chosen = allRequests30d.filter((r) => selectedItemIds.has(r.id));
    if (chosen.length === 0) return;
    $('case-dest-branch').value = chosen[0].dest_branch;
    $('otp-selected-items-qty').innerHTML = chosen.map((r) => {
      const rem = Math.max(1, (r.qty_requested || 1) - (r.qty_fulfilled || 0));
      const val = inlineTakeQtyMap.get(r.id) ?? rem;
      return `
      <div class="otp-qty-row">
        <span dir="auto">${r.item_name} (متبقي ${rem} من ${r.qty_requested})</span>
        <input type="number" min="1" max="${rem}" value="${Math.min(rem, val)}" data-qty-for="${r.id}" />
      </div>
    `;
    }).join('');
    $('otp-modal').classList.remove('hidden');
    tryAutoPasteClipboard(true);
  });

  if ($('open-direct-otp-modal-btn')) {
    $('open-direct-otp-modal-btn').addEventListener('click', () => {
      $('otp-selected-items-qty').innerHTML = '';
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
    const itemsMap = new Map();

    for (let i = 0; i < clean.length; i++) {
      if (/^FROM$/i.test(clean[i]) && clean[i + 1]) fromBranch = normBranch(clean[i + 1]);
      if (/^TO$/i.test(clean[i]) && clean[i + 1]) toBranch = normBranch(clean[i + 1]);
      if (/^DRIVER NAME$/i.test(clean[i]) && clean[i + 1]) driverId = clean[i + 1].trim();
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
    return { fromBranch, toBranch, driverId, items: Array.from(itemsMap.values()) };
  }

  async function fetchDrsPdfData(orderId) {
    if (!orderId) { showToast('أدخل رقم الأوردر أو رابط DRS صحيحاً'); return null; }
    if (!window.pdfjsLib) { showToast('مكتبة قراءة PDF غير محملة'); return null; }
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    const endpoints = [];
    if (location.protocol.startsWith('http')) {
      endpoints.push(`/api/drs-pdf?orderId=${orderId}`);
    }
    endpoints.push(`https://corsproxy.io/?${encodeURIComponent(`https://webservices.al-dawaa.com/drs/pdf.transfer.php?orderId=${orderId}`)}`);

    let pdfBytes = null;
    for (const ep of endpoints) {
      try {
        const r = await fetch(ep);
        if (r.ok) {
          const ab = await r.arrayBuffer();
          if (ab.byteLength > 100) { pdfBytes = ab; break; }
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
    const actionBtnHtml = mode === 'courier'
      ? `<button type="button" class="btn-primary drs-use-for-case-btn">تسجيل كيس بهذا الأوردر</button>`
      : `<button type="button" class="btn-primary drs-add-all-draft-btn">+ إضافة الكل للطلب الحالي</button>`;

    const itemsHtml = data.items.map((it) => {
      const m = masterBarcodeMap.get(String(it.code));
      const imgUrl = (m && m.i) ? m.i : placeholderImg(it.code);
      const needImg = !(m && m.i);
      const enTitle = (m && m.e) || it.name;
      return `
        <div class="item-row" data-drs-code="${it.code}" data-drs-qty="${it.qty}" data-drs-name="${enTitle}">
          <img src="${imgUrl}" alt="${enTitle}"
            data-zoom-src="${imgUrl}" data-zoom-title="${enTitle}" data-zoom-meta="CODE: ${it.code}"
            data-needs-img="${needImg ? '1' : '0'}" data-code="${it.code}" />
          <div class="item-row-info">
            ${formatItemTitleHtml(it.code, it.name)}
            <div class="muted mono">كود #${it.code} · الكمية: ${it.qty}</div>
          </div>
          ${mode === 'pharmacy' ? '<button type="button" class="btn-outline drs-add-one-btn">+ إضافة</button>' : `<span class="badge badge-pending mono">×${it.qty}</span>`}
        </div>
      `;
    }).join('');

    out._lastDrsData = data;
    out.innerHTML = `
      <div class="selected-branch-banner" style="margin-top:0;margin-bottom:14px;">
        <div>
          <strong class="mono">DRS Order #${data.orderId}</strong>
          <div class="muted">
            من صيدلية: <b>#${data.fromBranch || '-'}</b> ${fromInfo ? `(${fromInfo.t})` : ''}
            ← إلى صيدلية: <b>#${data.toBranch || '-'}</b> ${toInfo ? `(${toInfo.t})` : ''}
            ${data.driverId ? ` · سائق #${data.driverId}` : ''}
          </div>
        </div>
        ${actionBtnHtml}
      </div>
      <div class="courier-items-list">${itemsHtml}</div>
    `;

    out.querySelectorAll('img[data-needs-img="1"]').forEach((imgEl) => {
      hydrateMissingImageSilently(imgEl.dataset.code, imgEl);
    });
  }

  function wireOrderLookupTab(prefix, mode) {
    const inp = $(`${prefix}-order-lookup-input`);
    const btn = $(`${prefix}-order-lookup-btn`);
    const pasteBtn = $(`${prefix}-order-paste-btn`);
    const out = $(`${prefix}-order-lookup-result`);
    if (!inp || !btn || !out) return;

    btn.addEventListener('click', () => runStandaloneOrderLookup(`${prefix}-order-lookup-input`, `${prefix}-order-lookup-result`, mode));
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runStandaloneOrderLookup(`${prefix}-order-lookup-input`, `${prefix}-order-lookup-result`, mode);
      }
    });
    if (pasteBtn) {
      pasteBtn.addEventListener('click', async () => {
        try {
          const clip = (await navigator.clipboard.readText() || '').trim();
          if (!clip) return showToast('الحافظة فارغة');
          inp.value = clip;
          runStandaloneOrderLookup(`${prefix}-order-lookup-input`, `${prefix}-order-lookup-result`, mode);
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
    const pending = allRequests30d.filter((r) => String(r.dest_branch) === String(branch) && r.status !== 'fulfilled');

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

  if ($('enable-alerts-btn')) {
    $('enable-alerts-btn').addEventListener('click', async () => {
      await requestBrowserPermissions(true);
      playIncomingChime();
      const nStatus = 'Notification' in window ? Notification.permission : 'unsupported';
      showToast(nStatus === 'granted' ? 'تم تفعيل الإشعارات والصوت والكاميرا بنجاح' : 'تم تفعيل الصوت والكاميرا (تأكد من السماح بالإشعارات في المتصفح)');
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
  function initRealtimeSync() {
    if (!sb || typeof sb.channel !== 'function') return;
    sb.channel('mono-transfers-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'couriers' }, () => {
        if (activeBranch) resolveBranchCourier(activeBranch.b);
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transfer_requests' }, (payload) => {
        const row = payload && payload.new;
        if (activeBranch && row && normBranch(row.source_branch) === normBranch(activeBranch.b) && row.status === 'pending') {
          notifyIncomingRequest(row);
        }
        if ($('view-courier')?.classList.contains('active')) renderCourierDashboard();
        if ($('view-pharmacy')?.classList.contains('active') && activeBranch) {
          loadPharmacyHistory();
          loadPharmacyIncoming();
        }
        if ($('view-landing')?.classList.contains('active')) refreshKPIs();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transfer_cases' }, () => {
        if ($('view-courier')?.classList.contains('active')) renderCourierDashboard();
        if ($('view-landing')?.classList.contains('active')) refreshKPIs();
      })
      .subscribe();
  }
  initRealtimeSync();

  // Auto-resume existing session if logged in
  const savedPh = localStorage.getItem(LS_PHARMACY_SESSION);
  const savedCr = localStorage.getItem(LS_COURIER);
  if (savedPh) {
    const bObj = JSON.parse(savedPh);
    selectActivePharmacy(bObj);
    updateTopbarSession(`صيدلية #${bObj.b}`);
    switchView('pharmacy');
  } else if (savedCr) {
    const cObj = JSON.parse(savedCr);
    updateTopbarSession(`مندوب: ${cObj.courier_code}`);
    switchView('courier');
  } else {
    refreshKPIs();
  }
})();
