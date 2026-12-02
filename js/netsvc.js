/* خدمات الإنترنت الاختيارية (v81، وحُدِّثت v103): الطقس من Open-Meteo واسم الحي من BigDataCloud.
   v103: التحديث كل 15 دقيقة (نفس دورة «الحالة الآن» في المصدر) بدل 3 ساعات، ومحاولة جديدة بعد 3 دقائق عند الفشل،
   وتوقعات 24 ساعة قادمة تُحفظ ليتابع التطبيق تغيّر الجو ساعة بساعة إن انقطع الإنترنت، وحالة «غبار» من خدمة جودة الهواء.
   بلا مفتاح ولا حساب. لا تعمل إلا إذا فعّل المستخدم «خدمات الإنترنت» (settings.net).
   يُرسَل الموقع مقرّبًا إلى خانتين عشريتين (نحو كيلومتر). عند الفشل: يختفي الطقس ويبقى اسم المدينة. */
(function () {
  'use strict';
  var K = 'azkar.net.v1', mem = null, busy = false, cur = null, lastTry = 0;
  var WX_FRESH = 15 * 60e3, WX_LIVE = 25 * 60e3, WX_MAX = 3 * 3600e3, RETRY = 3 * 60e3;
  /* حدّ الغبار: تركيز الغبار ≥ 450 ميكروغرام/م³ (بداية فئة «البرتقالي الداكن» في تصنيف meteoblue لغبار الصحراء)
     مع PM10 ≥ 150 (فئة «سيئ جدًا» في مؤشر جودة الهواء الأوروبي). الشرطان معًا حتى لا تظهر الحالة بلا غبار ظاهر. */
  var DUST_MIN = 450, PM10_MIN = 150;
  function ld() { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch (e) { mem = {}; } return mem; }
  function sv() { try { localStorage.setItem(K, JSON.stringify(mem)); } catch (e) {} }
  function keyOf(g) { try { return (+g.loc.lat).toFixed(2) + ',' + (+g.loc.lng).toFixed(2); } catch (e) { return ''; } }
  /* WMO weather code -> the five sky states of the home screen */
  function cat(c) {
    c = +c;
    if (c === 0) return 'clear';
    if (c === 1 || c === 2) return 'partly';
    if (c === 3 || c === 45 || c === 48 || (c >= 71 && c <= 77) || c === 85 || c === 86) return 'cloudy';
    if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95) return 'rain';
    return 'clear';
  }
  function dusty(dust, pm10) { return typeof dust === 'number' && dust >= DUST_MIN && (pm10 == null || pm10 >= PM10_MIN); }
  /* حالة السماء النهائية: المطر أولًا، ثم الغبار، ثم الغيوم */
  function sky(code, dust, pm10) { var c = cat(code); return c !== 'rain' && dusty(dust, pm10) ? 'dust' : c; }
  function label(c, isDust) {
    if (isDust) return 'غبار';
    c = +c;
    if (c === 0) return 'صحو'; if (c === 1) return 'صحو غالبًا'; if (c === 2) return 'غائم جزئيًا'; if (c === 3) return 'غائم';
    if (c === 45 || c === 48) return 'ضباب'; if (c >= 51 && c <= 57) return 'رذاذ'; if (c >= 61 && c <= 67) return 'مطر';
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'ثلج'; if (c >= 80 && c <= 82) return 'زخّات مطر'; if (c >= 95) return 'عاصفة رعدية';
    return '';
  }
  /* v117: جلب نصّي عبر أندرويد دون تجميد الواجهة (httpGetAsync). يعيد false إن لم يتوفر في هذه النسخة */
  window.__nget = window.__nget || function (url, cb) {
    var B = window.AndroidBridge; if (!B || !B.httpGetAsync) return false;
    var id = 'h' + Date.now().toString(36) + Math.floor(Math.random() * 1e5), P = window.__http = window.__http || {}, tm;
    if (!window.onHttp) window.onHttp = function (i, ok, t) { var f = P[i]; if (f) { delete P[i]; f(ok, t); } };
    P[id] = function (ok, t) { clearTimeout(tm); cb(!!ok, t); }; tm = setTimeout(function () { if (P[id]) { delete P[id]; cb(false, ''); } }, 25000);
    try { B.httpGetAsync(url, id); } catch (e) { delete P[id]; clearTimeout(tm); return false; }
    return true;
  };
  function getJSON(url, ok, bad) {
    var done = false, B = window.AndroidBridge, t0 = Date.now();   /* v116: الجسر الاحتياطي متزامن ويجمّد الواجهة حتى يردّ. لا نستعمله إن كان الهاتف بلا اتصال أو كان فشل fetch بطيئًا (شبكة ضعيفة) */
    function brOK() { if (B && B.httpGetAsync) return navigator.onLine !== false; return !!(B && B.httpGet) && navigator.onLine !== false && Date.now() - t0 < 4000; }
    function fin(f, v) { if (done) return; done = true; f(v); }
    function viaBridge() { if (window.__nget(url, function (k, t) { try { if (k && t) fin(ok, JSON.parse(t)); else fin(bad, new Error('empty')); } catch (e) { fin(bad, e); } })) return; setTimeout(function () { try { var s = B.httpGet(url); if (s) fin(ok, JSON.parse(s)); else fin(bad, new Error('empty')); } catch (e) { fin(bad, e); } }, 30); }
    if (window.fetch) {
      var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { try { if (ctl) ctl.abort(); } catch (e) {} fin(bad, new Error('timeout')); }, 9000);
      fetch(url, ctl ? { signal: ctl.signal } : undefined).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) { clearTimeout(tm); fin(ok, j); }, function (e) { clearTimeout(tm); if (done) return; if (brOK()) viaBridge(); else fin(bad, e); });
    } else if (brOK()) viaBridge(); else fin(bad, new Error('nofetch'));
  }
  function tms(iso, off) { var t = Date.parse(iso + ':00Z'); return isNaN(t) ? NaN : t - off * 1000; }
  function parseWx(j, k) {
    var c = j && j.current; if (!c || typeof c.temperature_2m !== 'number' || isNaN(c.temperature_2m)) return null;
    var d = j.daily || {}, days = [], i, n = (d.time || []).length, off = +j.utc_offset_seconds || 0, h = j.hourly || {}, hr = [];
    for (i = 0; i < (h.time || []).length && i < 30; i++) { var ht = tms(h.time[i], off); if (!isNaN(ht) && typeof h.temperature_2m[i] === 'number') hr.push({ t: ht, temp: h.temperature_2m[i], code: h.weather_code ? h.weather_code[i] : null,
      feels: h.apparent_temperature ? h.apparent_temperature[i] : null, hum: h.relative_humidity_2m ? h.relative_humidity_2m[i] : null, wind: h.wind_speed_10m ? h.wind_speed_10m[i] : null }); }
    for (i = 0; i < n && i < 3; i++) if (typeof d.temperature_2m_max[i] === 'number') days.push({ date: d.time[i], code: d.weather_code[i], hi: d.temperature_2m_max[i], lo: d.temperature_2m_min[i] });
    return { k: k, at: Date.now(), temp: c.temperature_2m, feels: typeof c.apparent_temperature === 'number' ? c.apparent_temperature : null, hum: typeof c.relative_humidity_2m === 'number' ? c.relative_humidity_2m : null,
      wind: typeof c.wind_speed_10m === 'number' ? c.wind_speed_10m : null, code: c.weather_code, wx: cat(c.weather_code), days: days, hr: hr, obs: tms(c.time || '', off) || null };
  }
  function parseAq(j, k) {
    var c = j && j.current; if (!c || typeof c.dust !== 'number') return null; var off = +j.utc_offset_seconds || 0, h = j.hourly || {}, hr = [], i;
    for (i = 0; i < (h.time || []).length && i < 30; i++) { var ht = tms(h.time[i], off); if (!isNaN(ht) && typeof h.dust[i] === 'number') hr.push({ t: ht, dust: h.dust[i] }); }
    return { k: k, at: Date.now(), dust: c.dust, pm10: typeof c.pm10 === 'number' ? c.pm10 : null, hr: hr };
  }
  /* قيمة الساعة الحالية من التوقعات المحفوظة (درجة الحرارة بالاستيفاء بين الساعتين، والحالة لأقرب ساعة) */
  function hourly(hr, now) {
    if (!hr || !hr.length) return null; var i, a = null, b = null;
    for (i = 0; i < hr.length; i++) { if (hr[i].t <= now) a = hr[i]; else { b = hr[i]; break; } }
    if (!a || now - a.t > 3600e3 + 60e3) return null; if (!b || b.t - a.t > 2 * 3600e3) b = a;
    var f = b === a ? 0 : (now - a.t) / (b.t - a.t), near = f < .5 ? a : b;
    function lerp(x, y) { return typeof x === 'number' && typeof y === 'number' ? x + (y - x) * f : (typeof x === 'number' ? x : null); }
    return { temp: lerp(a.temp, b.temp), feels: lerp(a.feels, b.feels), hum: lerp(a.hum, b.hum), wind: lerp(a.wind, b.wind), code: near.code, dust: lerp(a.dust, b.dust) };
  }
  function parsePlace(j, k) {
    if (!j) return null; var n = String(j.locality || j.city || '').trim(); if (!n || n.length > 40) return null;
    return { k: k, at: Date.now(), name: n, city: String(j.city || '').trim() };
  }
  function weather() {
    if (!cur) return null; var m = ld(), w = m.wx, now = Date.now();
    if (!w || w.k !== cur.k || now < w.at - 60e3) return null;
    var aq = m.aq && m.aq.k === cur.k && now >= m.aq.at - 60e3 ? m.aq : null, age = now - w.at, o, k, x;
    var dust = null, pm10 = null;
    if (aq) { if (now - aq.at <= 90 * 60e3) { dust = aq.dust; pm10 = aq.pm10; } else { x = hourly(aq.hr, now); if (x && typeof x.dust === 'number') dust = x.dust; } }
    if (age <= WX_LIVE) { o = {}; for (k in w) o[k] = w[k]; o.est = false; }
    else {
      x = hourly(w.hr, now);
      if (x && typeof x.temp === 'number') { o = {}; for (k in w) o[k] = w[k]; o.temp = x.temp; o.feels = x.feels; o.hum = x.hum; o.wind = x.wind; if (x.code != null) o.code = x.code; o.est = true; }
      else if (age < WX_MAX) { o = {}; for (k in w) o[k] = w[k]; o.est = true; o.old = true; }
      else return null;
    }
    o.dust = dust; o.isDust = sky(o.code, dust, pm10) === 'dust'; o.wx = sky(o.code, dust, pm10); o.label = label(o.code, o.isDust); o.age = age;
    return o;
  }
  function place() { if (!cur || !cur.gps) return ''; var p = ld().pl; return (p && p.k === cur.k) ? p.name : ''; }
  function refresh(g, cb, force) {
    if (!g || !g.net || !g.loc) { cur = null; return; }
    var k = keyOf(g); if (!k) { cur = null; return; }
    cur = { k: k, gps: g.loc.mode === 'gps' };
    var m = ld(), needW = force || !m.wx || m.wx.k !== k || Date.now() - m.wx.at > WX_FRESH || Date.now() < m.wx.at - 60e3, needP = cur.gps && (!m.pl || m.pl.k !== k),
      needA = force || !m.aq || m.aq.k !== k || Date.now() - m.aq.at > 60 * 60e3 || Date.now() < m.aq.at - 60e3;
    if (!needW && !needP && !needA) return;
    if (busy || (!force && Date.now() - lastTry < RETRY && m.tk === k)) return;
    if (navigator.onLine === false) return;
    busy = true; lastTry = Date.now(); m.tk = k;
    var left = (needW ? 1 : 0) + (needP ? 1 : 0) + (needA ? 1 : 0), changed = false;
    function one() { if (--left > 0) return; busy = false; if (changed) { sv(); if (cb) try { cb(); } catch (e) {} } }
    var q = 'latitude=' + k.split(',')[0] + '&longitude=' + k.split(',')[1];
    if (needW) getJSON('https://api.open-meteo.com/v1/forecast?' + q + '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=3&forecast_hours=24',
      function (j) { var w = null; try { w = parseWx(j, k); } catch (e) {} if (w) { m.wx = w; changed = true; } one(); }, one);
    if (needA) getJSON('https://air-quality-api.open-meteo.com/v1/air-quality?' + q + '&current=dust,pm10&hourly=dust&timezone=auto&forecast_hours=24',
      function (j) { var a = null; try { a = parseAq(j, k); } catch (e) {} if (a) { m.aq = a; changed = true; } one(); }, one);
    if (needP) getJSON('https://api.bigdatacloud.net/data/reverse-geocode-client?' + q + '&localityLanguage=ar',
      function (j) { var p = null; try { p = parsePlace(j, k); } catch (e) {} if (p) { m.pl = p; changed = true; } one(); }, one);
  }
  function clear() { mem = {}; cur = null; try { localStorage.removeItem(K); } catch (e) {} }
  /* تحديث عند العودة للتطبيق أو رجوع الإنترنت */
  function wake() { try { if (document.hidden) return; lastTry = 0; var A = window.AzkarApp; if (A && A.G) refresh(A.G(), function () { try { window.dispatchEvent(new Event('azkar-wx')); } catch (e) {} }); } catch (e) {} }
  try { document.addEventListener('visibilitychange', wake); window.addEventListener('online', function () { lastTry = 0; wake(); }); } catch (e) {}
  window.NetSvc = { weather: weather, place: place, refresh: refresh, clear: clear, label: label, cat: cat, sky: sky, FRESH: WX_FRESH, _parseWx: parseWx, _parseAq: parseAq, _hourly: hourly, _parsePlace: parsePlace };
})();
