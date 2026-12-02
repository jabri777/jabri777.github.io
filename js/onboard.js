/* بداية التشغيل: اللغة ← الموقع ← العمر والجنس. تظهر مرة واحدة (الخريطة غير متاحة دون إنترنت فلا تبويب لها). */
(function () {
  'use strict';
  var AP = function () { return window.AzkarApp; };
  var SKIPL = !(window.I18n && I18n.langs && I18n.langs.length > 1), STEPS = SKIPL ? 3 : 4 /* v93: خطوة اللغة تُحذف ما دامت اللغة واحدة */, PH = ['', 'fajr', 'dhuhr', 'maghrib', 'isha'];
  function ph(n) { return '<img class="ob-ph" alt="" src="img/adhan/' + PH[n - (SKIPL ? 1 : 0)] + '.webp"><div class="ob-n">' + (n - (SKIPL ? 1 : 0)) + ' من ' + STEPS + '</div>'; }
  function E(s) { return AP().esc(s); }
  function G() { return AP().G(); }
  function root() { var r = document.getElementById('onb'); if (!r) { r = document.createElement('div'); r.id = 'onb'; document.body.appendChild(r); } return r; }
  function dots(n) { var o = ''; for (var i = 1; i <= STEPS; i++) o += '<i class="' + (i === n - (SKIPL ? 1 : 0) ? 'on' : '') + '"></i>'; return '<div class="ob-dots">' + o + '</div>'; }
  function done() { var g = G(); g.onboarded = true; delete g.onbStep; AP().save(); var r = document.getElementById('onb'); if (r) { r.classList.add('out'); setTimeout(function () { r.remove(); }, 380); } AP().go('home'); }
  function step1() {
    if (SKIPL) { step2(); return; }
    var I = window.I18n, cur = I ? I.lang() : 'ar', names = I ? I.names : { ar: 'العربية' }, langs = I ? I.langs : ['ar'], sel = cur;
    root().innerHTML = ph(1) + '<div class="ob-bg ob-v"></div>' + dots(1) + '<div class="ob-h">اختر لغتك</div><div class="ob-list">' + langs.map(function (l) { return '<button class="ob-l' + (l === cur ? ' on' : '') + '" data-l="' + l + '"><span class="ob-r"></span><b>' + E(names[l]) + '</b></button>'; }).join('') + '</div><button class="ob-btn" id="ob-go">متابعة</button>';
    var r = root();
    r.querySelector('.ob-list').onclick = function (e) { var b = e.target.closest('.ob-l'); if (!b) return; sel = b.getAttribute('data-l'); Array.prototype.forEach.call(r.querySelectorAll('.ob-l'), function (x) { x.classList.toggle('on', x === b); }); };
    r.querySelector('#ob-go').onclick = function () { var g = G(); g.onbStep = 2; AP().save(); if (sel !== cur && I) I.set(sel); else step2(); };
  }
  function step2() {
    var P = window.Prayer, cities = (P && P.CITIES) || [], tab = 'auto';
    function draw() {
      var q = (document.getElementById('ob-q') || {}).value || '';
      var list = cities.map(function (c, i) { return [c, i]; }).filter(function (x) { return !q || x[0].name.indexOf(q) > -1; }).slice(0, 60);
      root().innerHTML = ph(2) + '<div class="ob-bg ob-v"></div>' + dots(2) + '<div class="ob-h">حدّد موقعك</div><div class="ob-s">من موقعك نحسب مواقيت الصلاة واتجاه القبلة، والحساب يتم داخل جوالك.</div>' +
        '<div class="ob-tabs"><button data-t="auto" class="' + (tab === 'auto' ? 'on' : '') + '">تلقائياً</button><button data-t="city" class="' + (tab === 'city' ? 'on' : '') + '">المدينة</button></div>' +
        (tab === 'auto' ? '<div class="ob-box"><div class="ob-pin"></div><b>موقعي الحالي</b><span>سيُستخدم لحساب المواقيت فقط، ولا يُرسَل لأي جهة.</span><button class="ob-btn sm" id="ob-gps">حدّد موقعي</button></div>' :
          '<input id="ob-q" class="ob-in" placeholder="ابحث عن مدينة" value="' + E(q) + '"><div class="ob-cl">' + list.map(function (x) { return '<button data-i="' + x[1] + '">' + E(x[0].name) + '</button>'; }).join('') + '</div>') +
        '<div class="ob-sp"></div><button class="ob-btn" id="ob-next">التالي</button><button class="ob-skip" id="ob-skip">تخطّي الآن</button>';
      var r = root();
      Array.prototype.forEach.call(r.querySelectorAll('.ob-tabs button'), function (b) { b.onclick = function () { tab = b.getAttribute('data-t'); draw(); }; });
      var qi = r.querySelector('#ob-q'); if (qi) { qi.oninput = function () { var p = qi.selectionStart; draw(); var n = document.getElementById('ob-q'); n.focus(); n.setSelectionRange(p, p); }; }
      Array.prototype.forEach.call(r.querySelectorAll('.ob-cl button'), function (b) { b.onclick = function () { var c = cities[+b.getAttribute('data-i')], g = G(); g.loc = { mode: 'city', name: c.name, lat: c.lat, lng: c.lng, tz: c.tz }; g.method = c.method; g.methodUser = false; AP().save(); AP().toast('تم اختيار ' + c.name); step3(); }; });
      var gps = r.querySelector('#ob-gps'); if (gps) gps.onclick = function () {
        AP().toast('جارٍ تحديد الموقع…');
        AP().geoLocate(function (pos) { AP().setLocFromPos(pos); AP().scheduleReminders && AP().scheduleReminders(); AP().toast('تم تحديد موقعك: ' + G().loc.name); step3(); }, function (c) { AP().toast(AP().geoMsg(c)); tab = 'city'; draw(); });
      };
      r.querySelector('#ob-next').onclick = step3; r.querySelector('#ob-skip').onclick = function () { done(); };
    }
    draw();
  }
  function step3() {
    var gender = G().gender || 'm', age = G().age || 'a';
    function draw() {
      root().innerHTML = ph(3) + '<div class="ob-bg ob-v"></div>' + dots(3) + '<div class="ob-h gold">لنتعرّف عليك</div><div class="ob-sp"></div>' +
        '<div class="ob-g"><button data-g="m" class="' + (gender === 'm' ? 'on' : '') + '"><i style="background:#2F7BFF"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></i>ذكر</button><button data-g="f" class="' + (gender === 'f' ? 'on' : '') + '"><i style="background:#E05BC0"><svg viewBox="0 0 24 24" width="26" height="26" fill="#fff"><path d="M12 21s-7-4.6-9.2-9.2C1.2 8.4 3 5 6.4 5c2 0 3.6 1.1 5.6 3 2-1.9 3.6-3 5.6-3 3.4 0 5.2 3.4 3.6 6.8C19 16.400 12 21 12 21z"/></svg></i>أنثى</button></div>' +
        '<div class="ob-seg"><button data-a="u10" class="' + (age === 'u10' ? 'on' : '') + '">أقل من 10</button><button data-a="t" class="' + (age === 't' ? 'on' : '') + '">10 - 17</button><button data-a="a" class="' + (age === 'a' ? 'on' : '') + '">18 فأكثر</button></div><button class="ob-btn" id="ob-fin">متابعة</button>';
      var r = root();
      Array.prototype.forEach.call(r.querySelectorAll('[data-g]'), function (b) { b.onclick = function () { gender = b.getAttribute('data-g'); draw(); }; });
      Array.prototype.forEach.call(r.querySelectorAll('[data-a]'), function (b) { b.onclick = function () { age = b.getAttribute('data-a'); draw(); }; });
      r.querySelector('#ob-fin').onclick = function () { var g = G(); g.gender = gender; g.age = age; AP().save(); step4(); };
    }
    draw();
  }
  function step4() {
    root().innerHTML = ph(4) + '<div class="ob-bg ob-v"></div>' + dots(4) + '<div class="ob-h">خدمات الإنترنت</div><div class="ob-s">اختيارية، ويعمل التطبيق كاملًا بدونها.</div>' +
      '<div class="ob-box" style="align-items:stretch;text-align:start"><div style="display:flex;align-items:center;gap:14px"><b style="font-size:40px;line-height:1;direction:ltr">24°</b><div><b>الطقس في الرئيسية</b><span style="display:block">الحرارة وحالة السماء حول الشمس والقمر</span></div></div>' +
      '<div style="display:flex;align-items:center;gap:14px;margin-top:10px"><div class="ob-pin" style="flex:none"></div><div><b>اسم الحيّ</b><span style="display:block">يظهر بدل «موقعي الحالي» إن حدّدت موقعك تلقائيًا</span></div></div></div>' +
      '<div class="ob-s" style="font-size:12.5px;line-height:1.9;margin-top:12px">عند التفعيل يُرسَل موقعك مقرّبًا (نحو كيلومتر) إلى خدمتَي Open-Meteo و BigDataCloud — بلا حساب ولا إعلانات. يمكنك إيقافها من الإعدادات في أي وقت.</div>' +
      '<div class="ob-sp"></div><button class="ob-btn" id="ob-net">تفعيل</button><button class="ob-skip" id="ob-nonet">ليس الآن</button>';
    var r = root();
    r.querySelector('#ob-net').onclick = function () { var g = G(); g.net = true; g.seen160 = 1; AP().save(); done(); };
    r.querySelector('#ob-nonet').onclick = function () { var g = G(); g.net = false; g.seen160 = 1; AP().save(); done(); };
  }
  window.Onboard = { maybe: function () { var g = G(); if (g.onboarded) return; try { var S0 = JSON.parse(localStorage.getItem('azkar.v1') || '{}'); if (S0.progress && Object.keys(S0.progress).length) { g.onboarded = true; AP().save(); return; } } catch (e) {} if (g.onbStep === 2) step2(); else step1(); } };
})();
