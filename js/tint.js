/* ألوان الثيم بيد المستخدم (v103): درجة اللون + قوّته، مع حدود تباين تضمن وضوح القراءة دائمًا.
   لا يغيّر الصور ولا الخلفيات؛ يغيّر لون التمييز (الذهبي الأصلي) في كل البرنامج. الإعداد: G().tint = {on, h, s} */
(function (root) {
  'use strict';
  var DEF = { h: 41, s: 70 }, VARS = ['--g1', '--g2', '--g3', '--g4', '--g5', '--g1c', '--g2c', '--g3c', '--g4c'], AV = ['--ac', '--ac2', '--ra', '--rh'], set = false;
  var PRESETS = [['الذهبي', 41, 70], ['العنبري', 28, 82], ['الوردي', 345, 62], ['البنفسجي', 268, 58], ['السماوي', 205, 70], ['الفيروزي', 174, 62], ['الأخضر', 138, 52], ['الفضي', 215, 10]];
  function hsl(h, s, l) { h = ((h % 360) + 360) % 360 / 360; var q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    function f(t) { t = (t + 1) % 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < .5) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; }
    return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255), Math.round(f(h - 1 / 3) * 255)]; }
  function lum(c) { var a = c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
  function cr(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function hex(c) { return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('').toUpperCase(); }
  var DARKBG = [12, 24, 36], LIGHTBG = [243, 239, 230];
  /* يحسب الألوان المشتقة. الفاتح على الداكن: تباين ≥ 7. الداكن على الفاتح: تباين ≥ 5.5 */
  function derive(h, s, pale) {
    var S = Math.max(0, Math.min(100, s)) / 100 * .95, d = 0, c1, L0 = pale ? .13 : 0;   // pale: درجة أفتح (كريمي) حين يكون الأساسي نفسه قريبًا من الذهبي
    for (; d <= .3; d += .01) { c1 = hsl(h, S, .65 + L0 + d); if (cr(c1, DARKBG) >= 7) break; }
    var g1 = hsl(h, S, Math.min(.9, .65 + L0 + d)), g2 = hsl(h, Math.min(1, S * 1.15), Math.min(.93, .75 + L0 + d)), g3 = hsl(h, S * .95, Math.min(.86, .59 + L0 + d * .8));
    var e = 0, a;
    for (; e <= .25; e += .01) { a = hsl(h, Math.min(1, S * 1.05), .31 - e); if (cr(a, LIGHTBG) >= 5.5) break; }
    return { g1: g1, g2: g2, g3: g3, g4: hsl(h, S * .9, .50 - e), g5: hsl(h, S * .95, .44 - e), acL: hsl(h, Math.min(1, S * 1.05), .31 - e) };
  }
  /* ---------- v107: «ثيمي» — المستخدم يختار لونًا أساسيًا واحدًا للخلفية والبطاقات، والباقي يُشتق بقواعد دائرة الألوان ----------
     الإعداد: G().theme === 'mine' و G().base = {h, s}. يعمل فوق الثيم الأساسي الداكن. */
  var BVARS = ['--bg', '--surf', '--surf2', '--bd', '--tx', '--mu', '--ink', '--rb', '--rt', '--rs', '--glb', '--glc', '--b0c', '--b1c', '--b1', '--b2', '--hero', '--hero-ink', '--l0', '--l1', '--l2', '--mh', '--ms'], bset = false;
  var BDEF = { h: 348, s: 55 };
  var BPRESETS = [['الخمري', 348, 55], ['البني', 22, 48], ['الزيتي', 88, 42], ['الأخضر', 152, 50], ['الفيروزي', 186, 55], ['الكحلي', 214, 55], ['البنفسجي', 268, 50], ['الفحمي', 220, 8]];
  function warm(h) { h = ((h % 360) + 360) % 360; return h >= 300 || h < 70; }
  /* لون التمييز المناسب للون الأساسي (دائرة الألوان): الذهبي الدافئ مكمّل للأزرق والأخضر ومجاور دافئ للأحمر والخمري؛
     وإذا كان الأساسي نفسه في منطقة الذهبي/البني نفصل بالإضاءة لا بالصبغة: كريمي فاتح قليل التشبّع؛ ومع البنفسجي شمبانيا مائلة للوردي. */
  function autoAccent(h, s) {
    h = ((h % 360) + 360) % 360; if (s < 14) return { h: 41, s: 62 };                 // رمادي/فحمي: الذهبي الأصلي
    if (h >= 18 && h < 70) return { h: 46, s: 34, pale: 1 };                          // بني/برتقالي/أصفر: كريمي
    if (h >= 70 && h < 170) return { h: 44, s: 70 };                                  // أخضر
    if (h >= 170 && h < 255) return { h: 41, s: 70 };                                 // فيروزي/أزرق
    if (h >= 255 && h < 300) return { h: 34, s: 60 };                                 // بنفسجي
    return { h: 40, s: 72 };                                                          // وردي/أحمر/خمري
  }
  function baseDerive(h, s) {
    var k = Math.max(0, Math.min(100, s)) / 100, w = warm(h) && k > .14;
    /* الإضاءة تُضبط بالسطوع الحقيقي لا برقم الإضاءة: الأصفر والأخضر أسطع من الأزرق عند الرقم نفسه، فنُعتّمهما حتى تساوي سطوح الثيم الأزرق الأصلي ويبقى النص واضحًا */
    function cap(sat, L, ref) { var c = hsl(h, sat, L), n = 0; while (lum(c) > ref && L > .02 && n++ < 60) { L -= .004; c = hsl(h, sat, L); } return c; }
    var o = { bg: cap(Math.min(.55, .9 * k), .075, .0090), surf: cap(.8 * k, .125, .0185), surf2: cap(.72 * k, .18, .0340), bd: cap(.58 * k, .27, .0720), rs: cap(Math.min(.6, .9 * k), .04, .0045),
      b1: hsl(h, Math.min(1, k), .80), b2: hsl(h, .8 * k, .88), glc: hsl(h, .8 * k, .86), mu: hsl(h, .36 * k, .78), tx: w ? hsl(32, .50, .93) : hsl(h, .30 * Math.min(1, k * 1.8), .95), acc: autoAccent(h, s), warm: w };
    return o;
  }
  function baseCur() { var g = root.AzkarApp && root.AzkarApp.G ? root.AzkarApp.G() : null; return g && g.theme === 'mine' && g.base && typeof g.base.h === 'number' ? g.base : null; }
  function clear() { try { document.documentElement.classList.remove('mine'); } catch (e0) {} var st = document.documentElement.style; VARS.forEach(function (v) { st.removeProperty(v); }); if (set) { AV.forEach(function (v) { st.removeProperty(v); }); set = false; } if (bset) { BVARS.forEach(function (v) { st.removeProperty(v); }); bset = false; } }
  function cur() { var g = root.AzkarApp && root.AzkarApp.G ? root.AzkarApp.G() : null; return g && g.tint && g.tint.on ? g.tint : null; }
  /* لوحة تدريج الصورة نحو اللون الأساسي: [ظل، وسط، تمييز، إضاءة عليا، قوة، رفع] */
  function imgPal(b) { b = b || baseCur(); if (!b) return null; var k = Math.max(0, Math.min(100, b.s)) / 100, a = cur() || autoAccent(b.h, b.s), c = derive(+a.h, +a.s, a.pale);
    return { key: 'b' + Math.round(b.h) + '_' + Math.round(b.s) + '_' + Math.round(a.h) + '_' + Math.round(a.s), pal: [hex(hsl(b.h, Math.min(.7, .2 + .8 * k), .035)), hex(hsl(b.h, Math.min(.8, 1.1 * k), .27)), hex(c.g1), warm(b.h) ? '#FFE6D2' : hex(hsl(b.h, .35, .92)), .80, 1.0] }; }
  var imgT = null;
  function syncImg(now) { clearTimeout(imgT); var run = function () { try { if (root.ThemeImg && ThemeImg.setTint) { var p = imgPal(); ThemeImg.setTint(p ? p.pal : null, p ? p.key : ''); } } catch (e) {} }; if (now) run(); else imgT = setTimeout(run, 380); }
  function apply(t, b, live) {
    var st = document.documentElement.style; b = b || baseCur(); clear();
    if (b) {
      var B = baseDerive(+b.h, +b.s), J = function (c) { return c.join(','); };
      st.setProperty('--bg', hex(B.bg)); st.setProperty('--surf', hex(B.surf)); st.setProperty('--surf2', hex(B.surf2)); st.setProperty('--bd', hex(B.bd)); st.setProperty('--tx', hex(B.tx)); st.setProperty('--mu', hex(B.mu)); st.setProperty('--ink', hex(B.bg));
      st.setProperty('--rb', J(B.bg)); st.setProperty('--rt', J(B.surf2)); st.setProperty('--rs', J(B.rs)); st.setProperty('--b0c', J(B.bg)); st.setProperty('--b1c', J(B.b1)); st.setProperty('--b1', hex(B.b1)); st.setProperty('--b2', hex(B.b2));
      st.setProperty('--glb', 'rgba(' + J(B.b1) + ',.17)'); st.setProperty('--glc', hex(B.glc)); st.setProperty('--hero-ink', hex(B.bg)); st.setProperty('--l0', hex(B.bg.map(function (v, i) { return Math.round((v + B.surf[i]) / 2); }))); st.setProperty('--l1', hex(B.surf)); st.setProperty('--l2', hex(B.surf2)); st.setProperty('--mh', String(Math.round(+b.h))); st.setProperty('--ms', Math.round(Math.max(0, Math.min(100, +b.s)) * .8) + '%'); bset = true;
      document.documentElement.classList.add('mine');
      if (!(t || cur())) t = B.acc;                                                    // لون التمييز تلقائي ما لم يختره المستخدم
    }
    syncImg(!live);
    t = t || cur(); if (!t) return;
    var c = derive(+t.h, +t.s, t.pale), light = document.documentElement.getAttribute('data-scheme') === 'light';
    st.setProperty('--g1', hex(c.g1)); st.setProperty('--g2', hex(c.g2)); st.setProperty('--g3', hex(c.g3)); st.setProperty('--g4', hex(c.g4)); st.setProperty('--g5', hex(c.g5));
    st.setProperty('--g1c', c.g1.join(',')); st.setProperty('--g2c', c.g2.join(',')); st.setProperty('--g3c', c.g3.join(',')); st.setProperty('--g4c', c.g4.join(','));
    st.setProperty('--ac', hex(light ? c.acL : c.g1)); st.setProperty('--ac2', hex(light ? c.g5 : c.g2)); st.setProperty('--ra', (light ? c.g4 : c.g1).join(',')); st.setProperty('--rh', (light ? c.g5 : c.g2).join(',')); set = true;
  }
  root.Tint = { baseDerive: baseDerive, baseCur: baseCur, autoAccent: autoAccent, imgPal: imgPal, hsl: hsl, BDEF: BDEF, BPRESETS: BPRESETS, apply: apply, clear: clear, derive: derive, hex: hex, cr: cr, DEF: DEF, PRESETS: PRESETS, DARKBG: DARKBG, LIGHTBG: LIGHTBG };
})(window);
