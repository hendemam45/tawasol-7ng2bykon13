/* today.js - مهمة اليوم: ثلاث مهام قصيرة كل يوم تُختار تلقائيًا من مكتبة التدريبات حسب عمر الطفل وما أنجزته الأم، مع نجمة اليوم وتنبيه لطيف.
   كود فقط: المحتوى كله موجود في المكتبة. البيانات على الجهاز. */
(function () {
  'use strict';
  if (window.__today) return;
  window.__today = 1;
  var KEY = 'tw_today_v1', STARS = 'tw_today_stars_v1', AGEK = 'tw_today_age';

  /* الفئة العمرية لكل نشاط (بالسنوات الكاملة: ١ = من سنة إلى أقل من سنتين). مسودة تحتاج مراجعة الدكتورة. */
  var AGE = {
    'أ١': [1, 3], 'أ٢': [1, 3], 'أ٣': [1, 4], 'أ٤': [1, 3], 'أ٥': [1, 3], 'أ٦': [2, 4], 'أ٧': [2, 4], 'أ٨': [3, 5], 'أ٩': [3, 6], 'أ١٠': [3, 6],
    'ب١': [1, 3], 'ب٢': [1, 3], 'ب٣': [1, 3], 'ب٤': [2, 4], 'ب٥': [1, 3], 'ب٦': [3, 5], 'ب٧': [3, 5], 'ب٨': [3, 6], 'ب٩': [4, 6], 'ب١٠': [4, 6],
    'ج١': [1, 3], 'ج٢': [2, 4], 'ج٣': [1, 3], 'ج٤': [2, 4], 'ج٥': [2, 4], 'ج٦': [3, 6], 'ج٧': [4, 6], 'ج٨': [3, 6], 'ج٩': [2, 4], 'ج١٠': [4, 6],
    'د١': [2, 6], 'د٢': [3, 6], 'د٣': [3, 6], 'د٤': [3, 6], 'د٥': [3, 6], 'د٦': [4, 6], 'د٧': [4, 6], 'د٨': [2, 4], 'د٩': [5, 6], 'د١٠': [3, 6],
    'هـ١': [2, 4], 'هـ٢': [2, 5], 'هـ٣': [2, 6], 'هـ٤': [2, 5], 'هـ٥': [1, 4], 'هـ٦': [4, 6], 'هـ٧': [4, 6], 'هـ٨': [5, 6], 'هـ٩': [3, 6], 'هـ١٠': [2, 6],
    'و١': [2, 6], 'و٢': [3, 6], 'و٣': [3, 6], 'و٤': [2, 6], 'و٥': [3, 6], 'و٦': [2, 6], 'و٧': [2, 6], 'و٨': [3, 6], 'و٩': [3, 6], 'و١٠': [3, 6]
  };
  var GOALDOM = {
    'مهارات ما قبل اللغة': ['انتباه', 'تواصل'], 'فهم اللغة': ['فهم'], 'الكلمات اليومية': ['تعبير'], 'الجمل القصيرة': ['تعبير', 'نطق']
  };
  var ALLDOM = ['فهم', 'تعبير', 'تواصل', 'انتباه', 'نطق', 'سلوك'];

  function AR(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function ld(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function sv(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayNum() { return Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(2026, 0, 1).getTime()) / 864e5); }
  function careState() { try { var v = localStorage.getItem('care.tawasol.s'); if (v) return JSON.parse(v); } catch (e) {} try { return JSON.parse(localStorage.getItem('care.s') || 'null'); } catch (e) { return null; } }
  function kidName() { var e = document.getElementById('homeName'); var n = e ? e.textContent.trim() : '';
    if (!n || n === 'طفلك') { try { var cs = careState(); var c0 = cs && cs.children && (cs.children[cs.cur] || cs.children[0]); if (c0 && c0.name) n = c0.name; } catch (x) {} } return (!n || n === 'طفلك') ? 'طفلك' : n; }

  function profile() {
    var c = null;
    try { var s = careState(); if (s && s.children && s.children.length) c = s.children[s.cur] || s.children[0]; } catch (e) {}
    var y = null, goal = null, from = '';
    if (c && c.m != null) { y = Math.max(1, Math.min(6, Math.floor(c.m / 12))); goal = c.goal; from = 'profile'; }
    if (y == null) { var a = ld(AGEK, null); if (a) { y = +a; from = 'chip'; } }
    return { y: y, goal: goal, from: from };
  }

  function done(code, ei) { try { return !!ld('taw_lib_progress_v1', {})[code + '#' + ei]; } catch (e) { return false; } }

  /* ---------- اختيار مهام اليوم ---------- */
  function build(y, goal) {
    var lib = window.EXLIB || [];
    var cand = function (relax) {
      var by = {};
      lib.forEach(function (b, bi) {
        var r = AGE[b.code] || [1, 6];
        if (y < r[0] - relax || y > r[1] + relax) return;
        var nd = 0, first = -1;
        b.ex.forEach(function (e, i) { if (done(b.code, i)) nd++; else if (first < 0) first = i; });
        if (first < 0) return;
        (by[b.dom] = by[b.dom] || []).push({ bi: bi, code: b.code, ei: first, started: nd > 0, nd: nd });
      });
      return by;
    };
    var by = cand(0);
    var have = Object.keys(by).length;
    if (have < 3) by = cand(1);
    var gd = (GOALDOM[goal] || []).slice();
    var rest = ALLDOM.filter(function (d) { return gd.indexOf(d) < 0; });
    var n = dayNum(), rot = rest.length ? n % rest.length : 0;
    rest = rest.slice(rot).concat(rest.slice(0, rot));
    var order = [];
    if (gd.length) order.push(gd[n % gd.length]);
    rest.forEach(function (d) { order.push(d); });
    gd.forEach(function (d) { if (order.indexOf(d) < 0) order.push(d); });
    var items = [];
    order.forEach(function (d) {
      if (items.length >= 3 || !by[d]) return;
      var l = by[d].slice().sort(function (a, b) { return (b.started - a.started) || (a.bi - b.bi); });
      items.push({ code: l[0].code, ei: l[0].ei });
    });
    /* لو بقيت أماكن فارغة اسحب من أي مجال متاح */
    if (items.length < 3) {
      Object.keys(by).forEach(function (d) {
        by[d].forEach(function (c) { if (items.length < 3 && !items.some(function (x) { return x.code === c.code; })) items.push({ code: c.code, ei: c.ei }); });
      });
    }
    if (!items.length) {
      /* كل تدريبات هذا العمر خُتمت: نعرض الأقدم إنجازًا للمراجعة */
      var prog = ld('taw_lib_progress_v1', {}), pool = [];
      lib.forEach(function (b) {
        var r = AGE[b.code] || [1, 6];
        if (y < r[0] - 1 || y > r[1] + 1) return;
        var bestI = 0, bestT = 1e20;
        b.ex.forEach(function (e, i) { var tt = prog[b.code + '#' + i] || 0; if (tt < bestT) { bestT = tt; bestI = i; } });
        pool.push({ code: b.code, ei: bestI, t: bestT, dom: b.dom });
      });
      pool.sort(function (a, c) { return a.t - c.t; });
      var seen = {};
      pool.forEach(function (c) { if (items.length < 3 && !seen[c.dom]) { seen[c.dom] = 1; items.push({ code: c.code, ei: c.ei, rep: 1 }); } });
    }
    return items;
  }

  function doneItem(it, t) {
    if (!it.rep) return done(it.code, it.ei);
    try { return (ld('taw_lib_progress_v1', {})[it.code + '#' + it.ei] || 0) > (t.ts || 0); } catch (e) { return false; }
  }

  function plan(p) {
    var t = ld(KEY, null), dk = dayKey();
    if (t && t.d === dk && t.y === p.y && t.g === p.goal && t.items && t.items.length) return t;
    t = { d: dk, y: p.y, g: p.goal, ts: Date.now(), items: build(p.y, p.goal) };
    sv(KEY, t);
    return t;
  }

  /* ---------- الواجهة ---------- */
  var CSS = document.createElement('style');
  CSS.textContent =
    '#tdCard{margin:10px 18px}' +
    '#tdCard .td-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 6px}' +
    '#tdCard .td-h h5{margin:0;font-size:15px}' +
    '#tdCard .td-star{font-weight:800;font-size:13px;color:#8A5A00}' +
    '#tdCard .td-sub{font-size:12px;color:var(--soft);margin:0 0 8px;line-height:1.8}' +
    '#tdCard .plan-item{margin-inline:0}' +
    '#tdCard .plan-item.td-done{opacity:.7}' +
    '#tdCard .td-ages{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}' +
    '#tdCard .td-ages button{border:1.5px solid #cdd8d2;background:#fff;border-radius:18px;padding:8px 14px;font-family:inherit;font-size:13px}' +
    '#tdCard .td-ages button.on{background:#1FA874;color:#fff;border-color:#1FA874}' +
    '#tdCard .td-note{font-size:11.5px;color:var(--soft);margin-top:6px}';
  document.head.appendChild(CSS);

  var TODAY_MODE = null;

  function stars() { return ld(STARS, []); }

  function render() {
    var s2 = document.getElementById('s2'); if (!s2) return;
    if (typeof LANG !== 'undefined' && LANG === 'en') return;
    if (!window.EXLIB || !window.EXLIB.length) return;
    var old = document.getElementById('tdCard'); if (old) old.remove();
    var anchor = s2.querySelector('.plan-item');
    if (!anchor) return;
    /* أخفِ الخطة الثابتة القديمة (٣ بنود وزر ابدئي) لأن مهمة اليوم تحل محلها */
    Array.prototype.forEach.call(s2.querySelectorAll(':scope > .plan-item'), function (e) { e.style.display = 'none'; });
    var bp = s2.querySelector(':scope > button.btn-pink'); if (bp) bp.style.display = 'none';

    var p = profile(), nm = kidName();
    var card = document.createElement('div'); card.id = 'tdCard'; card.className = 'card';
    var h = '<div class="td-h"><h5>مهمة اليوم</h5><span class="td-star" id="tdStar"></span></div>';
    if (p.y == null) {
      h += '<p class="td-sub">كم عمر ' + esc(nm) + '؟ نختار له مهام تناسبه.</p><div class="td-ages">' +
        [1, 2, 3, 4, 5, 6].map(function (y) { return '<button data-tdage="' + y + '">' + (y === 1 ? 'سنة' : y === 2 ? 'سنتان' : AR(y) + ' سنوات') + '</button>'; }).join('') + '</div>';
      card.innerHTML = h; anchor.parentNode.insertBefore(card, anchor); return;
    }
    var t = plan(p), nd = 0;
    var rows = t.items.map(function (it, i) {
      var bi = -1; for (var k = 0; k < EXLIB.length; k++) if (EXLIB[k].code === it.code) { bi = k; break; }
      if (bi < 0) return '';
      var b = EXLIB[bi], e = b.ex[it.ei] || {}, dn = doneItem(it, t); if (dn) nd++;
      var col = 'var(--mint)'; try { col = DOMC[b.dom] || col; } catch (x) {}
      return '<div class="plan-item' + (dn ? ' td-done' : '') + '" data-tdgo="' + i + '" role="button">' +
        '<div class="num" style="background:' + (dn ? 'var(--mint)' : col) + '">' + (dn ? '✓' : AR(i + 1)) + '</div>' +
        '<div class="body"><h4>' + esc(b.name) + '</h4><p>' + esc(b.dom) + ' • ' + esc(e.title || '') + (it.rep ? ' • مراجعة' : '') + '</p></div>' +
        '<div class="time">١-٢ د</div></div>';
    }).join('');
    var allDone = nd === t.items.length && t.items.length > 0;
    var st = stars(), got = st.indexOf(dayKey()) >= 0;
    h += '<p class="td-sub">' + (allDone ? 'أنهيتما مهام اليوم. أحسنتما!' : 'ثلاث مهام قصيرة ل' + esc(nm) + '، نحو خمس دقائق، وتتغير كل صباح.') + '</p>' + rows +
      (p.from === 'chip' ? '<div class="td-note">عمر ' + esc(nm) + ' المختار: ' + AR(p.y) + ' • <a href="#" data-tdchange="1">تغيير</a></div>' : '<div class="td-note">مبنية على عمر ' + esc(nm) + ' من ملف الطفل.</div>');
    card.innerHTML = h;
    anchor.parentNode.insertBefore(card, anchor);
    var se = document.getElementById('tdStar');
    if (se) se.textContent = (got ? '⭐ نجمة اليوم' : '☆ ' + AR(nd) + ' من ' + AR(t.items.length)) + (st.length ? ' • ' + AR(st.length) + ' نجمة' : '');
    if (allDone && !got) award();
    fixBanner();
  }

  function fixBanner() {
    var b = document.getElementById('fxRem'); if (!b || b.__td) return;
    var t = ld(KEY, null); if (!t || !t.items || !t.items.length) return;
    b.__td = 1;
    var sp = b.querySelector('span'); if (sp) sp.textContent = 'مهمة اليوم بانتظار ' + kidName() + ' — خمس دقائق تكفي';
    var bt = b.querySelector('.fx-go');
    if (bt) bt.onclick = function () {
      var tt = ld(KEY, t), k = 0;
      for (var i = 0; i < tt.items.length; i++) { if (!doneItem(tt.items[i], tt)) { k = i; break; } }
      openTask(k);
    };
  }

  function award() {
    var st = stars(); if (st.indexOf(dayKey()) >= 0) return;
    st.push(dayKey()); sv(STARS, st);
    try { ulog('today', ''); } catch (e) {}
    try { toast('نجمة اليوم ⭐ أحسنتِ'); } catch (e) {}
    var se = document.getElementById('tdStar'); if (se) se.textContent = '⭐ نجمة اليوم • ' + AR(st.length) + ' نجمة';
  }

  function openTask(i) {
    var t = ld(KEY, null); if (!t || !t.items[i]) return;
    var it = t.items[i];
    TODAY_MODE = { i: i };
    openBranch(it.code);
    libState.ei = it.ei;
    renderEx();
  }

  /* ---------- الربط مع شاشة التمرين ---------- */
  var oRender = window.renderEx;
  if (typeof oRender === 'function') {
    window.renderEx = function () {
      oRender.apply(this, arguments);
      if (!TODAY_MODE) return;
      var sc = document.getElementById('s23'); if (!sc) return;
      var bk = sc.querySelector('.backbtn'); if (bk) bk.setAttribute('onclick', "go('s2')");
      var ft = sc.querySelector('.ex-foot');
      if (ft) ft.innerHTML = '<button class="btn btn-mint btn-sm" style="flex:1" onclick="go(\'s2\')">‹ العودة لمهمة اليوم</button>';
    };
  }
  var oNext = window.libNext;
  if (typeof oNext === 'function') {
    window.libNext = function () { if (TODAY_MODE) { go('s2'); return; } return oNext.apply(this, arguments); };
  }
  var oGo = window.go;
  if (typeof oGo === 'function') {
    window.go = function (id) {
      if (id !== 's23' && id !== 's2') TODAY_MODE = null;
      var r = oGo.apply(this, arguments);
      if (id === 's2') { TODAY_MODE = null; setTimeout(render, 30); }
      return r;
    };
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-tdage],[data-tdgo],[data-tdchange]') : null;
    if (!a) return;
    if (a.hasAttribute('data-tdage')) { sv(AGEK, +a.getAttribute('data-tdage')); try { localStorage.removeItem(KEY); } catch (x) {} render(); return; }
    if (a.hasAttribute('data-tdchange')) { e.preventDefault(); try { localStorage.removeItem(AGEK); localStorage.removeItem(KEY); } catch (x) {} render(); return; }
    if (a.hasAttribute('data-tdgo')) { openTask(+a.getAttribute('data-tdgo')); }
  });

  /* ---------- تنبيه لطيف مرة في اليوم (يظهر عند فتح التطبيق لو التذكير اليومي مفعّل) ---------- */
  function gentleNotify() {
    try {
      if (localStorage.getItem('tw_remind_v1') !== '1') return;
      if (!window.Notification || Notification.permission !== 'granted') return;
      var dk = new Date().toDateString();
      /* نمنع تنبيه التذكير القديم حتى لا يتكرر التنبيه */
      var wasMine = localStorage.getItem('tw_today_notif') === dk;
      localStorage.setItem('tw_notif_day', dk);
      if (wasMine) return;
      var p = profile(); if (p.y == null) return;
      var t = plan(p), nd = t.items.filter(function (it) { return doneItem(it, t); }).length;
      if (nd === t.items.length) return;
      localStorage.setItem('tw_today_notif', dk);
      new Notification('تواصل طفلي', { body: 'مهمة اليوم ل' + kidName() + ': ثلاث مهام قصيرة، خمس دقائق تكفي.' });
    } catch (e) {}
  }
  gentleNotify();

  /* إشعار ركن الأسرة العائم (من care.js) كان يغطي المحتوى: نضعه داخل صفحة البيت فوق الكارت، ونخفيه في باقي الشاشات */
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      Array.prototype.forEach.call(m.addedNodes, function (n) {
        if (!n || n.nodeType !== 1 || !n.style || String(n.style.cssText).indexOf('99980') < 0) return;
        var s2 = document.getElementById('s2'), card = document.getElementById('tdCard');
        if (s2 && s2.classList.contains('active') && card) {
          n.style.cssText = 'position:static;margin:10px 18px;background:#fff;border:2px solid #2f7f79;border-radius:14px;padding:10px 14px;font-size:14px;color:#27403d;display:flex;align-items:center;justify-content:space-between;gap:8px';
          card.parentNode.insertBefore(n, card);
        } else { n.remove(); }
      });
    });
  }).observe(document.body, { childList: true });

  /* أعد الرسم عند وصول الشاشة الرئيسية أو تغير الاسم */
  var tries = 0, iv = setInterval(function () {
    tries++;
    var s2 = document.getElementById('s2');
    if (s2 && window.EXLIB && !document.getElementById('tdCard') && s2.querySelector('.plan-item')) render();
    fixBanner();
    if (tries > 400) clearInterval(iv);
  }, 300);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(render, 50); });
  render();
})();
