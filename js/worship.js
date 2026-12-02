/* العبادات v100 — ثلاث صفحات: صلاة الضحى (#/duha)، ملخص العبادة (#/summary)، منبهات العبادة (#/alarms).
   الأحاديث منقولة نصًّا من بيانات صحيح البخاري وصحيح مسلم المدمجة في التطبيق.
   المنبهات إشعارات عبر مجدول التطبيق نفسه (scheduleReminders)؛ v111: منبّه «رنين» يستعمل خدمة الأذان الأصلية بنغمة منبّه الهاتف + شاشة إيقاف/غفوة. */
(function () {
  'use strict';
  function A() { return window.AzkarApp; }
  function P() { return window.Prayer; }
  function esc(s) { return A().esc(s); }
  function head(t, sub, back) { return '<div class="top"><a class="ibtn" href="' + (back || '#/more') + '" aria-label="رجوع">' + A().svg('back') + '</a><h1>' + esc(t) + (sub ? '<span class="sub">' + esc(sub) + '</span>' : '') + '</h1><span style="width:46px"></span></div>'; }
  function tzParts(d, tz) { try { var p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d), o = {}; p.forEach(function (x) { o[x.type] = +x.value; }); return o; } catch (e) { return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate(), hour: d.getHours(), minute: d.getMinutes() }; } }
  /* لحظة «HH:MM» بتوقيت المدينة في يوم معيّن */
  function atLocal(day, hhmm, tz) { var q = tzParts(day, tz), m = /^(\d{1,2}):(\d{2})$/.exec(hhmm || '') || [0, 5, 0], g = Date.UTC(q.year, q.month - 1, q.day, +m[1], +m[2]), r = tzParts(new Date(g), tz), off = Date.UTC(r.year, r.month - 1, r.day, r.hour, r.minute) - g; return new Date(g - off); }
  function times(day) { var g = A().G(); return P().timesFor(day, g.loc, g.method, g.madhab); }
  function fmt(d) { return P().fmtTime(d, A().G().loc.tz); }
  function dk(d) { return A().dayKey(d); }
  function noon(i) { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate() - i, 12); }

  /* ================= صلاة الضحى ================= */
  var DH = [
    ['يُصْبِحُ عَلَى كُلِّ سُلاَمَى مِنْ أَحَدِكُمْ صَدَقَةٌ، فَكُلُّ تَسْبِيحَةٍ صَدَقَةٌ، وَكُلُّ تَحْمِيدَةٍ صَدَقَةٌ، وَكُلُّ تَهْلِيلَةٍ صَدَقَةٌ، وَكُلُّ تَكْبِيرَةٍ صَدَقَةٌ، وَأَمْرٌ بِالْمَعْرُوفِ صَدَقَةٌ، وَنَهْيٌ عَنِ الْمُنْكَرِ صَدَقَةٌ، وَيُجْزِئُ مِنْ ذَلِكَ رَكْعَتَانِ يَرْكَعُهُمَا مِنَ الضُّحَى', 'صحيح مسلم (720) · عن أبي ذر رضي الله عنه'],
    ['أَوْصَانِي خَلِيلِي صلى الله عليه وسلم بِثَلاَثٍ: صِيَامِ ثَلاَثَةِ أَيَّامٍ مِنْ كُلِّ شَهْرٍ، وَرَكْعَتَيِ الضُّحَى، وَأَنْ أُوتِرَ قَبْلَ أَنْ أَنَامَ', 'صحيح البخاري (1981) · عن أبي هريرة رضي الله عنه'],
    ['كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يُصَلِّي الضُّحَى أَرْبَعًا وَيَزِيدُ مَا شَاءَ اللَّهُ', 'صحيح مسلم (719) · عن عائشة رضي الله عنها'],
    ['أَنَّ النَّبِيَّ صلى الله عليه وسلم دَخَلَ بَيْتَهَا يَوْمَ فَتْحِ مَكَّةَ فَاغْتَسَلَ وَصَلَّى ثَمَانِيَ رَكَعَاتٍ، فَلَمْ أَرَ صَلاَةً قَطُّ أَخَفَّ مِنْهَا، غَيْرَ أَنَّهُ يُتِمُّ الرُّكُوعَ وَالسُّجُودَ', 'صحيح البخاري (1176) · عن أم هانئ رضي الله عنها'],
    ['صَلاَةُ الأَوَّابِينَ حِينَ تَرْمَضُ الْفِصَالُ', 'صحيح مسلم (748) · عن زيد بن أرقم رضي الله عنه · أي حين يشتدّ حرّ الشمس قبل الظهر']
  ];
  function duhaWin(day) { var t = times(day); return { a: new Date(t.sunrise.getTime() + 15 * 60000), b: new Date(t.dhuhr.getTime() - 10 * 60000) }; }
  function viewDuha() {
    var S = A().S(), g = A().G(), now = new Date(), w = duhaWin(now), n = g.duhaN || 2, key = dk(now); S.duha = S.duha || {};
    var st = now < w.a ? ['لم يدخل وقتها بعد', 'يبدأ ' + fmt(w.a)] : (now > w.b ? ['انتهى وقتها اليوم', 'غدًا من ' + fmt(duhaWin(new Date(now.getTime() + 864e5)).a)] : ['وقتها الآن', 'ينتهي ' + fmt(w.b)]);
    var best = new Date(w.a.getTime() + (w.b - w.a) * 0.75), mo = 0, str = 0, i;
    for (i = 0; i < 30; i++) if (S.duha[dk(noon(i))]) mo++;
    for (i = S.duha[key] ? 0 : 1; i < 400; i++) { if (S.duha[dk(noon(i))]) str++; else break; }
    A().mount(head('صلاة الضحى', 'صلاة الأوّابين') +
      '<div class="card wsnow' + (st[0] === 'وقتها الآن' ? ' on' : '') + '"><small>' + st[0] + '</small><b>' + fmt(w.a) + ' — ' + fmt(w.b) + '</b><span>' + st[1] + ' · أفضلها آخر وقتها، نحو ' + fmt(best) + '</span></div>' +
      '<div class="p2note">الوقت تقريبي: من ارتفاع الشمس بعد الشروق بنحو ربع ساعة، إلى ما قبل الظهر بنحو عشر دقائق.</div>' +
      '<div class="card"><div class="dtitle" style="font-size:16px">كم ركعة تصلّي؟</div><div class="chips wsn">' + [2, 4, 6, 8].map(function (k) { return '<button type="button" class="chip' + (k === n ? ' on' : '') + '" data-ws="dn" data-n="' + k + '">' + k + '</button>'; }).join('') + '</div>' +
      '<div class="qn">' + (n === 2 ? 'ركعتان: أقلّها، وبهما وصّى النبي صلى الله عليه وسلم أبا هريرة.' : n === 4 ? 'أربع: كان النبي صلى الله عليه وسلم يصلّيها أربعًا ويزيد ما شاء الله.' : n === 8 ? 'ثمانٍ: صلّاها النبي صلى الله عليه وسلم يوم فتح مكة.' : 'ستّ: داخلة في قوله «ويزيد ما شاء الله».') + '</div>' +
      '<button type="button" class="btn' + (S.duha[key] ? ' ghost' : '') + '" data-ws="ddone" style="width:100%">' + (S.duha[key] ? 'صلّيتَها اليوم ✓ (' + S.duha[key] + ' ركعات) · تراجع' : 'صلّيتُ الضحى اليوم') + '</button></div>' +
      '<div class="wsrow"><div class="card"><b>' + str + '</b><span>أيام متتالية</span></div><div class="card"><b>' + mo + '</b><span>في آخر 30 يومًا</span></div></div>' +
      '<a class="card wsl" href="#/alarms">منبّه لصلاة الضحى<small>يذكّرك بعد الشروق</small></a>' +
      '<div class="sectitle">ما ورد فيها</div>' + DH.map(function (h) { return '<div class="card hdcard"><p>' + h[0] + '</p><small>' + h[1] + '</small></div>'; }).join(''), { tab: 'home' });
    wire(function (a, el) {
      if (a === 'dn') { g.duhaN = +el.getAttribute('data-n'); A().save(); viewDuha(); }
      else if (a === 'ddone') { if (S.duha[key]) delete S.duha[key]; else { S.duha[key] = g.duhaN || 2; if (window.Sfx) Sfx.play('done'); } A().save(); viewDuha(); }
    });
  }

  /* ================= ملخص العبادة ================= */
  function collect(from, to) {
    var S = A().S(), r = { days: 0, morning: 0, evening: 0, tasbih: 0, pages: 0, fast: 0, qiyam: 0, duha: 0 }, d = new Date(from.getFullYear(), from.getMonth(), from.getDate(), 12), end = new Date(to.getFullYear(), to.getMonth(), to.getDate(), 12), k, fk;
    for (; d <= end && r.days < 800; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 12)) {
      k = dk(d); r.days++;
      if (A().isDayDone(d, 'morning')) r.morning++; if (A().isDayDone(d, 'evening')) r.evening++;
      r.tasbih += (S.tday && S.tday[k]) || 0; r.pages += (S.mday && S.mday[k] && S.mday[k].length) || 0;
      if (S.qiyam && S.qiyam.done && S.qiyam.done[k]) r.qiyam++; if (S.duha && S.duha[k]) r.duha++;
      fk = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); if (S.fast && (S.fast[fk] || S.fast[k])) r.fast++;
    }
    return r;
  }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function viewSummary(mode) {
    var g = A().G(), now = new Date(), m = mode || g.sumMode || 'day', from, to = now, cf = g.sumFrom, ct = g.sumTo;
    if (m === 'week') from = noon(6); else if (m === 'month') from = noon(29); else if (m === 'custom') { from = cf ? new Date(cf + 'T12:00:00') : noon(6); to = ct ? new Date(ct + 'T12:00:00') : now; if (to > now) to = now; if (from > to) from = to; } else from = now;
    var r = collect(from, to), one = r.days === 1;
    function row(ic, t, v, of, href) { return '<a class="card wsr" href="' + href + '">' + A().svg(ic) + '<b>' + t + '</b><span>' + v + (of ? '<small> ' + of + '</small>' : '') + '</span></a>'; }
    function dv(x) { return one ? (x ? 'تمّ ✓' : 'لم يتمّ') : String(x); }
    function od() { return one ? '' : 'من ' + r.days + ' يومًا'; }
    A().mount(head('ملخص العبادة', one ? 'اليوم' : r.days + ' يومًا') +
      '<div class="chips wsm">' + [['day', 'اليوم'], ['week', 'أسبوع'], ['month', 'شهر'], ['custom', 'مدة أحددها']].map(function (x) { return '<button type="button" class="chip' + (x[0] === m ? ' on' : '') + '" data-ws="sm" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      (m === 'custom' ? '<div class="card wsd"><label>من<input type="date" id="wsf" max="' + iso(now) + '" value="' + iso(from) + '"></label><label>إلى<input type="date" id="wst" max="' + iso(now) + '" value="' + iso(to) + '"></label></div>' : '') +
      row('sun', 'أذكار الصباح', dv(r.morning), od(), '#/list/morning') + row('moon', 'أذكار المساء', dv(r.evening), od(), '#/list/evening') +
      row('beads', 'التسبيح', r.tasbih, 'تسبيحة', '#/tasbih') + row('book', 'المصحف', r.pages, 'صفحة', '#/mushaf') +
      row('sun', 'صلاة الضحى', dv(r.duha), od(), '#/duha') + row('moon', 'قيام الليل', dv(r.qiyam), one ? '' : 'من ' + r.days + ' ليلة', '#/qiyam') + row('cal', 'الصيام', dv(r.fast), od(), '#/fast') +
      '<div class="card"><div class="kv"><div class="l"><b>إظهار ملخص اليوم في الرئيسية</b><span>سطر صغير تحت الحديث</span></div><button class="sw" role="switch" data-ws="sh" aria-checked="' + !!g.sumHome + '" aria-label="إظهار الملخص في الرئيسية"></button></div></div>' +
      '<div class="p2note">الأرقام مما سجّلتَه في التطبيق على هذا الجهاز فقط. المس أي سطر لتفتح صفحته.</div>', { tab: 'home' });
    wire(function (a, el) {
      if (a === 'sm') { g.sumMode = el.getAttribute('data-v'); A().save(); viewSummary(g.sumMode); }
      else if (a === 'sh') { g.sumHome = !g.sumHome; A().save(); el.setAttribute('aria-checked', !!g.sumHome); }
    });
    var f = document.getElementById('wsf'), t2 = document.getElementById('wst');
    if (f) f.onchange = t2.onchange = function () { if (f.value) g.sumFrom = f.value; if (t2.value) g.sumTo = t2.value; A().save(); viewSummary('custom'); };
  }
  function homeLine() {
    var g = A().G(); if (!g.sumHome) return ''; var r = collect(new Date(), new Date()), b = [];
    b.push('الصباح ' + (r.morning ? '✓' : '—')); b.push('المساء ' + (r.evening ? '✓' : '—')); if (r.tasbih) b.push('تسبيح ' + r.tasbih); if (r.pages) b.push('مصحف ' + r.pages + ' ص'); if (r.duha) b.push('الضحى ✓'); if (r.qiyam) b.push('القيام ✓');
    return '<a class="h2card wsh" href="#/summary"><span>عبادتك اليوم</span><b>' + b.join(' · ') + '</b></a>';
  }

  /* ================= منبهات العبادة ================= */
  var KIND = { fixed: 'وقت ثابت', sunrise: 'بعد الشروق', fajr: 'قبل الفجر', third: 'بداية الثلث الأخير من الليل' };
  var PRE = [['صلاة الضحى', 'sunrise', 20, 'duha'], ['قيام الليل', 'third', 0, 'qiyam'], ['الوتر قبل الفجر', 'fajr', 40, 'qiyam'], ['منبّه خاص', 'fixed', 0, 'home']];
  function list() { var g = A().G(); if (!Array.isArray(g.walarms)) g.walarms = []; return g.walarms; }
  function alarmAt(al, day) {
    var g = A().G(), t = times(day);
    if (al.k === 'fixed') return atLocal(day, al.time || '05:00', g.loc.tz);
    if (al.k === 'sunrise') return new Date(t.sunrise.getTime() + (al.min || 0) * 60000);
    if (al.k === 'fajr') return new Date(t.fajr.getTime() - (al.min || 0) * 60000);
    var y = times(new Date(day.getTime() - 864e5)), night = t.fajr.getTime() - y.maghrib.getTime(); return new Date(t.fajr.getTime() - night / 3);   /* ثلث الليل الأخير: من مغرب أمس إلى فجر اليوم */
  }
  function when(al) { var now = new Date(), i, at; for (i = 0; i < 9; i++) { var d = new Date(now.getTime() + i * 864e5); at = alarmAt(al, d); if (at > now && (!al.days || !al.days.length || al.days.indexOf(tzDow(at)) > -1)) return at; } return null; }
  function tzDow(d) { try { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Intl.DateTimeFormat('en-US', { timeZone: A().G().loc.tz, weekday: 'short' }).format(d)); } catch (e) { return d.getDay(); } }
  /* يُستدعى من scheduleReminders: إشعارات 30 يومًا، بحد أقصى 150 */
  function build(now) {
    var out = [], L = list().filter(function (a) { return a.on !== false; }), i;
    for (i = 0; i < 30 && out.length < 150; i++) {
      var day = new Date(now.getTime() + i * 864e5);
      L.forEach(function (al) {
        var at; try { at = alarmAt(al, day); } catch (e) { return; }
        if (!at || at.getTime() < now.getTime() + 15000) return; if (al.days && al.days.length && al.days.indexOf(tzDow(at)) < 0) return;
        var id = 'wa' + al.id + ':' + iso(at);
        /* v111: «رنين» = نفس خدمة الأذان في أندرويد لكن بلا ملف صوت (voice 2 غير موجود في الأصول) فتشغّل نغمة منبّه الهاتف نفسها بقناة المنبّه، مع شاشة فوق القفل (المسار يبدأ بـ adhan) */
        if (al.ring) { out.push(ringItem(id, at.getTime(), al)); return; }
        out.push({ id: id, at: at.getTime(), title: al.name, body: 'حان وقت ' + al.name + ' · اضغط للفتح', route: al.route || 'home', ch: 'adhkar' });
        if (al.again) out.push({ id: id + 'b', at: at.getTime() + al.again * 60000, title: al.name, body: 'تذكير ثانٍ بعد ' + al.again + ' دقائق', route: al.route || 'home', ch: 'adhkar' });
      });
    }
    var z = A().G().wsnz; if (z && z.at > now.getTime() + 5000) out.push(ringItem('wz' + z.id, z.at, { id: z.id, name: z.name, vib: z.vib }));
    return out;
  }
  function ringItem(id, at, al) { return { id: id, at: at, title: al.name, body: 'منبّه · اضغط للفتح', route: 'adhanalarm/' + String(al.id).replace(/[^A-Za-z0-9]/g, ''), ch: 'prayer', adhan: 1, prayer: 'alarm', out: al.vib === false ? 'sound' : 'both', vis: 1, voice: '2', fvoice: '' }; }
  function desc(al) { return al.k === 'fixed' ? 'كل يوم ' + al.time : al.k === 'sunrise' ? 'بعد الشروق بـ ' + (al.min || 0) + ' دقيقة' : al.k === 'fajr' ? 'قبل الفجر بـ ' + (al.min || 0) + ' دقيقة' : KIND.third; }
  var DN = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  var DL = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
  function hm(d) { var q = tzParts(d, A().G().loc.tz), h = q.hour % 12 || 12; return [h + ':' + (q.minute < 10 ? '0' : '') + q.minute, q.hour < 12 ? 'ص' : 'م']; }
  function bigTime(al) { var d; try { d = al.k === 'fixed' ? atLocal(new Date(), al.time || '05:00', A().G().loc.tz) : (when(al) || alarmAt(al, new Date())); } catch (e) { d = new Date(); } return hm(d); }
  function viewAlarms() {
    var L = list(), nat = !!(window.AndroidBridge && AndroidBridge.scheduleReminders);
    A().mount(head('المنبّهات', L.length ? L.filter(function (a) { return a.on !== false; }).length + ' مفعّل من ' + L.length : 'لا منبّهات بعد') +
      '<div class="wsbar"><button type="button" class="ibtn" data-ws="anew" aria-label="إضافة منبّه">' + A().svg('plus') + '</button></div>' +
      (L.length ? '<div class="card wsl2">' + L.map(function (al, i) {
        var on = al.on !== false, w = on ? when(al) : null, t = bigTime(al), all = !al.days || !al.days.length || al.days.length === 7;
        return '<div class="wsr' + (on ? '' : ' off') + '"><div class="l" data-ws="aedit" data-i="' + i + '" role="button" tabindex="0" aria-label="تعديل ' + esc(al.name) + '">' +
          '<div class="wst"><bdi>' + t[0] + '</bdi><em>' + t[1] + '</em>' + (al.ring ? '<i class="wsrg" aria-label="رنين">' + A().svg('bell') + '</i>' : '') + '</div>' +
          '<div class="wsn">' + esc(al.name) + (al.k !== 'fixed' ? ' · ' + esc(desc(al)) : '') + '</div>' +
          (all ? '<div class="wsdl one">كل يوم</div>' : '<div class="wsdl">' + DL.map(function (d, j) { return '<span class="' + (al.days.indexOf(j) > -1 ? 'on' : '') + '">' + d + '</span>'; }).join('') + '</div>') +
          (w ? '<small>بعد ' + left(w) + '</small>' : '') + '</div>' +
          '<button class="sw" role="switch" data-ws="aon" data-i="' + i + '" aria-checked="' + on + '" aria-label="تشغيل ' + esc(al.name) + '"></button></div>';
      }).join('') + '</div>' : '<div class="card empty">اضغط + لإضافة منبّه: للاستيقاظ، لقيام الليل، للضحى، أو لأي وقت تريده.</div>') +
      '<button type="button" class="btn" data-ws="anew" style="width:100%">إضافة منبّه</button>' +
      '<div class="p2note">المنبّه ذو علامة الجرس يرنّ بنغمة منبّه هاتفك وبمستوى صوت المنبّه، ويفتح شاشة فيها «إيقاف» و«غفوة». والباقي إشعار هادئ.' + (nat ? '' : ' الرنين يعمل في تطبيق الهاتف فقط.') + ' افتح التطبيق مرة كل بضعة أسابيع لتتجدّد المواعيد.</div>', { tab: 'home' });
    wire(function (a, el) {
      var i = +el.getAttribute('data-i');
      if (a === 'aon') { L[i].on = L[i].on === false; A().save(); A().scheduleReminders(); viewAlarms(); }
      else if (a === 'anew') editSheet(-1); else if (a === 'aedit') editSheet(i);
    });
  }
  function left(w) { var m = Math.max(1, Math.round((w.getTime() - Date.now()) / 60000)), h = Math.floor(m / 60), d = Math.floor(h / 24); return d >= 1 ? d + ' يوم و' + (h % 24) + ' ساعة' : h >= 1 ? h + ' ساعة و' + (m % 60) + ' دقيقة' : m + ' دقيقة'; }
  /* شاشة الرنين: تظهر حين يرنّ المنبّه (فوق القفل)، وفيها إيقاف وغفوة */
  function ring(id) {
    var o = document.getElementById('wring'); if (o) o.remove();
    var al = list().filter(function (a) { return String(a.id).replace(/[^A-Za-z0-9]/g, '') === String(id || ''); })[0] || (A().G().wsnz && { id: A().G().wsnz.id, name: A().G().wsnz.name, vib: A().G().wsnz.vib }) || { id: 'x', name: 'منبّه' };
    var B = window.AndroidBridge, sn = al.snz || 5, el = document.createElement('div'), tk, wt, t0 = Date.now(); el.id = 'wring'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-label', 'منبّه ' + al.name);
    function paint() { var t = hm(new Date()); var c = el.querySelector('.wrt'); if (c) c.innerHTML = '<bdi>' + t[0] + '</bdi><em>' + t[1] + '</em>'; }
    el.innerHTML = '<div class="wrin"><div class="wrb">' + A().svg('bell') + '</div><div class="wrt"></div><div class="wrn">' + esc(al.name) + '</div><button type="button" class="btn" id="wrstop">إيقاف</button><button type="button" class="btn ghost" id="wrsnz">غفوة ' + sn + ' دقائق</button></div>';
    function close() { clearInterval(tk); clearInterval(wt); el.remove(); try { if (B && B.stopAdhan) B.stopAdhan(); } catch (e) {} }
    el.querySelector('#wrstop').onclick = function () { var g = A().G(); if (g.wsnz) { delete g.wsnz; A().save(); } close(); A().scheduleReminders(); };
    el.querySelector('#wrsnz').onclick = function () { var g = A().G(); g.wsnz = { at: Date.now() + sn * 60000, id: al.id, name: al.name, vib: al.vib }; A().save(); close(); A().scheduleReminders(); A().toast('سيرنّ مرة أخرى بعد ' + sn + ' دقائق'); };
    document.getElementById('app').appendChild(el); paint(); tk = setInterval(paint, 5000);
    /* إن أُوقف الرنين من زر الإشعار أغلقنا الشاشة */
    if (B && B.adhanPlaying) wt = setInterval(function () { try { if (Date.now() - t0 > 6000 && !B.adhanPlaying()) { clearInterval(tk); clearInterval(wt); el.remove(); } } catch (e) {} }, 2000);
  }
  /* هل يرنّ منبّه الآن؟ (عند فتح التطبيق من الإشعار بعد زمن لا نعرض الشاشة) */
  function ringIfLive(id) { var B = window.AndroidBridge, live = false; try { live = !!(B && B.adhanPlaying && B.adhanPlaying()); } catch (e) {} if (live || window.__ringTest) ring(id); }
  function editSheet(i) {
    var L = list(), isNew = i < 0, al = isNew ? { id: Date.now().toString(36), name: PRE[0][0], k: PRE[0][1], min: PRE[0][2], route: PRE[0][3], time: '05:00', days: [], again: 0, on: true, ring: true, snz: 5 } : JSON.parse(JSON.stringify(L[i]));
    var o = document.querySelector('.sheet'); if (o) o.remove(); var el = document.createElement('div'); el.className = 'sheet h2sheet';
    function draw() {
      el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">' + (isNew ? 'منبّه جديد' : 'تعديل المنبّه') + '</div>' +
        (isNew ? '<div class="chips wsp">' + PRE.map(function (p, j) { return '<button type="button" class="chip' + (al.name === p[0] ? ' on' : '') + '" data-e="pre" data-j="' + j + '">' + p[0] + '</button>'; }).join('') + '</div>' : '') +
        '<label class="wsf">الاسم<input id="wan" type="text" maxlength="30" value="' + esc(al.name) + '"></label>' +
        '<label class="wsf">الموعد<select id="wak">' + Object.keys(KIND).map(function (k) { return '<option value="' + k + '"' + (al.k === k ? ' selected' : '') + '>' + KIND[k] + '</option>'; }).join('') + '</select></label>' +
        (al.k === 'fixed' ? '<label class="wsf">الساعة<input id="wat" type="time" value="' + esc(al.time || '05:00') + '"></label>' : al.k === 'third' ? '<div class="qn">يُحسب كل ليلة من غروب الشمس إلى الفجر.</div>' : '<label class="wsf">' + (al.k === 'sunrise' ? 'كم دقيقة بعد الشروق؟' : 'كم دقيقة قبل الفجر؟') + '<input id="wam" type="number" inputmode="numeric" min="0" max="300" value="' + (al.min || 0) + '"></label>') +
        '<div class="wsf">الأيام<div class="chips wsdy">' + DN.map(function (d, j) { return '<button type="button" class="chip' + (!al.days.length || al.days.indexOf(j) > -1 ? ' on' : '') + '" data-e="day" data-j="' + j + '">' + d + '</button>'; }).join('') + '</div></div>' +
        '<div class="wsf">طريقة التنبيه<div class="chips wsdy"><button type="button" class="chip' + (al.ring ? ' on' : '') + '" data-e="ring" data-j="1">رنين كمنبّه الهاتف</button><button type="button" class="chip' + (al.ring ? '' : ' on') + '" data-e="ring" data-j="0">إشعار هادئ</button></div></div>' +
        (al.ring ? '<label class="wsf">مدة الغفوة<select id="wsz">' + [5, 10, 15].map(function (x) { return '<option value="' + x + '"' + ((al.snz || 5) === x ? ' selected' : '') + '>' + x + ' دقائق</option>'; }).join('') + '</select></label><div class="wsf">الاهتزاز مع الرنين<div class="chips wsdy"><button type="button" class="chip' + (al.vib !== false ? ' on' : '') + '" data-e="vib" data-j="1">نعم</button><button type="button" class="chip' + (al.vib === false ? ' on' : '') + '" data-e="vib" data-j="0">لا</button></div></div>' : '') +
        (al.ring ? '' : '<label class="wsf">تذكير ثانٍ<select id="wag">' + [[0, 'بلا'], [5, 'بعد 5 دقائق'], [10, 'بعد 10 دقائق'], [15, 'بعد 15 دقيقة'], [30, 'بعد 30 دقيقة']].map(function (x) { return '<option value="' + x[0] + '"' + (al.again === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label>') +
        '<button type="button" class="btn" data-e="ok" style="width:100%">حفظ</button>' + (isNew ? '' : '<button type="button" class="btn ghost" data-e="del" style="width:100%">حذف المنبّه</button>') + '<button type="button" class="btn ghost" data-e="x" style="width:100%">إلغاء</button></div>';
    }
    function read() { var q = function (id) { return el.querySelector('#' + id); }; if (q('wan')) al.name = q('wan').value.trim() || 'منبّه'; if (q('wak')) al.k = q('wak').value; if (q('wat') && q('wat').value) al.time = q('wat').value; if (q('wam')) al.min = Math.max(0, Math.min(300, +q('wam').value || 0)); if (q('wag')) al.again = +q('wag').value || 0; if (q('wsz')) al.snz = +q('wsz').value || 5; }
    draw();
    el.addEventListener('change', function (e) { if (e.target.id === 'wak') { read(); draw(); } });
    el.addEventListener('click', function (e) {
      if (e.target === el) { el.remove(); return; } var b = e.target.closest('[data-e]'); if (!b) return; var a = b.getAttribute('data-e'), j = +b.getAttribute('data-j');
      if (a === 'x') { el.remove(); return; }
      read();
      if (a === 'ring') { al.ring = j === 1; draw(); }
      else if (a === 'vib') { al.vib = j === 1; draw(); }
      else if (a === 'pre') { al.name = PRE[j][0]; al.k = PRE[j][1]; al.min = PRE[j][2]; al.route = PRE[j][3]; draw(); }
      else if (a === 'day') { var all = !al.days.length ? [0, 1, 2, 3, 4, 5, 6] : al.days.slice(), p = all.indexOf(j); if (p > -1) all.splice(p, 1); else all.push(j); all.sort(); al.days = (all.length === 7 || !all.length) ? [] : all; draw(); }
      else if (a === 'ok') { if (isNew) L.push(al); else L[i] = al; A().save(); A().scheduleReminders(); el.remove(); A().toast('حُفظ المنبّه'); viewAlarms(); }
      else if (a === 'del') { L.splice(i, 1); A().save(); A().scheduleReminders(); el.remove(); A().toast('حُذف المنبّه'); viewAlarms(); }
    });
    document.getElementById('app').appendChild(el);
  }

  /* مستمع واحد للصفحات الثلاث */
  var handler = null, wired = false;
  function wire(fn) { handler = fn; if (wired) return; wired = true; document.getElementById('view').addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('[data-ws]'); if (!el || !handler || !/^#\/(duha|summary|alarms)/.test(location.hash)) return; handler(el.getAttribute('data-ws'), el); }); }
  window.Worship = { duha: viewDuha, summary: viewSummary, alarms: viewAlarms, ring: ring, ringIfLive: ringIfLive, build: build, homeLine: homeLine, collect: collect, alarmAt: alarmAt, atLocal: atLocal, duhaWin: duhaWin };
})();
