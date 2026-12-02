/* صفحات v81 بالتصميم المعتمد (pages 01، 09، 10، 15): رأس السماء المشترك، المواقيت، المزيد، الثيم، ورأس قيام الليل. */
(function () {
  'use strict';
  function strip(s) { return String(s || '').replace(/[ً-ْٰ]/g, ''); }
  function AP() { return window.AzkarApp; }
  /* طور اليوم لرأس الصفحة: ليل / فجر / نهار / غروب */
  function phase() {
    try { var g = AP().G(), P = window.Prayer, n = new Date(), t = P.timesFor(n, g.loc, g.method, g.madhab), m = 60000;
      if (n < +t.fajr - 20 * m || n > +t.isha) return 'night'; if (n < +t.sunrise + 25 * m) return 'dawn'; if (n > +t.maghrib - 50 * m) return 'dusk'; return 'day'; } catch (e) { return 'night'; }
  }
  /* v94: مفتاح «المواقيت | القبلة» — القبلة صارت داخل تبويب المواقيت */
  function seg(on) { return '<div class="p2seg" role="tablist"><a role="tab" href="#/times" class="' + (on === 'times' ? 'on' : '') + '">المواقيت</a><a role="tab" href="#/qibla" class="' + (on === 'qibla' ? 'on' : '') + '">القبلة</a></div>'; }
  function head(title, sub, btn, extra) {
    var ph = phase();
    return '<div class="p2h ph-' + ph + '"><i class="p2orb" aria-hidden="true"></i><div class="p2ht"><div><h1>' + title + '</h1>' + (sub ? '<span>' + sub + '</span>' : '') + '</div>' + (btn || '') + '</div>' + (extra || '') + '</div>';
  }
  function backBtn(href) { return '<a class="ibtn" href="' + href + '" aria-label="رجوع">' + AP().svg('back') + '</a>'; }
  var IC = {
    ok: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>'
  };
  function dur(ms, ar) { var m = Math.max(0, Math.round(ms / 60000)); return ar(Math.floor(m / 60)) + ':' + ('0' + (m % 60)).slice(-2); }

  /* ---------------- المواقيت ---------------- */
  var OFF = 0;
  function times(X) {
    var A = AP(), g = A.G(), P = window.Prayer, H = window.Hijri, ar = A.ar, esc = A.esc, tz = g.loc.tz, now = new Date();
    var day = new Date(now.getTime() + OFF * 864e5), t = P.timesFor(day, g.loc, g.method, g.madhab), nx = P.nextEvent(now, g.loc, g.method, g.madhab), h = H.toHijri(day, g.hijriAdj, tz);
    var wd = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { weekday: 'long', timeZone: tz }).format(day);
    var sub = esc(wd) + ' ' + ar(h.d) + ' ' + esc(strip(H.monthName(h.m))) + ' · ' + esc(strip(g.loc.name || ''));
    var extra = OFF === 0 ? '<a class="p2nx" href="#/home"><small>' + (nx.id === 'sunrise' ? 'الشروق القادم' : 'الصلاة القادمة') + '</small><div><strong>' + esc(strip(P.nameOf(nx.id, nx.at, tz))) + '</strong><b id="p2cd">' + dur(nx.at - now, ar) + '</b><em>باقٍ</em></div></a>'
      : '<div class="p2nx"><small>' + (OFF === 1 ? 'مواقيت الغد' : OFF === -1 ? 'مواقيت الأمس' : 'مواقيت اليوم المختار') + '</small><div><strong style="font-size:30px">' + esc(new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { day: 'numeric', month: 'long', timeZone: tz }).format(day)) + '</strong></div></div>';
    var rows = P.PRAYERS.map(function (p) {
      var past = OFF < 0 || (OFF === 0 && +t[p] <= +now), cur = OFF === 0 && p === nx.id;
      return '<div class="p2r' + (cur ? ' cur' : (past ? ' past' : '')) + '"><i>' + (past ? IC.ok : IC.bell) + '</i><div><b>' + esc(strip(P.nameOf(p, t[p], tz))) + '</b>' + (cur ? '<small>' + (p === 'sunrise' ? 'الشروق القادم' : 'الصلاة القادمة') + '</small>' : '') + '</div><span>' + P.fmtTime(t[p], tz).replace(/\s*[صم]$/, '') + '</span></div>';
    }).join('');
    /* منتصف الليل والثلث الأخير لليلة هذا اليوم (من المغرب إلى فجر الغد) */
    var t1 = P.timesFor(new Date(day.getTime() + 864e5), g.loc, g.method, g.madhab), nl = +t1.fajr - +t.maghrib, mid = new Date(+t.maghrib + nl / 2), th = new Date(+t.maghrib + nl * 2 / 3);
    var meth = (P.METHODS.filter(function (m) { return m.id === g.method; })[0] || {}).name || '';
    function chip(o, l) { return '<button type="button" class="chip' + (OFF === o ? ' on' : '') + '" data-p2d="' + o + '">' + l + '</button>'; }
    A.mount(head('المواقيت', sub, '<button class="ibtn" data-act="locsheet" aria-label="تغيير الموقع">' + A.svg('pin') + '</button>', seg('times') + extra) +
      '<div class="card p2list">' + rows + '</div>' +
      '<div class="p2days">' + chip(-1, 'أمس') + chip(0, 'اليوم') + chip(1, 'غدًا') + '<button type="button" class="chip" id="p2month">الشهر</button></div>' +
      '<a class="card p2night" href="#/qiyam"><span>منتصف الليل <b>' + P.fmtTime(mid, tz) + '</b></span><span>الثلث الأخير <b>' + P.fmtTime(th, tz) + '</b></span></a>' +
      '<a class="p2meth" href="#/settings">طريقة الحساب: ' + esc(strip(meth)) + ' · تغيير</a>' +
      '<div class="p2note">تُحسب المواقيت على جوالك بلا إنترنت، وقد تختلف دقائق عن التقويم الرسمي لبلدك.</div>', { tab: 'times' });
    [].forEach.call(document.querySelectorAll('[data-p2d]'), function (b) { b.onclick = function () { OFF = +b.getAttribute('data-p2d'); times(X); }; });
    var mb = document.getElementById('p2month'); if (mb) mb.onclick = function () { monthSheet(); };
    if (OFF === 0) X.timers.push(setInterval(function () { var c = document.getElementById('p2cd'), n2 = new Date(); if (!c) return; if (+n2 >= +nx.at) { times(X); return; } c.textContent = dur(nx.at - n2, ar); }, 1000));
  }
  function monthSheet() {
    var A = AP(), g = A.G(), P = window.Prayer, H = window.Hijri, ar = A.ar, tz = g.loc.tz, now = new Date(), rows = '', i;
    var df = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { day: 'numeric', month: 'numeric', timeZone: tz });
    for (i = 0; i < 30; i++) { var d = new Date(now.getTime() + i * 864e5), t = P.timesFor(d, g.loc, g.method, g.madhab), h = H.toHijri(d, g.hijriAdj, tz);
      rows += '<tr' + (i === 0 ? ' class="td"' : '') + '><th>' + ar(h.d) + '<small>' + df.format(d) + '</small></th>' + ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map(function (p) { return '<td>' + P.fmtTime(t[p], tz).replace(/\s*[صم]$/, '') + '</td>'; }).join('') + '</tr>'; }
    var o = document.querySelector('.sheet'); if (o) o.remove();
    var el = document.createElement('div'); el.className = 'sheet h2sheet';
    el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:18px">مواقيت ثلاثين يومًا</div><div class="p2mt"><table><thead><tr><th>اليوم</th><th>الفجر</th><th>الشروق</th><th>الظهر</th><th>العصر</th><th>المغرب</th><th>العشاء</th></tr></thead><tbody>' + rows + '</tbody></table></div><button class="btn ghost" data-act="closesheet">إغلاق</button></div>';
    el.addEventListener('click', function (e) { if (e.target === el) el.remove(); });
    document.getElementById('app').appendChild(el);
  }
  window.addEventListener('hashchange', function () { if (!/^#\/times/.test(location.hash)) OFF = 0; });

  /* ---------------- المزيد ---------------- */
  function more() {
    var A = AP(), S = A.S(), g = A.G(), ar = A.ar, P = window.Prayer, info = {};
    try { var n = new Date(), t = P.timesFor(n, g.loc, g.method, g.madhab), t1 = P.timesFor(new Date(+n + 864e5), g.loc, g.method, g.madhab), a = n < t.fajr ? P.timesFor(new Date(+n - 864e5), g.loc, g.method, g.madhab).maghrib : t.maghrib, f = n < t.fajr ? t.fajr : t1.fajr; info.qiyam = 'الثلث ' + P.fmtTime(new Date(+a + (f - a) * 2 / 3), g.loc.tz).replace(/\s*[صم]$/, ''); } catch (e) {}
    try { var d = new Date().getDay(); info.fast = d === 0 || d === 3 ? 'غدًا سنّة' : (d === 1 || d === 4 ? 'اليوم سنّة' : 'سجّل صيامك'); } catch (e) {}
    try { var st = JSON.parse(localStorage.getItem('azkar.mosq.v2') || 'null'), r = st && st.r && st.r[0]; if (r && r.m && r.m.length) { var k = P.distanceKm(g.loc.lat, g.loc.lng, r.m[0][0], r.m[0][1]); info.mosq = k < 1 ? ar(Math.max(10, Math.round(k * 100) * 10)) + ' م' : k.toFixed(1) + ' كم'; } } catch (e) {}
    var G3 = [
      ['العبادة', [['#/qiyam', 'moon', 'قيام الليل', info.qiyam || 'خطة الليلة'], ['#/duha', 'sun', 'صلاة الضحى', 'وقتها وركعاتها'], ['#/alarms', 'bell', 'المنبّهات', 'رنين كمنبّه الهاتف'], ['#/summary', 'chart', 'ملخص العبادة', 'يوم · أسبوع · شهر'], ['#/umrah', 'pin', 'العمرة', 'صفتها وأذكارها'], ['#/hajj', 'pin', 'الحج', 'أنواعه وأيامه'], ['#/fast', 'cal', 'الصيام', info.fast || 'متابعة'], ['#/zakat', 'coin', 'الزكاة', 'حاسبة'], ['#/events', 'cal', 'المناسبات', 'الهجرية'], ['#/tilawa', 'mic', 'سمّع لي', 'تسميع'], ['#/hisn', 'book', 'حصن المسلم', ar((window.HISN || []).length) + ' بابًا']]],
      ['استمع وتعلّم', [['#/radio', 'radio', 'الإذاعة', 'قرآن'], ['#/prophets', 'star', 'قصص الأنبياء', 'للصغار'], ['#/mosques', 'pin', 'أقرب مسجد', info.mosq || 'بلا إنترنت'], ['#/hadith', 'book', 'الحديث', 'من الصحيحين'], ['#/hlib/riyad', 'book', 'رياض الصالحين', 'للإمام النووي'], ['__makkah', 'live', 'بث الحرم المكي', 'مباشر'], ['__madina', 'live', 'بث المسجد النبوي', 'مباشر']]],
      ['أدواتك', [['#/stats', 'chart', 'الإحصاءات', ar(A.streak()) + ' يومًا متتاليًا'], ['#/backup', 'save', 'نسخ احتياطي', 'تصدير واستعادة'], ['#/help', 'help', 'شرح البرنامج', 'أسئلة وحلول'], ['#/privacy', 'info', 'الخصوصية', 'بياناتك'], ['#/credits', 'info', 'المصادر', 'والتراخيص'], ['#/settings', 'info', 'الإعدادات', 'كل الخيارات']]]
    ];
    var LIVE = window.Extras && window.Extras.LIVE || {};
    function svgOr(n) { try { var s = A.svg(n); return s || A.svg('info'); } catch (e) { return A.svg('info'); } }
    var out = head('المزيد', 'كل ما في البرنامج', '', '<label class="p2sf">' + IC.search + '<input id="p2q" type="search" autocomplete="off" placeholder="ابحث في البرنامج" aria-label="بحث"></label>');
    G3.forEach(function (grp) {
      out += '<div class="sectitle p2st">' + grp[0] + '</div><div class="p2grid">' + grp[1].map(function (x) {
        var ext = x[0].indexOf('__') === 0, url = ext ? (LIVE[x[0].slice(2)] || '') : x[0]; if (ext && !url) return '';
        return '<a class="h2card p2t" href="' + url + '"' + (ext ? ' data-x="ext" data-u="' + url + '"' : '') + ' data-k="' + strip(x[2] + ' ' + x[3]) + '"><i>' + svgOr(x[1]) + '</i><b>' + x[2] + '</b><small>' + x[3] + '</small></a>';
      }).join('') + '</div>';
    });
    out += '<div id="p2none" hidden style="text-align:center;color:var(--mu);padding:14px">لا نتائج</div>' + (window.AndroidBridge ? '<button class="btn ghost" data-act="exitapp" style="width:100%;margin-top:6px">إغلاق التطبيق</button>' : '');
    A.mount(out, { tab: 'home' });
    var q = document.getElementById('p2q'); if (q) q.oninput = function () {
      var v = strip(q.value).trim(), any = 0;
      [].forEach.call(document.querySelectorAll('.p2grid'), function (gr) { var n = 0; [].forEach.call(gr.children, function (c) { var hit = !v || c.getAttribute('data-k').indexOf(v) > -1; c.style.display = hit ? '' : 'none'; if (hit) n++; }); gr.style.display = n ? '' : 'none'; gr.previousElementSibling.style.display = n ? '' : 'none'; any += n; });
      document.getElementById('p2none').hidden = any > 0;
    };
  }

  /* ---------------- الثيم ---------------- */
  function themes(X) {
    var A = AP(), g = A.G(), T = window.Themes, H = window.Hijri, act = T.resolve(g, H.season(X.hijriNow()), false), seasonOn = act.reason.indexOf('season') === 0;
    var TIo = window.ThemeImg, TI = function (p) { return TIo ? TIo.url(p) : p; }, custom = !!(TIo && TIo.has()), NEED = TIo ? TIo.NEED : { w: 1080, h: 1920, minW: 720, minH: 1280 };
    var SE = [['ramadan', 'رمضان'], ['eidfitr', 'العيد'], ['hijjah', 'ذو الحجة'], ['muharram', 'محرم'], ['rajab', 'رجب'], ['qidah', 'ذو القعدة']];
    A.mount(head('الثيم', 'المظهر العام للبرنامج', backBtn('#/settings')) +
      '<div class="p2sh"><b>نمط الواجهة</b><span>ثلاثة أشكال لنفس الثيم</span></div><div class="chips p2ui">' + [['new', 'الجديد'], ['lite', 'الخفيف'], ['classic', 'الكلاسيكي']].map(function (u) { return '<button type="button" class="chip' + (A.uiMode() === u[0] ? ' on' : '') + '" data-p2ui="' + u[0] + '">' + u[1] + '</button>'; }).join('') + '</div><div class="p2note">' + (A.uiMode() === 'classic' ? 'الكلاسيكي: شكل التطبيق السابق.' : (A.uiMode() === 'lite' ? 'الخفيف: الشكل الجديد بلا زجاج ولا ظلال ولا حركة.' : 'الجديد: زجاج وعمق وحركة.')) + '</div>' +
      (A.liteOn && A.liteOn() && A.uiMode() === 'new' ? '<div class="p2note" id="p2alite" style="color:var(--ac)">الشكل الآن على «الخفيف»، وفيه لا تظهر الشمس والقمر وحالة الجو المتحركة. اختر «الجديد» للرجوع إلى الزجاجي.</div>' : '') +
      '<div class="p2sh"><b>ثيمك</b><span>اختر واحدًا</span></div>' +
      [['aqsa', 'الثيم الأساسي', 'aqsa'], ['day', 'النهاري (فاتح)', 'day'], ['emerald', 'الزمردي', 'emerald'], ['night', 'الليلي', 'aqsa']].map(function (x) { var mine = (g.theme === x[0]) || (x[0] === 'aqsa' && g.theme !== 'mine' && (!g.theme || g.theme === 'auto' || !T.BY_ID[g.theme] || !T.BY_ID[g.theme].pick)), on = mine && !seasonOn;
        return '<button type="button" class="card p2th' + (on ? ' on' : '') + (x[0] === 'aqsa' ? '' : ' sm') + '" data-p2th="' + x[0] + '"><img alt="" loading="lazy" src="' + (TIo && TIo.raw ? TIo.raw('img/t/' + x[2] + (x[0] === 'aqsa' ? '' : '_th') + '.webp') : TI('img/t/' + x[2] + (x[0] === 'aqsa' ? '' : '_th') + '.webp')) + '"' + (x[0] === 'night' ? ' style="filter:grayscale(1) brightness(.55)"' : '') + '><div><b>' + x[1] + '</b><span>' + (on ? IC.ok + ' مفعّل' : (mine ? 'يعود بعد انتهاء الموسم' : 'اختيار')) + '</span></div></button>'; }).join('') +
      (window.Tint && Tint.baseDerive ? (function () { var on = g.theme === 'mine' && g.base, b = g.base || Tint.BDEF, D = Tint.baseDerive(b.h, b.s), ac = Tint.derive((g.tint && g.tint.on ? g.tint : D.acc).h, (g.tint && g.tint.on ? g.tint : D.acc).s, (g.tint && g.tint.on ? 0 : D.acc.pale));
        return '<button type="button" class="card p2th sm' + (on ? ' on' : '') + '" data-p2th="mine"><span class="p2mine" id="p2mine" style="background:linear-gradient(135deg,' + Tint.hex(D.surf2) + ',' + Tint.hex(D.bg) + ')"><i style="background:' + Tint.hex(ac.g1) + '"></i></span><div><b>ثيمي</b><span>' + (on ? IC.ok + ' مفعّل' : (g.base ? 'اختيار' : 'اختر لونك من الأسفل')) + '</span></div></button>' +
        '<div class="p2sh"><b>لون التطبيق (ثيمي)</b><span id="bnst">' + (on ? 'لونك مفعّل' : 'اختر لونًا واحدًا') + '</span></div>' +
        '<div class="card p2tn p2bn"><p>اختر لونًا أساسيًا واحدًا للخلفية والبطاقات والشريط السفلي في كل الصفحات. والتطبيق يختار له تلقائيًا ما يناسبه: لون النص، ولون التمييز، وتصحيح ألوان الصورة. يصير هذا ثيمك الخاص «ثيمي».</p>' +
        '<div class="tnsw" role="group" aria-label="ألوان جاهزة">' + Tint.BPRESETS.map(function (p, i) { return '<button type="button" data-bnp="' + i + '" aria-label="' + p[0] + '" title="' + p[0] + '" style="background:' + Tint.hex(Tint.hsl(p[1], Math.max(.08, p[2] / 100 * .8), .30)) + '"' + (on && Math.abs(b.h - p[1]) < 1 && Math.abs(b.s - p[2]) < 1 ? ' class="on"' : '') + '></button>'; }).join('') + '</div>' +
        '<label class="tnr"><span>اللون</span><input type="range" id="bnh" class="tnhue" min="0" max="359" step="1" value="' + Math.round(b.h) + '" aria-label="اللون الأساسي"></label>' +
        '<label class="tnr"><span>عمق اللون</span><input type="range" id="bns" min="0" max="100" step="1" value="' + Math.round(b.s) + '" aria-label="عمق اللون"><bdi id="bnsv">' + Math.round(b.s) + '%</bdi></label>' +
        '<div class="p2note" id="bnacc" style="margin:4px 0 0">' + (on ? (g.tint && g.tint.on ? 'لون التمييز: من اختيارك (يمكن تغييره من «لون التمييز» أدناه).' : 'لون التمييز اختير تلقائيًا ليناسب لونك، وتستطيع تغييره من «لون التمييز» أدناه.') : 'عند اختيار لون يتحوّل التطبيق كله إليه فورًا.') + '</div>' +
        '<button type="button" class="btn ghost" id="bnoff" style="width:100%;margin-top:10px"' + (on ? '' : ' hidden') + '>الرجوع إلى الثيم الأساسي الأزرق</button></div>'; })() : '') +
      '<div class="card p2ts"><i>' + A.svg('moon') + '</i><div><b>ثيم المواسم تلقائيًا</b><span>يتبدّل وحده في رمضان والعيدين والأشهر الحرم</span></div><button class="sw" role="switch" aria-checked="' + (g.autoSeason !== false) + '" aria-label="ثيم المواسم تلقائيًا" data-act="autoseason"></button></div>' +
      (seasonOn ? '<div class="p2note" style="color:var(--ac)">ثيم الموسم مفعّل الآن: ' + A.esc(strip(T.BY_ID[act.id].name)) + '</div>' : '') +
      '<div class="p2sh"><b>المواسم</b><span>تتبدّل تلقائيًا · للاطلاع فقط</span></div><div class="p2seas">' + SE.map(function (s) { return '<div class="h2card' + (act.id === s[0] ? ' cur' : '') + '"><img alt="" loading="lazy" src="' + TI('img/t/' + s[0] + '_th.webp') + '"><b>' + s[1] + '</b></div>'; }).join('') + '</div>' +
      '<div class="p2note">كل الثيمات بصورة واحدة هي صورة الثيم الأساسي، وتتلوّن في كل موسم بألوانه.</div>' +
      (window.Tint ? (function () { var t = g.tint || {}, on = !!t.on, h = on ? +t.h : Tint.DEF.h, sv = on ? +t.s : Tint.DEF.s;
        return '<div class="p2sh"><b>لون التمييز</b><span id="tnst">' + (on ? 'لونك مفعّل' : (g.theme === 'mine' && g.base ? 'تلقائي حسب لونك' : 'الألوان الأصلية')) + '</span></div>' +
        '<div class="card p2tn"><p>غيّر لون التمييز في كل البرنامج (الأزرار والعناوين وخطوط الإنجاز) بالدرجة التي تحبها. الصور والخلفيات لا تتغير، والوضوح محفوظ دائمًا.</p>' +
        '<div class="tnpv" id="tnpv" aria-hidden="true"><b>ولذكر الله أكبر</b><span class="tnpv-l"><i class="d"></i><i class="d"></i><i class="c"></i><i></i><i></i></span><em>زر</em></div>' +
        '<div class="tnsw" role="group" aria-label="ألوان جاهزة">' + Tint.PRESETS.map(function (p, i) { return '<button type="button" data-tnp="' + i + '" aria-label="' + p[0] + '" title="' + p[0] + '" style="background:' + Tint.hex(Tint.derive(p[1], p[2]).g1) + '"' + (on && Math.abs(h - p[1]) < 1 && Math.abs(sv - p[2]) < 1 ? ' class="on"' : '') + '></button>'; }).join('') + '</div>' +
        '<label class="tnr"><span>درجة اللون</span><input type="range" id="tnh" class="tnhue" min="0" max="359" step="1" value="' + Math.round(h) + '" aria-label="درجة اللون"></label>' +
        '<label class="tnr"><span>قوة اللون</span><input type="range" id="tns" min="0" max="100" step="1" value="' + Math.round(sv) + '" aria-label="قوة اللون"><bdi id="tnsv">' + Math.round(sv) + '%</bdi></label>' +
        '<button type="button" class="btn ghost" id="tnreset" style="width:100%;margin-top:6px"' + (on ? '' : ' hidden') + '>استعادة الألوان الأصلية</button></div>'; })() : '') +
      (function () { var n = TIo ? TIo.count() : 0, th = TIo ? TIo.thumbs() : [], c = TIo ? TIo.cfg() : null, cur = TIo ? TIo.cur() : 0, ev = c ? Math.max(5, +c.every || 300) : 300;
        return '<div class="p2sh"><b>صورة الثيم</b><span>' + (n > 1 ? n + ' صور من ' + TIo.MAX : n === 1 ? 'صورتك مفعّلة' : 'الصورة الأصلية') + '</span></div>' +
        '<div class="card p2img"><p>ضع صورة من هاتفك مكان صورة الثيم. وبعد وضعها يظهر زر «إضافة صورة أخرى» لتضيف صورة بعد صورة (حتى ' + (TIo ? TIo.MAX : 6) + ')، فتتبدّل وحدها بالمدة والانتقال اللذين تختارهما. تتلوّن تلقائيًا في المواسم وتبقى في جهازك فقط (أقل من 1 ميجابايت لكل صورة غالبًا).</p>' +
        '<div class="p2dim"><b>المقاس المطلوب</b><span>العرض <bdi>' + NEED.w + '</bdi> بكسل · الارتفاع <bdi>' + NEED.h + '</bdi> بكسل</span><span>صورة طولية بنسبة 9:16 · الحد الأدنى: العرض <bdi>' + NEED.minW + '</bdi> والارتفاع <bdi>' + NEED.minH + '</bdi> بكسل</span></div>' +
        (n ? '<div class="tisl" role="list" aria-label="صورك">' + th.map(function (u, i) { return '<div class="tisl-i' + (i === cur ? ' on' : '') + '" role="listitem"><button type="button" class="tisl-s" data-tishow="' + i + '" aria-label="عرض الصورة ' + (i + 1) + ' الآن"><img alt="" data-tslot="' + i + '" src="' + u + '"></button><button type="button" class="tisl-x" data-tirm="' + i + '" aria-label="حذف الصورة ' + (i + 1) + '">×</button>' + (i === cur ? '<em>المعروضة</em>' : '') + '</div>'; }).join('') + '</div>' : '') +
        '<input type="file" accept="image/*" id="p2file" hidden>' +
        (n < (TIo ? TIo.MAX : 6) ? '<button type="button" class="btn" id="p2pick" style="width:100%">' + (n ? 'إضافة صورة أخرى (' + n + ' من ' + TIo.MAX + ')' : 'اختيار صورة من هاتفك') + '</button>' : '<div class="p2note" style="margin:0">وصلت الحد الأعلى (' + TIo.MAX + ' صور). احذف صورة لتضيف غيرها.</div>') +
        (n ? '<button type="button" class="btn ghost" id="p2reset" style="width:100%;margin-top:8px">' + (n > 1 ? 'حذف كل صوري واستعادة الأصلية' : 'استعادة الصورة الأصلية') + '</button>' : '') + '<div class="p2prog" id="p2prog" hidden><u></u></div>' +
        (n > 1 && c ? '<div class="tirot"><div class="tirow"><div><b>تبديل الصور تلقائيًا</b><span>تتبدّل الصورة وحدها بعد المدة المحددة</span></div><button class="sw' + (c.on ? ' on' : '') + '" role="switch" id="tion" aria-checked="' + !!c.on + '" aria-label="تبديل الصور تلقائيًا"></button></div>' +
          '<div class="tiset"' + (c.on ? '' : ' hidden') + '><b class="tilb">المدة بين الصور</b><div class="chips tiq">' + [[30, '30 ثانية'], [60, 'دقيقة'], [300, '5 دقائق'], [900, '15 دقيقة'], [3600, 'ساعة'], [86400, 'يوم']].map(function (q) { return '<button type="button" class="chip' + (ev === q[0] ? ' on' : '') + '" data-tiq="' + q[0] + '">' + q[1] + '</button>'; }).join('') + '</div>' +
          '<div class="hdin"><label>دقائق<input id="tim" type="number" inputmode="numeric" min="0" max="1440" value="' + Math.floor(ev / 60) + '"></label><label>ثوانٍ<input id="tis" type="number" inputmode="numeric" min="0" max="59" value="' + (ev % 60) + '"></label><button type="button" class="btn" id="tiok">اعتماد</button></div>' +
          '<b class="tilb">طريقة الانتقال</b><div class="chips tifx">' + Object.keys(TIo.FX).map(function (k) { return '<button type="button" class="chip' + ((c.fx || 'fade') === k ? ' on' : '') + '" data-tifx="' + k + '">' + TIo.FX[k] + '</button>'; }).join('') + '</div>' +
          '<button type="button" class="btn ghost" id="titry" style="width:100%;margin-top:10px">جرّب الانتقال الآن</button></div></div>' : '') + '</div>' +
        '<div class="p2sh"><b>إعادة الضبط</b><span>العودة إلى شكل التطبيق الأصلي</span></div>' +
        '<div class="card p2rst"><p>يعيد الثيم كما كان أول مرة: الثيم الأساسي بصورته الأصلية وألوانه الأصلية والنمط الجديد، ويحذف صورك التي أضفتها هنا. لا يمسّ أذكارك ولا إعداداتك الأخرى.</p><button type="button" class="btn" id="p2rstall" style="width:100%">إعادة الثيم إلى الوضع الأصلي</button></div>'; })(), { tab: 'settings' });
    [].forEach.call(document.querySelectorAll('[data-p2ui]'), function (b) { b.onclick = function () { A.setUi(b.getAttribute('data-p2ui')); themes(X); }; });
    var fi = document.getElementById('p2file'), pk = document.getElementById('p2pick'), rs = document.getElementById('p2reset'), pr = document.getElementById('p2prog');
    if (pk && TIo) { pk.onclick = function () { fi.value = ''; fi.click(); };
      fi.onchange = function () { var fs = [].slice.call(fi.files || []); if (!fs.length) return; var room = TIo.MAX - TIo.count(), skipped = Math.max(0, fs.length - room); fs = fs.slice(0, room);
        pk.disabled = true; pr.hidden = false; var okN = 0, small = 0, bad = 0;
        (function next(i) {
          if (i >= fs.length) { A.toast(okN ? ((okN > 1 ? 'أُضيفت ' + okN + ' صور' : (TIo.count() > 1 ? 'أُضيفت الصورة' : 'تم وضع صورتك للثيم')) + (small ? ' · ' + small + ' أصغر من المطلوب وقد تظهر أقل وضوحًا' : '') + (bad ? ' · تعذّرت ' + bad : '') + (skipped ? ' · تجاوزت ' + skipped + ' الحد الأعلى' : '')) : 'تعذّر تجهيز الصورة. جرّب صورة أخرى'); themes(X); return; }
          pk.textContent = 'جارٍ تجهيز الصورة ' + (i + 1) + ' من ' + fs.length + '…';
          TIo.add(fs[i], function (p) { pr.firstChild.style.width = Math.round((i + p) / fs.length * 100) + '%'; }).then(function (info) { okN++; if (info && info.small) small++; next(i + 1); }, function () { bad++; next(i + 1); });
        })(0); }; }
    if (rs && TIo) rs.onclick = function () { TIo.reset().then(function () { A.toast('عادت الصورة الأصلية'); themes(X); }); };
    var ra = document.getElementById('p2rstall'); if (ra) ra.onclick = function () {
      A.confirmSheet('إعادة الثيم إلى الوضع الأصلي؟ ستُحذف صورك المضافة وتعود الألوان والنمط كما كانت أول مرة.', 'إعادة الضبط', function () {
        function fin() { g.theme = 'auto'; g.base = null; g.autoSeason = true; g.customThemes = []; g.hiddenThemes = []; g.seasonThemes = { ramadan: true, eidFitr: true, eidAdha: true, hajj: true, sacred: true }; try { indexedDB.deleteDatabase('azkar-themes'); } catch (eD) {} try { localStorage.removeItem('azkar.uimg.data'); } catch (eL) {} g.tint = { on: false, h: 41, s: 70 }; g.timg = { on: true, every: 300, fx: 'fade', at: 0 }; g.ui = 'new'; g.fx = 'full'; g.amb = undefined; A.save(); try { if (window.Tint) Tint.clear(); } catch (e) {} A.setUi('new'); if (A.applyTheme) A.applyTheme(); A.toast('عاد الثيم إلى وضعه الأصلي'); themes(X); try { document.getElementById('view').scrollTop = 0; } catch (e2) {} }
        if (TIo && TIo.count()) TIo.reset().then(fin, fin); else fin();
      });
    };
    if (TIo) {
      [].forEach.call(document.querySelectorAll('[data-tirm]'), function (b) { b.onclick = function () { TIo.remove(+b.getAttribute('data-tirm')).then(function () { A.toast(TIo.count() ? 'حُذفت الصورة' : 'عادت الصورة الأصلية'); themes(X); }); }; });
      [].forEach.call(document.querySelectorAll('[data-tishow]'), function (b) { b.onclick = function () { var c = TIo.cfg(); TIo.show(+b.getAttribute('data-tishow'), 'none'); if (c) { c.at = Date.now(); A.save(); } themes(X); }; });
      var c = TIo.cfg(), on = document.getElementById('tion');
      function setEv(sec) { sec = Math.max(5, Math.min(86400, Math.round(sec) || 0)); c.every = sec; c.at = Date.now(); A.save(); A.toast('تتبدّل الصورة كل ' + (sec >= 3600 && sec % 3600 === 0 ? (sec / 3600 === 24 ? 'يوم' : (sec / 3600) + ' ساعة') : sec >= 60 ? Math.floor(sec / 60) + ' د' + (sec % 60 ? ' و' + (sec % 60) + ' ث' : '') : sec + ' ث')); themes(X); }
      if (on) on.onclick = function () { c.on = !c.on; c.at = Date.now(); A.save(); TIo.restart(); themes(X); };
      [].forEach.call(document.querySelectorAll('[data-tiq]'), function (b) { b.onclick = function () { setEv(+b.getAttribute('data-tiq')); }; });
      var ok = document.getElementById('tiok'); if (ok) ok.onclick = function () { setEv((+document.getElementById('tim').value || 0) * 60 + (+document.getElementById('tis').value || 0)); };
      [].forEach.call(document.querySelectorAll('[data-tifx]'), function (b) { b.onclick = function () { c.fx = b.getAttribute('data-tifx'); A.save(); themes(X); }; });
      var tr = document.getElementById('titry'); if (tr) tr.onclick = function () { c.at = Date.now(); A.save(); var v = document.getElementById('view'); try { v.style.scrollBehavior = 'auto'; v.scrollTop = 0; } catch (e) {} TIo.show((TIo.cur() + 1) % TIo.count(), c.fx || 'fade'); setTimeout(function () { themes(X); }, TIo.DUR + 200); };
    }
    [].forEach.call(document.querySelectorAll('[data-p2th]'), function (b) { b.onclick = function () { if (X.pick) X.pick(b.getAttribute('data-p2th')); }; });
    if (window.Tint && document.getElementById('bnh')) (function () {
      var hI = document.getElementById('bnh'), sI = document.getElementById('bns'), sv = document.getElementById('bnsv'), off = document.getElementById('bnoff'), saveT = null;
      function pv() { sI.style.setProperty('--tnc', Tint.hex(Tint.hsl(+hI.value, .8, .45))); }
      function setb(h, s2, done) {
        hI.value = h; sI.value = s2; sv.textContent = Math.round(s2) + '%'; g.base = { h: +h, s: +s2 }; var was = g.theme; g.theme = 'mine'; pv();
        if (was !== 'mine') { A.save(); if (A.applyTheme) A.applyTheme(); themes(X); return; }      // أول تفعيل: إعادة رسم كاملة
        Tint.apply(null, g.base, !done); if (window.Ambient) Ambient.apply();
        var D = Tint.baseDerive(+h, +s2), pm = document.getElementById('p2mine'); if (pm) pm.style.background = 'linear-gradient(135deg,' + Tint.hex(D.surf2) + ',' + Tint.hex(D.bg) + ')';
        [].forEach.call(document.querySelectorAll('[data-bnp]'), function (b) { var p = Tint.BPRESETS[+b.getAttribute('data-bnp')]; b.classList.toggle('on', Math.abs(h - p[1]) < 1 && Math.abs(s2 - p[2]) < 1); });
        clearTimeout(saveT); saveT = setTimeout(function () { A.save(); }, done ? 0 : 250);
      }
      hI.oninput = function () { setb(+hI.value, +sI.value); }; sI.oninput = function () { setb(+hI.value, +sI.value); };
      hI.onchange = sI.onchange = function () { setb(+hI.value, +sI.value, true); };
      [].forEach.call(document.querySelectorAll('[data-bnp]'), function (b) { b.onclick = function () { var p = Tint.BPRESETS[+b.getAttribute('data-bnp')]; setb(p[1], p[2], true); }; });
      if (off) off.onclick = function () { clearTimeout(saveT); g.theme = 'auto'; A.save(); if (A.applyTheme) A.applyTheme(); A.toast('عاد الثيم الأساسي · لونك محفوظ في «ثيمي»'); themes(X); };
      pv();
    })();
    if (window.Tint && document.getElementById('tnh')) (function () {
      var hI = document.getElementById('tnh'), sI = document.getElementById('tns'), sv = document.getElementById('tnsv'), rs = document.getElementById('tnreset'), stx = document.getElementById('tnst'), saveT = null;
      function pv() { var c = Tint.derive(+hI.value, +sI.value); sI.style.setProperty('--tnc', Tint.hex(Tint.derive(+hI.value, 100).g1)); }
      function setv(h, s2, fromPreset) { hI.value = h; sI.value = s2; sv.textContent = Math.round(s2) + '%'; g.tint = { on: true, h: +h, s: +s2 }; Tint.apply(g.tint); pv(); rs.hidden = false; stx.textContent = 'لونك مفعّل';
        [].forEach.call(document.querySelectorAll('[data-tnp]'), function (b) { var p = Tint.PRESETS[+b.getAttribute('data-tnp')]; b.classList.toggle('on', Math.abs(h - p[1]) < 1 && Math.abs(s2 - p[2]) < 1); });
        clearTimeout(saveT); saveT = setTimeout(function () { A.save(); }, fromPreset ? 0 : 250); }
      hI.oninput = function () { setv(+hI.value, +sI.value); }; sI.oninput = function () { setv(+hI.value, +sI.value); };
      [].forEach.call(document.querySelectorAll('[data-tnp]'), function (b) { b.onclick = function () { var p = Tint.PRESETS[+b.getAttribute('data-tnp')]; setv(p[1], p[2], true); }; });
      rs.onclick = function () { clearTimeout(saveT); g.tint = { on: false, h: Tint.DEF.h, s: Tint.DEF.s }; A.save(); Tint.clear(); if (A.applyTheme) A.applyTheme(); A.toast('عادت الألوان الأصلية'); themes(X); };
      pv();
    })();
  }

  /* ---------------- رأس قيام الليل ---------------- */
  function qiyamTop(L) {
    var A = AP(), g = A.G(), ar = A.ar, P = window.Prayer, tz = L.tz, now = L.now, inThird = now >= L.start && now < L.fajr;
    var wd = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { weekday: 'long', timeZone: tz }).format(L.fajr);
    var span = L.fajr - L.isha, pos = Math.max(0, Math.min(1, (now - L.isha) / span)), on = !!(g.notif && g.notif.qiyam && g.notif.qiyam.on), c = function (d) { return P.fmtTime(d, tz).replace(/\s*[صم]$/, ''); };
    return head('قيام الليل', 'ليلة ' + A.esc(wd), backBtn('#/more'), '<div class="p2nx"><small>' + (inThird ? 'الثلث الأخير الآن · ينتهي بالفجر' : 'الثلث الأخير يبدأ') + '</small><div><strong style="font-family:inherit;font-weight:800">' + c(inThird ? L.fajr : L.start) + '</strong><em>' + (inThird ? 'الفجر بعد ' + dur(L.fajr - now, ar) : (now < L.start ? 'بعد ' + dur(L.start - now, ar) + ' ساعة' : '')) + '</em></div></div>') +
      '<a class="card p2bar" href="#/times"><div><span>المغرب ' + c(L.isha) + '</span><span>منتصف الليل ' + c(L.mid) + '</span><span>الفجر ' + c(L.fajr) + '</span></div><div class="p2trk"><u></u>' + (now >= L.isha && now <= L.fajr ? '<i style="inset-inline-start:' + (pos * 100).toFixed(1) + '%"></i>' : '') + '</div><small>الثلث الأخير</small></a>' +
      '<button type="button" class="btn' + (on ? ' ghost' : '') + '" data-act="nx-qiyam" style="width:100%">' + IC.bell + ' ' + (on ? 'التنبيه مفعّل عند الثلث الأخير ✓' : 'نبّهني عند الثلث الأخير') + '</button>';
  }
  window.Pages2 = { seg: seg, head: head, times: times, more: more, themes: themes, qiyamTop: qiyamTop, phase: phase };
})();
