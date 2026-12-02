/* الرئيسية الجديدة (v81): رأس التاريخ والموقع، سماء حيّة، الصلاة القادمة، المواقيت، حديث المناسبة، أذكار اليوم، متابعة القراءة.
   تعتمد على دوال التطبيق الداخلية التي يمرّرها app.js في كائن X. لا أرقام تجريبية: كل قيمة من بيانات التطبيق. */
(function () {
  'use strict';
  var IC = {
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 5v3M4.5 9.500l2 2M19.500 9.500l-2 2"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.500 6.500 0 0 0 10.500 10.500z"/></svg>',
    mosque: '<svg viewBox="0 0 24 24"><path d="M4 20h16M6 20v-6a6 6 0 0 1 12 0v6M12 8V5M12 5a1.2 1.2 0 1 0 0-2.400"/></svg>',
    beads: '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><circle cx="18" cy="9" r="2"/><circle cx="17" cy="16" r="2"/><circle cx="7" cy="16" r="2"/><circle cx="6" cy="9" r="2"/><path d="M12 18v3"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.500 6 0 8 1.500 2-1.500 5-2 8-1.500v-13c-3-.500-6 0-8 1.500zM12 6v13"/></svg>',
    fwd: '<svg viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6"/></svg>'
  };
  var ADHAN_MS = 4 * 60000, AFTER_MS = 20 * 60000, C = 2 * Math.PI * 34;
  /* ساعة اليوم (عشرية) في المنطقة الزمنية للموقع */
  function hoursIn(d, tz) {
    try {
      var p = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23', timeZone: tz }).formatToParts(d), o = {};
      p.forEach(function (x) { o[x.type] = +x.value; });
      return (o.hour % 24) + o.minute / 60 + (o.second || 0) / 3600;
    } catch (e) { return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; }
  }
  function durTxt(ms, ar) { if (ms < 0) ms = 0; var m = Math.ceil(ms / 60000); return ar(Math.floor(m / 60)) + ':' + ar(('0' + (m % 60)).slice(-2)); }
  function leftTxt(ms, ar) { var m = Math.ceil(Math.max(0, ms) / 60000); return m >= 60 ? 'بعد ' + durTxt(ms, ar) + ' ساعة' : 'بعد ' + ar(m) + ' دقيقة'; }
  /* وقت بلا «ص/م» للصف الضيّق */
  function clock(s) { return String(s).replace(/\s*[صم]\s*$/, ''); }
  var MORE_OPEN = false;
  function strip(s) { return String(s || '').replace(/[ً-ْٰ]/g, ''); }

  /* حالة الصلاة: القادمة، والتي مضت، وهل نحن في لحظة الأذان أو بعده */
  function prayerState(X, now, t) {
    var g = X.G(), P = X.P, nx = P.nextEvent(now, g.loc, g.method, g.madhab);
    var ids = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], last = null, lastAt = 0, i;
    for (i = 0; i < ids.length; i++) if (+t[ids[i]] <= +now && +t[ids[i]] > lastAt) { last = ids[i]; lastAt = +t[ids[i]]; }
    if (!last) { var y = X.locTimes(new Date(+now - 864e5)); last = 'isha'; lastAt = +y.isha; }
    var ev = P.PRAYERS.map(function (k) { return +t[k]; }).filter(function (x) { return x <= +now; });
    var prevAt = ev.length ? Math.max.apply(null, ev) : lastAt;
    var since = +now - lastAt, mode = since >= 0 && since < ADHAN_MS ? 'adhan' : (since >= 0 && since < AFTER_MS ? 'after' : 'next');
    return { nx: nx, last: last, lastAt: lastAt, prevAt: prevAt, since: since, mode: mode };
  }

  function view(X) {
    var g = X.G(), S = X.S(), P = X.P, H = X.H, ar = X.ar, esc = X.esc, now = new Date(), t = X.locTimes(now), h = X.hijriNow(), tz = g.loc.tz;
    var th = X.curTheme(), img = (X.T.BY_ID[th] && X.T.BY_ID[th].art) ? th : 'aqsa';
    var wd = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { weekday: 'long', timeZone: tz }).format(now);
    var greg = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { day: 'numeric', month: 'long', year: 'numeric', timeZone: tz }).format(now);
    var sac = H.sacredNotice(h), occ = H.occasion(h), occTxt = '';
    if (occ && !(X.isKid() && /البيض/.test(occ.text || ''))) occTxt = occ.text; else if (g.sacredBanner && sac) occTxt = sac;
    var out = '<div class="h2hero" id="h2hero"><img id="h2img" alt="" src="' + (window.ThemeImg ? ThemeImg.url('img/t/' + img + '.webp') : 'img/t/' + img + '.webp') + '"><canvas id="h2fx" width="800" height="904" aria-hidden="true"></canvas><div class="h2shade"></div>' +
      '<div class="h2top"><div id="h2date" role="button" tabindex="0" aria-label="التقويم الهجري"><div class="h2d1">' + esc(wd) + ' ' + ar(h.d) + ' ' + esc(strip(H.monthName(h.m))) + '</div><div class="h2d2">' + ar(h.y) + ' هـ · ' + esc(greg) + (/^(sacred|muharram|rajab|qidah|hijjah)$/.test(document.documentElement.getAttribute('data-theme') || '') ? '<span class="h2sac">شهر حرام</span>' : '') + '</div>' +
      '<a class="h2lc h2lc2" href="#/settings" style="color:inherit;text-decoration:none"><span>' + IC.pin + '<i id="h2city">' + esc(strip(g.loc.name || '')) + '</i></span><b id="h2tmp"></b></a>' + (occTxt ? '<div class="h2occ" role="note">' + esc(strip(occTxt)) + '</div>' : '') + '</div>' +
      '<div class="h2tl"><a class="h2gear" href="#/settings" aria-label="الإعدادات">' + (window.AzkarApp ? AzkarApp.svg('gear') : '') + '</a><a class="h2qb" href="#/qibla" aria-label="القبلة: البوصلة واتجاه الشمس">' + (window.AzkarApp ? AzkarApp.svg('compass') : '') + '<span>القبلة</span></a></div></div>' +
      '<div class="h2hb"><div class="h2ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="rgba(11,16,25,.66)" stroke="#fff" stroke-opacity=".22" stroke-width="5"/><circle id="h2rp" cx="40" cy="40" r="34" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round" transform="rotate(-90 40 40)"/></svg><span id="h2rl"></span></div>' +
      '<a class="h2nx" href="#/times" style="color:inherit;text-decoration:none"><small id="h2lb"></small><strong id="h2nn"></strong><em id="h2ne"></em></a><button type="button" class="h2stop" id="h2stop" hidden>إيقاف الأذان</button></div></div>';
    out += '<a class="h2card h2times" id="h2times" href="#/times" aria-label="مواقيت اليوم">' + P.PRAYERS.map(function (k) { return '<div class="h2t" data-k="' + k + '"><b>' + esc(strip(P.nameOf(k, t[k], tz))) + '</b><span>' + clock(P.fmtTime(t[k], tz)) + '</span></div>'; }).join('') + '</a>';
    var hk = X.hadithKey(now, t);
    if (hk && window.OCC_HADITH && window.OCC_HADITH[hk]) {
      var L = window.OCC_HADITH[hk], hx = L[X.hadithIdx(hk, now, L.length)];
      out += '<div class="h2card h2hd" role="note"><div><span>' + (hk === 'friday' ? 'يوم الجمعة' : 'حديث المناسبة') + '</span><p>' + esc(hx.t) + '</p><small>' + esc(hx.s) + '</small></div></div>';
    } else if (window.HadithPage && HadithPage.count() && !X.isKid()) {
      var hd = HadithPage.at(now);
      out += '<div class="h2hdw"><a class="h2card h2hd" id="h2hda" href="#/hadith/' + hd.i + '" style="color:inherit;text-decoration:none;display:block"><div><span>حديث</span><p id="h2hdp">' + esc(hd.t) + '</p><small id="h2hds">' + esc(hd.s) + '</small></div></a><button type="button" class="h2shb" id="h2shb" data-i="' + hd.i + '"' + (window.Sharh && Sharh.has(hd.i) ? '' : ' hidden') + '>الشرح</button><button type="button" class="h2gear h2hdg" id="h2hdg" aria-label="إعدادات الحديث">' + (window.AzkarApp ? AzkarApp.svg('gear') : '') + '</button></div>';
      try { if (window.Worship) out += Worship.homeLine(); } catch (eS) {}
    }
    if (X.isKid()) out += X.kidsBlock(X.adhState('evening', now, t).ph === 'active' ? 'evening' : 'morning');
    var pM = X.setProgress('morning'), pE = X.setProgress('evening'), ts = S.tasbih || { count: 0, target: 33 };
    function q(id, href, ic, title, sub, pct, fl) { return '<a class="h2card h2q" id="' + id + '" href="' + href + '"><i>' + ic + '</i><em>وقتها الآن</em><div><b>' + title + '</b><small>' + sub + '</small>' + (fl && fl.length && window.segLine ? window.segLine(fl, -1, 'mini') : '<div class="h2bar"><u style="width:' + Math.max(0, Math.min(100, Math.round(pct))) + '%"></u></div>') + '</div></a>'; }
    function st(p) { return p.total && p.done >= p.total ? 'تمّت' : (p.done > 0 ? ar(p.done) + ' من ' + ar(p.total) : 'لم تبدأ'); }
    var cp = P.currentPrayer(now, g.loc, g.method, g.madhab);
    out += '<div class="h2sec"><span>أذكار اليوم</span><a href="#/adhkar" aria-label="كل الأذكار">كل الأذكار</a></div><div class="h2grid">' +
      q('h2qm', '#/read/morning/' + X.firstUndone('morning'), IC.sun, 'أذكار الصباح', st(pM), pM.total ? 100 * pM.done / pM.total : 0, pM.flags) +
      q('h2qe', '#/read/evening/' + X.firstUndone('evening'), IC.moon, 'أذكار المساء', st(pE), pE.total ? 100 * pE.done / pE.total : 0, pE.flags) +
      q('h2qp', '#/list/after-' + cp, IC.mosque, 'بعد الصلاة', esc(strip(P.NAMES[cp] || '')), 0) +
      q('h2qs', '#/tasbih', IC.beads, 'السبحة', ar(ts.count % (ts.target || 33)) + ' من ' + ar(ts.target || 33), ts.target ? 100 * (ts.count % ts.target) / ts.target : 0) + '</div>';
    var mz = X.MV() ? X.MV().summary() : null;
    if (mz) out += '<a class="h2card h2cont" href="#/mushaf/last"><i>' + IC.book + '</i><div><b>' + (mz.max ? 'متابعة القراءة' : 'المصحف الشريف') + '</b><small id="mzhome">' + (mz.max ? 'صفحة ' + ar(mz.last) : 'ابدأ القراءة · طبعة المدينة النبوية') + '</small><div class="h2bar"><u style="width:' + (mz.max ? Math.round(100 * mz.last / 604) : 0) + '%"></u></div></div>' + IC.fwd + '</a>';
    /* v87: الوصول إلى باقي التطبيق — كان يُحقن في الرئيسية القديمة وسقط من الجديدة */
    try {
      var AZ = window.AzkarApp, sv = function (n) { try { return AZ.svg(n) || AZ.svg('grid'); } catch (e) { return ''; } }, sug = (window.Extras && window.Extras.suggestion) ? window.Extras.suggestion() : [];
      sug.forEach(function (x) { out += '<a class="h2card h2cont" href="' + x.href + '"><i>' + sv('star') + '</i><div><b>' + esc(strip(x.t)) + '</b><small>' + esc(x.s) + '</small></div></a>'; });
      var qs = ''; try { qs = window.Qiyam && window.Qiyam.homeSub ? strip(window.Qiyam.homeSub()) : ''; } catch (e) {}
      var LV = (window.Extras && window.Extras.LIVE) || {}, tl = function (x) { var ext = x[0].indexOf('http') === 0; return '<a class="p2t" href="' + x[0] + '"' + (ext ? ' data-x="ext" data-u="' + x[0] + '"' : '') + '><i>' + sv(x[1]) + '</i><b>' + x[2] + '</b></a>'; };
      var MAIN = [['#/qiyam', 'moon', 'قيام الليل'], ['#/mosques', 'pin', 'أقرب مسجد'], ['#/tilawa', 'mic', 'سمّع لي'], ['#/radio', 'radio', 'الإذاعة'], ['#/hisn', 'book', 'حصن المسلم'], ['#/alarms', 'bell', 'المنبّهات']];
      var REST = [['#/fast', 'cal', 'الصيام'], ['#/zakat', 'coin', 'الزكاة'], ['#/events', 'cal', 'المناسبات'], ['#/prophets', 'star', 'قصص الأنبياء'], ['#/duha', 'sun', 'صلاة الضحى'], ['#/stats', 'chart', 'الإحصاءات'], ['#/summary', 'chart', 'ملخص العبادة'], ['#/umrah', 'pin', 'العمرة'], ['#/hajj', 'pin', 'الحج'], ['#/hadith', 'book', 'الحديث'], ['#/hlib/riyad', 'book', 'رياض الصالحين'], ['#/backup', 'save', 'نسخ احتياطي'], ['#/help', 'help', 'شرح البرنامج'], ['#/privacy', 'info', 'الخصوصية'], ['#/credits', 'info', 'المصادر']];
      if (LV.makkah) REST.push([LV.makkah, 'live', 'بث الحرم المكي']); if (LV.madina) REST.push([LV.madina, 'live', 'بث المسجد النبوي']);
      out += '<div class="h2card h2more' + (MORE_OPEN ? ' open' : '') + '" id="h2more"><div class="h2mh"><b>المزيد</b><small>كل أدوات البرنامج في مكان واحد</small></div>' +
        '<div class="p2grid h2tools">' + MAIN.map(tl).join('') + '</div><div class="p2grid h2tools h2rest" id="h2rest"' + (MORE_OPEN ? '' : ' hidden') + '>' + REST.map(tl).join('') + '</div>' +
        '<button type="button" class="h2mx" id="h2mx" aria-expanded="' + MORE_OPEN + '" aria-controls="h2rest"><span>' + (MORE_OPEN ? 'إخفاء' : 'عرض الباقي · ' + ar(REST.length)) + '</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></div>';
    } catch (e) {}
    X.mount(out, { tab: 'home' });

    var $ = function (id) { return document.getElementById(id); }, sig = '', cv = $('h2fx');
    var still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) || g.skyMotion === false || !!g.reduceMotion;
    if (window.Sky && cv) Sky.attach(cv);
    function wxNow() { var w = window.NetSvc && NetSvc.weather(); return w || null; }
    function drawSky(n) {
      if (!window.Sky || !$('h2fx') || scrubH != null) return;
      var tt = X.locTimes(n);
      Sky.set(hoursIn(tt.sunrise, tz), hoursIn(tt.maghrib, tz));
      var w = wxNow();
      try { Sky.draw(hoursIn(n, tz), still ? 0 : (+n / 1000) % 100000, X.hijriNow().d, w ? w.wx : 'clear'); } catch (e) {}
    }
    var scrubH = null, lastMode = ''; var hdSlot = null;
    function adhFx() { var h = $('h2hero'), t2 = $('h2times'); if (!h || document.documentElement.classList.contains('lite')) return; h.classList.remove('adh'); if (t2) t2.classList.remove('adh'); void h.offsetWidth; h.classList.add('adh'); if (t2) t2.classList.add('adh'); setTimeout(function () { h.classList.remove('adh'); if (t2) t2.classList.remove('adh'); }, 4200); }
    function tick() {
      if (!$('h2rp')) return;
      var n = new Date(), tt = X.locTimes(n), ps = prayerState(X, n, tt), a = X.adhState('morning', n, tt), b = X.adhState('evening', n, tt), hm = X.hijriNow().m;
      var s2 = a.ph + b.ph + X.hadithKey(n, tt) + P.fmtTime(tt.fajr, tz) + P.currentPrayer(n, g.loc, g.method, g.madhab) + X.hijriNow().d;
      if (sig && s2 !== sig) { X.route(); return; }
      sig = s2;
      var hda = $('h2hda'); if (hda && window.HadithPage) { var hs = HadithPage.slot(n); if (hdSlot == null) hdSlot = hs; else if (hs !== hdSlot) { hdSlot = hs; (function (hd) { hda.classList.add('sw'); setTimeout(function () { if (!$('h2hda')) return; hda.setAttribute('href', '#/hadith/' + hd.i); $('h2hdp').textContent = hd.t; $('h2hds').textContent = hd.s; hda.classList.remove('sw'); var sb0 = $('h2shb'); if (sb0) { sb0.setAttribute('data-i', hd.i); sb0.hidden = !(window.Sharh && Sharh.has(hd.i)); } }, 260); })(HadithPage.at(n)); } }
      var nm = strip(P.nameOf(ps.nx.id, ps.nx.at, tz)), lb = $('h2lb'), nn = $('h2nn'), ne = $('h2ne'), rp = $('h2rp'), rl = $('h2rl'), sb = $('h2stop');
      if (ps.mode === 'adhan' && lastMode !== 'adhan' && (lastMode || ps.since < 60000)) adhFx();
      lastMode = ps.mode;
      if (ps.mode === 'adhan') {
        lb.textContent = 'حان الآن وقت صلاة'; nn.textContent = strip(P.nameOf(ps.last, new Date(ps.lastAt), tz)); ne.textContent = '';
        rp.setAttribute('stroke-dasharray', C.toFixed(1) + ' ' + C.toFixed(1)); rl.textContent = P.fmtTime(new Date(ps.lastAt), tz);
        /* v117: الزر كان يُعاد إظهاره كل ثانية ما دام وقت الأذان، حتى بعد الضغط. الآن يظهر فقط والأذان يُسمع فعلًا، ولا يعود بعد إيقافه لهذه الصلاة */
        var AB = window.AndroidBridge, live = false; try { live = !!(AB && AB.adhanPlaying && AB.adhanPlaying()); } catch (eL) {}
        sb.hidden = !live || window.__adhStopAt === ps.lastAt; sb.setAttribute('data-at', ps.lastAt);
      } else if (ps.mode === 'after') {
        var mn = Math.floor(ps.since / 60000);
        lb.textContent = 'مضى على أذان'; nn.textContent = strip(P.nameOf(ps.last, new Date(ps.lastAt), tz));
        ne.innerHTML = '<u>' + esc(nm) + ' ' + P.fmtTime(ps.nx.at, tz) + '</u>' + leftTxt(ps.nx.at - n, ar);
        rp.setAttribute('stroke-dasharray', (C * (1 - ps.since / AFTER_MS)).toFixed(1) + ' ' + C.toFixed(1)); rl.innerHTML = ar(mn) + '<small>دقيقة</small>'; sb.hidden = true;
      } else {
        var left = ps.nx.at - n, span = Math.max(1, ps.nx.at - ps.prevAt), lab = ps.nx.id === 'sunrise' ? 'الشروق القادم' : 'الصلاة القادمة';
        if (hm === 9 && ps.nx.id === 'maghrib') lab = 'الإفطار · صلاة المغرب'; else if (hm === 9 && ps.nx.id === 'fajr') lab = 'السحور · بقي على الفجر';
        lb.textContent = lab; nn.textContent = nm; ne.innerHTML = '<u>' + P.fmtTime(ps.nx.at, tz) + '</u>';
        rp.setAttribute('stroke-dasharray', (C * Math.max(0, Math.min(1, 1 - left / span))).toFixed(1) + ' ' + C.toFixed(1)); rl.textContent = durTxt(left, ar); sb.hidden = true;
      }
      var mrp = $('h2mrp'); if (mrp) mrp.setAttribute('stroke-dasharray', rp.getAttribute('stroke-dasharray') || '');
      var mn = $('h2mn'), mt = $('h2mt'); if (mn && mt) { if (ps.mode === 'next') { mn.textContent = nm; mt.textContent = P.fmtTime(ps.nx.at, tz) + ' · بعد ' + durTxt(ps.nx.at - n, ar); } else { mn.textContent = strip(P.nameOf(ps.last, new Date(ps.lastAt), tz)); mt.textContent = ps.mode === 'adhan' ? 'حان الآن' : 'مضى ' + ar(Math.floor(ps.since / 60000)) + ' د'; } }
      var kids = $('h2times').children, nxDay = +ps.nx.at > +tt.isha, k, el, at;
      if (nxDay && ps.nx.id === 'fajr') { var fj = $('h2times').querySelector('[data-k="fajr"] span'), fv = clock(P.fmtTime(ps.nx.at, tz)); if (fj && fj.innerHTML !== fv) fj.innerHTML = fv; }
      if (scrubH == null) for (k = 0; k < kids.length; k++) { el = kids[k]; at = +tt[el.getAttribute('data-k')]; el.className = 'h2t' + (!nxDay && el.getAttribute('data-k') === ps.nx.id ? ' cur' : (at === ps.prevAt && at <= +n ? ' now' : (at < +n && !nxDay ? ' past' : ''))) + (nxDay && el.getAttribute('data-k') === 'fajr' ? ' cur' : ''); }
      var hot = (ps.since >= 0 && ps.since < 30 * 60000) ? 'h2qp' : (a.ph === 'active' ? 'h2qm' : (b.ph === 'active' ? 'h2qe' : ''));
      ['h2qm', 'h2qe', 'h2qp'].forEach(function (id) { var e2 = $(id); if (e2) e2.className = 'h2card h2q' + (id === hot ? ' hot' : ''); });
      var w = wxNow(), tm = $('h2tmp'); if (tm) tm.textContent = w && w.temp != null ? ar(Math.round(w.temp)) + '°' : '';
      var cn = window.NetSvc && NetSvc.place(), ce = $('h2city'); if (ce && cn) ce.textContent = cn;
    }
    var shb = $('h2shb'); if (shb) shb.onclick = function (e) { e.preventDefault(); e.stopPropagation(); if (window.Sharh) Sharh.open(+shb.getAttribute('data-i')); };
    var hg = $('h2hdg'); if (hg) hg.onclick = function () {
      var cur = Math.round((window.HadithPage ? HadithPage.slotMs() : 1800000) / 1000), el = openSheet('<div class="dtitle" style="font-size:16px">تبديل الحديث في الرئيسية</div><p class="p2note" style="margin:0 0 10px">يتبدّل الحديث تلقائيًا بعد المدة التي تختارها. أقل مدة 10 ثوانٍ.</p>' +
        '<div class="chips hdq">' + [[30, '30 ثانية'], [60, 'دقيقة'], [300, '5 دقائق'], [1800, 'نصف ساعة'], [3600, 'ساعة']].map(function (q) { return '<button type="button" class="chip' + (cur === q[0] ? ' on' : '') + '" data-hq="' + q[0] + '">' + q[1] + '</button>'; }).join('') + '</div>' +
        '<div class="hdin"><label>دقائق<input id="hdm" type="number" inputmode="numeric" min="0" max="1440" value="' + Math.floor(cur / 60) + '"></label><label>ثوانٍ<input id="hds" type="number" inputmode="numeric" min="0" max="59" value="' + (cur % 60) + '"></label></div>' +
        '<button type="button" class="btn" id="hdok" style="width:100%">اعتماد</button>' +
        (window.Sharh && Sharh.count() ? '<div class="hdso"><div><b>أحاديث لها شرح فقط</b><span>يعرض في الرئيسية الأحاديث التي لها شرح موثّق (' + Sharh.count() + ' حديثًا). أطفئه لعرض كل الأحاديث.</span></div><button class="sw' + (Sharh.only() ? ' on' : '') + '" role="switch" id="hdso" aria-checked="' + Sharh.only() + '" aria-label="أحاديث لها شرح فقط"></button></div>' : ''));
      var so = el.querySelector('#hdso'); if (so) so.onclick = function () { g.hadithSharhOnly = !Sharh.only(); window.AzkarApp.save(); hdSlot = null; el.remove(); window.AzkarApp.toast(g.hadithSharhOnly ? 'الرئيسية تعرض الأحاديث المشروحة فقط' : 'الرئيسية تعرض كل الأحاديث'); if (window.AzkarApp.rerender) window.AzkarApp.rerender(); };
      function setV(sec) { sec = Math.max(10, Math.min(86400, Math.round(sec) || 0)); g.hadithEvery = sec; window.AzkarApp.save(); hdSlot = null; el.remove(); window.AzkarApp.toast('يتبدّل الحديث كل ' + (sec >= 60 ? ar(Math.floor(sec / 60)) + ' د' + (sec % 60 ? ' و' + ar(sec % 60) + ' ث' : '') : ar(sec) + ' ث')); tick(); }
      [].forEach.call(el.querySelectorAll('[data-hq]'), function (b) { b.onclick = function () { setV(+b.getAttribute('data-hq')); }; });
      el.querySelector('#hdok').onclick = function () { setV((+el.querySelector('#hdm').value || 0) * 60 + (+el.querySelector('#hds').value || 0)); };
    };
    var dt0 = $('h2date'); if (dt0) dt0.onclick = function (e) { if (e && e.target && e.target.closest && e.target.closest('a')) return; hijriSheet(X, 0); };
    var tm0 = $('h2tmp'); if (tm0) tm0.onclick = function (e) { if (!wxNow()) return; e.preventDefault(); e.stopPropagation(); wxSheet(X, function () { tick(); drawSky(new Date()); }); };
    if (!window.Extras && !view.w8) { view.w8 = 1; window.addEventListener('load', function () { if ($('h2more')) X.route(); }); }
    /* v89: الرأس بطبقات + بهتان عند الحافة العليا: كل ما يقترب من أعلى الصفحة (الصلاة القادمة، البطاقات، الأزرار) يبهت جزئيًا حتى يلامسها */
    (function () {
      var v = document.getElementById('view'), app = document.getElementById('app'), hero = $('h2hero'), im = $('h2img'), fx = $('h2fx'), tp = hero && hero.querySelector('.h2top'), hb = hero && hero.querySelector('.h2hb'), raf = 0;
      if (!v || !hero) return;
      var oldm = document.getElementById('h2mini'); if (oldm) oldm.remove();
      var tok = (view.tok = (view.tok || 0) + 1);
      function clear() { v.removeEventListener('scroll', onS); window.removeEventListener('hashchange', gone); if (view.tok === tok) v.style.webkitMaskImage = v.style.maskImage = ''; }
      function gone() { if (!document.body.contains(hero) || !/^#\/(home)?$/.test(location.hash || '#/')) clear(); }
      function apply() {
        raf = 0; if (!document.body.contains(hero) || view.tok !== tok) { clear(); return; }
        var y = v.scrollTop, hh = hero.offsetHeight || 1, p = Math.max(0, Math.min(1, y / hh)), s = Math.max(0, Math.min(1, y / 150));
        if (!still) { var t3 = 'translate3d(0,' + (y * 0.42).toFixed(1) + 'px,0) scale(' + (1 + p * 0.08).toFixed(3) + ')'; if (im) im.style.transform = t3; if (fx) fx.style.transform = 'translate3d(0,' + (y * 0.30).toFixed(1) + 'px,0)'; }
        var mk = s > 0.02 ? 'linear-gradient(to bottom,rgba(0,0,0,' + (1 - 0.95 * s).toFixed(2) + ') 0,rgba(0,0,0,' + (1 - 0.72 * s).toFixed(2) + ') ' + Math.round(44 + 16 * s) + 'px,#000 ' + Math.round(90 + 80 * s) + 'px)' : '';
        v.style.webkitMaskImage = mk; v.style.maskImage = mk;
      }
      function onS() { if (!raf) raf = requestAnimationFrame(apply); }
      v.addEventListener('scroll', onS, { passive: true }); window.addEventListener('hashchange', gone); apply();
    })();
    var mx0 = $('h2mx'); if (mx0) mx0.onclick = function () { MORE_OPEN = !MORE_OPEN; var bx = $('h2more'), rs = $('h2rest'); rs.hidden = !MORE_OPEN; bx.classList.toggle('open', MORE_OPEN); mx0.setAttribute('aria-expanded', MORE_OPEN); mx0.querySelector('span').textContent = MORE_OPEN ? 'إخفاء' : 'عرض الباقي · ' + ar(rs.children.length); if (MORE_OPEN) setTimeout(function () { try { rs.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }, 60); };
    var sb0 = $('h2stop'); if (sb0) sb0.onclick = function (e) { e.preventDefault(); window.__adhStopAt = +sb0.getAttribute('data-at') || -1; X.bridge('stopAdhan'); X.bridge('stopAdhanPreview'); sb0.hidden = true; };
    /* صف المواقيت الحي: السحب الأفقي يحرّك السماء إلى ذلك الوقت، ورفع الإصبع يعيدها للحظة الحالية. النقرة العادية كما هي. */
    (function () {
      var row = $('h2times'); if (!row || !window.Sky || !window.PointerEvent) return;
      var x0 = 0, y0 = 0, down = false, moved = false, chip = null, back = 0, pid = null;
      function pts() { var tt = X.locTimes(new Date()), a = []; [].forEach.call(row.children, function (e) { var r = e.getBoundingClientRect(), k = e.getAttribute('data-k'); if (tt[k]) a.push({ x: r.left + r.width / 2, h: hoursIn(tt[k], tz), e: e, at: tt[k] }); }); a.sort(function (p, q) { return p.x - q.x; }); return a; }
      function at(x, a) { var i; if (x <= a[0].x) return a[0].h; if (x >= a[a.length - 1].x) return a[a.length - 1].h; for (i = 0; i < a.length - 1; i++) if (x >= a[i].x && x <= a[i + 1].x) return a[i].h + (a[i + 1].h - a[i].h) * (x - a[i].x) / (a[i + 1].x - a[i].x); return a[0].h; }
      function paint(h) { try { Sky.draw(h, still ? 0 : (Date.now() / 1000) % 100000, X.hijriNow().d, (wxNow() || {}).wx || 'clear'); } catch (e) {} }
      function fmtH(h) { var m = Math.round(((h % 24) + 24) % 24 * 60), hh = Math.floor(m / 60) % 24, mm = m % 60; return ((hh + 11) % 12 + 1) + ':' + (mm < 10 ? '0' : '') + mm + ' ' + (hh < 12 ? 'ص' : 'م'); }
      function move(x) {
        var a = pts(); if (!a.length) return; var h = at(x, a), near = a[0], i; for (i = 1; i < a.length; i++) if (Math.abs(a[i].x - x) < Math.abs(near.x - x)) near = a[i];
        scrubH = h; paint(h);
        for (i = 0; i < a.length; i++) a[i].e.className = 'h2t' + (a[i] === near ? ' cur' : '');
        if (!chip) { chip = document.createElement('div'); chip.className = 'h2scr'; document.body.appendChild(chip); }
        var rr = row.getBoundingClientRect(); chip.textContent = fmtH(h); chip.style.left = Math.max(rr.left + 34, Math.min(rr.right - 34, x)) + 'px'; chip.style.top = (rr.top - 10) + 'px';
      }
      function end() {
        clearTimeout(lp); if (!down) return; down = false; try { if (pid != null) row.releasePointerCapture(pid); } catch (e) {} pid = null;
        if (!moved) { scrubH = null; return; }
        if (chip) { chip.remove(); chip = null; }
        var from = scrubH, to = hoursIn(new Date(), tz), t0 = Date.now(), D = 650; cancelAnimationFrame(back);
        (function step() { var u = Math.min(1, (Date.now() - t0) / D), e = u * u * (3 - 2 * u); if (!$('h2fx')) { scrubH = null; return; } paint(from + (to - from) * e); if (u < 1) back = requestAnimationFrame(step); else { scrubH = null; tick(); drawSky(new Date()); } })();
      }
      row.setAttribute('draggable', 'false'); row.addEventListener('dragstart', function (e) { e.preventDefault(); });
      var lp = 0;
      function start() { if (!down || moved) return; moved = true; try { row.setPointerCapture(pid); } catch (e2) {} if (X.buzz) X.buzz(12); move(x0); }
      row.addEventListener('pointerdown', function (e) { if (e.button) return; down = true; moved = false; x0 = e.clientX; y0 = e.clientY; pid = e.pointerId; cancelAnimationFrame(back); clearTimeout(lp); lp = setTimeout(start, 380); });
      row.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      row.addEventListener('touchmove', function (e) { if (moved && e.cancelable) e.preventDefault(); }, { passive: false });
      row.addEventListener('pointermove', function (e) {
        if (!down) return; var dx = e.clientX - x0, dy = e.clientY - y0;
        if (!moved) { if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { clearTimeout(lp); return; } if (Math.abs(dx) < 10) return; clearTimeout(lp); moved = true; try { row.setPointerCapture(pid); } catch (e2) {} }
        x0 = e.clientX;
        e.preventDefault(); move(e.clientX);
      });
      row.addEventListener('pointerup', end); row.addEventListener('pointercancel', end);
      row.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
      X.onCleanup && X.onCleanup(function () { if (chip) chip.remove(); cancelAnimationFrame(back); });
    })();
    tick(); drawSky(new Date());
    X.timers.push(setInterval(tick, 1000));
    X.timers.push(setInterval(function () { if (document.hidden) return; drawSky(new Date()); }, still ? 60000 : 200));
    if (window.NetSvc) NetSvc.refresh(g, function () { tick(); drawSky(new Date()); });
    /* v103: نعيد السؤال كل 30 ثانية (الدالة ترجع فورًا إن كانت البيانات حديثة) فيتحدّث الجو كل 15 دقيقة والشاشة مفتوحة */
    if (window.NetSvc) { X.timers.push(setInterval(function () { if (document.hidden) return; NetSvc.refresh(X.G(), function () { tick(); drawSky(new Date()); }); }, 30000));
      var onWx = function () { if (!$('h2hero')) { window.removeEventListener('azkar-wx', onWx); return; } tick(); drawSky(new Date()); }; window.addEventListener('azkar-wx', onWx); }
  }
  /* ---------- ورقة التقويم الهجري ---------- */
  function openSheet(html) {
    var o = document.querySelector('.sheet'); if (o) o.remove();
    var el = document.createElement('div'); el.className = 'sheet h2sheet'; el.innerHTML = '<div class="in" role="dialog" aria-modal="true">' + html + '</div>';
    el.addEventListener('click', function (e) { if (e.target === el) el.remove(); });
    document.getElementById('app').appendChild(el); return el;
  }
  function monthDays(X, off) {
    /* أيام الشهر الهجري الذي يبعد off شهرًا عن الشهر الحالي، كل يوم مع تاريخه الميلادي */
    var g = X.G(), H = X.H, tz = g.loc.tz, now = new Date(), h0 = H.toHijri(now, g.hijriAdj, tz), ty = h0.y, tm = h0.m + off;
    while (tm > 12) { tm -= 12; ty++; } while (tm < 1) { tm += 12; ty--; }
    var c = H.civilYMD(now, tz), base = Date.UTC(c.y, c.m - 1, c.d, 12), start = Math.round(off * 29.53) - h0.d - 3, out = [], i, d, h;
    for (i = start; i < start + 40; i++) {
      d = new Date(base + i * 864e5); h = H.toHijri(d, g.hijriAdj, 'UTC');
      if (h.y === ty && h.m === tm) out.push({ h: h, g: d, today: i === 0 });
    }
    return { y: ty, m: tm, days: out };
  }
  function hijriSheet(X, off) {
    var H = X.H, ar = X.ar, esc = X.esc, M = monthDays(X, off), WD = ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'];
    if (!M.days.length) return;
    var gf = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    var g1 = gf.format(M.days[0].g), g2 = gf.format(M.days[M.days.length - 1].g), cells = '', i, occ = [], seen = {};
    for (i = 0; i < M.days[0].g.getUTCDay(); i++) cells += '<i></i>';
    M.days.forEach(function (x) {
      var o = H.occasion(x.h), wh = x.h.d >= 13 && x.h.d <= 15 && x.h.m !== 9 && !(x.h.m === 12 && x.h.d === 13), mark = o && o.id !== 'ramadan' && o.id !== 'tenNights';
      if (mark && !seen[o.text]) { seen[o.text] = 1; occ.push([x.h.d, strip(o.text)]); }
      cells += '<div class="' + (x.today ? 'td' : '') + (x.g.getUTCDay() === 5 ? ' fr' : '') + (mark || wh ? ' oc' : '') + '"><b>' + ar(x.h.d) + '</b><span>' + ar(x.g.getUTCDate()) + '</span></div>';
    });
    var el = openSheet('<div class="h2cal-h"><button type="button" class="ibtn" id="h2cp" aria-label="الشهر السابق">‹</button><div><b>' + esc(strip(H.monthName(M.m))) + ' ' + ar(M.y) + ' هـ</b><span>' + esc(g1 === g2 ? g1 : g1.replace(/\s*\d{4}.*$/, '') + ' – ' + g2) + '</span></div><button type="button" class="ibtn" id="h2cn" aria-label="الشهر التالي">›</button></div>' +
      '<div class="h2cal h2cal-w">' + WD.map(function (w) { return '<em>' + w + '</em>'; }).join('') + '</div><div class="h2cal">' + cells + '</div>' +
      (occ.length ? '<div class="h2cal-o">' + occ.map(function (o) { return '<div><b>' + ar(o[0]) + '</b>' + esc(o[1]) + '</div>'; }).join('') + '</div>' : '') +
      '<div class="h2cal-n">الرقم الكبير هجري والصغير ميلادي · النقطة: يوم مناسبة أو من الأيام البيض · قد يختلف التاريخ يومًا بحسب رؤية الهلال، وتعديله من الإعدادات.</div>' +
      '<div style="display:flex;gap:8px">' + (off ? '<button type="button" class="btn ghost" id="h2ct" style="flex:1">اليوم</button>' : '') + '<button type="button" class="btn ghost" data-act="closesheet" style="flex:1">إغلاق</button></div>');
    el.querySelector('#h2cp').onclick = function () { if (off > -24) hijriSheet(X, off - 1); };
    el.querySelector('#h2cn').onclick = function () { if (off < 24) hijriSheet(X, off + 1); };
    var ct = el.querySelector('#h2ct'); if (ct) ct.onclick = function () { hijriSheet(X, 0); };
  }
  /* ---------- ورقة الطقس ---------- */
  function wxSheet(X, onChange) {
    var w = window.NetSvc && NetSvc.weather(); if (!w) return;
    var ar = X.ar, esc = X.esc, g = X.G(), tz = g.loc.tz, r = Math.round;
    var df = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { weekday: 'long', timeZone: 'UTC' });
    var days = (w.days || []).map(function (d, i) { var dd = new Date(d.date + 'T12:00:00Z'); return '<div><b>' + (i === 0 ? 'اليوم' : esc(df.format(dd))) + '</b><span>' + esc(NetSvc.label(d.code)) + '</span><em>' + ar(r(d.hi)) + '° <i>' + ar(r(d.lo)) + '°</i></em></div>'; }).join('');
    var facts = [];
    if (w.feels != null) facts.push(['المحسوسة', ar(r(w.feels)) + '°']);
    if (w.hum != null) facts.push(['الرطوبة', ar(r(w.hum)) + '%']);
    if (w.wind != null) facts.push(['الرياح', ar(r(w.wind)) + ' كم/س']);
    var place = (window.NetSvc && NetSvc.place()) || strip(g.loc.name || '');
    var el = openSheet('<div class="h2wx-h"><strong>' + ar(r(w.temp)) + '°</strong><div><b>' + esc(w.label || NetSvc.label(w.code)) + '</b><span>' + esc(place) + '</span></div></div>' +
      (facts.length ? '<div class="h2wx-f">' + facts.map(function (f) { return '<div><span>' + f[0] + '</span><b>' + f[1] + '</b></div>'; }).join('') + '</div>' : '') +
      (days ? '<div class="h2wx-d">' + days + '</div>' : '') +
      '<div class="h2cal-n" id="h2wxn">' + (w.est ? (w.old ? 'آخر قراءة ' + esc(X.P.fmtTime(new Date(w.at), tz)) + ' · لم يتيسّر التحديث بعدها' : 'تقدير من توقعات هذه الساعة · آخر اتصال ' + esc(X.P.fmtTime(new Date(w.at), tz))) : 'آخر تحديث ' + esc(X.P.fmtTime(new Date(w.at), tz)) + ' · يتحدّث كل 15 دقيقة') + (w.isDust ? ' · الغبار تقدير من نموذج جودة الهواء (دقته نحو 45 كم)' : '') + ' · بيانات الطقس من Open-Meteo.com · درجات مئوية</div>' +
      '<div style="display:flex;gap:8px"><button type="button" class="btn ghost" id="h2wr" style="flex:1">تحديث</button><button type="button" class="btn ghost" data-act="closesheet" style="flex:1">إغلاق</button></div>');
    el.querySelector('#h2wr').onclick = function () {
      var b = this; b.disabled = true; b.textContent = 'جارٍ التحديث…'; var t0 = w.at, n = 0;
      NetSvc.refresh(g, function () { if (onChange) onChange(); }, true);
      var iv = setInterval(function () { var w2 = NetSvc.weather(); n++; if (!document.body.contains(b)) { clearInterval(iv); return; } if (w2 && w2.at !== t0) { clearInterval(iv); wxSheet(X, onChange); } else if (n > 24) { clearInterval(iv); b.disabled = false; b.textContent = 'تعذّر التحديث · حاول لاحقًا'; } }, 500);
    };
  }
  window.Home2 = { hijriSheet: hijriSheet, wxSheet: wxSheet, monthDays: monthDays, view: view, prayerState: prayerState, hoursIn: hoursIn };
})();
