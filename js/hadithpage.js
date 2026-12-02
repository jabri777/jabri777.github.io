/* صفحة الحديث وبطاقة حديث الرئيسية (v81). الأحاديث من js/hadiths.js (الصحيحان). */
(function () {
  'use strict';
  var SLOT = 30 * 60000;
  /* مدة بقاء الحديث في الرئيسية: g.hadithEvery بالثواني (أقلها 10)، والافتراضي نصف ساعة */
  function slotMs() { try { var s = +window.AzkarApp.G().hadithEvery; if (s >= 10) return s * 1000; } catch (e) {} return SLOT; }
  function db() { return window.HADITHS && window.HADITHS.h && window.HADITHS.h.length ? window.HADITHS : null; }
  function count() { var d = db(); return d ? d.h.length : 0; }
  function get(i) {
    var d = db(); if (!d) return null; var n = d.h.length; i = ((Math.round(i) % n) + n) % n; var r = d.h[i];
    return { i: i, t: r[0], s: 'صحيح ' + (r[1] ? 'مسلم' : 'البخاري') + ' · كتاب ' + d.k[r[2]] + (d.n[r[3]] ? ' · عن ' + d.n[r[3]] : '') };
  }
  /* ترتيب ثابت يبدو عشوائيًا: يتبدل كل نصف ساعة ولا يتكرر حتى تنتهي القائمة (المضروب أولي لا يقسم العدد) */
  var SH = null;
  var SHK = null;
  /* في الرئيسية: الأحاديث القصيرة، ومع إعداد «أحاديث لها شرح فقط» (الافتراضي) نقتصر على ما له شرح موثّق */
  function shortList() { var only = !!(window.Sharh && Sharh.only() && Sharh.count() >= 50), key = only ? 1 : 0; if (SH && SHK === key) return SH; var d = db(); SH = []; SHK = key;
    if (d) d.h.forEach(function (r, i) { if (r[0].replace(/[\u064b-\u0652\u0670\u0640]/g, '').length <= 150 && (!only || Sharh.has(i))) SH.push(i); }); return SH; }
  function slotIndex(now) { var L = shortList(), n = L.length; if (!n) return 0; var m = 7919; while (n % m === 0) m += 2; return L[(Math.floor(+now / slotMs()) * m) % n]; }
  function at(now) { return get(slotIndex(now || new Date())); }
  function slot(now) { return Math.floor(+now / slotMs()); }
  function view(X, arg) {
    var S = X.S(), esc = X.esc, ar = X.ar, n = count();
    if (!n) { X.mount('<div class="top"><a class="ibtn" href="#/home" aria-label="رجوع">' + X.svg('back') + '</a><h1>الحديث</h1><span style="width:46px"></span></div><div class="card">لا أحاديث.</div>', { tab: 'home' }); return; }
    var cur = (arg != null && arg !== '' && !isNaN(+arg)) ? get(+arg) : at(new Date());
    if (!S.hfav) S.hfav = [];
    function isFav(t) { return S.hfav.some(function (f) { return f.t === t; }); }
    function draw() {
      var fav = isFav(cur.t);
      var favs = S.hfav.length ? '<div class="sectitle">المفضلة · ' + ar(S.hfav.length) + '</div>' + S.hfav.map(function (f, k) { return '<div class="card hdfav"><p>' + esc(f.t) + '</p><small>' + esc(f.s) + '</small><button type="button" class="chip" data-hrm="' + k + '" style="flex:none;align-self:flex-start">إزالة</button></div>'; }).join('') : '';
      X.mount('<div class="top"><a class="ibtn" href="#/home" aria-label="رجوع">' + X.svg('back') + '</a><h1>الحديث<span class="sub">من الصحيحين · ' + ar(n) + ' حديثًا</span></h1><span style="width:46px"></span></div>' +
        '<a class="card hlb" href="#/hlib"><div><b>مكتبة الحديث</b><span>صحيح البخاري · صحيح مسلم</span><small>كاملة · تعمل بلا إنترنت</small></div></a>' +
        '<div class="card hdcard" id="hdcard"><p>' + esc(cur.t) + '</p><small>' + esc(cur.s) + '</small></div>' +
        (window.Sharh && Sharh.has(cur.i) ? '<button type="button" class="btn hdsh" id="hdsharh">شرح الحديث</button>' : (window.Sharh ? '<div class="p2note hdnsh">لا شرح موثّقًا لهذا الحديث في مصدرنا.</div>' : '')) +
        '<div class="hdnav"><button type="button" class="btn ghost" id="hdprev">السابق</button><button type="button" class="btn ghost" id="hdnext">التالي</button></div>' +
        '<div class="hdnav"><button type="button" class="btn' + (fav ? '' : ' ghost') + '" id="hdfav">' + (fav ? 'في المفضلة ✓' : 'حفظ في المفضلة') + '</button><button type="button" class="btn ghost" id="hdshare">مشاركة</button></div>' + favs, { tab: 'home', keep: true });
      var $ = function (id) { return document.getElementById(id); };
      if ($('hdsharh')) $('hdsharh').onclick = function () { Sharh.open(cur.i); };
      $('hdprev').onclick = function () { cur = get(cur.i - 1); draw(); };
      $('hdnext').onclick = function () { cur = get(cur.i + 1); draw(); };
      $('hdfav').onclick = function () { if (isFav(cur.t)) S.hfav = S.hfav.filter(function (f) { return f.t !== cur.t; }); else { S.hfav.unshift({ t: cur.t, s: cur.s }); if (S.hfav.length > 200) S.hfav.length = 200; } X.save(); draw(); };
      $('hdshare').onclick = function () { X.shareText('قال رسول الله صلى الله عليه وسلم: «' + cur.t + '»\n' + cur.s + '\n— ولذكر الله أكبر'); };
      [].forEach.call(document.querySelectorAll('[data-hrm]'), function (b) { b.onclick = function () { S.hfav.splice(+b.getAttribute('data-hrm'), 1); X.save(); draw(); }; });
      var c = $('hdcard'), x0 = null;
      c.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      c.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 60) { cur = get(cur.i + (dx > 0 ? 1 : -1)); draw(); } }, { passive: true });
    }
    draw();
  }
  window.HadithPage = { slotMs: slotMs, at: at, get: get, count: count, slot: slot, slotIndex: slotIndex, view: view };
})();
