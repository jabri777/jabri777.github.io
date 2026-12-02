/* شاشة الأذان (v81): المونتاج السينمائي المعتمد — لقطات طويلة بحركة بطيئة ثابتة وذوبان 2.4 ث، بلا مؤشرات صوت.
   الإعدادات CF منقولة من المعاينة المعتمدة DESIGN_2026-11-28/adhan/adhan-all.html (سبعة أوقات). */
(function () {
  var NAMES = { fajr: 'الفَجْر', dhuhr: 'الظُّهْر', asr: 'العَصْر', maghrib: 'المَغْرِب', isha: 'العِشَاء' };
  var PLAIN = { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
  /* لقطة = [cx0,cy0,z0, cx1,cy1,z1, ثوانٍ] بإحداثيات الصورة 1440×2580 */
  var CF = {
    fajr: { img: 'fajr', S: [[720, 1290, 1.00, 720, 1312, 1.07, 12], [800, 890, 1.50, 800, 1110, 1.50, 11], [742, 1300, 1.90, 704, 1300, 2.02, 10], [880, 1450, 2.20, 880, 1340, 2.20, 10], [790, 2100, 2.50, 650, 2100, 2.50, 10], [720, 1420, 1.25, 720, 1290, 1.00, 12]] },
    dhuhr: { img: 'dhuhr', S: [[720, 1290, 1.00, 720, 1312, 1.07, 12], [760, 900, 1.45, 760, 1110, 1.45, 11], [696, 1300, 1.90, 734, 1300, 2.02, 10], [560, 1450, 2.20, 560, 1340, 2.20, 10], [650, 2100, 2.50, 790, 2100, 2.50, 10], [720, 1420, 1.25, 720, 1290, 1.00, 12]] },
    asr: { img: 'asr', S: [[720, 1290, 1.00, 720, 1312, 1.07, 12], [860, 880, 1.40, 860, 1100, 1.40, 11], [744, 1300, 1.90, 706, 1300, 2.02, 10], [560, 1450, 2.20, 560, 1340, 2.20, 10], [790, 2100, 2.50, 650, 2100, 2.50, 10], [720, 1420, 1.25, 720, 1290, 1.00, 12]] },
    maghrib: { img: 'maghrib', S: [[720, 1290, 1.00, 720, 1312, 1.07, 12], [720, 890, 1.45, 720, 1100, 1.45, 11], [700, 1300, 1.90, 738, 1300, 2.02, 10], [560, 1450, 2.20, 560, 1340, 2.20, 10], [650, 2100, 2.50, 790, 2100, 2.50, 10], [720, 1420, 1.25, 720, 1290, 1.00, 12]] },
    isha: { img: 'isha', pad: 240, S: [[720, 1055, 1.00, 720, 1040, 1.07, 12], [740, 745, 1.35, 740, 975, 1.35, 11], [740, 1400, 1.90, 702, 1400, 2.02, 10], [880, 1440, 2.20, 880, 1340, 2.20, 10], [700, 2100, 2.40, 820, 2100, 2.40, 10], [720, 992, 1.15, 720, 1055, 1.00, 12]] },
    jum1: { img: 'dhuhr', hd: 1, S: [[760, 955, 1.35, 760, 1356, 1.35, 12], [720, 1400, 1.12, 720, 1400, 1.00, 11], [700, 1440, 1.75, 736, 1440, 1.86, 10], [900, 1422, 1.60, 960, 1422, 1.60, 10], [790, 2100, 2.50, 650, 2100, 2.50, 10], [720, 1500, 1.30, 720, 1400, 1.06, 12]] },
    jum2: { img: 'dhuhr', S: [[720, 1300, 1.80, 720, 1300, 1.62, 12], [880, 1310, 2.20, 880, 1430, 2.20, 10], [790, 2100, 2.50, 650, 2100, 2.50, 10], [760, 900, 1.45, 760, 1110, 1.45, 11], [720, 1420, 1.25, 720, 1290, 1.00, 12], [720, 1290, 1.00, 720, 1310, 1.06, 11]] }
  };
  var F = 2.4;
  var watch, el, cv, g, img, raf, t0, prayer, stopFn, cf, ST, TOTAL, IW, IH, PAD, still = false, hdT = 0;

  function css() {
    if (document.getElementById('ad-css')) return;
    var s = document.createElement('style'); s.id = 'ad-css';
    s.textContent = '#adhan{position:fixed;inset:0;z-index:9998;background:#000;overflow:hidden;font-family:inherit;direction:rtl;color:#eef1f6}' +
      '#adhan canvas{position:absolute;inset:0;width:100%;height:100%;display:block}' +
      '#adhan .ad-sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,16,25,.77) 0,rgba(11,16,25,0) 40%,rgba(11,16,25,0) 66%,rgba(11,16,25,.93) 100%);pointer-events:none}' +
      '#adhan .ad-t{position:absolute;left:0;right:0;top:calc(7.3% + env(safe-area-inset-top));text-align:center;text-shadow:0 2px 14px #000;pointer-events:none;padding:0 14px}' +
      '#adhan .ad-t small,#adhan .ad-t em{display:block;font-size:15px;font-style:normal;opacity:0}#adhan .ad-t small{font-weight:600}' +
      '#adhan .ad-t b{display:block;font-family:"Amiri","Scheherazade New",serif;font-weight:700;font-size:min(78px,19.5vw);line-height:1.25;opacity:0}' +
      '#adhan.j1 .ad-t b{font-size:min(64px,16vw);line-height:1.5}' +
      '#adhan .ad-hd{position:absolute;left:22px;right:22px;bottom:calc(142px + env(safe-area-inset-bottom));padding:13px 16px;text-align:center;background:rgba(11,16,25,.72);border:1px solid rgba(255,255,255,.11);border-radius:20px;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0}' +
      '#adhan .ad-hd span{display:block;font-size:11.5px;font-weight:700;color:var(--ac,#ffae5c)}#adhan .ad-hd p{margin:2px 0;font-family:"Amiri",serif;font-size:17px;line-height:1.8;max-height:9.2em;overflow:hidden}#adhan .ad-hd i{display:block;font-style:normal;font-size:11.5px;color:#aeb7c8}' +
      '#adhan .ad-v{position:absolute;left:0;right:0;bottom:calc(108px + env(safe-area-inset-bottom));text-align:center;font-size:13px;color:#e6e9f0;text-shadow:0 1px 8px #000;pointer-events:none}' +
      '#adhan .ad-bb{position:absolute;left:22px;right:22px;bottom:calc(38px + env(safe-area-inset-bottom));display:flex;gap:12px}' +
      '#adhan .ad-bb button{flex:1;min-width:0;height:54px;border-radius:18px;font:inherit;font-weight:700;font-size:15.5px;white-space:nowrap}' +
      '#adhan .ad-b1{background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.23);color:#eef1f6}' +
      '#adhan .ad-b{background:var(--ac,#ffae5c);border:0;color:var(--bg,#1a1208)}' +
      '@media (max-width:349px){#adhan .ad-bb{left:14px;right:14px;gap:8px}#adhan .ad-bb button{font-size:14px}#adhan .ad-hd{left:14px;right:14px}#adhan .ad-hd p{font-size:15.5px}}';
    document.head.appendChild(s);
  }
  function ez(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  function shot(i, lt) {
    var S = cf.S, s = S[i], W = cv.width, H = cv.height, AR = W / H, p = Math.max(0, Math.min(1, lt / s[6]));
    var cx = s[0] + (s[3] - s[0]) * p, cy = s[1] + (s[4] - s[1]) * p, z = s[2] * Math.pow(s[5] / s[2], p), h = IH / z, w = h * AR;
    if (w > IW) { w = IW; h = w / AR; }
    var x = Math.max(0, Math.min(IW - w, cx - w / 2)), y = Math.max(-PAD, Math.min(IH - h, cy - h / 2));
    if (y >= 0) g.drawImage(img, x, y, w, h, 0, 0, W, H);
    else { var k = H / h, d = -y * k; g.drawImage(img, x, 0, w, h + y, 0, d, W, H - d); g.save(); g.translate(0, d); g.scale(1, -1); g.drawImage(img, x, 0, w, -y, 0, 0, W, d + 1); g.restore(); }
  }
  function render(t) {
    var S = cf.S, W = cv.width, H = cv.height, first = t < TOTAL, tt = still ? 0 : t % TOTAL, i = 0, k;
    for (k = 0; k < S.length; k++) if (tt >= ST[k]) i = k;
    var lt = tt - ST[i], pv = (i - 1 + S.length) % S.length;
    g.globalAlpha = 1;
    if (lt < F && !(first && i === 0) && !still) { shot(pv, S[pv][6] - F + lt); g.globalAlpha = ez(lt / F); shot(i, lt); } else shot(i, lt);
    g.globalAlpha = 1;
    var R = Math.max(W, H), vg = g.createRadialGradient(W / 2, H / 2, R * .3, W / 2, H / 2, R * .64); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,8,.42)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    if (t < 6.2) {
      var o = ez(t / 1.6); if (o < 1) { g.fillStyle = 'rgba(0,0,0,' + (1 - o) + ')'; g.fillRect(0, 0, W, H); }
      var q = el.querySelector('.ad-t').children, a2 = ez((t - 1.6) / 2.2);
      q[0].style.opacity = ez((t - .8) / 1.6); q[1].style.opacity = a2; q[1].style.transform = 'translateY(' + ((1 - a2) * 10) + 'px)'; q[2].style.opacity = ez((t - 3) / 1.6);
      var hd = el.querySelector('.ad-hd'); if (hd) hd.style.opacity = ez((t - 4) / 2);
    } else if (!render.done) { render.done = 1; var q2 = el.querySelector('.ad-t').children; q2[0].style.opacity = q2[1].style.opacity = q2[2].style.opacity = 1; q2[1].style.transform = ''; var h2 = el.querySelector('.ad-hd'); if (h2) h2.style.opacity = 1; }
  }
  function frame(now) {
    if (!el) return;
    var t = (now - t0) / 1000;
    if (!still || t < 6.4 || !frame.sd) { try { render(t); } catch (e) {} if (still && t >= 6.4) frame.sd = 1; }
    if (cf.hd && t - hdT > 240) { hdT = t; setHadith(Math.floor(Date.now() / 240000)); }
    raf = requestAnimationFrame(frame);
  }
  function resize() { if (!cv) return; var r = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(innerWidth * r); cv.height = Math.round(innerHeight * r); frame.sd = 0; }
  function setHadith(n) {
    var hd = el && el.querySelector('.ad-hd'); if (!hd) return;
    var L = window.OCC_HADITH && window.OCC_HADITH.friday; if (!L || !L.length) { hd.style.display = 'none'; return; }
    var x = L[((n % L.length) + L.length) % L.length]; hd.querySelector('p').textContent = x.t; hd.querySelector('i').textContent = x.s;
  }
  /* الهزّ للإيقاف: مطفأ افتراضيًا، يُفعَّل من الإعدادات (notif.adhan.shake) */
  var jolts = [];
  function onMotion(e) {
    var a = e.accelerationIncludingGravity || e.acceleration; if (!a) return;
    var m = Math.sqrt((a.x || 0) * (a.x || 0) + (a.y || 0) * (a.y || 0) + (a.z || 0) * (a.z || 0));
    var now = Date.now(), d = Math.abs(m - (onMotion.p == null ? m : onMotion.p)); onMotion.p = m;
    if (d > 6) jolts.push(now);
    while (jolts.length && now - jolts[0] > 900) jolts.shift();
    if (jolts.length >= 3) { jolts = []; try { if (window.AndroidBridge && AndroidBridge.vibrate) AndroidBridge.vibrate('40'); else if (navigator.vibrate) navigator.vibrate(40); } catch (x) {} stop(); }
  }
  function app() { return window.AzkarApp || null; }
  function settings() { try { return app().G(); } catch (e) { return null; } }
  function stop(quiet) {
    if (!el) return; clearInterval(watch); cancelAnimationFrame(raf); removeEventListener('devicemotion', onMotion); removeEventListener('resize', resize);
    var e = el; el = null; e.style.transition = 'opacity .8s'; e.style.opacity = '0'; setTimeout(function () { e.remove(); }, 800);
    try { if (/^#\/adhan/.test(location.hash) && history.replaceState) history.replaceState(null, '', '#/'); } catch (x) {}
    if (quiet === true) { stopFn = null; return; }
    try { if (window.AndroidBridge && AndroidBridge.stopAdhan) AndroidBridge.stopAdhan(); } catch (x) {}
    if (stopFn) { try { stopFn(); } catch (x) {} stopFn = null; }
  }
  var curKey = '';
  function isFri() { try { var tz = settings().loc.tz; return window.Prayer && Prayer.isFriday(new Date(), tz); } catch (e) { return new Date().getDay() === 5; } }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lines(key) {
    var G = settings(), P = window.Prayer, tz = G && G.loc.tz, city = G ? String(G.loc.name || '').replace(/[ً-ْٰ]/g, '') : '', tm = '', dh = '';
    try { var t = P.timesFor(new Date(), G.loc, G.method, G.madhab); dh = P.fmtTime(t.dhuhr, tz); if (key === 'jum1') tm = P.fmtTime(new Date(+t.dhuhr - ((G.notif.jumua1 && G.notif.jumua1.min) || 30) * 60000), tz); else tm = P.fmtTime(t[key === 'jum2' ? 'dhuhr' : key], tz); } catch (e) {}
    if (key === 'jum1') return ['يوم الجمعة · تهيّأ للصلاة', 'الأذان الأول', (tm ? tm + ' · ' : '') + 'الجمعة ' + dh];
    if (key === 'jum2') return ['حان الآن وقت صلاة', 'الجمعة', (tm ? tm + ' · ' : '') + 'الأذان الثاني'];
    return ['حان الآن وقت صلاة', PLAIN[key], [tm, city].filter(Boolean).join(' · ')];
  }
  function voiceLabel(key) {
    try { var B = window.AndroidBridge, G = settings(), fj = key === 'fajr'; if (B && B.hasCustomAdhan && ((fj && B.hasCustomAdhan('fajr')) || (!fj && G.notif.adhan.voice === 'custom' && B.hasCustomAdhan('regular')))) return 'صوتك الخاص'; } catch (e) {}
    return 'أذان الحرم المكي';
  }
  function show(pr, opts) {
    opts = opts || {}; var j1 = pr === 'jumua1'; if (j1) pr = 'dhuhr'; pr = NAMES[pr] ? pr : 'isha';
    var key = j1 ? 'jum1' : (pr === 'dhuhr' && isFri() ? 'jum2' : pr);
    if (el) { if (curKey === key) return; stop(true); }
    curKey = key; prayer = pr; stopFn = opts.onStop; cf = CF[key]; css();
    var acc = 0; ST = []; cf.S.forEach(function (s) { ST.push(acc); acc += s[6] - F; }); TOTAL = acc; PAD = cf.pad || 0; render.done = 0; frame.sd = 0; hdT = 0;
    var G = settings(); still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) || !!(G && G.reduceMotion);
    var im = new Image(); img = im;
    im.onload = function () {
      if (img !== im) return;
      IW = im.naturalWidth || im.width; IH = im.naturalHeight || im.height;
      var L = lines(key);
      el = document.createElement('div'); el.id = 'adhan'; if (key === 'jum1') el.className = 'j1';
      el.innerHTML = '<canvas></canvas><div class="ad-sh"></div><div class="ad-t"><small>' + esc(L[0]) + '</small><b>' + esc(L[1]) + '</b><em>' + esc(L[2]) + '</em></div>' +
        (cf.hd ? '<div class="ad-hd" role="note"><span>حديث</span><p></p><i></i></div>' : '') +
        '<div class="ad-v">' + voiceLabel(key) + '</div><div class="ad-bb"><button type="button" class="ad-b1">' + (key === 'jum1' ? 'إعدادات الجمعة' : 'أذكار بعد الأذان') + '</button><button type="button" class="ad-b">إيقاف</button></div>';
      document.body.appendChild(el); cv = el.querySelector('canvas'); g = cv.getContext('2d');
      if (cf.hd) setHadith(Math.floor(Date.now() / 240000));
      el.querySelector('.ad-b').onclick = function () { stop(); };
      el.querySelector('.ad-b1').onclick = function () { var to = key === 'jum1' ? '#/settings' : '#/list/h13'; stop(stopFn ? undefined : true); location.hash = to; };
      addEventListener('resize', resize); resize();
      try { if (G && G.notif.adhan.shake) addEventListener('devicemotion', onMotion); } catch (e) {}
      t0 = performance.now();
      var B = window.AndroidBridge; if (B && B.adhanPlaying && !opts.onStop) { var tt = Date.now(); watch = setInterval(function () { try { if (Date.now() - tt > 6000 && !B.adhanPlaying()) stop(); } catch (e) {} }, 1500); }
      raf = requestAnimationFrame(frame);
    };
    im.src = 'img/adhan/' + cf.img + '.webp';
  }
  window.AdhanScreen = { show: show, stop: stop, NAMES: NAMES, _CF: CF, _state: function () { return el ? { key: curKey, total: TOTAL, still: still } : null; } };
})();
