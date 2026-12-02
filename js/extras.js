/* v1.2 extras: Hisn al-Muslim, stats, backup, zakat, fasting, Hijri events, Friday, live-stream link, contextual suggestions. */
(function () {
  'use strict';
  var HI = window.HISN || [], BYID = {}, ITEMS = {};
  HI.forEach(function (c) {
    BYID['h' + c.id] = c;
    c.i.forEach(function (x, n) { var id = 'h' + c.id + '_' + n; ITEMS[id] = { id: id, text: x.t, count: x.c, quran: x.t.indexOf('﴿') > -1, title: '', fadl: '', source: 'حِصْنُ الْمُسْلِم · ' + c.t, pre: '' }; });
  });
  var AP = function () { return window.AzkarApp; };
  function $(s, r) { return (r || document).querySelector(s); }
  function E(s) { return AP().esc(s); }
  function N(n) { return String(n); }
  var KAHF_PAGE = 293, MULK_PAGE = 562;

  /* ---------- Hisn ---------- */
  var HISN_API = {
    hisnItems: function (k) { var c = BYID[k]; return c ? c.i.map(function (x, n) { return ITEMS['h' + c.id + '_' + n]; }) : []; },
    hisnItem: function (id) { return ITEMS[id]; },
    hisnTitle: function (k) { var c = BYID[k]; return c ? c.t : ''; }
  };
  function plain(s) { return s.replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه'); }
  function hisnList(q) {
    q = plain(q || '').trim();
    return HI.filter(function (c) { return !q || plain(c.t).indexOf(q) > -1; }).map(function (c) {
      return '<a class="row" href="#/list/h' + c.id + '" style="text-decoration:none"><span class="tx"><span class="dtitle" style="text-align:right">' + E(c.t) + '</span></span><span class="s" style="opacity:.7;font-size:13px">' + N(c.i.length) + '</span></a>';
    }).join('') || '<div class="card" style="text-align:center;color:var(--mu)">لا نتائج</div>';
  }
  function viewHisn() {
    var A = AP();
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>حِصْنُ الْمُسْلِم<span class="sub">' + N(HI.length) + ' بابًا</span></h1><span style="width:46px"></span></div>' +
      '<div class="card" style="padding:10px"><input id="hq" type="search" placeholder="ابحث في الأبواب…" aria-label="بحث" style="width:100%;border:0;background:transparent;color:var(--tx);font:inherit;font-size:16px;outline:none;text-align:right"></div><div id="hl" style="display:flex;flex-direction:column;gap:8px">' + hisnList('') + '</div>', { tab: 'home' });
    $('#hq').addEventListener('input', function (e) { $('#hl').innerHTML = hisnList(e.target.value); });
  }

  /* ---------- hijri helpers ---------- */
  function hij(d) { var g = AP().G(); return window.Hijri.toHijri(d, g.hijriAdj, g.loc.tz); }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  var EVENTS = [
    { m: 1, d: 1, t: 'رَأْسُ السَّنَةِ الْهِجْرِيَّة', n: 'بداية العام الهجري' },
    { m: 1, d: 10, t: 'يَوْمُ عَاشُورَاء', n: 'يُسنّ صيامه مع التاسع أو الحادي عشر' },
    { m: 8, d: 13, t: 'الْأَيَّامُ الْبِيض', n: 'صيام 13 و14 و15 من كل شهر هجري سنّة' },
    { m: 9, d: 1, t: 'أَوَّلُ رَمَضَان', n: 'بداية شهر الصيام' },
    { m: 9, d: 27, t: 'لَيْلَةُ السَّابِعِ وَالْعِشْرِين', n: 'من ليالي طلب ليلة القدر في العشر الأواخر' },
    { m: 10, d: 1, t: 'عِيدُ الْفِطْر', n: 'يحرم صيام هذا اليوم' },
    { m: 12, d: 1, t: 'بِدَايَةُ عَشْرِ ذِي الْحِجَّة', n: 'أفضل أيام السنة للعمل الصالح' },
    { m: 12, d: 9, t: 'يَوْمُ عَرَفَة', n: 'يُسنّ صيامه لغير الحاج' },
    { m: 12, d: 10, t: 'عِيدُ الْأَضْحَى', n: 'يحرم صيام هذا اليوم' },
    { m: 12, d: 11, t: 'أَيَّامُ التَّشْرِيق', n: '11 و12 و13 ذو الحجة · أيام أكل وشرب وذكر' }
  ];
  function nextOccur(ev, from) {
    for (var i = 0; i < 400; i++) { var d = addDays(from, i), h = hij(d); if (h.m === ev.m && h.d === ev.d) return { date: d, days: i }; }
    return null;
  }
  function viewEvents() {
    var A = AP(), now = new Date(), rows = EVENTS.map(function (ev) { var o = nextOccur(ev, now); return o ? { ev: ev, o: o } : null; }).filter(Boolean).sort(function (a, b) { return a.o.days - b.o.days; });
    var fmt = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { weekday: 'long', day: 'numeric', month: 'long' });
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>الْمُنَاسَبَاتُ الْهِجْرِيَّة</h1><span style="width:46px"></span></div><div class="card" style="color:var(--mu);font-size:13px">التواريخ تقريبية وتتبع التقويم المحسوب وتصحيح الهجري في الإعدادات.</div>' +
      rows.map(function (r) {
        return '<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><b>' + r.ev.t + '</b><div class="s" style="color:var(--mu);font-size:13px;margin-top:3px">' + E(r.ev.n) + '</div><div class="s" style="font-size:13px;margin-top:3px">' + fmt.format(r.o.date) + '</div></div><div style="text-align:center;min-width:56px"><b style="font-size:22px;color:var(--ac)">' + N(r.o.days) + '</b><div style="font-size:13px;color:var(--mu)">' + (r.o.days === 0 ? 'اليوم' : 'يوم') + '</div></div></div>';
      }).join(''), { tab: 'home' });
  }

  /* ---------- fasting ---------- */
  function monthDays() {
    var now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12), h = hij(d), start = addDays(d, -(h.d - 1)), out = [], cur = start;
    for (var i = 0; i < 31; i++) { var hh = hij(cur); if (hh.m !== h.m) break; out.push({ date: cur, h: hh }); cur = addDays(cur, 1); }
    return { h: h, days: out };
  }
  function fastInfo(date, h) {
    var wd = date.getDay();
    if (h.m === 9) return { t: 'فرض', c: '#2E9D6A', locked: true };
    if ((h.m === 10 && h.d === 1) || (h.m === 12 && h.d >= 10 && h.d <= 13)) return { t: 'يحرم', c: '#C0443A', locked: true, forbid: true };
    if (h.m === 12 && h.d === 9) return { t: 'عرفة', c: '#C9A24B' };
    if (h.m === 1 && (h.d === 9 || h.d === 10)) return { t: 'عاشوراء', c: '#C9A24B' };
    if (h.d >= 13 && h.d <= 15) return { t: 'بيض', c: '#7A9BD8' };
    if (wd === 1 || wd === 4) return { t: wd === 1 ? 'الاثنين' : 'الخميس', c: '#8A8A8A' };
    return null;
  }
  function keyOf(d) { return AP().dayKey(d); }
  function viewFast() {
    var A = AP(), S = A.S(); S.fast = S.fast || {};
    var md = monthDays(), fasted = 0, cells = md.days.map(function (x) {
      var k = keyOf(x.date), f = !!S.fast[k], info = fastInfo(x.date, x.h), today = k === keyOf(new Date());
      if (f) fasted++;
      return '<button class="fday' + (f ? ' on' : '') + '" data-x="fast" data-k="' + k + '"' + (info && info.locked ? ' disabled' : '') + ' style="' + (today ? 'outline:2px solid var(--ac);' : '') + '"><b>' + N(x.h.d) + '</b><small>' + N(x.date.getDate()) + '/' + N(x.date.getMonth() + 1) + '</small>' + (info ? '<i style="background:' + info.c + '"></i><em>' + info.t + '</em>' : '<em>&nbsp;</em>') + '</button>';
    }).join('');
    var yr = 0, ky = String(new Date().getFullYear()); Object.keys(S.fast).forEach(function (k) { if (k.indexOf(ky) === 0 && S.fast[k]) yr++; });
    A.mount('<style>.fgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.fday{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 4px;border-radius:16px;border:1.5px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit}.fday b{font-size:18px}.fday small{font-size:13px;color:var(--mu)}.fday em{font-style:normal;font-size:13px;color:var(--mu)}.fday i{width:20px;height:4px;border-radius:2px}.fday.on{background:var(--ac);color:var(--ink);border-color:var(--ac)}.fday.on small,.fday.on em{color:var(--ink);opacity:.85}.fday:disabled{opacity:.6}</style>' +
      '<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>مُتَابَعَةُ الصِّيَام<span class="sub">' + window.Hijri.monthName(md.h.m) + ' ' + N(md.h.y) + '</span></h1><span style="width:46px"></span></div>' +
      '<div class="card" style="display:flex;justify-content:space-around;text-align:center"><div><b style="font-size:24px;color:var(--ac)">' + N(fasted) + '</b><div class="s" style="font-size:13px;color:var(--mu)">هذا الشهر</div></div><div><b style="font-size:24px;color:var(--ac)">' + N(yr) + '</b><div class="s" style="font-size:13px;color:var(--mu)">هذه السنة</div></div></div>' +
      '<div class="card" style="font-size:13px;color:var(--mu)">اضغط على اليوم لتسجيل صيامك. الشرائط: عرفة وعاشوراء (ذهبي) · الأيام البيض (أزرق) · الاثنين والخميس (رمادي) · رمضان فرض · العيد والتشريق يحرم صومها.</div><div class="fgrid">' + cells + '</div>', { tab: 'home' });
  }

  /* ---------- zakat ---------- */
  function viewZakat() {
    var A = AP(), z = A.S().zakat || {};
    function inp(id, lab) { return '<label style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0"><span style="flex:1">' + lab + '</span><input id="z_' + id + '" inputmode="decimal" value="' + E(z[id] || '') + '" style="width:130px;padding:10px;border-radius:12px;border:1px solid var(--bd);background:var(--surf2);color:var(--tx);font:inherit;text-align:center"></label>'; }
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>حَاسِبَةُ الزَّكَاة</h1><span style="width:46px"></span></div>' +
      '<div class="card">' + inp('gp', 'سعر جرام الذهب (عيار 24)') + inp('cash', 'النقد والأرصدة') + inp('gold', 'الذهب (جرام عيار 24)') + inp('silver', 'الفضة (قيمتها)') + inp('trade', 'عروض التجارة') + inp('recv', 'ديون مرجوّة السداد') + inp('debt', 'ديون عليك حالّة') + '</div>' +
      '<button class="btn" data-x="zcalc" style="width:100%">احسب</button><div id="zres" class="card" style="margin-top:10px;display:none"></div>' +
      '<div class="card" style="font-size:13px;color:var(--mu)">النصاب 85 جرامًا من الذهب، والمقدار 2.5٪ إذا بلغ المال النصاب وحال عليه الحول. أدخل كل المبالغ بعملة واحدة. هذه حاسبة تقريبية، وللاستفتاء راجع أهل العلم.</div>', { tab: 'home' });
  }
  function zcalc() {
    var S = AP().S(), z = {}, v = {};
    ['gp', 'cash', 'gold', 'silver', 'trade', 'recv', 'debt'].forEach(function (k) { var raw = ($('#z_' + k).value || '').replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(',', '.'); z[k] = raw; v[k] = parseFloat(raw) || 0; });
    S.zakat = z; AP().save();
    var wealth = v.cash + v.gold * v.gp + v.silver + v.trade + v.recv - v.debt, nisab = 85 * v.gp, r = $('#zres'); r.style.display = 'block';
    if (!v.gp) { r.innerHTML = 'أدخل سعر جرام الذهب أولًا.'; return; }
    var f = function (n) { return n.toLocaleString('en-US', { maximumFractionDigits: 2 }); };
    r.innerHTML = '<div style="display:flex;justify-content:space-between"><span>إجمالي المال الزكوي</span><b>' + f(wealth) + '</b></div><div style="display:flex;justify-content:space-between;margin-top:6px"><span>قيمة النصاب (85 جم ذهب)</span><b>' + f(nisab) + '</b></div><hr style="border:0;border-top:1px solid var(--bd);margin:10px 0">' +
      (wealth >= nisab ? '<div style="text-align:center">الزكاة الواجبة بعد تمام الحول<br><b style="font-size:28px;color:var(--ac)">' + f(wealth * 0.025) + '</b></div>' : '<div style="text-align:center;color:var(--mu)">لم يبلغ المال النصاب، فلا زكاة فيه.</div>');
  }

  /* ---------- stats ---------- */
  function viewStats() {
    var A = AP(), S = A.S(), now = new Date(), months = [], i, M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    for (i = 5; i >= 0; i--) months.push(new Date(now.getFullYear(), now.getMonth() - i, 1));
    var data = months.map(function (m0) {
      var dim = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate(), mo = 0, ev = 0;
      for (var d = 1; d <= dim; d++) { var dt = new Date(m0.getFullYear(), m0.getMonth(), d, 12); if (dt > now) break; if (A.isDayDone(dt, 'morning')) mo++; if (A.isDayDone(dt, 'evening')) ev++; }
      return { m: M[m0.getMonth()], dim: dim, mo: mo, ev: ev };
    });
    var bars = data.map(function (x) { var a = Math.round(x.mo / x.dim * 80), b = Math.round(x.ev / x.dim * 80); return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px"><div style="display:flex;align-items:flex-end;gap:3px;height:84px"><span style="width:12px;height:' + (a || 2) + 'px;background:var(--ac);border-radius:4px"></span><span style="width:12px;height:' + (b || 2) + 'px;background:var(--ac2);border-radius:4px"></span></div><small style="font-size:13px;color:var(--mu)">' + x.m + '</small><small style="font-size:13px">' + N(x.mo) + '/' + N(x.ev) + '</small></div>'; }).join('');
    var tm = data[data.length - 1], mz = (S.mushaf && S.mushaf.max) || 0, fast = 0, ky = String(now.getFullYear()), km = ky + '-' + ('0' + (now.getMonth() + 1)).slice(-2);
    Object.keys(S.fast || {}).forEach(function (k) { if (S.fast[k] && k.indexOf(km) === 0) fast++; });
    function tile(n, l, href, id) { return '<a class="card" ' + (id ? 'id="' + id + '" role="button" tabindex="0"' : 'href="' + href + '"') + ' style="text-align:center;flex:1;padding:14px 6px;text-decoration:none;color:inherit;display:block"><b style="font-size:26px;color:var(--ac)">' + n + '</b><div style="font-size:13px;color:var(--mu);margin-top:3px">' + l + '</div></a>'; }
    function dstate(dt) { var a = A.isDayDone(dt, 'morning'), b = A.isDayDone(dt, 'evening'); return a && b ? 2 : (a || b ? 1 : 0); }
    var WDN = ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'], wk = '', tw = 0, td = S.tday || {}, wi;
    for (wi = 6; wi >= 0; wi--) { var wd = new Date(now.getFullYear(), now.getMonth(), now.getDate() - wi, 12), ws = dstate(wd); tw += td[A.dayKey(wd)] || 0; wk += '<div class="stw s' + ws + (wi === 0 ? ' td' : '') + '"><i></i><small>' + WDN[wd.getDay()] + '</small></div>'; }
    var pw = 0, md = S.mday || {}; for (wi = 0; wi < 7; wi++) { var pd = md[A.dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - wi, 12))]; if (pd) pw += pd.length; }
    function calSheet() {
      var o = document.querySelector('.sheet'); if (o) o.remove();
      var y = now.getFullYear(), m = now.getMonth(), dim = new Date(y, m + 1, 0).getDate(), c = '', d, full = 0, one = 0;
      for (d = 0; d < new Date(y, m, 1).getDay(); d++) c += '<i></i>';
      for (d = 1; d <= dim; d++) { var dt = new Date(y, m, d, 12), fut = dt > now && d !== now.getDate(), s = fut ? -1 : dstate(dt); if (s === 2) full++; else if (s === 1) one++; c += '<div class="stc' + (s < 0 ? ' f' : ' s' + s) + (d === now.getDate() ? ' td' : '') + '">' + N(d) + '</div>'; }
      var el = document.createElement('div'); el.className = 'sheet h2sheet';
      el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:18px">أيامك مع الذكر · ' + M[m] + ' ' + N(y) + '</div><div class="h2cal h2cal-w">' + WDN.map(function (w) { return '<em>' + w + '</em>'; }).join('') + '</div><div class="h2cal stcal">' + c + '</div>' +
        '<div style="display:flex;gap:14px;justify-content:center;font-size:13px;color:var(--mu);flex-wrap:wrap"><span><i class="stk s2"></i> الصباح والمساء (' + N(full) + ')</span><span><i class="stk s1"></i> أحدهما (' + N(one) + ')</span><span><i class="stk s0"></i> لم يتم</span></div>' +
        '<div class="h2cal-n">السلسلة تُحسب لكل يوم أتممت فيه أذكار الصباح أو المساء كاملة.</div><button class="btn ghost" data-act="closesheet">إغلاق</button></div>';
      el.addEventListener('click', function (ev) { if (ev.target === el) el.remove(); });
      document.getElementById('app').appendChild(el);
    }
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>الْإِحْصَاءَات</h1><span style="width:46px"></span></div>' +
      '<div style="display:flex;gap:8px">' + tile(N(A.streak()), 'أيام متتالية', '', 'ststreak') + tile(N((S.tasbih && S.tasbih.total) || 0), 'مجموع التسبيح', '#/tasbih') + '</div>' +
      '<div class="card" id="stweek" role="button" tabindex="0"><b>هذا الأسبوع</b><div class="stwk">' + wk + '</div></div>' +
      '<div style="display:flex;gap:8px">' + tile(N(td[A.dayKey(now)] || 0), 'تسبيح اليوم', '#/tasbih') + tile(N(tw), 'تسبيح الأسبوع', '#/tasbih') + '</div>' +
      '<div style="display:flex;gap:8px">' + tile(N(tm.mo), 'صباح هذا الشهر', '#/list/morning') + tile(N(tm.ev), 'مساء هذا الشهر', '#/list/evening') + tile(N(fast), 'صيام هذا الشهر', '#/fast') + '</div>' +
      '<div class="card"><b>آخر ٦ أشهر</b><div style="display:flex;gap:6px;margin-top:12px;direction:rtl">' + bars + '</div><div style="display:flex;gap:14px;justify-content:center;font-size:13px;color:var(--mu);margin-top:10px"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--ac)"></i> الصباح</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--ac2)"></i> المساء</span></div></div>' +
      '<div style="display:flex;gap:8px">' + tile(N(pw), 'صفحات المصحف هذا الأسبوع', '#/mushaf/last') + (mz ? tile('صفحة ' + N(mz), 'أبعد صفحة في المصحف', '#/mushaf/' + mz) : '') + '</div>' +
      '<div style="font-size:13px;color:var(--mu);text-align:center;line-height:1.8">تسبيح اليوم والأسبوع وصفحات الأسبوع تُحسب منذ هذا الإصدار · السجل يُحفظ 400 يوم على جوالك فقط.</div>', { tab: 'home' });
    var q1 = document.getElementById('ststreak'), q2 = document.getElementById('stweek'); if (q1) q1.onclick = calSheet; if (q2) q2.onclick = calSheet;
  }

  /* ---------- backup ---------- */
  function viewBackup() {
    var A = AP();
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>نَسْخٌ احْتِيَاطِيّ</h1><span style="width:46px"></span></div>' +
      '<div class="card"><b>تصدير بياناتك</b><div class="s" style="color:var(--mu);font-size:13px;margin:4px 0 10px">التقدم والمفضلة والمسبحة والصيام والإعدادات. انسخ النص واحفظه في ملاحظاتك أو أرسله لنفسك.</div><button class="btn" data-x="bk-copy" style="width:100%">نسخ النسخة الاحتياطية</button><button class="btn ghost" data-x="bk-share" style="width:100%;margin-top:8px">مشاركة (واتساب، البريد، Drive…)</button>' + (window.AndroidBridge ? '' : '<button class="btn ghost" data-x="bk-file" style="width:100%;margin-top:8px">حفظ في ملف</button>') + '<div class="s" style="color:var(--mu);font-size:13px;margin-top:10px;line-height:1.7">انسخ النسخة قبل حذف التطبيق أو تغيير الهاتف، ثم استعدها بعد التثبيت. صورة الثيم التي اخترتها لا تدخل في النسخة.</div></div>' +
      snapsCard() + '<div class="card"><b>استعادة نسخة</b><div class="s" style="color:var(--mu);font-size:13px;margin:4px 0 10px">الصق النص هنا. تستبدل الاستعادة بياناتك الحالية.</div><textarea id="bk_in" rows="5" placeholder="الصق النسخة الاحتياطية…" style="width:100%;border-radius:14px;border:1px solid var(--bd);background:var(--surf2);color:var(--tx);padding:10px;font:inherit;direction:ltr"></textarea><button class="btn" data-x="bk-restore" style="width:100%;margin-top:8px">استعادة</button><input type="file" id="bk_file" accept=".txt,text/plain" hidden><button class="btn ghost" data-x="bk-pick" style="width:100%;margin-top:8px">استعادة من ملف</button></div>', { tab: 'home' });
  }
  /* rolling daily snapshots (last 3) kept on the device */
  function snapshot() {
    try {
      var A = AP(), k = A.dayKey(), l = JSON.parse(localStorage.getItem('azkar.snaps') || '[]');
      if (l.length && l[0].k === k) return;
      var raw = localStorage.getItem('azkar.v1'); if (!raw || raw.length < 20) return;
      l.unshift({ k: k, t: Date.now(), d: bkText() }); l = l.slice(0, 3); localStorage.setItem('azkar.snaps', JSON.stringify(l));
    } catch (e) {}
  }
  setTimeout(snapshot, 4000);
  function bkText() { return 'AZKAR-BACKUP:' + btoa(unescape(encodeURIComponent(localStorage.getItem('azkar.v1') || '{}'))); }

  function snapsCard() {
    var l = []; try { l = JSON.parse(localStorage.getItem('azkar.snaps') || '[]'); } catch (e) {}
    if (!l.length) return '';
    return '<div class="card"><b>نسخ تلقائية على جهازك</b><div class="s" style="color:var(--mu);font-size:13px;margin:4px 0 10px">يحفظ التطبيق نسخة يوميًّا (آخر ثلاث). اضغط لاستعادة إحداها.</div>' + l.map(function (x, i) { return '<button class="chip" style="margin:3px" data-x="snap-restore" data-i="' + i + '">' + x.k + '</button>'; }).join('') + '</div>';
  }
  function viewPrivacy() {
    var A = AP(), it = [
      ['لا حساب ولا تتبّع', 'التطبيق لا يطلب تسجيل دخول، ولا يحتوي إعلانات ولا أدوات تحليل أو تتبّع. بياناتك (التقدم، المفضلة، الإعدادات، ثيماتك وصورها) تبقى على جهازك.'],
      ['الموقع', 'يُستخدم لحساب مواقيت الصلاة والقبلة داخل الجهاز دون إرساله لأي جهة. وميزة «أقرب مسجد» تبحث في قاعدة مضمَّنة داخل التطبيق فلا يُرسَل موقعك؛ وزر «تحديث مساجد منطقتي» يطلب ملفات منطقة واسعة (نحو 55 كم) من مستودع مفتوح على GitHub دون إرسال موقعك الدقيق.'],
      ['الإنترنت', 'مطلوب فقط للإذاعات وتحديث المساجد وتنزيل تلاوات المصحف (من everyayah.com) ونموذج «سمّع لي» عند أول استخدام. باقي التطبيق يعمل بلا إنترنت.'],
      ['خدمات الإنترنت (اختيارية)', 'مطفأة ما لم تفعّلها من الإعدادات. عند تفعيلها يُرسَل موقعك مقرّبًا (نحو كيلومتر) إلى Open-Meteo لجلب الطقس، وإلى BigDataCloud لمعرفة اسم الحيّ إن كان موقعك بالـGPS. بلا حساب ولا مفتاح، ولا يُرسَل أي شيء آخر عنك. إيقافها يحذف ما حُفظ منها.'],
      ['الصور', 'الصور التي تختارها لثيماتك تُحفظ على جهازك فقط ولا تُرفع إلى أي مكان.'],
      ['النسخ الاحتياطي', 'لا يرفع التطبيق بياناتك إلى أي حساب ولا ينسخها تلقائيًا: إذا حذفت التطبيق ثم نزّلته من جديد بدأ نظيفًا تمامًا. من أراد الاحتفاظ ببياناته أو نقلها إلى هاتف آخر يصدّرها بنفسه إلى ملف من صفحة «النسخ الاحتياطي» ثم يستوردها متى شاء.'],
      ['الإذن بالإشعارات والمنبّهات', 'لتنبيهات الأذان والأذكار فقط.']
    ];
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>الْخُصُوصِيَّة</h1><span style="width:46px"></span></div>' +
      it.map(function (x) { return '<div class="card"><b>' + x[0] + '</b><div style="color:var(--mu);font-size:14px;line-height:1.9;margin-top:6px">' + x[1] + '</div></div>'; }).join(''), { tab: 'home' });
  }

  /* ---------- more ---------- */
  function link(href, ic, t, s, ext) { return '<a class="card link tile" href="' + href + '"' + (ext ? ' data-x="ext" data-u="' + href + '"' : '') + ' style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + AP().svg(ic) + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>' + t + '</b><span class="s">' + s + '</span></span>' + AP().svg('fwd') + '</a>'; }
  var LIVE_MAKKAH = 'https://www.youtube.com/results?search_query=%D9%82%D9%86%D8%A7%D8%A9+%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86+%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85+%D8%A8%D8%AB+%D9%85%D8%A8%D8%A7%D8%B4%D8%B1+%D8%A7%D9%84%D8%AD%D8%B1%D9%85+%D8%A7%D9%84%D9%85%D9%83%D9%8A';
  var LIVE_MADINA = 'https://www.youtube.com/results?search_query=%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF+%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A+%D8%A8%D8%AB+%D9%85%D8%A8%D8%A7%D8%B4%D8%B1';

  function viewCredits() {
    var A = AP();
    var it = [
      ['مُصْحَفُ الْمَدِينَةِ النَّبَوِيَّة', 'صفحات مصحف المدينة (خط عثمان طه) من إصدار مجمع الملك فهد لطباعة المصحف الشريف، الذي يتيح نسخته الرقمية للاستخدام المجاني في البرمجيات والمواقع. بيانات الصفحات والآيات من حزمة quran-qcf4 (رخصة MIT).'],
      ['حِصْنُ الْمُسْلِم', 'حصن المسلم من أذكار الكتاب والسنة، تأليف د. سعيد بن علي بن وهف القحطاني، وقد أذن المؤلف بنشره مجانًا دون حذف أو تغيير. وقف لله تعالى.'],
      ['أَذْكَارُ الصَّبَاحِ وَالْمَسَاء', 'من قاعدة بيانات Seen-Arabic (رخصة MIT)، مع تصحيحات تشكيل موثّقة.'],
      ['تَسْجِيلَاتُ الْأَذَان', 'أذان المسجد الحرام بمكة المكرمة، وأذان الفجر فيه بصوت الشيخ علي أحمد ملا (20 يوليو 2007)، عن أرشيف الإنترنت archive.org. لم تُذكر رخصة عند المصدر. التعديل: قصّ الصمت في أوله، ضبط مستوى الصوت، وإعادة الترميز.'],
      ['شَرْحُ الْحَدِيث', 'الشروح وفوائد الأحاديث منقولة كما هي بلا تعديل من «موسوعة الأحاديث النبوية» HadeethEnc.com، الإصدار العربي 1.8.0 (2026-10-14)، بإشراف جمعية الدعوة والإرشاد وتوعية الجاليات بالربوة وجمعية خدمة المحتوى الإسلامي باللغات. حجمها داخل التطبيق نحو 0.6 ميجابايت.'],
      ['كُتُبُ الْحَدِيث', 'صحيح البخاري وصحيح مسلم ورياض الصالحين وأحاديث الرئيسية: النصوص عن موقع sunnah.com عبر مستودع hadith-json. تُعرض كما وردت في المصدر.'],
      ['التَّفْسِير', 'تفسير ابن كثير وتفسير السعدي: يُنزَّلان عند الطلب من مستودع tafsir_api (رخصة MIT) عن موقع qul.tarteel.ai.'],
      ['أَصْوَاتُ اللَّمْس', 'تُولَّد داخل التطبيق برمجيًّا، وليست تسجيلات.'],
      ['حِسَابُ الْمَوَاقِيت', 'مكتبة Adhan (Batoul Apps)، رخصة MIT.'],
      ['الْخُطُوط', 'Amiri وScheherazade New وNoto Naskh Arabic وCairo، برخصة SIL Open Font License 1.1.'],
      ['قِيَامُ اللَّيْل', 'الأحاديث من صحيح البخاري وصحيح مسلم وسنن أبي داود والنسائي وابن ماجه، وحديث «من قام بعشر آيات» رواه أبو داود (1398) وصححه الألباني وابن خزيمة وابن حبان. عدد الركعات وصفة الوتر مما ثبت في السنة بتخريجه. وهذا القسم تعليمي وليس فتوى.'],
      ['أَقْرَبُ مَسْجِد', 'بيانات المساجد من خرائط OpenStreetMap المفتوحة (© مساهمو OpenStreetMap، رخصة ODbL)، عبر خدمة Overpass API. يُرسَل موقعك تقريبيًّا (نحو 100 متر) لحظة البحث فقط، ولا يُخزَّن في أي خادم تابع للتطبيق.'],
      ['الْإِذَاعَات', 'التطبيق لا يستضيف أي صوت، بل يربطك ببث الإذاعات عبر mp3quran.net وradio-browser.info. حقوق المحتوى لأصحاب الإذاعات.'],
      ['الصُّوَرُ وَالْفِيدْيُو', 'صور الثيمات وفيديو البداية ولّدها صاحب التطبيق بأدوات الذكاء الاصطناعي.']
    ];
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>الشُّكْرُ وَالْمَصَادِر</h1><span style="width:46px"></span></div>' +
      it.map(function (x) { return '<div class="card"><b>' + x[0] + '</b><div style="color:var(--mu);font-size:14px;line-height:1.9;margin-top:6px">' + x[1] + '</div></div>'; }).join(''), { tab: 'home' });
  }
  function viewMore() {
    if (window.Pages2) { try { window.Pages2.more(); return; } catch (x) { try { console.error('Pages2.more', x); } catch (x2) {} } }
    var A = AP();
    A.mount('<div class="top"><span style="width:46px"></span><h1>الْمَزِيد</h1><span style="width:46px"></span></div>' +
      link('#/qiyam', 'moon', 'قِيَامُ اللَّيْل', 'خطتك الليلة: ركعات ووتر وآيات · سنة النبي ﷺ وآدابه') +
      link('#/mosques', 'pin', 'أَقْرَبُ مَسْجِد', 'المساجد حول موقعك مع المسافة والاتجاه · يعمل بلا إنترنت') +
      link('#/hisn', 'book', 'حِصْنُ الْمُسْلِم', N(HI.length) + ' بابًا: النوم والاستيقاظ والمسجد والسفر وغيرها') +
      link('#/list/morning', 'sun', 'أَذْكَارُ الصَّبَاحِ', 'مع الأحاديث والمصادر') +
      link('#/radio', 'radio', 'الْإِذَاعَاتُ الْإِسْلَامِيَّة', 'بث مباشر بكل اللغات · قرآن، تفسير، فتاوى، ترجمات (يحتاج إنترنت)') +
      link('#/tilawa', 'mic', 'سَمِّعْ لِي', 'اقرأ من حفظك والتطبيق ينبّهك للكلمات الناقصة أو الخاطئة · يُنزَّل نموذج صغير مرة واحدة') +
      link('#/events', 'cal', 'الْمُنَاسَبَاتُ الْهِجْرِيَّة', 'عاشوراء، عرفة، رمضان، الأعياد…') +
      link('#/fast', 'moon', 'مُتَابَعَةُ الصِّيَام', 'سجّل صيامك وتعرّف على الأيام المستحبة') +
      link('#/stats', 'chart', 'الْإِحْصَاءَات', 'تقدمك الشهري وأيامك المتتالية') +
      link('#/zakat', 'coin', 'حَاسِبَةُ الزَّكَاة', 'النصاب والمقدار') +
      link('#/backup', 'save', 'نَسْخٌ احْتِيَاطِيّ', 'تصدير بياناتك واستعادتها') +
      link(LIVE_MAKKAH, 'live', 'الْبَثُّ الْمُبَاشِرُ لِلْحَرَمِ الْمَكِّيّ', 'يفتح في متصفح الجوال (يحتاج إنترنت)', true) +
      link(LIVE_MADINA, 'live', 'الْبَثُّ الْمُبَاشِرُ لِلْمَسْجِدِ النَّبَوِيّ', 'يفتح في متصفح الجوال (يحتاج إنترنت)', true) +
      link('#/privacy', 'info', 'الْخُصُوصِيَّة', 'ما يحفظه التطبيق وما لا يرسله') +
      link('#/credits', 'info', 'الشُّكْرُ وَالْمَصَادِر', 'مصادر النصوص والأصوات وتراخيصها') +
      link('#/help', 'help', 'الْمُسَاعَدَة', 'شرح الميزات والأسئلة الشائعة') +
      (window.AndroidBridge ? '<button class="btn ghost" data-act="exitapp" style="width:100%;margin-top:14px">إغلاق التطبيق</button>' : ''), { tab: 'home' });
  }

  /* ---------- home extras: Friday + contextual suggestions ---------- */
  function suggestion() {
    var A = AP(), now = new Date(), h = now.getHours(), day = now.getDay(), out = [];
    if (day === 5) {
      out.push({ href: '#/mushaf/' + KAHF_PAGE, t: 'سُورَةُ الْكَهْف', s: 'يوم الجمعة · نورٌ بين الجمعتين' });
      out.push({ href: '#/mushaf/' + MULK_PAGE, t: 'سُورَةُ الْمُلْك', s: 'تُقرأ كل ليلة وتُستحب في الجمعة' });
    }
    if (h >= 21 || h < 3) out.push({ href: '#/list/h2', t: 'أَذْكَارُ النَّوْم', s: 'قبل أن تنام' });
    else if (h >= 4 && h < 7) out.push({ href: '#/list/h3', t: 'أَذْكَارُ الِاسْتِيقَاظ', s: 'عند الاستيقاظ من النوم' });
    return out;
  }
  function decorateHome() {
    var A = AP(); if (!/^#\/(home)?$/.test(location.hash) && location.hash) return;
    var v = $('#view'); if (!v || v.querySelector('.xtra')) return; var tiles = v.querySelectorAll('a.card.link.tile'), anchor = tiles[tiles.length - 1] || null;
    var sug = suggestion(), html = sug.map(function (x) { return '<a class="card link tile xtra" href="' + x.href + '" style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + A.svg('star') + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>' + x.t + '</b><span class="s">' + x.s + '</span></span>' + A.svg('fwd') + '</a>'; }).join('');
    html += '<a class="card link tile xtra" href="#/qiyam" style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + A.svg('moon') + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>قِيَامُ اللَّيْل</b><span class="s">' + (window.Qiyam ? window.Qiyam.homeSub() : 'خطتك الليلة جاهزة') + '</span></span>' + A.svg('fwd') + '</a>';
    html += '<a class="card link tile xtra" href="#/more" style="flex-direction:row;align-items:center;gap:14px"><span class="ic">' + A.svg('grid') + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px"><b>الْمَزِيد</b><span class="s">حصن المسلم · الصيام · الزكاة · الإحصاءات</span></span>' + A.svg('fwd') + '</a>';
    var box = document.createElement('div'); box.innerHTML = html;
    if (anchor && anchor.parentNode) { var ref = anchor.nextSibling; while (box.firstChild) anchor.parentNode.insertBefore(box.firstChild, ref); }
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-x]'); if (!el) return; var x = el.getAttribute('data-x'), A = AP(), S = A.S();
    if (x === 'fast') { var k = el.getAttribute('data-k'); S.fast = S.fast || {}; if (S.fast[k]) delete S.fast[k]; else S.fast[k] = 1; A.save(); viewFast(); }
    else if (x === 'zcalc') zcalc();
    else if (x === 'snap-restore') { var sl = []; try { sl = JSON.parse(localStorage.getItem('azkar.snaps') || '[]'); } catch (er) {} var sn = sl[+el.getAttribute('data-i')]; if (sn) { try { var j2 = decodeURIComponent(escape(atob(sn.d.slice(13)))); JSON.parse(j2); localStorage.setItem('azkar.v1', j2); A.toast('تمت الاستعادة'); setTimeout(function () { location.reload(); }, 300); } catch (er2) { A.toast('تعذّرت الاستعادة'); } } }
    else if (x === 'bk-copy') { A.copyText(bkText()); A.toast('تم نسخ النسخة الاحتياطية'); }
    else if (x === 'bk-share') A.shareText(bkText());
    else if (x === 'bk-file') { try { var bl = new Blob([bkText()], { type: 'text/plain' }), u2 = URL.createObjectURL(bl), an = document.createElement('a'); an.href = u2; an.download = 'azkar-backup-' + A.dayKey() + '.txt'; document.body.appendChild(an); an.click(); an.remove(); setTimeout(function () { URL.revokeObjectURL(u2); }, 4000); A.toast('تم حفظ الملف'); } catch (er3) { A.toast('تعذّر الحفظ، استعمل النسخ'); } }
    else if (x === 'bk-pick') { var fi = document.getElementById('bk_file'); if (fi) { fi.value = ''; fi.onchange = function () { var f = fi.files && fi.files[0]; if (!f) return; if (f.size > 5e6) { A.toast('الملف ليس نسخة احتياطية'); return; } var rd = new FileReader(); rd.onload = function () { var tx = String(rd.result || '').trim(), ta = document.getElementById('bk_in'); if (tx.indexOf('AZKAR-BACKUP:') !== 0 && tx.charAt(0) !== '{') { A.toast('الملف ليس نسخة احتياطية'); return; } if (ta) { ta.value = tx; A.toast('تم تحميل الملف، اضغط «استعادة» للتأكيد'); ta.scrollIntoView({ block: 'center' }); } }; rd.onerror = function () { A.toast('تعذّرت قراءة الملف'); }; rd.readAsText(f); }; fi.click(); } }
    else if (x === 'bk-restore') {
      var t = ($('#bk_in').value || '').trim(), raw0 = t.charAt(0) === '{'; if (!raw0 && t.indexOf('AZKAR-BACKUP:') !== 0) { A.toast('النص غير صحيح'); return; }
      try { var j = raw0 ? t : decodeURIComponent(escape(atob(t.slice(13)))); JSON.parse(j); localStorage.setItem('azkar.v1', j); A.load(); A.applyTheme(); A.scheduleReminders(); A.toast('تمت الاستعادة'); location.hash = '#/home'; setTimeout(function () { location.reload(); }, 300); } catch (err) { A.toast('تعذّرت الاستعادة'); }
    } else if (x === 'ext') { e.preventDefault(); var u = el.getAttribute('data-u'); if (!A.bridge('openUrl', u)) window.open(u, '_blank'); }
  });

  var api = Object.assign({
    route: function (page, p) {
      switch (page) {
        case 'hisn': viewHisn(); return true; case 'more': viewMore(); return true; case 'events': viewEvents(); return true;
        case 'fast': viewFast(); return true; case 'zakat': viewZakat(); return true; case 'stats': viewStats(); return true; case 'backup': viewBackup(); return true;
        case 'prophets': case 'prophet': case 'pquiz': return window.Prophets ? window.Prophets.route(page, p) : false;
        case 'credits': viewCredits(); return true;
        case 'privacy': viewPrivacy(); return true;
        case 'mosques': if (window.Mosques) { window.Mosques.view(); return true; } return false;
        case 'qiyam': if (window.Qiyam) return window.Qiyam.route(p); return false;
        case 'tilawa': if (window.TilawaView) { window.TilawaView.view(); return true; } return false;
        case 'radio': if (window.Radio) { window.Radio.view(); return true; } return false;
      }
      return false;
    }
  }, HISN_API);
  api.LIVE = { makkah: LIVE_MAKKAH, madina: LIVE_MADINA };
  api.suggestion = suggestion;
  window.Extras = api;
  new MutationObserver(function () { decorateHome(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
