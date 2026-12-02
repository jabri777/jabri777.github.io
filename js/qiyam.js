/* قيام الليل: الحديث، ثم خطة الليلة (ركعات + وتر مستقل + عدد الآيات ونقطة البدء)، سنة النبي ﷺ، الوتر، الآداب.
   كل النصوص من الصحيحين والسنن وبتخريجها؛ لا شيء من اجتهادي في الأحكام. */
(function () {
  'use strict';
  var AP = function () { return window.AzkarApp; };
  function E(s) { return AP().esc(s); }
  function $(s, r) { return (r || document).querySelector(s); }
  var Q = null;
  function loadQ() {
    if (window.QURAN) { Q = window.QURAN; return Promise.resolve(Q); }
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = 'data/quran.js'; s.onload = function () { Q = window.QURAN; res(Q); }; s.onerror = rej; document.head.appendChild(s); });
  }

  /* ---------- state ---------- */
  function ST() {
    var S = AP().S(); if (!S.qiyam) S.qiyam = {};
    var q = S.qiyam;
    if (q.raks === undefined) q.raks = 8; q.raks = Math.max(0, Math.min(40, q.raks - (q.raks % 2))); q.witr = 3; /* v93: الوتر ثلاث ثابتة، والقيام مثنى مثنى */ if (!q.verses) q.verses = 10;
    if (!q.start) q.start = { t: 'juz', n: 30 }; if (!q.done) q.done = {}; if (q.next === undefined) q.next = null;
    return q;
  }
  function save() { AP().save(); }

  /* ---------- Quran helpers (global verse index g, 0-based) ---------- */
  function surahOfG(g) { var o = Q.O, lo = 0, hi = 113; while (lo < hi) { var m = (lo + hi + 1) >> 1; if (o[m] <= g) lo = m; else hi = m - 1; } return lo + 1; }
  function pageOfG(g) { var P = Q.P; for (var p = 0; p < P.length; p++) if (P[p][0] <= g && g <= P[p][1]) return p + 1; return 1; }
  var TOTAL_V = 6236;
  /* سور مختارة: قائمة أرقام السور مرتبة بترتيب المصحف، تُقرأ كاملة وتُوزَّع على الركعات */
  function pickList(q) { var L = (q.start && q.start.t === 'pick' && q.start.list) || []; return L.filter(function (n) { return n >= 1 && n <= 114; }).sort(function (a, b) { return a - b; }); }
  function pickTotal(L) { var t = 0; L.forEach(function (n) { t += Q.S[n - 1][1]; }); return t; }
  function pickSeq(L) { var seq = []; L.forEach(function (n) { var g = Q.O[n - 1], c = Q.S[n - 1][1], k; for (k = 0; k < c; k++) seq.push(g + k); }); return seq; }
  function runs(a) { var out = [], i, st = a[0], pv = a[0]; for (i = 1; i <= a.length; i++) { if (i < a.length && a[i] === pv + 1) { pv = a[i]; continue; } out.push([st, pv]); st = pv = a[i]; } return out; }
  function startG(q) {
    var s = q.start;
    if (s.t === 'pick') { var PL = pickList(q); return PL.length ? Q.O[PL[0] - 1] : Q.P[Q.J[29] - 1][0]; }
    if (s.t === 'juz') return Q.P[Q.J[s.n - 1] - 1][0];
    if (s.t === 'surah') return Q.O[s.n - 1];
    if (s.t === 'mushaf') { var M = AP().S().mushaf; return Q.P[Math.max(1, (M && M.last) || 1) - 1][0]; }
    if (s.t === 'k1000') return TOTAL_V - 1000;   /* آخر 5 آيات من التحريم + جزء تبارك (431) + جزء عمّ (564) = 1000 آية بعدّ المصحف */
    if (s.t === 'next') return q.next !== null && q.next < TOTAL_V ? q.next : Q.P[Q.J[29] - 1][0];
    return 0;
  }
  function ref(g) { var s = surahOfG(g); return { s: s, a: g - Q.O[s - 1] + 1, name: Q.S[s - 1][0] }; }
  function rng(g0, g1) { var a = ref(g0), b = ref(g1); return a.s === b.s ? 'سورة ' + a.name + ' · الآيات ' + a.a + ' – ' + b.a : a.name + ' ' + a.a + ' ← ' + b.name + ' ' + b.a; }
  function startLabel(q) {
    var s = q.start; if (s.t === 'pick') { var PL = pickList(q); return PL.length ? (PL.length === 1 ? 'سورة ' : 'سور مختارة: ') + PL.map(function (n) { return Q.S[n - 1][0]; }).join('، ') : 'لم تختر سورة بعد'; }
    if (s.t === 'juz') return s.n === 30 ? 'جزء عمّ (الجزء 30)' : 'الجزء ' + s.n; if (s.t === 'surah') return 'سورة ' + Q.S[s.n - 1][0];
    if (s.t === 'mushaf') return 'من حيث وقفتَ في المصحف'; if (s.t === 'k1000') return 'جزء تبارك وجزء عمّ، وقبلهما آخر 5 آيات من التحريم'; return 'من حيث انتهيتَ في قيامك السابق';
  }
  function level(v) {
    if (v >= 1000) return { c: 'var(--ac)', t: 'من المقنطرين', d: 'بلغتَ ألف آية: «كُتب من المقنطرين» كما في الحديث.' };
    if (v >= 100) return { c: 'var(--ac)', t: 'من القانتين', d: 'بلغتَ مئة آية: «كُتب من القانتين» كما في الحديث.' };
    if (v >= 10) return { c: 'var(--ac)', t: 'لا تُكتب من الغافلين', d: 'بلغتَ عشر آيات: «لم يُكتب من الغافلين» كما في الحديث.' };
    return { c: 'var(--mu)', t: 'دون العشر', d: 'زِد إلى عشر آيات لتنال ما في الحديث.' };
  }

  /* ---------- last third of the night ---------- */
  function lastThird() {
    try {
      var A = AP(), g = A.G(), P = window.Prayer, now = new Date(), t0 = P.timesFor(now, g.loc, g.method, g.madhab), t1 = P.timesFor(new Date(now.getTime() + 864e5), g.loc, g.method, g.madhab);
      var tm = P.timesFor(new Date(now.getTime() - 864e5), g.loc, g.method, g.madhab), isha, fajr;
      /* الليل شرعًا من غروب الشمس إلى طلوع الفجر */ if (now < t0.fajr) { isha = tm.maghrib; fajr = t0.fajr; } else { isha = t0.maghrib; fajr = t1.fajr; }
      var third = (fajr - isha) / 3; return { start: new Date(isha.getTime() + 2 * third), fajr: fajr, isha: isha, mid: new Date(isha.getTime() + 1.5 * third), tz: g.loc.tz, now: now };
    } catch (e) { return null; }
  }
  function fmt(d, tz) { return window.Prayer.fmtTime(d, tz); }
  function homeSub() {
    var L = lastThird(); if (!L) return 'خطتك الليلة جاهزة';
    if (L.now >= L.start && L.now < L.fajr) return 'الآن وقت التهجد · الفجر ' + fmt(L.fajr, L.tz);
    return 'الثلث الأخير يبدأ ' + fmt(L.start, L.tz);
  }

  /* ---------- UI helpers ---------- */
  function top(title, back) { var A = AP(); return '<div class="top"><a class="ibtn" href="' + (back || '#/more') + '" aria-label="رجوع">' + A.svg('back') + '</a><h1>' + title + '</h1><span style="width:46px"></span></div>'; }
  function card(t, body) { return '<div class="card">' + (t ? '<b>' + t + '</b>' : '') + '<div class="qb">' + body + '</div></div>'; }
  function nav(href, ic, t, s) { var A = AP(); return '<a class="card link tile" href="' + href + '" style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + A.svg(ic) + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>' + t + '</b><span class="s">' + s + '</span></span>' + A.svg('fwd') + '</a>'; }
  function src(t) { return '<div class="qs">' + t + '</div>'; }

  /* ---------- screens ---------- */
  function viewHome() {
    var A = AP(), q = ST(), L = lastThird();
    var P2 = window.Pages2 && L ? window.Pages2 : null, out = P2 ? P2.qiyamTop(L) : top('قِيَامُ اللَّيْل', '#/more');
    out += '<div class="card qh"><div class="qhd">قال رسول الله ﷺ:</div><div class="qht">«مَنْ قَامَ بِعَشْرِ آيَاتٍ لَمْ يُكْتَبْ مِنَ الْغَافِلِينَ، وَمَنْ قَامَ بِمِائَةِ آيَةٍ كُتِبَ مِنَ الْقَانِتِينَ، وَمَنْ قَامَ بِأَلْفِ آيَةٍ كُتِبَ مِنَ الْمُقَنْطِرِينَ»</div>' +
      src('رواه أبو داود (1398)، وصححه الألباني وابن خزيمة وابن حبان') + '</div>';
    if (L && !P2) out += '<div class="card" style="display:flex;justify-content:space-between;gap:10px;align-items:center"><div><b>الثلث الأخير من الليل</b><div class="s" style="color:var(--mu);font-size:13px;margin-top:3px">من ' + fmt(L.start, L.tz) + ' إلى الفجر ' + fmt(L.fajr, L.tz) + '</div></div>' + (L.now >= L.start && L.now < L.fajr ? '<span class="chip on" style="flex:none">الآن</span>' : '') + '</div>';
    var kind = q.verses === 1000 && q.start.t === 'k1000' ? 1000 : (q.verses === 100 ? 100 : (q.verses === 10 ? 10 : 0));
    out += '<div class="p2sh"><b>بكم آية تقوم الليلة؟</b><span>اختر ثم حدّد عدد الركعات</span></div><div class="qkind">' +
      [[10, 'عشر آيات', 'لم يُكتب من الغافلين'], [100, 'مئة آية', 'كُتب من القانتين'], [1000, 'ألف آية', 'كُتب من المقنطرين']].map(function (k) { return '<button type="button" class="card' + (kind === k[0] ? ' on' : '') + '" data-q="kind" data-n="' + k[0] + '"><b>' + k[1] + '</b><span>' + k[2] + '</span></button>'; }).join('') + '</div>' +
      '<a class="chip' + (kind ? '' : ' on') + '" href="#/qiyam/ayat" style="align-self:center">' + (kind ? 'عدد آخر' : q.verses + ' آية · تعديل') + '</a>';
    out += '<a class="btn" href="#/qiyam/plan" style="text-align:center;display:block">اعرض خطة ليلتي</a>';
    out += nav('#/qiyam/rak', 'moon', 'عَدَدُ الرَّكَعَات', (q.raks ? q.raks + ' ركعات' : 'الوتر فقط') + ' · ثم الوتر 3');
    out += nav('#/qiyam/ayat', 'book', 'عَدَدُ الْآيَات', q.verses + ' آية · ' + (Q ? startLabel(q) : ''));
    out += nav('#/qiyam/sunnah', 'star', 'سُنَّةُ النَّبِيِّ ﷺ فِي الْقِيَام', 'عدد ركعاته وصفتها وقراءته');
    out += nav('#/qiyam/witr', 'sun', 'الْوِتْر', 'صفته وما يُستحب أن يُقرأ فيه');
    out += nav('#/qiyam/adab', 'info', 'آدَابٌ وَنَصَائِح', 'قبل القيام وأثناءه');
    var done = Object.keys(q.done).length, today = q.done[A.dayKey()];
    out += '<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><b>لَيَالِي الْقِيَام</b><div class="s" style="color:var(--mu);font-size:13px;margin-top:3px">أتممتَ ' + done + ' ليلة' + (today ? ' · وقد أتممتَ الليلة ✓' : '') + '</div></div></div>';
    A.mount(out, { tab: 'home' });
  }

  function viewRak() {
    var A = AP(), q = ST();
    var out = top('عَدَدُ الرَّكَعَات', '#/qiyam');
    out += card('ركعات القيام', '<div class="qrow qgrid">' + [0, 2, 4, 6, 8, 10, 12, 20].map(function (n) { return '<button class="chip' + (q.raks === n ? ' on' : '') + '" data-q="raks" data-n="' + n + '">' + (n ? n : 'بدون') + '</button>'; }).join('') + '</div>' +
      '<div class="qstep"><button class="ibtn" data-q="rm" aria-label="أقل">−</button><b id="qrn">' + q.raks + '</b><button class="ibtn" data-q="rp" aria-label="أكثر">+</button><span class="s">ركعة · مثنى مثنى</span></div>' +
      src('«صلاة الليل مثنى مثنى، فإذا خشي أحدكم الصبح صلى ركعة واحدة توتر له ما قد صلى» متفق عليه (البخاري 990، مسلم 749)') +
      '<div class="qn">لم يحدّ النبي ﷺ صلاة الليل بعدد، فاختر ما تطيق. ثبت عن عائشة رضي الله عنها أنه ﷺ ما كان يزيد على إحدى عشرة ركعة في رمضان ولا غيره.</div>');
    out += card('ثم الوتر ثلاث ركعات', '<div class="qn">تُختم صلاتك بثلاث ركعات الوتر: ركعتان ثم تسليم، ثم ركعة واحدة. <a href="#/qiyam/witr" style="color:var(--ac)">صفته وما يُقرأ فيه</a></div>');
    out += '<a class="btn" href="#/qiyam/plan" style="text-align:center;display:block">اعرض خطة ليلتي</a><a class="chip" href="#/qiyam/ayat" style="align-self:center">تعديل عدد الآيات ونقطة البدء</a>';
    A.mount(out, { tab: 'home' });
  }

  function viewAyat() {
    var A = AP(), q = ST();
    return loadQ().then(function () {
      var lv = level(q.verses), out = top('عَدَدُ الْآيَات', '#/qiyam');
      out += card('كم آية تريد أن تقرأ؟', '<div class="qstep"><button class="ibtn" data-q="vm">−</button><input id="qv" type="number" inputmode="numeric" min="1" max="' + TOTAL_V + '" value="' + q.verses + '" aria-label="عدد الآيات"><button class="ibtn" data-q="vp">+</button></div>' +
        '<div class="qrow">' + [10, 20, 50, 100, 200, 500, 1000].map(function (n) { return '<button class="chip' + (q.verses === n ? ' on' : '') + '" data-q="vn" data-n="' + n + '">' + n + '</button>'; }).join('') + '</div>' +
        '<div id="qlv" class="qlv" style="color:' + lv.c + '"><b>' + lv.t + '</b><span>' + lv.d + '</span></div>');
      var sel = q.start, juzOpts = '', surOpts = '', i;
      for (i = 1; i <= 30; i++) juzOpts += '<option value="' + i + '"' + (sel.t === 'juz' && sel.n === i ? ' selected' : '') + '>الجزء ' + i + (i === 30 ? ' (جزء عمّ)' : '') + '</option>';
      for (i = 1; i <= 114; i++) surOpts += '<option value="' + i + '"' + (sel.t === 'surah' && sel.n === i ? ' selected' : '') + '>' + i + ' · ' + Q.S[i - 1][0] + ' (' + Q.S[i - 1][1] + ')</option>';
      out += card('من أين تبدأ؟', '<div class="qrow">' +
        '<button class="chip' + (sel.t === 'juz' && sel.n === 30 ? ' on' : '') + '" data-q="st" data-t="juz" data-n="30">جزء عمّ (الأسهل)</button>' +
        '<button class="chip' + (sel.t === 'k1000' ? ' on' : '') + '" data-q="kind" data-n="1000" data-stay="1">المقترح للألف آية (تبارك وعمّ)</button>' +
        '<button class="chip' + (sel.t === 'next' ? ' on' : '') + '" data-q="st" data-t="next">أكمل من قيامي السابق</button>' +
        '<button class="chip' + (sel.t === 'mushaf' ? ' on' : '') + '" data-q="st" data-t="mushaf">من حيث وقفتُ في المصحف</button></div>' +
        '<label class="ql">اختر جزءًا<select data-q="juz" aria-label="الجزء">' + juzOpts + '</select></label>' +
        '<label class="ql">أو اختر سورة<select data-q="sur" aria-label="السورة">' + surOpts + '</select></label>' +
        '<details class="qpk"' + (sel.t === 'pick' ? ' open' : '') + '><summary>أو اختر سورًا تقوم بها كاملة</summary><div class="qn" id="qpks">' + (sel.t === 'pick' && pickList(q).length ? E(startLabel(q)) + ' · ' + pickTotal(pickList(q)) + ' آية' : 'اختر سورة أو أكثر، وتُوزَّع آياتها كلها على ركعاتك.') + '</div><div class="qpkl">' + (function () { var o = '', PL = pickList(q), k; for (k = 1; k <= 114; k++) o += '<label><input type="checkbox" data-q="pk" value="' + k + '"' + (PL.indexOf(k) > -1 ? ' checked' : '') + '><span>' + k + ' · ' + E(Q.S[k - 1][0]) + '</span><i>' + Q.S[k - 1][1] + '</i></label>'; return o; })() + '</div></details>' +
        '<div class="qn">البداية الحالية: <b id="qstl">' + E(startLabel(q)) + '</b></div>' +
        '<div class="qn">جزء عمّ أسهل ما يكون لمن أراد إكمال مئة آية سريعًا، وقصار السور تُقرأ بسهولة في الركعة الواحدة.</div>');
      out += '<a class="btn" href="#/qiyam/plan" style="text-align:center;display:block">اعرض خطة ليلتي</a>';
      A.mount(out, { tab: 'home' });
    });
  }

  function viewPlan() {
    var A = AP(), q = ST();
    return loadQ().then(function () {
      var PLAN = [], RD = q.rd && (Date.now() - (q.rd.at || 0)) < 18 * 3600000 ? q.rd : null, kOf = function (g) { var r = ref(g); return r.s * 1000 + r.a; }, tick = function (ix) { return RD && RD.i > ix ? ' qdone' : (RD && RD.i === ix && RD.on ? ' qcur' : ''); };
      var PK = q.start.t === 'pick' ? pickList(q) : null, SEQ = PK && PK.length ? pickSeq(PK) : null, g0 = startG(q), V = SEQ ? SEQ.length : Math.min(q.verses, TOTAL_V - g0), R = q.raks, out = top('خُطَّةُ لَيْلَتِي', '#/qiyam'), lv = level(q.verses), g = g0, i;
      out += '<div class="card"><b>' + (R ? R + ' ركعة' : 'بدون قيام') + (q.witr ? ' + وتر ' + q.witr : '') + ' · ' + (SEQ ? V : q.verses) + ' آية</b><div class="s" style="color:var(--mu);font-size:13px;margin-top:4px">البداية: ' + E(startLabel(q)) + ' · <span style="color:' + lv.c + '">' + lv.t + '</span></div>' +
        (!SEQ && V < q.verses ? '<div class="qn">تنتهي القراءة عند خاتمة المصحف، فالمتاح ' + V + ' آية فقط.</div>' : '') + '</div>';
      if (q.start.t === 'k1000') out += '<div class="card"><div class="qn"><b>مقترح للألف آية بلا مشقة:</b> جزء تبارك (431 آية) وجزء عمّ (564 آية) مجموعهما 995 آية بعدّ المصحف، فأُضيفت قبلهما آخر خمس آيات من سورة التحريم لتتمّ الألف. آياتهما قصيرة فتخفّ على القائم. وهذا ترتيب مقترح للتيسير، وليس تحديدًا واردًا في الحديث.</div></div>';
      out += card('قبل أن تبدأ', '<div class="qn">1. ركعتان خفيفتان تفتتح بهما القيام.<br>2. دعاء الاستفتاح (انظر «سنة النبي ﷺ»).<br>3. سلّم من كل ركعتين.</div>');
      if (R) {
        var per = Math.floor(V / R), extra = V % R, rows = '', used = 0; PLAN = [];
        for (i = 1; i <= R; i++) {
          var n = per + (i <= extra ? 1 : 0); if (n <= 0) continue; var a, b, lab;
          if (SEQ) { var sl = SEQ.slice(used, used + n); used += n; a = sl[0]; b = sl[sl.length - 1]; lab = runs(sl).map(function (r) { return rng(r[0], r[1]); }).join(' ثم '); }
          else { a = g; b = g + n - 1; g = b + 1; lab = rng(a, b); }
          PLAN.push({ t: 'الركعة ' + i, l: lab, p: pageOfG(a), k: (SEQ ? runs(SEQ.slice(used - n, used)) : [[a, b]]).map(function (r) { return [kOf(r[0]), kOf(r[1])]; }), sal: i % 2 === 0 ? 'سلّم بعد هذه الركعة' : '' });
          rows += '<a class="mzr' + tick(PLAN.length - 1) + '" data-q="read" data-n="' + (PLAN.length - 1) + '" href="#/mushaf/' + pageOfG(a) + '"><span class="mzn">' + i + '</span><span class="mzm" style="flex:1"><b>الركعة ' + i + ' · ' + n + ' آية</b><span>' + E(lab) + '</span></span><span class="mzp">ص ' + pageOfG(a) + '</span></a>' + (i % 2 === 0 && i < R ? '<div class="qtl">— تسليم —</div>' : '');
        }
        out += '<div class="qlist">' + rows + '</div>';
      }
      var W = [[1, 87, 'الأعلى', 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى'], [2, 109, 'الكافرون', 'قُلْ يَا أَيُّهَا الْكَافِرُونَ'], [3, 112, 'الإخلاص', 'قُلْ هُوَ اللَّهُ أَحَدٌ']];
      out += '<div class="p2sh" style="margin-top:6px"><b>ثم الوتر · ثلاث ركعات</b><span>بعد الفاتحة في كل ركعة</span></div><div class="qlist" id="qwitr">' + W.map(function (w) {
        var pg = pageOfG(Q.O[w[1] - 1]); PLAN.push({ t: 'الوتر · الركعة ' + w[0], l: 'سورة ' + w[2], p: pg, k: [[w[1] * 1000 + 1, w[1] * 1000 + Q.S[w[1] - 1][1]]], sal: w[0] === 2 ? 'تشهّد ثم سلّم بعد هذه الركعة' : (w[0] === 3 ? 'ثم تشهّد وسلّم' : '') });
        return '<a class="mzr' + tick(PLAN.length - 1) + '" data-q="read" data-n="' + (PLAN.length - 1) + '" href="#/mushaf/' + pg + '"><span class="mzn">' + w[0] + '</span><span class="mzm" style="flex:1"><b>الركعة ' + w[0] + ' · سورة ' + w[2] + '</b><span>﴿' + w[3] + '﴾</span></span><span class="mzp">ص ' + pg + '</span></a>' + (w[0] === 2 ? '<div class="qtl">— تشهّد ثم تسليم —</div>' : '');
      }).join('') + '</div>' +
        '<div class="card"><div class="qn">وبعد السلام من الوتر تقول: «سُبْحَانَ الْمَلِكِ الْقُدُّوسِ» ثلاث مرات، ترفع صوتك بالثالثة.</div>' + src('القراءة: حديث أُبيّ بن كعب، رواه أبو داود (1423) والنسائي (1699) وابن ماجه (1171) وصححه الألباني · الفصل بالتسليم: حديث ابن عمر، رواه أحمد (5461) وابن حبان (2435) وصححه الألباني، وفعله ابن عمر كما في البخاري (991)') + '<a href="#/qiyam/witr" style="color:var(--ac);font-size:13px">صفات الوتر الأخرى الثابتة</a></div>';
      out += '<div class="card"><div class="qn"><b>القراءة بالتظليل:</b> اضغط «ابدأ القراءة» أو أي ركعة: يفتح المصحف وقد ظُلِّل ما تقرؤه في تلك الركعة فقط. وإذا أتممتها اضغط «تم» فينتقل بك إلى الركعة التالية.</div></div>';
      out += '<button class="btn" data-q="read" data-n="' + (RD && RD.i < 999 ? Math.min(RD.i, 998) : 0) + '" data-resume="1" style="width:100%">' + (RD && RD.i > 0 ? 'أكمل القراءة من حيث وقفت' : 'ابدأ القراءة') + '</button>';
      if (RD && RD.i > 0) out += '<button class="btn ghost" data-q="read" data-n="0" style="width:100%">ابدأ من جديد (تصفير ما تمّ)</button>';
      out += '<button class="btn ghost" data-q="finish" style="width:100%">أتممتُ الليلة ✓</button>';
      out += '<a class="chip" href="#/qiyam/ayat" style="align-self:center">تعديل الخطة</a>';
      A.mount(out, { tab: 'home' });
      window.__qplan = PLAN; q.plan = PLAN; save();
      window.__qnext = SEQ ? Math.min(TOTAL_V, SEQ[SEQ.length - 1] + 1) : g0 + V;
    });
  }

  function viewSunnah() {
    var A = AP(), out = top('سُنَّةُ النَّبِيِّ ﷺ فِي الْقِيَام', '#/qiyam');
    out += card('عدد ركعاته', '<div class="qn">«ما كان رسول الله ﷺ يزيد في رمضان ولا في غيره على إحدى عشرة ركعة: يصلي أربعًا فلا تسل عن حسنهن وطولهن، ثم يصلي أربعًا فلا تسل عن حسنهن وطولهن، ثم يصلي ثلاثًا» (البخاري ومسلم عن عائشة). وروت أيضًا أنه صلى ثلاث عشرة ركعة يوتر منها بخمس، وفي رواية أنه يفتتح بركعتين خفيفتين.</div>');
    out += card('افتتاحه بركعتين خفيفتين', '<div class="qn">«إذا قام أحدكم من الليل فليفتتح صلاته بركعتين خفيفتين» رواه مسلم (768). وعن عائشة: كان ﷺ إذا قام من الليل افتتح صلاته بركعتين خفيفتين (مسلم). ثم يطيل بعدهما ما شاء.</div>');
    out += card('دعاء الاستفتاح في القيام', '<div class="qd">«اللهم لك الحمد أنت نور السموات والأرض، ولك الحمد أنت قيّم السموات والأرض، ولك الحمد أنت رب السموات والأرض ومن فيهن، أنت الحق، ووعدك الحق، وقولك الحق، ولقاؤك الحق، والجنة حق، والنار حق، والنبيون حق، والساعة حق، اللهم لك أسلمت، وبك آمنت، وعليك توكلت، وإليك أنبت، وبك خاصمت، وإليك حاكمت، فاغفر لي ما قدمت وما أخرت، وما أسررت وما أعلنت، أنت إلهي لا إله إلا أنت»</div>' + src('رواه البخاري (1120) ومسلم (769) عن ابن عباس'));
    out += card('إطالة القراءة والترسل', '<div class="qn">صلى حذيفة مع النبي ﷺ ليلة فافتتح البقرة ثم النساء ثم آل عمران، «يقرأ مترسلاً، إذا مر بآية فيها تسبيح سبّح، وإذا مر بسؤال سأل، وإذا مر بتعوّذ تعوّذ»، وكان ركوعه قريبًا من قيامه وسجوده قريبًا من ركوعه (رواه مسلم 772). فالمقصود التدبر والخشوع لا العدّ وحده.</div>');
    out += card('مثنى مثنى', '<div class="qn">يسلّم المصلي من كل ركعتين، ثم يوتر بواحدة أو أكثر. «صلاة الليل مثنى مثنى، فإذا خشي أحدكم الصبح صلى ركعة واحدة توتر له ما قد صلى» (متفق عليه).</div>');
    A.mount(out, { tab: 'home' });
  }

  function viewWitr() {
    var A = AP(), out = top('الْوِتْر', '#/qiyam');
    out += card('الوتر بثلاث: كيف تصليه', '<div class="qn">تصلي ركعتين وتسلّم، ثم تصلي ركعة واحدة وتسلّم. وتقرأ بعد الفاتحة:</div>' +
      '<div class="qrow"><span class="chip on">الركعة 1: الأعلى</span><span class="chip on">الركعة 2: الكافرون</span><span class="chip">تسليم</span><span class="chip on">الركعة 3: الإخلاص</span></div>' +
      '<div class="qn">كان النبي ﷺ يوتر بـ «سبح اسم ربك الأعلى» و«قل يا أيها الكافرون» و«قل هو الله أحد»، فإذا سلّم قال: «سبحان الملك القدوس» ثلاث مرات، يرفع صوته بالثالثة.</div>' + src('رواه أبو داود (1423) والنسائي (1699) وابن ماجه (1171) عن أُبيّ بن كعب، وصححه الألباني') +
      '<div class="qn">«كان النبي ﷺ يفصل بين الشفع والوتر بتسليمة يُسمعناها».</div>' + src('رواه أحمد (5461) وابن حبان (2435) عن ابن عمر، وصححه الألباني في إرواء الغليل (327). وكان ابن عمر يسلّم بين الركعتين والركعة في الوتر (البخاري 991)'));
    out += card('صفاته الثابتة', '<div class="qn">• بواحدة: «صلاة الليل مثنى مثنى، فإذا خشي أحدكم الصبح صلى ركعة واحدة».<br>• بثلاث: يسلّم من الثنتين ثم يوتر بواحدة (وهي المعتمدة في خطتك)، أو يسردها ثلاثًا بتشهد واحد في آخرها.<br>• بخمس أو سبع: يسردها فلا يجلس إلا في آخرها، فلا يفصل بينها بسلام ولا كلام (مسلم؛ أحمد والنسائي وابن ماجه عن أم سلمة).<br>• بتسع: يسرد ثمانيًا ويجلس للتشهد الأول بعد الثامنة ولا يسلّم، ثم يقوم فيصلي التاسعة ويسلّم (مسلم عن عائشة).</div>');
    out += card('وقته', '<div class="qn">من بعد صلاة العشاء إلى طلوع الفجر. وآخر الليل أفضل لمن وثق من قيامه، ولمن خاف ألا يقوم فليوتر قبل أن ينام (مسلم). واجعل الوتر آخر صلاتك بالليل.</div>');
    A.mount(out, { tab: 'home' });
  }

  function viewAdab() {
    var A = AP(), out = top('آدَابٌ وَنَصَائِح', '#/qiyam');
    var items = [
      ['اختر وقتك', 'الثلث الأخير أفضل: «ينزل ربنا تبارك وتعالى كل ليلة إلى السماء الدنيا حين يبقى ثلث الليل الآخر، فيقول: من يدعوني فأستجيب له…» (البخاري 1145، مسلم 758). ومن لم يستطع قام ما تيسر بعد العشاء.'],
      ['عند الاستيقاظ', 'قل: «الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور» (البخاري)، ثم تسوّك وتوضأ. وكانت عائشة تقول: «كنا نعدّ له سواكه وطهوره، فيبعثه الله ما شاء أن يبعثه من الليل» (مسلم).'],
      ['أيقظ أهلك', '«رحم الله رجلاً قام من الليل فصلى وأيقظ امرأته، فإن أبت نضح في وجهها الماء، رحم الله امرأة قامت من الليل فصلت وأيقظت زوجها، فإن أبى نضحت في وجهه الماء» (أبو داود 1308 وغيره؛ حسّنه الألباني).'],
      ['ابدأ خفيفًا', 'افتتح بركعتين خفيفتين ثم أطل ما شئت (مسلم)؛ فهذا ينشّط النفس للإكمال.'],
      ['ترسّل وتدبّر', 'لا تستعجل في القراءة، وقف عند آيات الرحمة فاسأل، وعند آيات العذاب فتعوّذ (مسلم).'],
      ['إذا غلبك النعاس', '«إذا نعس أحدكم وهو يصلي فليرقد حتى يذهب عنه النوم، فإن أحدكم إذا صلى وهو ناعس لا يدري لعله يذهب يستغفر فيسبّ نفسه» (متفق عليه).'],
      ['داوم ولو قل', '«أحب الأعمال إلى الله أدومها وإن قل» (متفق عليه). فابدأ بعدد يسير تقدر على المداومة عليه ثم زد.'],
      ['ادعُ وأكثر من الاستغفار', 'ساعة السحر ساعة إجابة؛ فاجعل لك دعاء واستغفارًا قبل الفجر.']
    ];
    out += items.map(function (x) { return card(x[0], '<div class="qn">' + x[1] + '</div>'); }).join('');
    A.mount(out, { tab: 'home' });
  }

  /* ---------- events ---------- */
  function rerenderSoon() { var A = AP(); if (/#\/qiyam\/rak/.test(location.hash)) viewRak(); else if (/#\/qiyam\/ayat/.test(location.hash)) viewAyat(); else A.rerender(); }
  function setVerses(v) {
    var q = ST(); q.verses = Math.max(1, Math.min(TOTAL_V, +v || 1)); if (q.start.t === 'k1000' && q.verses !== 1000) q.start = { t: 'juz', n: 30 }; if (q.start.t === 'pick' && !setVerses.fromPick) { q.start = { t: 'juz', n: 30 }; var cb = document.querySelectorAll('[data-q=pk]'); Array.prototype.forEach.call(cb, function (c) { c.checked = false; }); var ps = $('#qpks'); if (ps) ps.textContent = 'اختر سورة أو أكثر، وتُوزَّع آياتها كلها على ركعاتك.'; var sl0 = $('#qstl'); if (sl0) sl0.textContent = startLabel(q); } save();
    var inp = $('#qv'); if (inp && +inp.value !== q.verses) inp.value = q.verses;
    var lv = level(q.verses), el = $('#qlv'); if (el) { el.style.color = lv.c; el.innerHTML = '<b>' + lv.t + '</b><span>' + lv.d + '</span>'; }
    var cs = document.querySelectorAll('[data-q=vn]'); Array.prototype.forEach.call(cs, function (c) { c.classList.toggle('on', +c.getAttribute('data-n') === q.verses); });
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-q]'); if (!el || el.tagName === 'SELECT' || el.tagName === 'INPUT') return;
    var a = el.getAttribute('data-q'), q = ST(), A = AP(), n = +el.getAttribute('data-n');
    if (a === 'raks') { q.raks = n; save(); viewRak(); }
    else if (a === 'rm' || a === 'rp') { q.raks = Math.max(0, Math.min(40, q.raks + (a === 'rp' ? 2 : -2))); save(); viewRak(); }
    else if (a === 'witr') { q.witr = n; save(); viewRak(); }
    else if (a === 'vn') setVerses(n);
    else if (a === 'vm') setVerses(q.verses - (q.verses > 100 ? 10 : 1));
    else if (a === 'vp') setVerses(q.verses + (q.verses >= 100 ? 10 : 1));
    else if (a === 'st') { q.start = el.getAttribute('data-t') === 'juz' ? { t: 'juz', n: n } : { t: el.getAttribute('data-t') }; save(); viewAyat(); }
    else if (a === 'kind') { q.verses = n; q.start = n === 1000 ? { t: 'k1000' } : { t: 'juz', n: 30 }; save(); if (el.getAttribute('data-stay')) viewAyat(); else location.hash = '#/qiyam/rak'; }
    else if (a === 'quick') { q.raks = 4; q.witr = 3; q.verses = 10; q.start = { t: 'juz', n: 30 }; save(); location.hash = '#/qiyam/plan'; }
    else if (a === 'read') { e.preventDefault(); var PL = window.__qplan || q.plan || []; if (!PL.length) return; n = Math.max(0, Math.min(PL.length - 1, n || 0)); q.rd = { on: true, i: n, at: Date.now(), next: window.__qnext }; save(); location.hash = '#/mushaf/' + PL[n].p; }
    else if (a === 'finish') {
      q.done[A.dayKey()] = 1; if (typeof window.__qnext === 'number') q.next = window.__qnext;
      save(); A.toast('تقبّل الله قيامك'); location.hash = '#/qiyam';
    }
  });
  document.addEventListener('change', function (e) {
    var el = e.target; if (!el.getAttribute) return; var a = el.getAttribute('data-q'), q = ST();
    if (a === 'juz') { q.start = { t: 'juz', n: +el.value }; save(); viewAyat(); }
    else if (a === 'sur') { q.start = { t: 'surah', n: +el.value }; save(); viewAyat(); }
    else if (a === 'pk') {
      var L = []; Array.prototype.forEach.call(document.querySelectorAll('[data-q=pk]:checked'), function (c) { L.push(+c.value); });
      if (L.length) { q.start = { t: 'pick', list: L }; var tot = pickTotal(pickList(q)); setVerses.fromPick = true; setVerses(tot); setVerses.fromPick = false; } else { q.start = { t: 'juz', n: 30 }; save(); }
      var ps = $('#qpks'); if (ps) ps.textContent = L.length ? startLabel(q) + ' · ' + pickTotal(pickList(q)) + ' آية' : 'اختر سورة أو أكثر، وتُوزَّع آياتها كلها على ركعاتك.';
      var sl = $('#qstl'); if (sl) sl.textContent = startLabel(q);
      Array.prototype.forEach.call(document.querySelectorAll('[data-q=st],[data-q=kind]'), function (c) { c.classList.remove('on'); });
    }
    else if (el.id === 'qv') setVerses(el.value);
  });
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 'qv' && e.target.value !== '') setVerses(e.target.value); });

  window.Qiyam = {
    route: function (p) {
      switch (p[1]) { case 'rak': viewRak(); break; case 'ayat': viewAyat(); break; case 'plan': viewPlan(); break; case 'sunnah': viewSunnah(); break; case 'witr': viewWitr(); break; case 'adab': viewAdab(); break; default: loadQ().then(viewHome); }
      return true;
    },
    homeSub: homeSub, lastThird: lastThird
  };
})();
