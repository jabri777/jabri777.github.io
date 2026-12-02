/* أقرب مسجد (v81): قاعدة مساجد العالم مضمَّنة في التطبيق وتعمل بلا إنترنت.
   المصدر: OpenStreetMap عبر github.com/TahmidRahman/hanat-data (ODbL) — بلاطات نصف درجة.
   زر «تحديث مساجد منطقتي» يجلب بلاطات منطقتك فقط من المستودع المفتوح، بلا حساب. */
(function () {
  'use strict';
  var AP = function () { return window.AzkarApp; };
  function E(s) { return AP().esc(s); }
  var KEY = 'azkar.mosq.v2', OLDKEY = 'azkar.mosques', busy = false;
  var R_KEEP = 30, R_NEW = 15, MAX_KEEP = 500, MAX_REG = 5, SHOW = 30, STALE = 30 * 864e5;
  var RAW = 'https://raw.githubusercontent.com/TahmidRahman/hanat-data/main/v1/';
  var DIRS = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'];
  function km(a, b, c, d) { return window.Prayer.distanceKm(a, b, c, d); }
  function bearing(la1, lo1, la2, lo2) {
    var r = Math.PI / 180, y = Math.sin((lo2 - lo1) * r) * Math.cos(la2 * r), x = Math.cos(la1 * r) * Math.sin(la2 * r) - Math.sin(la1 * r) * Math.cos(la2 * r) * Math.cos((lo2 - lo1) * r);
    return (Math.atan2(y, x) / r + 360) % 360;
  }
  function store() { var s = null; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} return (s && s.r && s.r.length !== undefined) ? s : { r: [] }; }
  function saveStore(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { try { s.r = s.r.slice(0, 1); localStorage.setItem(KEY, JSON.stringify(s)); } catch (e2) {} } }
  /* البلاطات التي تمسّ دائرة نصف قطرها r كم حول النقطة */
  function tilesAround(lat, lng, r) {
    var dLat = r / 111, dLng = r / (111 * Math.max(0.05, Math.cos(lat * Math.PI / 180))), out = [], a, b;
    for (a = Math.floor((lat - dLat) * 2); a <= Math.floor((lat + dLat) * 2); a++)
      for (b = Math.floor((lng - dLng) * 2); b <= Math.floor((lng + dLng) * 2); b++) { var bb = ((b + 360) % 720 + 720) % 720 - 360; if (a >= -180 && a < 180) out.push(a + '_' + bb); }
    return out;
  }
  /* يحوّل بلاطة (نص مضغوط أو مصفوفة من الإنترنت) إلى نقاط ضمن R_KEEP */
  function collect(pts, key, tile, lat, lng) {
    var p = key.split('_'), la0 = +p[0] / 2, lo0 = +p[1] / 2, i, la, lo, nm, d;
    if (typeof tile === 'string') {
      var rows = tile ? tile.split('\n') : [];
      for (i = 0; i < rows.length; i++) { var f = rows[i].split('\t'); la = la0 + (+f[0]) / 1e5; lo = lo0 + (+f[1]) / 1e5; if (isNaN(la) || isNaN(lo)) continue; d = km(lat, lng, la, lo); if (d <= R_KEEP) pts.push([Math.round(la * 1e5) / 1e5, Math.round(lo * 1e5) / 1e5, f[2] || '', d]); }
    } else if (tile && tile.m) {
      for (i = 0; i < tile.m.length; i++) { var m = tile.m[i]; la = +m[0]; lo = +m[1]; if (isNaN(la) || isNaN(lo)) continue; nm = (m[3] && typeof m[3] === 'object' && m[3].ar) || m[2] || ''; d = km(lat, lng, la, lo); if (d <= R_KEEP) pts.push([la, lo, String(nm).slice(0, 80), d]); }
    }
  }
  function finish(pts, lat, lng, src, date) {
    pts.sort(function (a, b) { return a[3] - b[3]; });
    var seen = {}, out = [], i, k;
    for (i = 0; i < pts.length && out.length < MAX_KEEP; i++) { k = pts[i][0].toFixed(4) + '|' + pts[i][1].toFixed(4); if (seen[k]) continue; seen[k] = 1; out.push([pts[i][0], pts[i][1], pts[i][2]]); }
    return { lat: Math.round(lat * 1e3) / 1e3, lng: Math.round(lng * 1e3) / 1e3, t: Date.now(), src: src, date: date, m: out };
  }
  function loadPack() {
    return new Promise(function (res, rej) {
      if (window.MOSQ_PACK) return res(window.MOSQ_PACK);
      var s = document.createElement('script'); s.src = 'data/mosques-pack.js'; s.async = true;
      s.onload = function () { s.remove(); window.MOSQ_PACK ? res(window.MOSQ_PACK) : rej(new Error('nopack')); };
      s.onerror = function () { s.remove(); rej(new Error('packload')); };
      document.head.appendChild(s);
    });
  }
  function fromPack(lat, lng) {
    return loadPack().then(function (P) {
      var pts = []; tilesAround(lat, lng, R_KEEP).forEach(function (k) { if (P.t[k] !== undefined) collect(pts, k, P.t[k], lat, lng); });
      var reg = finish(pts, lat, lng, 'pack', P.date);
      try { window.MOSQ_PACK = null; delete window.MOSQ_PACK; } catch (e) {}   /* نحرّر الذاكرة: تبقى منطقة المستخدم فقط */
      return reg;
    });
  }
  function getJSON(url) {
    return new Promise(function (res, rej) {
      var done = false, B = window.AndroidBridge, t0 = Date.now(), tm = setTimeout(function () { fin(rej, new Error('timeout')); }, 15000);
      function brOK() { if (B && B.httpGetAsync) return navigator.onLine !== false; return !!(B && B.httpGet) && navigator.onLine !== false && Date.now() - t0 < 4000; }
      function fin(f, v) { if (done) return; done = true; clearTimeout(tm); f(v); }
      function viaBridge() { if (window.__nget && window.__nget(url, function (k, t) { try { if (k && t) fin(res, JSON.parse(t)); else fin(rej, new Error('empty')); } catch (e) { fin(rej, e); } })) return; setTimeout(function () { try { var s = B.httpGet(url); if (s) fin(res, JSON.parse(s)); else fin(rej, new Error('empty')); } catch (e) { fin(rej, e); } }, 30); }
      if (window.fetch) fetch(url, { cache: 'no-store' }).then(function (r) { if (r.status === 404) return { v: 1, m: [] }; if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) { fin(res, j); }, function (e) { if (brOK() && !done) viaBridge(); else fin(rej, e); });
      else if (brOK()) viaBridge(); else fin(rej, new Error('nofetch'));
    });
  }
  function fromNet(lat, lng) {
    var keys = tilesAround(lat, lng, R_KEEP);
    return Promise.all(keys.map(function (k) { return getJSON(RAW + k + '.json'); })).then(function (arr) {
      var pts = [], bad = 0; arr.forEach(function (j, i) { if (!j || !j.m || j.m.length === undefined) { bad++; return; } collect(pts, keys[i], j, lat, lng); });
      if (bad) throw new Error('badtile');
      var d = new Date(), reg = finish(pts, lat, lng, 'net', d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2));
      return reg;
    });
  }
  function region(lat, lng) { var s = store(), i; for (i = 0; i < s.r.length; i++) if (km(lat, lng, s.r[i].lat, s.r[i].lng) <= R_NEW) return s.r[i]; return null; }
  function keep(reg) {
    var s = store(); s.r = s.r.filter(function (x) { return km(reg.lat, reg.lng, x.lat, x.lng) > R_NEW; }); s.r.unshift(reg); if (s.r.length > MAX_REG) s.r.length = MAX_REG; saveStore(s);
    try { localStorage.removeItem(OLDKEY); } catch (e) {}
  }
  function nearest(reg, lat, lng) {
    return reg.m.map(function (m) { return { name: m[2], lat: m[0], lng: m[1], km: km(lat, lng, m[0], m[1]), b: bearing(lat, lng, m[0], m[1]) }; }).sort(function (a, b) { return a.km - b.km; });
  }
  function locate() {
    var g = AP().G(), fb = { lat: g.loc.lat, lng: g.loc.lng, src: 'city', name: g.loc.name };
    return new Promise(function (res) {
      if (g.loc.mode !== 'gps' || !navigator.geolocation) return res(fb);
      var done = false, t = setTimeout(function () { if (!done) { done = true; res(fb); } }, 9000);
      navigator.geolocation.getCurrentPosition(function (p) { if (done) return; done = true; clearTimeout(t); res({ lat: p.coords.latitude, lng: p.coords.longitude, src: 'gps' }); }, function () { if (done) return; done = true; clearTimeout(t); res(fb); }, { enableHighAccuracy: true, timeout: 8000, maximumAge: 120000 });
    });
  }
  function fmtKm(k) { return k < 1 ? Math.max(10, Math.round(k * 100) * 10) + ' م' : k.toFixed(k < 10 ? 1 : 0) + ' كم'; }
  function arrow(b) { return '<svg viewBox="0 0 24 24" width="26" height="26" style="flex:none;transform:rotate(' + Math.round(b) + 'deg)" fill="none" stroke="var(--ac)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l6 17-6-4-6 4z" fill="var(--ac)" fill-opacity=".25"/></svg>'; }
  function mapsUrl(L) { return 'https://www.google.com/maps/search/' + encodeURIComponent('مسجد') + '/@' + L.lat.toFixed(4) + ',' + L.lng.toFixed(4) + ',15z'; }
  function shell(body) {
    var A = AP();
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>أَقْرَبُ مَسْجِد</h1><span style="width:46px"></span></div>' + body, { tab: 'home' });
  }
  function list(l) {
    return '<div class="qlist">' + l.map(function (m) {
      var dest = m.lat + ',' + m.lng, g = 'https://www.google.com/maps/dir/?api=1&destination=' + dest + '&travelmode=walking', o = 'https://www.openstreetmap.org/?mlat=' + m.lat + '&mlon=' + m.lng + '#map=18/' + m.lat + '/' + m.lng;
      return '<div class="card mqc" style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:center;gap:12px">' + arrow(m.b) + '<div style="flex:1;min-width:0"><b>' + E(m.name || 'مسجد (بلا اسم في الخريطة)') + '</b><div class="s" style="color:var(--mu);font-size:13px;margin-top:2px">' + fmtKm(m.km) + ' · إلى ' + DIRS[Math.round(m.b / 45) % 8] + '</div></div></div>' +
        '<div style="display:flex;gap:8px"><a class="chip on" style="flex:1;text-align:center" href="' + g + '" data-x="ext" data-u="' + g + '">الطريق</a><a class="chip" style="flex:1;text-align:center" href="' + o + '" data-x="ext" data-u="' + o + '">على الخريطة</a></div></div>';
    }).join('') + '</div>';
  }
  var CUR = null;
  function render(reg, L, note) {
    CUR = { reg: reg, L: L };
    var all = nearest(reg, L.lat, L.lng), near2 = all.filter(function (m) { return m.km <= 2; }).length, l = all.slice(0, SHOW), mu = mapsUrl(L);
    var head = l.length ? (near2 ? 'ضمن 2 كم · ' + near2 + ' مسجدًا' : 'أقرب مسجد على بعد ' + fmtKm(l[0].km)) : 'لا مساجد مسجّلة في الخريطة ضمن ' + R_KEEP + ' كم';
    shell('<div class="card" style="line-height:2"><b id="mqhead">' + head + '</b><div class="s" style="color:var(--mu);font-size:13px">' + (L.src === 'gps' ? 'حسب موقعك الحالي' : 'حسب الموقع المحدد في التطبيق: ' + E(L.name || '')) + ' · تعمل بلا إنترنت</div>' +
      (note ? '<div class="s" id="mqnote" style="color:var(--ac);font-size:13px">' + E(note) + '</div>' : '') + '</div>' +
      list(l) +
      '<a class="btn" style="display:block;text-decoration:none" href="' + mu + '" data-x="ext" data-u="' + mu + '">ابحث في تطبيق الخرائط</a>' +
      '<button class="btn ghost" data-m="upd" style="width:100%">تحديث مساجد منطقتي</button>' +
      '<div id="mqfoot" style="font-size:13px;color:var(--mu);text-align:center;line-height:1.9;padding:8px 6px">بيانات منطقتك: ' + (reg.src === 'net' ? 'حُدّثت من الإنترنت في ' : 'من قاعدة التطبيق المضمَّنة، لقطة ') + E(reg.date || '') + ' · ' + reg.m.length + ' مسجدًا ضمن ' + R_KEEP + ' كم.<br>المصدر: خرائط OpenStreetMap المفتوحة © مساهمو OpenStreetMap (ODbL)، وهي من عمل المتطوعين فقد لا تشمل كل المساجد أو أسماءها. التحديث يجلب بيانات منطقتك فقط من مستودع مفتوح، بلا حساب، ولا يُرسَل موقعك الدقيق.</div>');
  }
  function view() {
    shell('<div class="card" style="text-align:center;line-height:2"><b>جارٍ البحث عن أقرب المساجد…</b></div>');
    if (busy) return; busy = true;
    var LL;
    locate().then(function (L) {
      LL = L; var reg = region(L.lat, L.lng);
      return reg || fromPack(L.lat, L.lng).then(function (r) { keep(r); return r; });
    }).then(function (reg) {
      busy = false; if (!/^#\/mosques/.test(location.hash)) return; render(reg, LL);
      if (Date.now() - reg.t > STALE && navigator.onLine !== false) update(true);
    }).catch(function () {
      busy = false; if (!/^#\/mosques/.test(location.hash)) return; var mu = LL ? mapsUrl(LL) : 'https://www.google.com/maps/search/' + encodeURIComponent('مسجد');
      shell('<div class="card" style="text-align:center;line-height:2"><b>تعذّر فتح قاعدة المساجد</b><div class="s" style="color:var(--mu);font-size:13px">يمكنك البحث في تطبيق الخرائط.</div></div><a class="btn" style="display:block;text-decoration:none" href="' + mu + '" data-x="ext" data-u="' + mu + '">ابحث في تطبيق الخرائط</a><button class="btn ghost" data-m="go" style="width:100%">أعد المحاولة</button>');
    });
  }
  function update(silent) {
    if (busy || !CUR) return; busy = true; var L = CUR.L, old = CUR.reg, btn = document.querySelector('[data-m="upd"]');
    if (btn && !silent) { btn.disabled = true; btn.textContent = 'جارٍ التحديث…'; }
    fromNet(L.lat, L.lng).then(function (reg) {
      busy = false;
      /* حماية: لا نستبدل بيانات جيدة بنتيجة فارغة أو ناقصة جدًا */
      if (old.m.length >= 5 && reg.m.length < old.m.length * 0.5) { if (!silent && /^#\/mosques/.test(location.hash)) render(old, L, 'نتيجة التحديث ناقصة فأبقينا بياناتك الحالية.'); return; }
      keep(reg); if (/^#\/mosques/.test(location.hash)) render(reg, L, silent ? '' : 'تم التحديث · ' + reg.m.length + ' مسجدًا في منطقتك');
    }).catch(function () {
      busy = false; if (silent) return; if (/^#\/mosques/.test(location.hash)) render(old, L, 'تعذّر التحديث · تحقّق من الإنترنت. بياناتك الحالية باقية وتعمل.');
    });
  }
  document.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('[data-m]'); if (!el) return; var m = el.getAttribute('data-m'); if (m === 'go') view(); else if (m === 'upd') update(false); });
  window.Mosques = { view: view, bearing: bearing, tilesAround: tilesAround, _fromPack: fromPack, _store: store };
})();
