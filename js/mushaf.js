/* المصحف الشريف - Madinah Mushaf pages (King Fahd Complex print), offline.
   Plain page reader: no theme, no decoration. Modes: horizontal swipe (book) or vertical scroll. */
(function () {
  'use strict';
  window.MushafView = function (C) {
    var $ = function (s, el) { return (el || document).querySelector(s); };
    var esc = C.esc, ar = function (n) { return String(n); };
    var TOTAL = 604, W = 1250, H = 2022;
    var ICO = {
      book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.500zM20 5.500C20 4.700 19.300 4 18.500 4H13v15h5.500a1.500 1.500 0 0 1 1.500 1.500z"/>',
      search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',
      mark: '<path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/>',
      list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
      tafsir: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>',
      sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
      back: '<path d="M9 5l7 7-7 7"/>', trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
      play: '<path d="M8 5l11 7-11 7z"/>', pause: '<path d="M8 5v14M16 5v14"/>', copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M5 15V6a2 2 0 012-2h8"/>', share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.3M8.2 13.1l7.6 4.3"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
      goto: '<path d="M5 12h14M13 6l6 6-6 6"/>', flag: '<path d="M6 21V4M6 5h11l-2 4 2 4H6"/>'
    };
    var F = ' fill="currentColor" stroke="none"';
    var GI = {
      mark: '<path d="M7.500 3.800h9a1 1 0 0 1 1 1v15.400l-5.500-3.800-5.500 3.800V4.800a1 1 0 0 1 1-1z"/>',
      search: '<circle cx="10.800" cy="10.800" r="5.800"/><path d="M15.200 15.200l4.600 4.600"/>',
      grid: '<rect x="4" y="4" width="6.600" height="6.600" rx="2.200"/><rect x="13.400" y="4" width="6.600" height="6.600" rx="2.200"/><rect x="4" y="13.400" width="6.600" height="6.600" rx="2.200"/><rect x="13.400" y="13.400" width="6.600" height="6.600" rx="2.200"/>',
      chev: '<path d="M7.500 10l4.500 4.500L16.500 10"/>',
      chevu: '<path d="M7.500 14.500L12 10l4.500 4.500"/>',
      play: '<path d="M8.600 5.600v12.800a.9.9 0 0 0 1.360.77l10.300-6.400a.9.9 0 0 0 0-1.540L9.960 4.830a.9.9 0 0 0-1.360.77z"' + F + '/>',
      pause: '<rect x="6.600" y="5" width="3.900" height="14" rx="1.500"' + F + '/><rect x="13.500" y="5" width="3.900" height="14" rx="1.500"' + F + '/>',
      next: '<path d="M6.500 6.600v10.800a.8.8 0 0 0 1.250.66l7.500-5.400a.8.8 0 0 0 0-1.320l-7.500-5.400a.8.8 0 0 0-1.250.66z"' + F + '/><rect x="16.600" y="6" width="2.600" height="12" rx="1.300"' + F + '/>',
      prev: '<path d="M17.500 6.600v10.800a.8.8 0 0 1-1.250.66l-7.500-5.400a.8.8 0 0 1 0-1.320l7.500-5.400a.8.8 0 0 1 1.250.66z"' + F + '/><rect x="4.800" y="6" width="2.600" height="12" rx="1.300"' + F + '/>',
      b10: '<path d="M5.200 12a6.800 6.800 0 1 0 2.100-4.900"/><path d="M5 4.200v4h4"/><text x="12" y="15.100" text-anchor="middle" font-size="6.600" font-weight="800" font-family="Cairo,sans-serif"' + F + '>10</text>',
      f10: '<path d="M18.800 12a6.800 6.800 0 1 1-2.100-4.900"/><path d="M19 4.200v4h-4"/><text x="12" y="15.100" text-anchor="middle" font-size="6.600" font-weight="800" font-family="Cairo,sans-serif"' + F + '>10</text>',
      rep1: '<path d="M5.200 12a6.800 6.800 0 1 0 2.100-4.900"/><path d="M5 4.200v4h4"/>',
      stop: '<rect x="6.600" y="6.600" width="10.800" height="10.800" rx="3"' + F + '/>',
      repeat: '<path d="M5 11V9.600A2.600 2.600 0 0 1 7.600 7H18"/><path d="M15.500 4.500L18 7l-2.500 2.500"/><path d="M19 13v1.400A2.600 2.600 0 0 1 16.400 17H6"/><path d="M8.500 19.500L6 17l2.500-2.500"/>',
      range: '<circle cx="5.800" cy="12" r="2.300"/><circle cx="18.200" cy="12" r="2.300"/><path d="M8.300 12h7.400"/>',
      speed: '<path d="M4.500 16.500a7.500 7.500 0 1 1 15 0"/><path d="M12 15.500l3.600-4.800"/><circle cx="12" cy="16" r="1" fill="currentColor"/>',
      follow: '<circle cx="12" cy="12" r="3.200"/><circle cx="12" cy="12" r="7.600"/><path d="M12 2.800v2.400M12 18.800v2.400M2.800 12h2.400M18.800 12h2.400"/>',
      reciter: '<rect x="9" y="3.500" width="6" height="10.500" rx="3"/><path d="M6.200 11.500a5.800 5.800 0 0 0 11.600 0M12 17.300v3.200"/>',
      eq: '<path d="M6 4v16M12 4v16M18 4v16"/><circle cx="6" cy="14" r="2" fill="var(--bgp)"/><circle cx="12" cy="8" r="2" fill="var(--bgp)"/><circle cx="18" cy="15" r="2" fill="var(--bgp)"/>',
      timer: '<circle cx="12" cy="13.200" r="7"/><path d="M12 9.600v3.800l2.400 1.500M9.600 3.500h4.800"/>',
      close: '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>',
      sep: '<path d="M3.800 12h5M15.200 12h5"/><circle cx="12" cy="12" r="2.200"/>',
      note: '<path d="M5 19.300l.9-4L16.300 4.900a2.100 2.100 0 0 1 3 3L8.900 18.400z"/><path d="M14.300 6.900l2.800 2.800"/>',
      home: '<path d="M4.500 11L12 4.600l7.500 6.400V19a1 1 0 0 1-1 1h-3.800v-5h-5.400v5H5.500a1 1 0 0 1-1-1z"/>',
      beads: '<circle cx="12" cy="9.500" r="5.500"/><path d="M12 15v3.600"/><circle cx="12" cy="20.300" r="1.100" fill="currentColor"/>',
      book2: '<path d="M4 6.500c3.500-1.500 6.200-1.200 8 .8 1.800-2 4.500-2.300 8-.8V18c-3.500-1.500-6.200-1.200-8 .8-1.800-2-4.500-2.300-8-.8z"/><path d="M12 7.300v11.500"/>',
      chl: '<path d="M14.500 6.500L9 12l5.500 5.500"/>'
    };
    Object.keys(GI).forEach(function (k) { ICO[k] = GI[k]; });
    function ic(n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + ICO[n] + '</svg>'; }

    /* ---------- data (lazy) ---------- */
    var Q = null, qWait = null, NV = null;
    function loadScript(src) {
      return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    }
    function loadQ() {
      if (window.QURAN) { Q = window.QURAN; return Promise.resolve(Q); }
      if (!qWait) qWait = loadScript('data/quran.js').then(function () { Q = window.QURAN; return Q; });
      return qWait;
    }
    /* ===== التفسير: تنزيل اختياري لكل سورة، يُحفظ في الجهاز (IndexedDB) ويعمل بعدها بلا إنترنت =====
       المصدر: مستودع tafsir_api (رخصة MIT) عن qul.tarteel.ai. الأحجام بالكيلوبايت لكل سورة. */
    var TED = { kathir: { n: 'ابن كثير', full: 'تفسير القرآن العظيم — الحافظ ابن كثير', slug: 'ar-tafsir-ibn-kathir', kb: [178,6157,4297,4400,3772,2196,1972,1122,1309,674,774,809,483,530,734,812,944,1278,1151,1623,1153,796,1393,1090,993,1879,810,800,552,745,388,279,1291,615,390,791,2583,1081,766,763,637,506,1118,1044,217,729,398,569,331,650,659,748,1469,633,1325,2738,493,324,576,259,182,146,212,137,157,376,229,1003,524,554,317,318,453,978,761,431,373,530,394,681,942,270,394,462,675,133,363,248,848,402,221,424,347,193,75,233,367,114,257,161,180,289,20,59,223,42,180,114,100,79,95,263,236,127] }, saadi: { n: 'السعدي', full: 'تيسير الكريم الرحمن — الشيخ عبد الرحمن السعدي', slug: 'ar-tafseer-al-saddi', kb: [7,538,277,364,208,220,225,89,203,132,115,103,57,54,47,121,105,143,90,132,116,102,105,107,95,100,75,106,73,59,45,28,106,65,54,58,81,60,92,93,56,68,64,27,26,36,42,52,27,30,36,31,37,29,30,38,39,28,38,24,18,12,11,21,19,16,22,26,24,20,12,16,15,23,16,18,15,13,14,15,12,6,14,7,13,6,7,10,11,7,5,9,5,5,3,6,3,5,4,4,3,4,2,2,2,2,3,2,1,3,2,1,2,9] } };
    var TAFX = { kathir: {}, saadi: {} }, tdb = null;
    function tEd() { var m = M(); return TED[m.tafEd] ? m.tafEd : 'kathir'; }
    function tSize(kb) { return kb >= 1024 ? (Math.round(kb / 102.4) / 10) + ' م.ب' : kb + ' ك.ب'; }
    function tOpen() { if (tdb) return tdb; tdb = new Promise(function (res, rej) { try { var r = indexedDB.open('azkar-tafsir', 1); r.onupgradeneeded = function () { r.result.createObjectStore('s'); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; } catch (e) { rej(e); } }); return tdb; }
    function tGet(k) { return tOpen().then(function (db) { return new Promise(function (res) { var q = db.transaction('s').objectStore('s').get(k); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { res(null); }; }); }).catch(function () { return null; }); }
    function tPut(k, v) { return tOpen().then(function (db) { return new Promise(function (res) { var t = db.transaction('s', 'readwrite'); t.objectStore('s').put(v, k); t.oncomplete = function () { res(true); }; t.onerror = t.onabort = function () { res(false); }; }); }).catch(function () { return false; }); }
    function tafHave(ed, s) { if (TAFX[ed][s]) return Promise.resolve(true); return tGet(ed + ':' + s).then(function (v) { if (v && v.length) { TAFX[ed][s] = v; return true; } return false; }); }
    function tafFetch(ed, s) {
      var slug = TED[ed].slug, urls = ['https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/' + slug + '/' + s + '.json', 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/' + slug + '/' + s + '.json'];
      function one(i) { return fetch(urls[i]).then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); }).catch(function (e) { if (i + 1 < urls.length) return one(i + 1); throw e; }); }
      return one(0).then(function (j) {
        var L = Array.isArray(j) ? j : (j && j.ayahs) || [], out = [], k;
        for (k = 0; k < L.length; k++) { var x = L[k], t = String(x.text || '').replace(/\[\[[\s\S]*?\]\]/g, '').replace(/[ \t]+\n/g, '\n').trim(); out[(+x.ayah || k + 1) - 1] = t; }
        if (!out.length) throw new Error('empty');
        TAFX[ed][s] = out; return tPut(ed + ':' + s, out).then(function () { return true; });
      });
    }
    function tafText(ed, s, a) { var L = TAFX[ed][s] || []; return L[a - 1] || ''; }
    function tafHead(act) { var ed = tEd(); return '<div class="mztabs">' + Object.keys(TED).map(function (k) { return '<a class="' + (k === ed ? 'on' : '') + '" data-mz="tafed" data-v="' + k + '" data-b="' + act + '">' + TED[k].n + '</a>'; }).join('') + '</div>'; }
    function tafNeed(ss, act) {
      var ed = tEd(), kb = 0; ss.forEach(function (s) { kb += TED[ed].kb[s - 1]; }); var all = TED[ed].kb.reduce(function (p, c) { return p + c; }, 0), net = C.G().net !== false && navigator.onLine !== false;
      return '<div class="mztd"><div class="mztp" id="mztp" hidden><u></u><span></span></div><b>' + TED[ed].full + '</b><p>تفسير ' + (ss.length > 1 ? 'هذه السور' : 'سورة ' + esc(Q.S[ss[0] - 1][0])) + ' غير منزّل بعد. يُنزَّل مرة واحدة ويبقى في جهازك ويعمل بلا إنترنت.</p>' +
        '<button class="mzbtn" data-mz="tafdl" data-b="' + act + '" data-s="' + ss.join(',') + '">تنزيل (حتى ' + tSize(kb) + ')</button>' +
        '<button class="mzbtn mzbtn2" data-mz="tafall" data-b="' + act + '">تنزيل التفسير كاملًا (حتى ' + tSize(all) + ')</button>' +
        '<p id="mztc" style="font-weight:700"></p>' +
        (net ? '' : '<p style="color:#c0392b">لا يوجد اتصال بالإنترنت الآن، أو خدمات الإنترنت معطّلة من الإعدادات.</p>') + '</div>';
    }
    function tafRender(act, title, items) {
      var ed = tEd(), ss = []; items.forEach(function (i) { if (ss.indexOf(i.s) < 0) ss.push(i.s); });
      if (!$('#mztb')) sheet('<h3>' + title + '</h3>' + '<div id="mzth"></div><div id="mztb" class="mzt"></div>');
      var hd = $('#mzth'), box = $('#mztb'); if (hd) hd.innerHTML = tafHead(act); if (!box) return;
      box.innerHTML = '<div style="text-align:center;color:#888;padding:20px">جارٍ التحميل…</div>';
      Promise.all(ss.map(function (s) { return tafHave(ed, s); })).then(function (hv) {
        var box2 = $('#mztb'); if (!box2 || tEd() !== ed) return; var miss = ss.filter(function (s, i) { return !hv[i]; });
        if (miss.length) { box2.innerHTML = tafNeed(miss, act); tCount(ed).then(function (c) { var e = $('#mztc'); if (e) e.textContent = 'المنزّل من هذا التفسير: ' + c + ' من 114 سورة' + (tafBusy ? ' · التنزيل جارٍ الآن' : ''); }); if (tafBusy) { tafProg(); [].forEach.call(document.querySelectorAll('[data-mz="tafdl"],[data-mz="tafall"]'), function (b) { b.disabled = true; b.style.opacity = '.5'; }); } return; }
        var m = M(), o = '';
        items.forEach(function (i) { o += '<div class="mzta"><div class="mzv q">' + esc(i.text) + ' <span class="mzay">﴿' + i.a + '﴾</span></div><div class="mztl">سورة ' + esc(i.name) + ' · آية ' + i.a + '</div><div class="mztx" style="font-size:' + m.tsize + 'px">' + (esc(tafText(ed, i.s, i.a)).replace(/\n+/g, '<br>') || '<span style="opacity:.6">لا يوجد نص لهذه الآية في هذا التفسير.</span>') + '</div></div>'; });
        box2.innerHTML = o + '<div class="mzh">' + TED[ed].full + '</div>';
      });
    }
    var tafBusy = false, tafJob = null;
    function tCount(ed) { return tOpen().then(function (db) { return new Promise(function (res) { var q = db.transaction('s').objectStore('s').getAllKeys(); q.onsuccess = function () { res((q.result || []).filter(function (k) { return String(k).indexOf(ed + ':') === 0; }).length); }; q.onerror = function () { res(0); }; }); }).catch(function () { return 0; }); }
    function tafProg() { var b2 = $('#mztp'), j = tafJob; if (!b2 || !j) return; b2.hidden = false; b2.querySelector('u').style.width = Math.round(j.i / j.n * 100) + '%'; b2.querySelector('span').textContent = j.n > 1 ? (j.ok + ' من ' + j.n) : 'جارٍ التنزيل…'; }
    /* التنزيل يستمر ولو أُغلقت نافذة التفسير أو انتقلتَ لصفحة أخرى، ما دام التطبيق مفتوحًا. وإذا خرجتَ من التطبيق يتوقف مؤقتًا ويكمل عند عودتك.
       لا يقول «اكتمل» إلا إذا حُفظت كل السور فعلًا؛ وإلا يذكر العدد المحفوظ. */
    function tafDownload(list, done) {
      if (tafBusy) { C.toast('التنزيل جارٍ: ' + (tafJob ? tafJob.ok + ' من ' + tafJob.n : '')); return; }
      var ed = tEd(), j = tafJob = { ed: ed, n: list.length, i: 0, ok: 0, fail: 0 }, tries = 0; tafBusy = true;
      [].forEach.call(document.querySelectorAll('[data-mz="tafdl"],[data-mz="tafall"]'), function (b) { b.disabled = true; b.style.opacity = '.5'; });
      function fin() { tafBusy = false; tafJob = null; done(j.n - j.ok, j.ok, j.n); }
      function whenVisible(fn) { if (!document.hidden && navigator.onLine !== false) { fn(); return; } var h = function () { if (document.hidden) return; document.removeEventListener('visibilitychange', h); window.removeEventListener('online', h); setTimeout(fn, 400); }; document.addEventListener('visibilitychange', h); window.addEventListener('online', h); }
      (function next() {
        tafProg();
        if (j.i >= list.length) { fin(); return; }
        var s = list[j.i];
        tafHave(ed, s).then(function (h) { return h ? true : tafFetch(ed, s); }).then(function () { j.i++; j.ok++; tries = 0; next(); }, function () {
          if (document.hidden || navigator.onLine === false) { whenVisible(next); return; }   /* خرج من التطبيق أو انقطع النت: انتظر ثم أعد نفس السورة */
          if (++tries < 3) { setTimeout(next, 1500 * tries); return; }
          j.fail++; tries = 0; j.i++; if (j.fail >= 3 || list.length === 1) { fin(); } else next();
        });
      })();
    }
    var DIAC = /[ً-ٰٟۖ-ۭـ࣓-ࣿ]/g;
    function norm(s) { return s.replace(DIAC, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي'); }
    function surahOfG(g) { var o = Q.O, lo = 0, hi = 113; while (lo < hi) { var m = (lo + hi + 1) >> 1; if (o[m] <= g) lo = m; else hi = m - 1; } return lo + 1; }
    function pageOfG(g) { var P = Q.P; for (var p = 0; p < TOTAL; p++) if (P[p][0] <= g && g <= P[p][1]) return p + 1; return 1; }
    function juzOf(p) { var J = Q.J, j = 0; while (j < 29 && p >= J[j + 1]) j++; return j + 1; }
    function hizbOf(p) { var j = juzOf(p); return 2 * (j - 1) + (p >= Q.J[j - 1] + 10 ? 2 : 1); }
    function surahOfPage(p) { return surahOfG(Q.P[p - 1][0]); }
    function hizbStart(n) { var j = Math.ceil(n / 2); return n % 2 ? Q.J[j - 1] : Q.J[j - 1] + 10; }
    function pageStr(p) { return ('00' + p).slice(-3); }
    function clampP(p) { p = +p || 1; return Math.max(1, Math.min(TOTAL, p)); }

    /* ---------- state ---------- */
    function M() {
      var S = C.S(); if (!S.mushaf) S.mushaf = {};
      var m = S.mushaf;
      if (!m.last) m.last = 1; if (!m.max) m.max = 0; if (!m.bm) m.bm = []; if (!m.mode) m.mode = 'swipe'; if (!m.sw86) { m.mode = 'swipe'; m.sw86 = 1; } /* v86: الافتراضي تقليب أفقي من اليمين لليسار؛ يُضبط مرة واحدة ويبقى خيار العمودي في خيارات المصحف */
      if (m.night === undefined) m.night = false; if (m.autohide === undefined) m.autohide = true; if (!m.tsize) m.tsize = 20;
      return m;
    }
    var tabNow = 'sur', cur = 1, io1 = null, io2 = null, zoomEl = null;

    /* ---------- INDEX view ---------- */
    function viewIndex() {
      return loadQ().then(function () {
        var m = M(), out = '<div class="top"><span style="width:46px"></span><h1>المصحف الشريف</h1><span style="width:46px"></span></div>';
        var lp = clampP(m.last), s = Q.S[surahOfPage(lp) - 1];
        out += '<a class="mzc" href="#/mushaf/' + lp + '"><span class="mzc-ic">' + ic('book') + '</span><span class="mzc-t"><b>' + (m.max ? 'تابع القراءة' : 'ابدأ القراءة') + '</b><span>سورة ' + esc(s[0]) + ' · صفحة ' + lp + ' · الجزء ' + juzOf(lp) + '</span></span><span class="mzc-go">' + ic('back') + '</span></a>';
        if (m.sep) out += '<a class="mzc" href="#/mushaf/' + m.sep.p + '"><span class="mzc-ic">' + ic('sep') + '</span><span class="mzc-t"><b>الفاصل</b><span>سورة ' + esc(Q.S[surahOfG(m.sep.g) - 1][0]) + ' · آية ' + (m.sep.g - Q.O[surahOfG(m.sep.g) - 1] + 1) + ' · صفحة ' + m.sep.p + '</span></span></a>';
        var tabs = [['sur', 'السور'], ['juz', 'الأجزاء'], ['hzb', 'الأحزاب'], ['bm', 'العلامات'], ['kh', 'الختمة'], ['sr', 'بحث']];
        out += '<div class="chips" role="tablist">' + tabs.map(function (t) { return '<a class="chip ' + (t[0] === tabNow ? 'on' : '') + '" role="tab" data-mz="tab" data-t="' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</div>';
        out += '<div id="mzbody">' + tabBody() + '</div>';
        C.mount(out, { tab: 'mushaf' });
      });
    }
    function tabBody() {
      var m = M(), o = '', i;
      if (tabNow === 'sur') {
        o += '<div class="mzlist">';
        for (i = 0; i < 114; i++) { var s = Q.S[i]; o += '<a class="mzr" href="#/mushaf/' + s[2] + '"><span class="mzn">' + (i + 1) + '</span><span class="mzm"><b>' + esc(s[0]) + '</b><span>' + (s[3] ? 'مكية' : 'مدنية') + ' · ' + s[1] + ' آية</span></span><span class="mzp">' + s[2] + '</span></a>'; }
        o += '</div>';
      } else if (tabNow === 'juz') {
        o += '<div class="mzlist">';
        for (i = 0; i < 30; i++) { var sp = Q.J[i]; o += '<a class="mzr" href="#/mushaf/' + sp + '"><span class="mzn">' + (i + 1) + '</span><span class="mzm"><b>الجزء ' + (i + 1) + '</b><span>تبدأ من سورة ' + esc(Q.S[surahOfPage(sp) - 1][0]) + '</span></span><span class="mzp">' + sp + '</span></a>'; }
        o += '</div>';
      } else if (tabNow === 'hzb') {
        o += '<div class="mzlist">';
        for (i = 1; i <= 60; i++) { var hp = hizbStart(i); o += '<a class="mzr" href="#/mushaf/' + hp + '"><span class="mzn">' + i + '</span><span class="mzm"><b>الحزب ' + i + '</b><span>الجزء ' + Math.ceil(i / 2) + (i % 2 ? ' · أوله' : ' · نصفه') + '</span></span><span class="mzp">' + hp + '</span></a>'; }
        o += '</div>';
      } else if (tabNow === 'bm') {
        if (!m.bm.length) o += '<div class="card" style="text-align:center;color:var(--mu)">لا توجد علامات بعد. اضغط أيقونة العلامة أثناء القراءة لحفظ الصفحة.</div>';
        else {
          o += '<div class="mzlist">';
          m.bm.slice().sort(function (a, b) { return b.ts - a.ts; }).forEach(function (b) {
            var d = new Date(b.ts), ds = d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate();
            o += '<div class="mzr"><i style="width:10px;height:10px;border-radius:50%;flex:none;background:' + (b.c || '#9DBFDD') + '"></i><a class="mzm" style="flex:1" href="#/mushaf/' + b.p + '"><b>سورة ' + esc(Q.S[surahOfPage(b.p) - 1][0]) + ' · صفحة ' + b.p + '</b><span>الجزء ' + juzOf(b.p) + ' · ' + ds + (b.n ? ' · ' + esc(b.n) : '') + '</span></a><button class="mzx" data-mz="delbm" data-p="' + b.p + '" aria-label="حذف">' + ic('trash') + '</button></div>';
          });
          o += '</div>';
        }
      } else if (tabNow === 'kh') {
        o += khBody();
      } else {
        o += '<div class="mzsearch"><input id="mzq" type="search" placeholder="ابحث في القرآن الكريم…" autocomplete="off" inputmode="search"><button class="mzgo" data-mz="goto">' + ic('goto') + '<span>اذهب إلى صفحة</span></button></div><div id="mzres" class="mzlist"></div>';
      }
      return o;
    }
    function khBody() {
      var m = M(), k = m.kh, o = '';
      if (!k) {
        o += '<div class="card"><b>ختمة القرآن</b><div style="color:var(--mu);font-size:13.5px;line-height:1.8;margin:6px 0 12px">اختر المدة التي تريد أن تختم فيها المصحف، وسيُحسب لك وِردك اليومي من الصفحات تلقائياً.</div><div class="chips khg">';
        [[3, '3 أيام'], [7, 'أسبوع'], [10, '10 أيام'], [15, '15 يومًا'], [30, 'شهر'], [60, 'شهران']].forEach(function (d) { o += '<a class="chip" data-mz="khstart" data-d="' + d[0] + '">' + d[1] + '</a>'; });
        o += '</div><div class="khc"><label for="khn">أو مدة تختارها (بالأيام)</label><div><input id="khn" type="number" inputmode="numeric" min="3" max="730" placeholder="مثلًا 40" aria-label="عدد أيام الختمة"><a class="chip on" data-mz="khcustom">ابدأ</a></div><small id="khmsg">أقل مدة 3 أيام</small></div>' +
          '<div class="qs" style="margin-top:10px">قال ﷺ: «لَمْ يَفْقَهْ مَنْ قَرَأَ الْقُرْآنَ فِي أَقَلَّ مِنْ ثَلَاثٍ» رواه أبو داود (1394) والترمذي (2949) وصححه الألباني</div></div>';
      } else {
        var days = Math.max(0, Math.floor((Date.now() - k.start) / 864e5)), per = Math.ceil(TOTAL / k.days), expect = Math.min(TOTAL, per * (days + 1)), got = m.max, pct = Math.round(100 * got / TOTAL);
        var diff = got - expect, st = got >= TOTAL ? 'ما شاء الله، أتممتَ الختمة 🎉' : (diff >= 0 ? 'أنت في الموعد أو متقدّم بإذن الله' : 'متأخر ' + (-diff) + ' صفحة عن الخطة');
        o += '<div class="card" style="display:flex;flex-direction:column;gap:10px"><b>ختمتك في ' + k.days + ' يوماً</b><div class="mzbar"><i style="width:' + pct + '%"></i></div><div style="display:flex;justify-content:space-between;color:var(--mu);font-size:13px"><span>قرأت ' + got + ' من ' + TOTAL + ' صفحة</span><span>' + pct + '%</span></div>';
        o += '<div style="display:flex;gap:10px"><div class="stat" style="flex:1"><b>' + per + '</b><span>صفحات في اليوم</span></div><div class="stat" style="flex:1"><b>' + Math.min(days + 1, k.days) + '</b><span>اليوم من ' + k.days + '</span></div></div>';
        o += '<div style="color:var(--ac2);font-weight:700">' + st + '</div><div style="color:var(--mu);font-size:12.5px">وِرد اليوم حتى صفحة ' + expect + '</div>';
        o += '<a class="chip on" style="align-self:flex-start" href="#/mushaf/' + clampP(m.last) + '">متابعة القراءة</a><a class="chip" style="align-self:flex-start" data-mz="khreset">إعادة ضبط الختمة</a></div>';
      }
      return o;
    }
    function doSearch(q) {
      var res = $('#mzres'); if (!res) return;
      q = norm(q.trim()); if (q.length < 2) { res.innerHTML = '<div class="card" style="text-align:center;color:var(--mu)">اكتب كلمتين أو أكثر للبحث</div>'; return; }
      if (!NV) NV = Q.V.map(norm);
      var ws = q.split(/\s+/), out = [], g;
      for (g = 0; g < NV.length && out.length < 80; g++) { var ok = true; for (var i = 0; i < ws.length; i++) if (NV[g].indexOf(ws[i]) < 0) { ok = false; break; } if (ok) out.push(g); }
      if (!out.length) { res.innerHTML = '<div class="card" style="text-align:center;color:var(--mu)">لا توجد نتائج</div>'; return; }
      res.innerHTML = out.map(function (g) {
        var s = surahOfG(g), a = g - Q.O[s - 1] + 1, p = pageOfG(g), t = Q.V[g];
        return '<a class="mzr" href="#/mushaf/' + p + '"><span class="mzm" style="flex:1"><span class="mzv">' + esc(t.length > 170 ? t.slice(0, 170) + '…' : t) + '</span><span>سورة ' + esc(Q.S[s - 1][0]) + ' · آية ' + a + ' · صفحة ' + p + '</span></span></a>';
      }).join('') + (out.length >= 80 ? '<div style="text-align:center;color:var(--mu);font-size:12.5px;padding:8px">أول 80 نتيجة</div>' : '');
    }
    function gotoPrompt() {
      var v = window.prompt('رقم الصفحة (1–604) أو سورة:آية مثل 2:255');
      if (!v) return;
      v = v.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).trim();
      var m = /^(\d+)\s*[:\/]\s*(\d+)$/.exec(v);
      if (m) { var s = +m[1], a = +m[2]; if (s >= 1 && s <= 114 && a >= 1 && a <= Q.S[s - 1][1]) { C.go('mushaf/' + pageOfG(Q.O[s - 1] + a - 1)); return; } C.toast('سورة أو آية غير صحيحة'); return; }
      var p = parseInt(v, 10); if (p >= 1 && p <= TOTAL) C.go('mushaf/' + p); else C.toast('أدخل رقماً بين 1 و 604');
    }

    /* ---------- READER (QCF4 font mushaf) ---------- */
    var THEMES = [['pearl', 'اللؤلؤ', '#F6F3EA'], ['sand', 'الرمل', '#F1E6CF'], ['night', 'الليل', '#000000'], ['aqsa', 'لون الثيم', 'var(--bg)']];
    function theme() { var m = M(); if (!m.theme) m.theme = m.night ? 'night' : 'pearl'; return m.theme; }
    function themeCls() { var t = theme(); return ' t-' + t + (t === 'night' || t === 'aqsa' ? ' night' : ''); }
    function loadQCF() { if (window.QCF) return Promise.resolve(); return loadScript('data/qcf.js'); }
    function injectFonts() {
      if (document.getElementById('mzff')) return;
      var s = document.createElement('style'), o = '';
      for (var i = 0; i <= 47; i++) { var n = ('0' + i).slice(-2); o += '@font-face{font-family:Q' + n + ';src:url(mushaf/fonts/' + (i ? 'QCF4_Hafs_' + n + '_W' : 'QCF4_QBSML') + '.woff2) format("woff2");font-display:block}'; }
      s.id = 'mzff'; s.textContent = o; document.head.appendChild(s);
    }
    function viewReader(p0) {
      injectFonts();
      return Promise.all([loadQ(), loadQCF()]).then(function () {
        var m = M(); cur = clampP(p0 === 'last' ? m.last : p0);
        var secs = ''; for (var i = 1; i <= TOTAL; i++) secs += '<section class="mzp" data-p="' + i + '"><div class="mzw"><div class="mzq"></div></div></section>';
        var html = '<div class="mz hide' + themeCls() + '" data-mode="swipe"' + (m.mode === 'scroll' ? ' data-vert="1"' : '') + (m.dbl && m.mode === 'swipe' && window.innerWidth >= 600 ? ' data-dbl="1"' : '') + '>' +
          '<div class="gq-top"><div class="gq-pill"><a class="gq-ch" data-mz="idx"><span id="mzt1"></span>' + ic('chl') + '</a><a class="gq-ch" data-mz="juz"><span id="mzt2"></span>' + ic('chl') + '</a></div>' +
          '<a class="gq-ch gq-pr" id="gqpr" data-mz="times"><span></span></a><span style="flex:1"></span>' +
          '<div class="gq-pill"><button class="gq-b" data-mz="search" aria-label="بحث">' + ic('search') + '</button><button class="gq-b" data-mz="idx" aria-label="الفهرس">' + ic('grid') + '</button><button class="gq-b" id="mzbm" data-mz="bm" aria-label="علامة">' + ic('mark') + '</button></div></div>' +
          '<div class="mz-pages" id="mzp">' + secs + '</div>' +
          '<div class="gq-sel" id="mzsel" hidden></div>' +
          '<div class="gq-foot"><a class="gq-ch" data-mz="hizb"><b id="gqft"></b><span id="mzhz"></span></a><a class="gq-ch gq-sep" id="gqsep" data-mz="sepoff" hidden>' + ic('sep') + '<span>فاصل</span></a></div>' +
          '<div class="gq-full"><div class="gq-r1"><button class="gq-b gq-o" data-mz="opts" aria-label="خيارات المصحف">' + ic('sliders') + '</button>' +
          '<div class="gq-pg"><b id="mzpg" data-mz="gotop"></b><input id="mzr" type="range" min="1" max="604" value="' + cur + '" dir="rtl" aria-label="الصفحة"></div>' +
          '<a class="gq-ch gq-sn" data-mz="idx">' + ic('book2') + '<span id="gqsn"></span></a></div>' +
          '<div class="gq-pl"><div class="gq-pl1"><div class="gq-pt"><b id="gqpt">استماع</b><span id="gqps"></span></div>' +
          '<div class="gq-pc"><button class="gq-b" data-mz="plrep" aria-label="إعادة الآية">' + ic('rep1') + '</button><button class="gq-b" data-mz="plprev" aria-label="الآية السابقة">' + ic('prev') + '</button>' +
          '<button class="gq-play" id="mzplay" data-mz="play" aria-label="استماع">' + ic('play') + '</button><button class="gq-b" data-mz="plnext" aria-label="الآية التالية">' + ic('next') + '</button></div>' +
          '<button class="gq-b" data-mz="plexp" aria-label="لوحة التحكم">' + ic('chevu') + '</button></div>' +
          '<div class="gq-tabs"><a class="gq-tab" data-mz="tabhome">' + ic('home') + '<span>الرئيسية</span></a><a class="gq-tab" data-mz="tabadh">' + ic('beads') + '<span>الأذكار</span></a><a class="gq-tab" data-mz="idx">' + ic('grid') + '<span>الفهرس</span></a><a class="gq-tab on">' + ic('book2') + '<span>تصفح</span></a></div></div></div></div>';
        C.mount(html, { reader: true, nav: false }); $('#view').classList.add('mzview', 'mzv-' + theme());
        C.keepAwake(C.G().keepAwake !== false);
        setupPages(); show(cur, true);
        var prT = setInterval(prChip, 30000); C.onCleanup(function () { clearInterval(prT); });
      });
    }
    var lpT = 0, lpFired = false, fitT = 0;
    function spanAt(e) {
      var t = e.target; if (!t || !t.closest) return null;
      var sp = t.closest('span[data-k]'); if (sp) return sp;
      var ln = t.closest('.ln');
      if (!ln) {
        var pg = t.closest('.mzp'); if (!pg) return null;
        var bl = null, bdy = 1e9;
        Array.prototype.forEach.call(pg.querySelectorAll('.ln'), function (x) {
          var r = x.getBoundingClientRect(), dy = e.clientY < r.top ? r.top - e.clientY : (e.clientY > r.bottom ? e.clientY - r.bottom : 0);
          if (dy < bdy) { bdy = dy; bl = x; }
        });
        if (!bl || bdy > 24) return null; ln = bl;
      }
      var best = null, bd = 1e9;
      Array.prototype.forEach.call(ln.children, function (c) {
        if (!c.getAttribute('data-k')) return;
        var r = c.getBoundingClientRect(), d = e.clientX < r.left ? r.left - e.clientX : (e.clientX > r.right ? e.clientX - r.right : 0);
        if (d < bd) { bd = d; best = c; }
      });
      return best;
    }
    function setupPages() {
      var box = $('#mzp'), m = M(), horiz = m.mode === 'swipe';
      if (io1) io1.disconnect(); if (io2) io2.disconnect();
      io1 = new IntersectionObserver(function (es) { es.forEach(function (e) { loadSec(e.target, e.isIntersecting); }); },
        { root: box, rootMargin: horiz ? '0px 220% 0px 220%' : '260% 0px 260% 0px' });
      io2 = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { var p = +e.target.getAttribute('data-p'); if (p !== cur) { cur = p; show(p, false); } } });
      }, { root: box, rootMargin: horiz ? '0px -45% 0px -45%' : '-45% 0px -45% 0px' });
      Array.prototype.forEach.call(box.children, function (s) { io1.observe(s); io2.observe(s); });
      var sx = 0, sy = 0;
      box.addEventListener('pointerdown', function (e) {
        clearTimeout(lpT); lpFired = false; sx = e.clientX; sy = e.clientY;
        var sp = spanAt(e);
        if (sp) lpT = setTimeout(function () { lpFired = true; pickVerse(sp); }, 420);
      });
      box.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - sx) > 9 || Math.abs(e.clientY - sy) > 9) clearTimeout(lpT); });
      box.addEventListener('pointerup', function () { clearTimeout(lpT); });
      box.addEventListener('pointercancel', function () { clearTimeout(lpT); });
      box.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      box.addEventListener('click', function (e) {
        if (lpFired) { lpFired = false; return; }
        if (selA) clearSel(); else toggleBars();
      });
      window.addEventListener('resize', fit); window.addEventListener('orientationchange', fit);
      $('#mzr').addEventListener('input', function (e) { $('#mzpg').textContent = 'صفحة ' + e.target.value; });
      $('#mzr').addEventListener('change', function (e) { jump(+e.target.value); });
      C.onCleanup(function () { plStop(); if (io1) io1.disconnect(); if (io2) io2.disconnect(); clearTimeout(lpT); C.keepAwake(false); window.removeEventListener('resize', fit); window.removeEventListener('orientationchange', fit); stopAyahAudio(); selA = null; $('#view') && $('#view').classList.remove('mzv-pearl', 'mzv-sand', 'mzv-night', 'mzv-aqsa'); });
    }

    /* ---------- page rendering ---------- */
    var VIS = 1, selA = null, ayAud = null;
    function gOfKey(k) { var s = Math.floor(k / 1000), a = k % 1000; return Q.O[s - 1] + a - 1; }
    function buildPage(sec) {
      var q = sec.querySelector('.mzq'); if (q.getAttribute('data-b')) return;
      var p = +sec.getAttribute('data-p'), L = window.QCF[p - 1], few = L.length < 15, h = '';
      L.forEach(function (ln) {
        var ws = ln[0], gs = ln[1], t0 = ws[0].charAt(2) === undefined ? '' : ws[0].charAt(2), tp = ws[0].charAt(2);
        var cls = tp === '2' ? ' h' : (tp === '3' ? ' c' : (few ? ' cc' : ''));
        h += '<div class="ln' + cls + '">' + ws.map(function (w, i) {
          return '<span style="font-family:Q' + w.slice(0, 2) + '"' + (gs[i] ? ' data-k="' + gs[i] + '"' : '') + '>' + w.slice(3) + '</span>';
        }).join('') + '</div>';
      });
      q.innerHTML = h; q.className = 'mzq' + (few ? ' few' : ''); q.setAttribute('data-b', '1');
      var fams = {}; L.forEach(function (ln) { ln[0].forEach(function (w) { fams['Q' + w.slice(0, 2)] = 1; }); });
      Promise.all(Object.keys(fams).map(function (f) { return document.fonts.load('30px ' + f); })).then(function () { fitPage(sec); paintSel(); plPaint(); }, function () { fitPage(sec); });
      fitPage(sec); paintSel();
    }
    function fitPage(sec) {
      var q = sec.querySelector('.mzq'); if (!q || !q.getAttribute('data-b')) return;
      var W = q.clientWidth - 20; if (W < 50) return;
      var rows = Array.prototype.filter.call(q.children, function (r) { return !r.classList.contains('c') && !r.classList.contains('h'); }), few = q.classList.contains('few'), mx = 1, base = 30;
      if (!few) rows.forEach(function (r) { r.classList.remove('cc'); });
      rows.forEach(function (r) { r.style.fontSize = base + 'px'; });
      rows.forEach(function (r) { var t = r.classList.contains('cc') ? 7 * (r.children.length - 1) : 0; Array.prototype.forEach.call(r.children, function (c) { t += c.getBoundingClientRect().width; }); if (t > mx) mx = t; });
      var fs = Math.max(13, Math.min(few ? 34 : 32, base * (W - 1) / mx));
      rows.forEach(function (r) { r.style.fontSize = fs.toFixed(2) + 'px'; });
      // تصحيح ثانٍ بالقياس الفعلي (القياس الأول قد يسبق تحميل خط الصفحة فيصغّر النص ويباعد الكلمات)
      var mx2 = 1; rows.forEach(function (r) { var t = r.classList.contains('cc') ? 7 * (r.children.length - 1) : 0; Array.prototype.forEach.call(r.children, function (c) { t += c.getBoundingClientRect().width; }); if (t > mx2) mx2 = t; });
      if (mx2 > 20) { fs = Math.max(13, Math.min(few ? 34 : 44, fs * (W - 1) / mx2)); rows.forEach(function (r) { r.style.fontSize = fs.toFixed(2) + 'px'; }); }
      if (!few) rows.forEach(function (r) { var t = 0; Array.prototype.forEach.call(r.children, function (c) { t += c.getBoundingClientRect().width; }); r.classList.toggle('cc', t < (W - 1) * 0.80); });
      var avail = q.clientHeight || sec.clientHeight, lh = Math.min(avail / 15, fs * 1.7); if (lh > 8) q.style.setProperty('--lh', lh.toFixed(2) + 'px');
      Array.prototype.forEach.call(q.querySelectorAll('.ln.h'), function (r) { r.style.fontSize = Math.min(fs * 1.5, 38).toFixed(2) + 'px'; });
      Array.prototype.forEach.call(q.querySelectorAll('.ln.c'), function (r) { r.style.fontSize = (fs * 1.22).toFixed(2) + 'px'; });
    }
    try { if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { fit(); }); } catch (e) {}
    function fit() { clearTimeout(fitT); fitT = setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll('.mzp'), function (s) { if (s.querySelector('.mzq[data-b]')) fitPage(s); }); }, 120); }
    function loadSec(sec, on) {
      var q = sec.querySelector('.mzq');
      if (on) buildPage(sec); else if (q.getAttribute('data-b')) { q.innerHTML = ''; q.removeAttribute('data-b'); }
    }
    function pickVerse(sp) {
      var k = +sp.getAttribute('data-k'), sec = sp.closest('.mzp'); if (!k || !sec) return;
      selectAyah({ p: +sec.getAttribute('data-p'), idx: 0, g: gOfKey(k), k: k });
    }
    function paintSel() {
      Array.prototype.forEach.call(document.querySelectorAll('.mzq .hl'), function (x) { x.classList.remove('hl'); });
      if (!selA) return;
      Array.prototype.forEach.call(document.querySelectorAll('.mzq span[data-k="' + selA.k + '"]'), function (x) { x.classList.add('hl'); });
    }
    function ayInfo(g) { var s = surahOfG(g), a = g - Q.O[s - 1] + 1; return { s: s, a: a, name: Q.S[s - 1][0], text: Q.V[g] }; }
    function selectAyah(h) {
      selA = h; stopAyahAudio(); paintSel(); var z = $('.mz'); if (z) z.classList.add('hide');
      var info = ayInfo(h.g), bar = $('#mzsel'); if (!bar) return;
      var fb = function (id, ico, label) { return '<button class="gq-fb" data-mz="' + id + '">' + ic(ico) + '<span>' + label + '</span></button>'; };
      bar.innerHTML = '<div class="gq-fl">' + fb('aybm', 'mark', 'علامة') + fb('aysep', 'sep', 'فاصل') + fb('aynote', 'note', 'ملاحظة') + fb('ayplay', 'play', 'استماع') + fb('aytafsir', 'tafsir', 'تفسير') + '</div>' +
        '<div class="gq-as"><span class="gq-grab"></span><div class="gq-ah"><button class="gq-b" data-mz="selx" aria-label="إغلاق">' + ic('close') + '</button>' +
        '<div class="gq-at"><b>سورة ' + esc(info.name) + '</b><span>الآية ' + info.a + '</span></div>' +
        '<button class="gq-b" data-mz="aycopy" aria-label="نسخ">' + ic('copy') + '</button><button class="gq-b" data-mz="ayshare" aria-label="مشاركة">' + ic('share') + '</button></div>' +
        '<div class="gq-av">' + esc(info.text) + ' <span class="mzay">﴿' + info.a + '﴾</span></div>' +
        '<div class="gq-an"><button class="gq-b" data-mz="ayprev" aria-label="الآية السابقة">' + ic('chevu') + '</button><span>' + info.a + ' / ' + Q.S[info.s - 1][1] + '</span><button class="gq-b" data-mz="aynext" aria-label="الآية التالية">' + ic('chev') + '</button></div></div>';
      bar.hidden = false;
    }
    function ayGo(d) {
      if (!selA) return; var g = selA.g + d; if (g < 0 || g >= Q.V.length) return;
      var pg = pageOfG(g); selectAyah({ p: pg, idx: 0, g: g, k: keyOfG(g) }); if (pg !== cur) jump(pg);
    }
    function ayMarkDlg(kind) {
      if (!selA) return; var sa = selA, m = M(), sh = document.createElement('div'); sh.className = 'sheet';
      var cols = ['#E7B44C', '#E05B5B', '#5BC08A', '#5B9BE0', '#B07BE0'], pc = kind === 'n' ? '#9DBFDD' : cols[0], isN = kind === 'n';
      sh.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">' + (isN ? 'ملاحظة على الآية' : 'علامة الآية') + '</div>' + (isN ? '' : '<div class="bmcols">' + cols.map(function (c, i) { return '<button data-c="' + c + '" class="' + (i ? '' : 'on') + '" style="background:' + c + '"></button>'; }).join('') + '</div>') +
        '<input class="bmnote" maxlength="' + (isN ? 160 : 80) + '" placeholder="' + (isN ? 'اكتب ملاحظتك' : 'ملاحظة (اختياري)') + '"><div style="display:flex;gap:8px;margin-top:10px"><button class="btn" id="bmok" style="flex:1">حفظ</button><button class="btn ghost" id="bmno" style="flex:1">إلغاء</button></div></div>';
      ($('.mz') || $('#app')).appendChild(sh);
      var bc = sh.querySelector('.bmcols'); if (bc) bc.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; pc = b.getAttribute('data-c'); Array.prototype.forEach.call(sh.querySelectorAll('.bmcols button'), function (x) { x.classList.toggle('on', x === b); }); };
      sh.querySelector('#bmno').onclick = function () { sh.remove(); };
      sh.querySelector('#bmok').onclick = function () {
        var n = sh.querySelector('.bmnote').value.trim(); if (isN && !n) { C.toast('اكتب الملاحظة أولًا'); return; }
        m = M(); m.bm.push({ p: sa.p, g: sa.g, ts: Date.now(), c: pc, n: n, t: isN ? 'n' : 'b' }); C.save(); C.toast(isN ? 'تم حفظ الملاحظة' : 'تم حفظ علامة الآية'); sh.remove();
      };
    }
    function clearSel() { selA = null; stopAyahAudio(); paintSel(); var bar = $('#mzsel'); if (bar) bar.hidden = true; }
    var ecgRaf = 0;
    function ecgStart() {
      var bar = $('#mzsel'); if (!bar) return; var cv = bar.querySelector('canvas.ecg');
      if (!cv) { cv = document.createElement('canvas'); cv.className = 'ecg'; cv.width = 360; cv.height = 46; bar.insertBefore(cv, bar.firstChild); }
      var cx = cv.getContext('2d'), t0 = performance.now(), W = cv.width, H = cv.height;
      cancelAnimationFrame(ecgRaf);
      (function f(now) {
        if (!ayAud) { cx.clearRect(0, 0, W, H); return; }
        var t = (now - t0) / 1000, amp = ayAud.paused ? 0.1 : 1; cx.clearRect(0, 0, W, H);
        cx.lineWidth = 2; cx.strokeStyle = '#9DBFDD'; cx.shadowColor = '#9DBFDD'; cx.shadowBlur = 6; cx.beginPath();
        for (var x = 0; x <= W; x += 2) {
          var u = (x / W) * 6 - t * 1.6, ph = u - Math.floor(u), y = 0;
          if (ph > .40 && ph < .46) y = -(ph - .40) / .03 * 6; else if (ph >= .46 && ph < .50) y = -6 + (ph - .46) / .04 * 34; else if (ph >= .50 && ph < .54) y = 28 - (ph - .50) / .04 * 40; else if (ph >= .54 && ph < .58) y = -12 + (ph - .54) / .04 * 12; else if (ph > .70 && ph < .82) y = -Math.sin((ph - .70) / .12 * Math.PI) * 7;
          y = y * amp * (.8 + .2 * Math.sin(t * 7)); if (x === 0) cx.moveTo(x, H / 2 - y * .6); else cx.lineTo(x, H / 2 - y * .6);
        }
        cx.stroke(); ecgRaf = requestAnimationFrame(f);
      })(t0);
    }
    function stopAyahAudio() { cancelAnimationFrame(ecgRaf); var ec = document.querySelector('#mzsel canvas.ecg'); if (ec) ec.remove(); if (ayAud) { try { ayAud.pause(); } catch (e) {} ayAud = null; } var pb = document.querySelector('[data-mz=ayplay] span'); if (pb) pb.textContent = 'استماع'; }
    function ayText(g) { var i = ayInfo(g); return i.text + ' ﴿' + i.a + '﴾\n— سورة ' + i.name; }
    function ayItems() { if (!selA) return null; var i = ayInfo(selA.g); return [{ s: i.s, a: i.a, text: i.text, name: i.name }]; }
    var tafCtx = { ay: null, pg: null };
    function ayTafsir() { var it = ayItems(); if (!it) return; tafCtx.ay = it; var o = $('.mzs'); if (o) o.remove(); tafRender('ay', 'تفسير الآية', it); }
    var RECS = [['Alafasy_128kbps', 'مشاري العفاسي', 128], ['Abdul_Basit_Murattal_192kbps', 'عبد الباسط عبد الصمد (مرتل)', 192], ['Abdul_Basit_Mujawwad_128kbps', 'عبد الباسط عبد الصمد (مجوّد)', 128], ['Husary_128kbps', 'محمود خليل الحصري', 128], ['Minshawy_Murattal_128kbps', 'محمد صديق المنشاوي (مرتل)', 128], ['Minshawy_Mujawwad_192kbps', 'محمد صديق المنشاوي (مجوّد)', 192], ['Abdurrahmaan_As-Sudais_192kbps', 'عبد الرحمن السديس', 192], ['Saood_ash-Shuraym_128kbps', 'سعود الشريم', 128], ['MaherAlMuaiqly128kbps', 'ماهر المعيقلي', 128], ['Abu_Bakr_Ash-Shaatree_128kbps', 'أبو بكر الشاطري', 128], ['Hudhaify_128kbps', 'علي الحذيفي', 128], ['ahmed_ibn_ali_al_ajamy_128kbps', 'أحمد العجمي', 128], ['Hani_Rifai_192kbps', 'هاني الرفاعي', 192], ['Muhammad_Ayyoub_128kbps', 'محمد أيوب', 128], ['Nasser_Alqatami_128kbps', 'ناصر القطامي', 128], ['Yasser_Ad-Dussary_128kbps', 'ياسر الدوسري', 128], ['Abdullah_Basfar_192kbps', 'عبد الله بصفر', 192], ['Alafasy_64kbps', 'مشاري العفاسي (حجم أصغر)', 64], ['Abdul_Basit_Murattal_64kbps', 'عبد الباسط عبد الصمد (مرتل · حجم أصغر)', 64], ['Husary_128kbps_Mujawwad', 'محمود خليل الحصري (مجوّد)', 128], ['Husary_Muallim_128kbps', 'محمود خليل الحصري (معلّم)', 128], ['Ghamadi_40kbps', 'سعد الغامدي', 40], ['Ibrahim_Akhdar_64kbps', 'إبراهيم الأخضر', 64], ['Mohammad_al_Tablaway_128kbps', 'محمد الطبلاوي', 128], ['Muhammad_Jibreel_128kbps', 'محمد جبريل', 128], ['Mustafa_Ismail_48kbps', 'مصطفى إسماعيل', 48], ['Salaah_AbdulRahman_Bukhatir_128kbps', 'صلاح بوخاطر', 128], ['Muhsin_Al_Qasim_192kbps', 'محسن القاسم', 192], ['Abdullaah_3awwaad_Al-Juhaynee_128kbps', 'عبد الله عواد الجهني', 128], ['Salah_Al_Budair_128kbps', 'صلاح البدير', 128], ['Abdullah_Matroud_128kbps', 'عبد الله المطرود', 128], ['Ahmed_Neana_128kbps', 'أحمد نعينع', 128], ['Muhammad_AbdulKareem_128kbps', 'محمد عبد الكريم', 128], ['khalefa_al_tunaiji_64kbps', 'خليفة الطنيجي', 64], ['mahmoud_ali_al_banna_32kbps', 'محمود علي البنا', 32], ['Khaalid_Abdullaah_al-Qahtaanee_192kbps', 'خالد القحطاني', 192], ['Ali_Hajjaj_AlSuesy_128kbps', 'علي حجاج السويسي', 128], ['Sahl_Yassin_128kbps', 'سهل ياسين', 128], ['aziz_alili_128kbps', 'عزيز عليلي', 128], ['Yaser_Salamah_128kbps', 'ياسر سلامة', 128], ['Akram_AlAlaqimy_128kbps', 'أكرم العلاقمي', 128], ['Ali_Jaber_64kbps', 'علي جابر', 64], ['Fares_Abbad_64kbps', 'فارس عباد', 64], ['Ayman_Sowaid_64kbps', 'أيمن سويد', 64], ['Karim_Mansoori_40kbps', 'كريم منصوري', 40], ['Menshawi_32kbps', 'محمد صديق المنشاوي (تسجيل قديم)', 32]];
    var REC = (function () { var r = M().rec; if (r === 'Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net') r = 'ahmed_ibn_ali_al_ajamy_128kbps'; return RECS.some(function (x) { return x[0] === r; }) ? r : 'Alafasy_128kbps'; })(), recStop = false, recBusy = false;
    /* v112: كود أندرويد كان يرفض تنزيل أي مجلد في اسمه «-» أو «.» (سبعة قرّاء) ولا يردّ، فكان التنزيل يعلق عند 0. */
    function streamOnly(r) { if (!window.AndroidBridge) return true; return !/^[A-Za-z0-9_-]+$/.test(r || REC); }   /* v113: كود أندرويد صار يقبل الشرطة، فالكل يُنزَّل. يبقى البث احتياطًا لأي اسم لا يقبله */
    function locOf(nm) { var loc = ''; try { loc = window.AndroidBridge && AndroidBridge.ayahFile ? AndroidBridge.ayahFile(REC, nm) : ''; } catch (e) {} if (!loc && streamOnly() && (navigator.onLine !== false)) loc = 'https://everyayah.com/data/' + REC + '/' + nm + '.mp3'; return loc || ''; }
    function recInfo() { for (var i = 0; i < RECS.length; i++) if (RECS[i][0] === REC) return RECS[i]; return RECS[0]; }
    function pad3(n) { return ('00' + n).slice(-3); }
    function mb(b) { return (b / 1048576).toFixed(b > 10485760 ? 0 : 1); }
    function recSheet() {
      var bg0 = bgState(); if (bg0 && bg0.running) { bgAttach(bg0); return; }      // تنزيل جارٍ في الخلفية: نعرض تقدّمه
      var B = window.AndroidBridge, has = B && B.fetchAyah, ri = recInfo(), kb = ri[2] * 0.52;
      var sz = has ? (+B.recSize(REC) || 0) : 0, s = surahOfPage(cur), nm = Q.S[s - 1][0], cnt = Q.S[s - 1][1];
      var opts = RECS.map(function (r) { var z = has ? (+B.recSize(r[0]) || 0) : 0; return '<option value="' + r[0] + '"' + (r[0] === REC ? ' selected' : '') + '>' + esc(r[1]) + (streamOnly(r[0]) ? ' · بالإنترنت مباشرة' : ' · ' + r[2] + 'k' + (z ? ' ✓ ' + mb(z) + ' م.ب' : '')) + '</option>'; }).join('');
      sheet('<h3>القارئ والتلاوة</h3><div class="mzo"><span>القارئ</span><select id="recsel" class="recsel">' + opts + '</select></div>' +
        (streamOnly() ? '<div class="mzh" id="recstream" style="line-height:1.9">تلاوة ' + esc(ri[1]) + ' تُسمع بالإنترنت مباشرة في هذه النسخة. اضغط زر التشغيل وأنت متصل بالإنترنت.</div>' :
        '<div class="mzh" style="line-height:1.9">الاستماع من التلاوات المنزَّلة فقط: نزّل السورة أو الجزء أو المصحف للقارئ الذي تريده. المنزَّل لهذا القارئ: ' + mb(sz) + ' ميغابايت.</div>') +
        (streamOnly() ? '' : has ? '<button class="mzbtn" data-mz="recdl" data-w="s">تنزيل سورة ' + esc(nm) + ' (' + cnt + ' آية، نحو ' + mb(cnt * 515 * ri[2]) + ' م.ب)</button>' +
          '<button class="mzbtn" data-mz="recdl" data-w="j">تنزيل الجزء ' + juzOf(cur) + '</button>' +
          '<button class="mzbtn" data-mz="recdl" data-w="all">تنزيل المصحف كاملاً (نحو ' + Math.round(ri[2] * 3.3) + ' ميغابايت)</button>' +
          (sz ? '<button class="mzbtn" style="background:#6b2a2a;color:#fff" data-mz="recdel">حذف تلاوات هذا القارئ</button>' : '') : '<div class="mzh">التنزيل يعمل في تطبيق أندرويد.</div>') +
        '<button class="mzbtn" data-mz="close">إغلاق</button>');
      var sel = $('#recsel'); if (sel) sel.onchange = function () { if (recBusy) { C.toast('انتظر انتهاء التنزيل'); sel.value = REC; return; } REC = sel.value; var m = M(); m.rec = REC; C.save(); stopAyahAudio(); plStop(); recSheet(); };
    }
    /* v117: التنزيل في الخلفية بخدمة أندرويد (إن وُجدت في هذه النسخة): يستمر والتطبيق مغلق أو الشاشة مقفلة */
    var BG = { on: false, tm: null };
    function bgState() { try { var B = window.AndroidBridge; return B && B.dlState ? JSON.parse(B.dlState()) : null; } catch (e) { return null; } }
    function bgName(f) { for (var i = 0; i < RECS.length; i++) if (RECS[i][0] === f) return RECS[i][1]; return ''; }
    function bgPaint(st) {
      var p = $('#recpr'), b = $('#recbar'); if (!st) return;
      if (p) p.textContent = st.done + ' / ' + st.total + (st.fail ? ' (تعذّر ' + st.fail + ')' : ''); if (b) b.style.width = (100 * (st.done + st.fail) / Math.max(1, st.total)) + '%';
    }
    function bgEnd(st) {
      if (!BG.on) return; BG.on = false; clearInterval(BG.tm); window.onDl = null; recBusy = false;
      C.toast(recStop ? 'أُوقف التنزيل' : (st && st.fail ? 'انتهى التنزيل وتعذّر ' + st.fail + ' آية. أعد المحاولة لإكمالها' : 'اكتمل التنزيل'));
      var z = $('.mzs'); if (z && $('#recpr')) z.remove();
    }
    function bgAttach(st) {
      BG.on = true; recBusy = true; recStop = false;
      var z = $('.mzs'); if (z) z.remove();
      sheet('<h3>جارٍ التنزيل…</h3><div class="mzh" style="text-align:center">' + esc(bgName(st.folder) || recShort()) + '</div><div id="recpr" class="mzh" style="font-size:16px;text-align:center">0 / ' + st.total + '</div><div style="height:8px;border-radius:4px;background:rgba(0,0,0,.15);overflow:hidden"><i id="recbar" style="display:block;height:100%;width:0;background:var(--ac,#9DBFDD)"></i></div><div class="mzh" id="recbg" style="line-height:1.9">التنزيل يستمر ولو خرجت من التطبيق أو أقفلت الشاشة، وتراه في إشعارات الهاتف. يمكنك إغلاق هذه النافذة.</div><button class="mzbtn" data-mz="recstop">إيقاف التنزيل</button><button class="mzbtn ghost" data-mz="close">إغلاق النافذة</button>');
      bgPaint(st);
      window.onDl = function (x) { if (!x) return; bgPaint(x); if (!x.running) bgEnd(x); };
      clearInterval(BG.tm); BG.tm = setInterval(function () { var x = bgState(); if (!x) return; bgPaint(x); if (!x.running) bgEnd(x); }, 1000);
    }
    function recDownload(w) {
      var B = window.AndroidBridge; if (!B || recBusy) return; if (streamOnly()) { C.toast('هذا القارئ يُسمع بالإنترنت مباشرة ولا يُنزَّل'); return; }
      var list = [], s0 = surahOfPage(cur), a, s;
      if (w === 'all') { for (s = 1; s <= 114; s++) for (a = 1; a <= Q.S[s - 1][1]; a++) list.push(pad3(s) + pad3(a)); }
      else if (w === 'j') { var jz = juzOf(cur), g; for (var pp = 1; pp <= 604; pp++) if (juzOf(pp) === jz) for (g = Q.P[pp - 1][0]; g <= Q.P[pp - 1][1]; g++) { var si = ayInfo(g); list.push(pad3(si.s) + pad3(si.a)); } }
      else for (a = 1; a <= Q.S[s0 - 1][1]; a++) list.push(pad3(s0) + pad3(a));
      list = list.filter(function (n) { return !B.ayahFile(REC, n); });
      if (!list.length) { C.toast('منزّلة من قبل'); return; }
      if (B.dlStart) { var started = false; try { started = !!B.dlStart(REC, list.join(','), recShort()); } catch (eD) {} if (started) { bgAttach({ folder: REC, total: list.length, done: 0, fail: 0, running: true }); return; } }
      recBusy = true; recStop = false; var total = list.length, done = 0, fail = 0, idx = 0, active = 0;
      var bar = $('.mzs-in'); if (bar) bar.innerHTML = '<h3>جارٍ التنزيل…</h3><div id="recpr" class="mzh" style="font-size:16px;text-align:center">0 / ' + total + '</div><div style="height:8px;border-radius:4px;background:rgba(0,0,0,.15);overflow:hidden"><i id="recbar" style="display:block;height:100%;width:0;background:#9DBFDD"></i></div><button class="mzbtn" data-mz="recstop">إيقاف</button>';
      function next() {
        while (active < 3 && idx < list.length && !recStop) { active++; B.fetchAyah(REC, list[idx++]); }
        if (active === 0) { finish(); }
      }
      var wd = setInterval(function () { if (!recBusy) { clearInterval(wd); return; } if (Date.now() - lastCb > 60000) { fail += active; active = 0; recStop = true; clearInterval(wd); finish(); C.toast('توقف التنزيل: لا ردّ من الخادم. تحقق من الإنترنت ثم أعد المحاولة'); } }, 5000), lastCb = Date.now();
      function finish() { clearInterval(wd); recBusy = false; window.onAyahDl = null; C.toast(recStop ? 'أُوقف التنزيل' : (fail ? 'اكتمل مع ' + fail + ' فشل، أعد المحاولة' : 'اكتمل التنزيل')); var z = $('.mzs'); if (z) z.remove(); }
      window.onAyahDl = function (n, ok) {
        lastCb = Date.now(); active--; if (ok) done++; else fail++;
        var p = $('#recpr'), b = $('#recbar'); if (p) p.textContent = done + ' / ' + total + (fail ? ' (فشل ' + fail + ')' : ''); if (b) b.style.width = (100 * (done + fail) / total) + '%';
        next();
      };
      next();
    }
    // ===== التلاوة المتتابعة: زر تشغيل/إيقاف مؤقت، تتابع الآيات وتقلب الصفحة تلقائياً =====
    var PL = { g: -1, aud: null, on: false, cnt: 0, rng: null, eq: null };
    var RATES = [0.75, 1, 1.25, 1.5, 2], REPS = [1, 2, 3, 5, 0];
    var EQS = [['عادي', 0, 0, 0, 0], ['صوت عميق', 7, 3, -1, -2], ['صوت واضح', -3, -1, 4, 3], ['رفع الصوت', 4, 2, 3, 5]], EQF = [100, 400, 1500, 6000], EQN = 0;
    function eqIdx() { var e = M().eq | 0; return e > 0 && e < EQS.length ? e : 0; }
    function eqAttach(a) {
      var k = eqIdx(); if (!k) return false;
      try {
        var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
        try { if (new URL(a.src, location.href).origin !== location.origin) return false; } catch (e) { return false; }
        if (!PL.eq) PL.eq = { ctx: new AC(), f: null };
        var x = PL.eq, c = x.ctx; if (c.state === 'suspended') c.resume();
        var src = c.createMediaElementSource(a), prev = src, fl = [];
        for (var i = 0; i < 4; i++) { var f = c.createBiquadFilter(); f.type = i === 0 ? 'lowshelf' : (i === 3 ? 'highshelf' : 'peaking'); f.frequency.value = EQF[i]; f.gain.value = EQS[k][i + 1]; prev.connect(f); prev = f; fl.push(f); }
        prev.connect(c.destination); a._eqf = fl; return true;
      } catch (e) { return false; }
    }
    function eqApply() { var a = PL.aud, k = eqIdx(); if (a && a._eqf) for (var i = 0; i < 4; i++) a._eqf[i].gain.value = EQS[k][i + 1]; }
    function pageOfG(g) { var lo = 1, hi = 604; while (lo < hi) { var md = (lo + hi) >> 1; if (Q.P[md - 1][1] < g) lo = md + 1; else hi = md; } return lo; }
    function keyOfG(g) { var i = ayInfo(g); return i.s * 1000 + i.a; }
    function rate() { var r = M().rate; return RATES.indexOf(r) < 0 ? 1 : r; }
    function repN() { var r = M().rep; return REPS.indexOf(r) < 0 ? 1 : r; }
    function following() { return M().follow !== false; }
    function recShort() { return recInfo()[1].replace(/\s*\(.*\)\s*$/, ''); }
    function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2); }
    function plPaint() {
      Array.prototype.forEach.call(document.querySelectorAll('.mzq .pl'), function (x) { x.classList.remove('pl'); });
      if (PL.g >= 0 && PL.aud) Array.prototype.forEach.call(document.querySelectorAll('.mzq span[data-k="' + keyOfG(PL.g) + '"]'), function (x) { x.classList.add('pl'); });
      var ico = ic(PL.on ? 'pause' : 'play');
      ['#mzplay', '#gqxplay'].forEach(function (id) { var b = $(id); if (b) { b.innerHTML = ico; b.setAttribute('aria-label', PL.on ? 'إيقاف مؤقت' : 'استماع'); b.classList.toggle('on', PL.on); } });
      plLabel(); plUI();
    }
    function plLabel() {
      var t = $('#gqpt'), u = $('#gqps'); if (!t || !u || !Q) return;
      if (PL.aud && PL.g >= 0) { var i = ayInfo(PL.g); t.textContent = recShort(); u.textContent = 'سورة ' + i.name + ' · آية ' + i.a; }
      else { t.textContent = 'استماع'; u.textContent = 'سورة ' + Q.S[surahOfPage(cur) - 1][0]; }
    }
    function tileSet(id, txt, on) { var e = document.querySelector('[data-mz="' + id + '"]'); if (!e) return; var v = e.querySelector('i'); if (v) v.textContent = txt; e.classList.toggle('on', !!on); }
    function plUI() {
      var x1 = $('#gqx1'); if (!x1 || !Q) return;
      var g0 = PL.g >= 0 ? PL.g : Q.P[cur - 1][0], i = ayInfo(g0);
      x1.textContent = 'سورة ' + i.name; $('#gqx2').textContent = recShort() + ' · الصفحة ' + pageOfG(g0) + ' · آية ' + i.a;
      var a = PL.aud, d = a && isFinite(a.duration) ? a.duration : 0, c = a ? a.currentTime : 0, sk = $('#gqseek');
      if (sk && !sk.drag) sk.value = d ? Math.round(1000 * c / d) : 0;
      $('#gqt0').textContent = fmt(c); $('#gqt1').textContent = fmt(d);
      var rn = repN(); tileSet('plrepn', rn === 0 ? '∞' : (rn === 1 ? 'مرة' : rn + ' ×'), rn !== 1);
      tileSet('plrng', PL.rng ? PL.rng.a1 + '–' + PL.rng.a2 : 'كل السورة', !!PL.rng);
      tileSet('plspd', rate() + 'x', rate() !== 1);
      tileSet('plfol', following() ? 'مفعّلة' : 'متوقفة', following());
      tileSet('plrec', recShort(), false);
      tileSet('pltmr', EQS[eqIdx()][0], eqIdx() !== 0);
    }
    function plStop() { PL.nx = null; if (PL.tk) { clearInterval(PL.tk); PL.tk = 0; } if (PL.aud) { try { PL.aud.onended = PL.aud.onerror = PL.aud.ontimeupdate = null; PL.aud.pause(); } catch (e) {} } PL.aud = null; PL.on = false; PL.g = -1; PL.cnt = 0; plPaint(); }
    function mkAud(url, useEq) { var a; if (window.__webAud) { a = window.__webAud(PL.aud); a.onended = a.onerror = a.ontimeupdate = a.onloadedmetadata = null; a._h = 0; a._g = -1; } else a = new Audio(); a.preload = 'auto'; a.src = url; if (useEq) eqAttach(a); return a; }
    function peekNext(g) {
      var n = repN(); if (n === 0 || PL.cnt + 1 < n) return g;
      var ng = g + 1, r = PL.rng;
      if (r) { var end = Q.O[r.s - 1] + r.a2 - 1; if (ng > end) { var d = (r.done || 0) + 1; if (r.rep === 0 || d < r.rep) ng = Q.O[r.s - 1] + r.a1 - 1; else return -1; } }
      return ng;
    }
    function urlOf(g) { var i = ayInfo(g); return locOf(pad3(i.s) + pad3(i.a)); }
    function preNext(g) {
      var ng = peekNext(g); if (ng < 0 || ng >= Q.V.length || !PL.on) return;
      var useEq = !!(eqIdx() && !PL.noEq), url = urlOf(ng); if (!url) return;
      if (PL.nx && PL.nx.g === ng && PL.nx.url === url) return;
      PL.nx = { g: ng, url: url, eq: useEq, a: mkAud(url, useEq) };
    }
    function startTick() {
      if (PL.tk) return;
      PL.tk = setInterval(function () {
        var a = PL.aud; if (!a) { clearInterval(PL.tk); PL.tk = 0; return; }
        var d = a.duration;
        if (!a._h && d && isFinite(d) && !a.paused && d - a.currentTime < 0.14 && PL.nx && PL.nx.g === peekNext(a._g)) { a._h = 1; plEnded(a._g); }
      }, 40);
    }
    function plPlay(g, keep) {
      if (g < 0 || g >= Q.V.length) { plStop(); C.toast('تمت التلاوة'); return; }
      var i = ayInfo(g), nm = pad3(i.s) + pad3(i.a), loc = '';
      loc = locOf(nm);
      if (!loc) { plStop(); if (streamOnly()) C.toast('تلاوة ' + recShort() + ' تحتاج إنترنت. اتصل ثم أعد المحاولة'); else { C.toast('نزّل تلاوة ' + recShort() + ' أولًا من «القارئ والتلاوة»'); recSheet(); } return; }
      if (PL.aud) { try { PL.aud.onended = PL.aud.onerror = PL.aud.ontimeupdate = null; PL.aud.pause(); } catch (e) {} }
      if (!keep) PL.cnt = 0;
      var useEq = eqIdx() && !(PL.noEq) && !streamOnly(), url = loc, a;   /* المؤثرات الصوتية لا تعمل على البث المباشر (تُسكته) */
       if (PL.nx && PL.nx.g === g && PL.nx.url === url && PL.nx.eq === !!useEq) { a = PL.nx.a; } else { a = mkAud(url, useEq); }
       PL.nx = null;
      a.defaultPlaybackRate = rate(); a.playbackRate = rate();
      PL.aud = a; PL.g = g; PL.on = true;
      var pg = pageOfG(g); if (pg !== cur && following()) jump(pg);
      a.onended = function () { if (PL.aud === a && !a._h) plEnded(g); };
       a._g = g; a._h = 0; startTick(); setTimeout(function () { if (PL.aud === a) preNext(g); }, 600);
      a.ontimeupdate = function () { if (PL.aud === a) plUI(); };
      a.onloadedmetadata = function () { if (PL.aud === a) { a.playbackRate = rate(); plUI(); } };
      a.onerror = function () { if (PL.aud === a) { plStop(); C.toast(streamOnly() ? 'تعذّر التشغيل. تحقق من الإنترنت ثم أعد المحاولة' : 'تعذّر تشغيل الملف، أعد تنزيل التلاوة من «القارئ والتلاوة»'); } };
      var pr = a.play(); if (pr && pr.catch) pr.catch(function () { if (PL.aud === a) { plStop(); C.toast('تعذّر تشغيل الملف، أعد تنزيل التلاوة من «القارئ والتلاوة»'); } });
      plPaint(); setTimeout(plPaint, 400);
    }
    function plEnded(g) {
      PL.cnt++; var n = repN();
      if (n === 0 || PL.cnt < n) { plPlay(g, true); return; }
      PL.cnt = 0; var ng = g + 1, r = PL.rng;
      if (r) {
        var end = Q.O[r.s - 1] + r.a2 - 1;
        if (ng > end) { r.done = (r.done || 0) + 1; if (r.rep === 0 || r.done < r.rep) ng = Q.O[r.s - 1] + r.a1 - 1; else { plStop(); C.toast('انتهى النطاق'); return; } }
      }
      plPlay(ng);
    }
    function plStep(d) { var g = PL.g >= 0 ? PL.g : (selA ? selA.g : Q.P[cur - 1][0]); plPlay(Math.max(0, g + d)); }
    function plSeek(d) { var a = PL.aud; if (!a) return; try { a.currentTime = Math.max(0, Math.min((isFinite(a.duration) ? a.duration : 1e9) - 0.1, a.currentTime + d)); } catch (e) {} plUI(); }
    function plToggle() {
      if (PL.aud && PL.on) { try { PL.aud.pause(); } catch (e) {} PL.on = false; plPaint(); return; }
      if (PL.aud && !PL.on) { PL.on = true; var pr = PL.aud.play(); if (pr && pr.catch) pr.catch(function () { plStop(); }); plPaint(); return; }
      plPlay(selA ? selA.g : (PL.rng ? Q.O[PL.rng.s - 1] + PL.rng.a1 - 1 : Q.P[cur - 1][0]));
    }
    function cycleEq() { var k = (eqIdx() + 1) % EQS.length; M().eq = k; PL.noEq = false; C.save(); if (PL.aud && PL.aud._eqf) eqApply(); else if (PL.on && k) { var g = PL.g; plPlay(g, true); } C.toast('المعادل: ' + EQS[k][0]); plUI(); }
    function plSheet() {
      var z = $('.mz'); if (!z) return; var old = $('.gq-pls'); if (old) old.remove();
      var t = function (id, ico, label) { return '<button class="gq-t" data-mz="' + id + '"><span class="gq-ti">' + ic(ico) + '</span><b>' + label + '</b><i></i></button>'; };
      var d = document.createElement('div'); d.className = 'gq-pls';
      d.innerHTML = '<div class="gq-ph"><button class="gq-b" data-mz="plclose" aria-label="إغلاق">' + ic('close') + '</button><span class="gq-grab"></span><button class="gq-b gq-stop" data-mz="plstop" aria-label="إيقاف">' + ic('stop') + '</button></div>' +
        '<div class="gq-pn"><b id="gqx1"></b><span id="gqx2"></span></div>' +
        '<div class="gq-pg2"><input id="gqseek" type="range" min="0" max="1000" value="0" dir="ltr" aria-label="موضع التلاوة"><div class="gq-tm"><span id="gqt0">0:00</span><span id="gqt1">0:00</span></div></div>' +
        '<div class="gq-ctl"><button data-mz="plb10" aria-label="رجوع 10 ثوانٍ">' + ic('b10') + '</button><button data-mz="plprev" aria-label="الآية السابقة">' + ic('prev') + '</button><button class="gq-play big" id="gqxplay" data-mz="play"></button><button data-mz="plnext" aria-label="الآية التالية">' + ic('next') + '</button><button data-mz="plf10" aria-label="تقديم 10 ثوانٍ">' + ic('f10') + '</button></div>' +
        '<div class="gq-grid">' + t('plrepn', 'repeat', 'تكرار') + t('plrng', 'range', 'النطاق') + t('plspd', 'speed', 'السرعة') + t('plfol', 'follow', 'متابعة') + t('plrec', 'reciter', 'القارئ') + t('pltmr', 'eq', 'المعادل') + '</div>' +
        '<button class="gq-row" data-mz="plset">' + ic('sliders') + '<b>إعدادات الصوت والتنزيل</b>' + ic('chl') + '</button>';
      z.appendChild(d);
      var sk = d.querySelector('#gqseek');
      sk.addEventListener('pointerdown', function () { sk.drag = true; }); sk.addEventListener('pointerup', function () { sk.drag = false; }); sk.addEventListener('pointercancel', function () { sk.drag = false; });
      plPaint();
    }
    function rngSheet() {
      var s = PL.g >= 0 ? ayInfo(PL.g).s : surahOfPage(cur), cnt = Q.S[s - 1][1], r = PL.rng && PL.rng.s === s ? PL.rng : { a1: 1, a2: cnt, rep: 1 };
      var os = function (cur2) { var o = ''; for (var i = 1; i <= cnt; i++) o += '<option value="' + i + '"' + (i === cur2 ? ' selected' : '') + '>' + i + '</option>'; return o; };
      var rr = [[1, 'مرة'], [2, 'مرتان'], [3, '3 مرات'], [5, '5 مرات'], [0, 'بلا حد']].map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === r.rep ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('');
      sheet('<h3>نطاق التلاوة · سورة ' + esc(Q.S[s - 1][0]) + '</h3><div class="mzo"><span>من آية</span><select id="rg1" class="recsel">' + os(r.a1) + '</select></div><div class="mzo"><span>إلى آية</span><select id="rg2" class="recsel">' + os(r.a2) + '</select></div>' +
        '<div class="mzo"><span>تكرار النطاق</span><select id="rgr" class="recsel">' + rr + '</select></div><button class="mzbtn" data-mz="rngok" data-s="' + s + '">ابدأ التلاوة</button>' + (PL.rng ? '<button class="mzbtn" style="background:#6b2a2a;color:#fff" data-mz="rngoff">إلغاء النطاق</button>' : '') + '<button class="mzbtn" data-mz="close">إغلاق</button>');
    }
    function prChip() {
      var el = $('#gqpr'); if (!el) return;
      try {
        var P = window.Prayer, g = C.G(), now = new Date(), nx = P.nextEvent(now, g.loc, g.method, g.madhab), mn = Math.max(0, Math.round((nx.at - now) / 60000)), h = Math.floor(mn / 60), mm = mn % 60;
        el.querySelector('span').textContent = (P.nameOf ? P.nameOf(nx.id, nx.at, C.G().loc.tz) : P.NAMES[nx.id]) + ' · ' + h + ':' + ('0' + mm).slice(-2); el.hidden = false;
      } catch (e) { el.hidden = true; }
    }
    function ayPlay() { if (!selA) return; var g = selA.g; clearSel(); plPlay(g); }
    function toggleBars() { var z = $('.mz'); if (z) z.classList.toggle('hide'); }
    function toggleZoom(sec) {
      var box = $('#mzp'), m = M();
      if (m.mode === 'swipe' || m.mode === 'scroll') {
        var on = !sec.classList.contains('zoom');
        if (zoomEl && zoomEl !== sec) zoomEl.classList.remove('zoom');
        sec.classList.toggle('zoom', on); zoomEl = on ? sec : null; box.classList.toggle('zoomed', on);
        if (on) { sec.scrollLeft = -(sec.scrollWidth - sec.clientWidth) / 2; sec.scrollTop = 0; }
      } else { box.classList.toggle('wide'); }
    }
    function jump(p) {
      p = clampP(p); var sec = $('.mzp[data-p="' + p + '"]'); if (!sec) return;
      if (zoomEl) { zoomEl.classList.remove('zoom'); zoomEl = null; $('#mzp').classList.remove('zoomed'); }
      cur = p; show(p, false);
      sec.scrollIntoView({ inline: 'center', block: 'start', behavior: 'instant' });
    }
    function show(p, first) {
      var m = M(), s = Q.S[surahOfPage(p) - 1];
      if (first) { var sec = $('.mzp[data-p="' + p + '"]'); if (sec) { loadSec(sec, true); sec.scrollIntoView({ inline: 'center', block: 'start', behavior: 'instant' }); } }
      $('#mzt1').textContent = s[0]; $('#mzt2').textContent = 'الجزء ' + juzOf(p); $('#mzhz').textContent = 'الحزب ' + hizbOf(p); $('#mzpg').textContent = 'صفحة ' + p;
      var sn = $('#gqsn'); if (sn) sn.textContent = s[0]; var ft = $('#gqft'); if (ft) ft.textContent = p; var sp0 = $('#gqsep'); if (sp0) sp0.hidden = !(m.sep && m.sep.p === p); plLabel(); prChip();
      var r = $('#mzr'); if (r) r.value = p;
      m.last = p; if (p > m.max) m.max = p; try { var Sx = window.AzkarApp.S(), dk = window.AzkarApp.dayKey(); if (!Sx.mday) Sx.mday = {}; var dd = Sx.mday[dk] || (Sx.mday[dk] = []); if (dd.indexOf(p) < 0 && dd.length < 700) dd.push(p); } catch (e) {} C.save();
      var b = $('#mzbm'); if (b) b.classList.toggle('on', m.bm.some(function (x) { return x.p === p; }));
      try { history.replaceState(null, '', '#/mushaf/' + p); } catch (e) {}
      if (m.autohide && !first) { var z = $('.mz'); if (z && !z.classList.contains('hide')) { clearTimeout(show.t); show.t = setTimeout(function () { var z2 = $('.mz'); if (z2) z2.classList.add('hide'); }, 3500); } }
    }
    function sheet(inner) {
      var z = $('.mz'); if (!z) return; var old = $('.mzs'); if (old) old.remove();
      var d = document.createElement('div'); d.className = 'mzs'; d.innerHTML = '<div class="mzs-in" role="dialog">' + inner + '</div>';
      d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-mz="close"]')) d.remove(); });
      z.appendChild(d);
    }
    function optsSheet() {
      var m = M();
      var row = function (id, label, on) { return '<div class="mzo"><span>' + label + '</span><button class="sw ' + (on ? 'on' : '') + '" data-mz="' + id + '" aria-pressed="' + on + '"><i></i></button></div>'; };
      sheet('<h3>خيارات المصحف</h3><div class="mzo"><span>طريقة التصفح</span><span class="seg"><a class="' + (m.mode === 'swipe' ? 'on' : '') + '" data-mz="mode" data-v="swipe">أفقي</a><a class="' + (m.mode === 'scroll' ? 'on' : '') + '" data-mz="mode" data-v="scroll">عمودي</a></span></div>' +
        (window.innerWidth >= 600 ? '<div class="mzo"><span>عرض صفحتين معاً (الشاشات العريضة)</span><button class="sw ' + (m.dbl ? 'on' : '') + '" data-mz="dbl" aria-pressed="' + !!m.dbl + '"><i></i></button></div>' : '') + '<div class="mzo"><span>لون الصفحة</span></div><div class="mzth">' + THEMES.map(function (t) { return '<a class="' + (theme() === t[0] ? 'on' : '') + '" data-mz="theme" data-v="' + t[0] + '"><i style="background:' + t[2] + '"></i>' + t[1] + '</a>'; }).join('') + '</div>' + row('autohide', 'إخفاء الأزرار تلقائياً', m.autohide) +
        '<div class="mzo"><span>القارئ والتلاوة</span><button class="mzbtn" style="width:auto;padding:8px 16px;margin:0" data-mz="recs">' + esc(recInfo()[1]) + '</button></div>' + '<div class="mzh">اضغط مطوّلًا على آية لاختيارها، واضغط مرة واحدة لإظهار الأزرار أو إخفائها.</div><button class="mzbtn" data-mz="close">تم</button>');
    }
    function tafsirSheet() {
      var p = cur, r = Q.P[p - 1], g0 = r[0], g1 = r[1], g, it = [];
      for (g = g0; g <= g1; g++) { var sx = surahOfG(g); it.push({ s: sx, a: g - Q.O[sx - 1] + 1, text: Q.V[g], name: Q.S[sx - 1][0] }); }
      tafCtx.pg = { p: p, it: it }; var o = $('.mzs'); if (o) o.remove(); tafRender('pg', 'تفسير الصفحة ' + p, it);
    }
    function tafAgain(b) { if (b === 'ay' && tafCtx.ay) tafRender('ay', 'تفسير الآية', tafCtx.ay); else if (tafCtx.pg) tafRender('pg', 'تفسير الصفحة ' + tafCtx.pg.p, tafCtx.pg.it); }

    /* ---------- events ---------- */
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-mz]'); if (!el) return; var a = el.getAttribute('data-mz'), m;
      switch (a) {
        case 'tab': tabNow = el.getAttribute('data-t'); $('#mzbody').innerHTML = tabBody(); Array.prototype.forEach.call(document.querySelectorAll('[data-mz=tab]'), function (c) { c.classList.toggle('on', c === el); }); if (tabNow === 'sr') { var q = $('#mzq'); if (q) q.focus(); } break;
        case 'delbm': m = M(); m.bm = m.bm.filter(function (b) { return b.p !== +el.getAttribute('data-p'); }); C.save(); $('#mzbody').innerHTML = tabBody(); break;
        case 'khstart': m = M(); m.kh = { start: Date.now(), days: +el.getAttribute('data-d') }; C.save(); $('#mzbody').innerHTML = tabBody(); break;
        case 'khcustom': { var kn = document.getElementById('khn'), kv = Math.floor(+(kn && kn.value)), km = document.getElementById('khmsg');
          if (!kv || kv < 3) { if (km) { km.textContent = 'أقل مدة للختمة 3 أيام'; km.style.color = 'var(--ac2)'; } if (kn) kn.focus(); break; }
          if (kv > 730) { if (km) { km.textContent = 'أقصى مدة 730 يومًا'; km.style.color = 'var(--ac2)'; } break; }
          m = M(); m.kh = { start: Date.now(), days: kv }; C.save(); $('#mzbody').innerHTML = tabBody(); break; }
        case 'khreset': if (window.confirm('إعادة ضبط الختمة؟')) { m = M(); m.kh = null; m.max = 0; C.save(); $('#mzbody').innerHTML = tabBody(); } break;
        case 'goto': case 'gotop': gotoPrompt(); break;
        case 'exit': C.go('mushaf', false); break;
        case 'idx': C.go('mushaf'); break;
        case 'search': tabNow = 'sr'; C.go('mushaf'); break;
        case 'bm': m = M(); var i = -1; m.bm.forEach(function (b, k) { if (b.p === cur) i = k; }); if (i > -1) { m.bm.splice(i, 1); C.toast('أُزيلت العلامة'); } else { m.bm.push({ p: cur, ts: Date.now() }); C.toast('تم حفظ العلامة'); } C.save(); $('#mzbm').classList.toggle('on', i < 0); break;
        case 'tafsir': tafsirSheet(); break;
        case 'tafed': m = M(); m.tafEd = el.getAttribute('data-v'); C.save(); tafAgain(el.getAttribute('data-b')); break;
        case 'tafdl': (function (b) { tafDownload(el.getAttribute('data-s').split(',').map(Number), function (miss) { if (miss) C.toast('لم يكتمل التنزيل، تحقق من الإنترنت ثم أعد المحاولة'); if ($('#mztb')) tafAgain(b); }); })(el.getAttribute('data-b')); break;
        case 'tafall': (function (b) { var all = []; for (var q = 1; q <= 114; q++) all.push(q); tafDownload(all, function (miss, okN, n) { C.toast(miss ? 'لم يكتمل: نُزّل ' + okN + ' من ' + n + ' سورة. ما نُزّل محفوظ، واضغط «تنزيل التفسير كاملًا» لإكمال الباقي' : 'اكتمل تنزيل التفسير: ' + n + ' سورة'); if ($('#mztb')) tafAgain(b); }); })(el.getAttribute('data-b')); break;
        case 'selx': clearSel(); break;
        case 'ayplay': ayPlay(); break;
        case 'play': plToggle(); break;
        case 'aytafsir': ayTafsir(); break;
        case 'aycopy': if (selA) C.copy(ayText(selA.g)); break;
        case 'ayshare': if (selA) C.share(ayText(selA.g)); break;
        case 'aybm': ayMarkDlg('b'); break;
        case 'aynote': ayMarkDlg('n'); break;
        case 'aysep': if (selA) { m = M(); m.sep = { p: selA.p, g: selA.g, ts: Date.now() }; C.save(); C.toast('وُضع الفاصل عند الآية ' + ayInfo(selA.g).a); clearSel(); var sp1 = $('#gqsep'); if (sp1) sp1.hidden = !(m.sep.p === cur); } break;
        case 'sepoff': m = M(); m.sep = null; C.save(); var sp2 = $('#gqsep'); if (sp2) sp2.hidden = true; C.toast('أُزيل الفاصل'); break;
        case 'ayprev': ayGo(-1); break;
        case 'aynext': ayGo(1); break;
        case 'juz': tabNow = 'juz'; C.go('mushaf'); break;
        case 'times': C.go('times'); break;
        case 'tabhome': C.go('home'); break;
        case 'tabadh': C.go('adhkar'); break;
        case 'plrep': if (PL.g >= 0) plPlay(PL.g); else plToggle(); break;
        case 'plprev': plStep(-1); break;
        case 'plnext': plStep(1); break;
        case 'plexp': plSheet(); break;
        case 'plclose': var pz = $('.gq-pls'); if (pz) pz.remove(); break;
        case 'plstop': plStop(); var pz2 = $('.gq-pls'); if (pz2) pz2.remove(); break;
        case 'plb10': plSeek(-10); break;
        case 'plf10': plSeek(10); break;
        case 'plrepn': m = M(); m.rep = REPS[(REPS.indexOf(repN()) + 1) % REPS.length]; C.save(); plUI(); break;
        case 'plrng': rngSheet(); break;
        case 'rngok': var rs = +el.getAttribute('data-s'), ra = +$('#rg1').value, rb = +$('#rg2').value; if (ra > rb) { var tt = ra; ra = rb; rb = tt; } PL.rng = { s: rs, a1: ra, a2: rb, rep: +$('#rgr').value, done: 0 }; var zs = $('.mzs'); if (zs) zs.remove(); plPlay(Q.O[rs - 1] + ra - 1); break;
        case 'rngoff': PL.rng = null; var zs2 = $('.mzs'); if (zs2) zs2.remove(); plUI(); break;
        case 'plspd': m = M(); m.rate = RATES[(RATES.indexOf(rate()) + 1) % RATES.length]; C.save(); if (PL.aud) PL.aud.playbackRate = m.rate; plUI(); break;
        case 'plfol': m = M(); m.follow = !following(); C.save(); plUI(); break;
        case 'plrec': case 'plset': recSheet(); break;
        case 'pltmr': cycleEq(); break;
        case 'hizb': tabNow = 'hzb'; C.go('mushaf'); break;
        case 'opts': optsSheet(); break;
        case 'close': break;
        case 'recs': recSheet(); break;
        case 'recdl': recDownload(el.getAttribute('data-w')); break;
        case 'recdel': try { AndroidBridge.recDelete(REC); } catch (e) {} C.toast('تم حذف تلاوات هذا القارئ'); recSheet(); break;
        case 'recstop': recStop = true; if (BG.on) { try { AndroidBridge.dlCancel(); } catch (eC) {} } break;
        case 'dbl': m = M(); m.dbl = !m.dbl; if (m.dbl) m.mode = 'swipe'; C.save(); viewReader(cur); break;
        case 'mode': m = M(); m.mode = el.getAttribute('data-v'); C.save(); viewReader(cur); break;
        case 'theme': m = M(); m.theme = el.getAttribute('data-v'); m.night = m.theme === 'night' || m.theme === 'aqsa'; C.save(); var zz = $('.mz'), vv = $('#view'); zz.className = zz.className.replace(/ ?(t-\w+|night)/g, '') + themeCls(); ['pearl', 'sand', 'night', 'aqsa'].forEach(function (t) { vv.classList.remove('mzv-' + t); }); vv.classList.add('mzv-' + m.theme); optsSheet(); break;
        case 'autohide': m = M(); m.autohide = !m.autohide; C.save(); optsSheet(); break;
      }
    });
    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'mzq') doSearch(e.target.value);
      if (e.target && e.target.id === 'gqseek' && PL.aud && isFinite(PL.aud.duration)) { try { PL.aud.currentTime = PL.aud.duration * e.target.value / 1000; } catch (er) {} }
    });

    return {
      render: function (arg) { if (arg) return viewReader(arg); return viewIndex(); },
      summary: function () { var m = M(); return { last: clampP(m.last), max: m.max, kh: m.kh }; },
      ready: loadQ, surahName: function (p) { return Q ? Q.S[surahOfPage(p) - 1][0] : ''; }
    };
  };
})();
