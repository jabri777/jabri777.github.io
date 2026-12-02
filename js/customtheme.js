/* User-made themes: pick any photo, choose the crop (fixed screen aspect, never stretched), colours are derived from the picture.
   Image is stored in IndexedDB (never leaves the device); the theme colours live in settings (G().customThemes). */
(function (root) {
  'use strict';
  var T = root.Themes, DBN = 'azkar-themes', ST = 'img', URLS = {}, LIST = function () { return []; }, SAVE = function () {}, HOOK = {};
  var VARS = ['--bg', '--surf', '--surf2', '--bd', '--tx', '--mu', '--ac', '--ink', '--ac2', '--hero', '--hero-ink', '--pat', '--scheme', '--rb', '--ra', '--rt', '--rh', '--rs', '--photo', '--bgo'];

  /* ---------- colour helpers ---------- */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return [h, s, l];
  }
  function hsl2rgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360; var q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    function f(t) { t = (t + 1) % 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < .5) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; }
    return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255), Math.round(f(h - 1 / 3) * 255)];
  }
  function hex(c) { return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('').toUpperCase(); }
  function H(h, s, l) { return hsl2rgb(h, clamp(s, 0, 1), clamp(l, 0, 1)); }

  /* palette from pixel data (RGBA array of a small canvas) */
  function palette(px) {
    var n = px.length / 4, sr = 0, sg = 0, sb = 0, bins = [], i, k;
    for (k = 0; k < 24; k++) bins.push({ w: 0, h: 0, s: 0, l: 0 });
    var wsum = 0;
    for (i = 0; i < n; i++) {
      var r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2]; sr += r; sg += g; sb += b;
      var hsl = rgb2hsl(r, g, b);
      if (hsl[1] > .25 && hsl[2] > .18 && hsl[2] < .85) {
        var w = hsl[1] * (1 - Math.abs(hsl[2] - .5)), bi = Math.floor(hsl[0] / 15) % 24, B = bins[bi];
        B.w += w; B.h += hsl[0] * w; B.s += hsl[1] * w; B.l += hsl[2] * w; wsum += w;
      }
    }
    var mean = rgb2hsl(sr / n, sg / n, sb / n), luma = (0.2126 * sr + 0.7152 * sg + 0.0722 * sb) / n / 255;
    var order = bins.map(function (b, ix) { return { ix: ix, b: b }; }).sort(function (a, c) { return c.b.w - a.b.w; });
    var top = order[0].b, accH, accS;
    if (top.w > 0.5) { accH = top.h / top.w; accS = top.s / top.w; } else { accH = mean[0]; accS = Math.max(mean[1], .35); }
    var ac2H = (accH + 40) % 360;
    for (i = 1; i < order.length; i++) { var o = order[i].b; if (o.w > top.w * .25) { var hh = o.h / o.w, dd = Math.abs(((hh - accH + 540) % 360) - 180); if (dd > 40 && dd < 320) { ac2H = hh; break; } } }
    return { luma: luma, dark: luma < .5, bgH: mean[1] > .12 ? mean[0] : accH, bgS: mean[1], accH: accH, accS: clamp(accS, .5, .9), ac2H: ac2H };
  }

  /* palette -> full CSS variable set (same structure as the bundled photo themes) */
  function build(p) {
    var v = {}, d = p.dark, bh = p.bgH, bs = clamp(p.bgS, .22, .5), a, a2, bg, surf, surf2, bd, tx, mu, ink, rt, rh, rs, hero;
    if (d) {
      bg = H(bh, bs * .85, .075); surf = H(bh, bs * .8, .125); surf2 = H(bh, bs * .75, .18); bd = H(bh, bs * .6, .27);
      tx = H(bh, .3, .95); mu = H(bh, .22, .76); a = H(p.accH, p.accS, .66); a2 = H(p.ac2H, clamp(p.accS, .5, .85), .68); ink = bg;
      rt = H(bh, bs, .2); rh = H(p.accH, .7, .78); rs = H(bh, bs, .04);
      hero = 'linear-gradient(150deg,' + hex(H(p.accH, p.accS, .76)) + ',' + hex(H(p.accH, p.accS, .5)) + ' 70%,' + hex(H(p.accH, p.accS, .3)) + ')';
      v['--hero-ink'] = hex(bg);
    } else {
      bg = H(bh, bs * .8, .95); surf = H(bh, bs * .5, .99); surf2 = H(bh, bs * .6, .91); bd = H(bh, bs * .5, .82);
      tx = H(bh, .45, .11); mu = H(bh, .22, .34); a = H(p.accH, p.accS, .34); a2 = H(p.ac2H, clamp(p.accS, .5, .85), .42); ink = H(bh, .3, .99);
      rt = H(bh, bs * .5, .98); rh = H(p.accH, .6, .2); rs = H(bh, .5, .08);
      hero = 'linear-gradient(150deg,' + hex(H(p.accH, p.accS, .5)) + ',' + hex(H(p.accH, p.accS, .3)) + ' 75%)';
      v['--hero-ink'] = '#FFFFFF';
    }
    v['--bg'] = hex(bg); v['--surf'] = hex(surf); v['--surf2'] = hex(surf2); v['--bd'] = hex(bd); v['--tx'] = hex(tx); v['--mu'] = hex(mu);
    v['--ac'] = hex(a); v['--ink'] = hex(ink); v['--ac2'] = hex(a2); v['--hero'] = hero; v['--pat'] = d ? '.10' : '.07'; v['--scheme'] = d ? 'dark' : 'light';
    v['--rb'] = bg.join(','); v['--ra'] = (d ? a : H(p.accH, p.accS, .5)).join(','); v['--rt'] = rt.join(','); v['--rh'] = rh.join(','); v['--rs'] = rs.join(',');
    v['--bgo'] = d ? '.88' : '.90';
    return { vars: v, dark: d, sw: [hex(bg), hex(d ? surf2 : surf), hex(a)] };
  }

  /* ---------- IndexedDB ---------- */
  function db() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open(DBN, 1); r.onupgradeneeded = function () { r.result.createObjectStore(ST); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    });
  }
  function idb(mode, fn) { return db().then(function (d) { return new Promise(function (res, rej) { var t = d.transaction(ST, mode), s = t.objectStore(ST), q = fn(s); t.oncomplete = function () { res(q && q.result); }; t.onerror = function () { rej(t.error); }; }); }); }
  function putImg(id, blob) { return idb('readwrite', function (s) { return s.put(blob, id); }); }
  function getImg(id) { return idb('readonly', function (s) { return s.get(id); }); }
  function delImg(id) { return idb('readwrite', function (s) { return s.delete(id); }); }

  /* ---------- registration into Themes / Scenes ---------- */
  function sceneSvg(id, url, v) {
    var bg = (v && v['--bg']) || '#101820', ac = (v && v['--ac']) || '#E2BD6B';
    var img = url ? '<image href="' + url + '" x="0" y="0" width="360" height="168" preserveAspectRatio="xMidYMid slice"/>' : '<defs><linearGradient id="cg' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ac + '" stop-opacity=".5"/><stop offset="1" stop-color="' + bg + '"/></linearGradient></defs><rect width="360" height="168" fill="url(#cg' + id + ')"/>';
    return '<svg viewBox="0 0 360 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + img + '<rect width="360" height="168" fill="#000" opacity=".18"/></svg>';
  }
  function register(c) {
    if (!T) return;
    var ex = T.BY_ID[c.id], ent = { id: c.id, name: c.name, dark: c.dark, sw: c.sw, note: 'ثيمي الخاص', art: 1, custom: true, vars: c.vars };
    if (ex) { Object.assign(ex, ent); } else { T.THEMES.push(ent); T.BY_ID[c.id] = ent; }
    if (root.Scenes) root.Scenes.SC[c.id] = { t: 'اذْكُرُوا اللهَ كَثِيرًا', s: 'لَعَلَّكُمْ تُفْلِحُونَ', l: !c.dark, svg: sceneSvg(c.id, (c.opts && c.opts.scene === false) ? null : URLS[c.id], c.vars) };
  }
  function unregister(id) {
    if (!T) return; delete T.BY_ID[id]; for (var i = T.THEMES.length - 1; i >= 0; i--) if (T.THEMES[i].id === id) T.THEMES.splice(i, 1);
    if (root.Scenes) delete root.Scenes.SC[id];
    if (URLS[id]) { URL.revokeObjectURL(URLS[id]); delete URLS[id]; }
  }
  function photoVars(c) { var v = Object.assign({}, c.vars); if (URLS[c.id]) v['--photo'] = 'url("' + URLS[c.id] + '")'; return v; }

  /* sets html attributes for any theme id (custom ones reuse the photo-theme layout of "emerald" with inline variables) */
  function apply(tid) {
    var el = document.documentElement, t = T && T.BY_ID[tid];
    VARS.forEach(function (k) { el.style.removeProperty(k); });
    if (t && t.custom) {
      var v = photoVars(t); Object.keys(v).forEach(function (k) { el.style.setProperty(k, v[k]); });
      el.setAttribute('data-theme', 'emerald'); el.setAttribute('data-custom', tid); return true;
    }
    el.removeAttribute('data-custom'); el.setAttribute('data-theme', tid); return false;
  }

  function init(opts) {
    LIST = opts.list; SAVE = opts.save; HOOK = opts;
    LIST().forEach(register);
    // images load asynchronously; when ready refresh the theme so the photo appears
    if (!LIST().length || typeof indexedDB === 'undefined') return;
    Promise.all(LIST().map(function (c) { return getImg(c.id).then(function (b) { if (b) URLS[c.id] = URL.createObjectURL(b); }).catch(function () {}); })).then(function () {
      LIST().forEach(register); if (HOOK.onReady) HOOK.onReady();
    });
  }

  /* ---------- picking + cropping UI ---------- */
  function loadBitmap(file) {
    if (root.createImageBitmap) return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return viaImg(file); });
    return viaImg(file);
  }
  function viaImg(file) {
    return new Promise(function (res, rej) { var u = URL.createObjectURL(file), im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = u; });
  }
  function dims(b) { return { w: b.width || b.naturalWidth, h: b.height || b.naturalHeight }; }

  /* auto crop: slide a window of the frame aspect over the picture and keep the busiest/most colourful one */
  function autoCrop(bmp, ar) {
    var d = dims(bmp), W = 96, sc = W / d.w, H2 = Math.max(8, Math.round(d.h * sc)), c = document.createElement('canvas'); c.width = W; c.height = H2;
    var x = c.getContext('2d'); x.drawImage(bmp, 0, 0, W, H2); var px = x.getImageData(0, 0, W, H2).data, sal = new Float32Array(W * H2), i, j;
    for (j = 1; j < H2 - 1; j++) for (i = 1; i < W - 1; i++) {
      var p = (j * W + i) * 4, g = function (q) { return px[q] * .3 + px[q + 1] * .59 + px[q + 2] * .11; };
      var gx = g(p + 4) - g(p - 4), gy = g(p + W * 4) - g(p - W * 4), hs = rgb2hsl(px[p], px[p + 1], px[p + 2]);
      sal[j * W + i] = Math.sqrt(gx * gx + gy * gy) + hs[1] * 30;
    }
    var cw, ch; if (d.w / d.h > ar) { ch = H2; cw = ch * ar; } else { cw = W; ch = cw / ar; }
    cw = Math.floor(cw); ch = Math.floor(ch); var best = -1, bx = 0, by = 0, sx, sy, tot;
    var stepx = Math.max(1, Math.floor((W - cw) / 24)), stepy = Math.max(1, Math.floor((H2 - ch) / 24));
    for (sy = 0; sy <= H2 - ch; sy += stepy) for (sx = 0; sx <= W - cw; sx += stepx) {
      tot = 0; for (j = sy; j < sy + ch; j += 2) for (i = sx; i < sx + cw; i += 2) tot += sal[j * W + i];
      var cx = (sx + cw / 2) / W - .5, cy = (sy + ch / 2) / H2 - .5; tot *= 1 - (cx * cx + cy * cy) * .35;
      if (tot > best) { best = tot; bx = sx; by = sy; }
    }
    return { x: bx / sc, y: by / sc, w: cw / sc, h: ch / sc };
  }

  function sheet(html) { var el = document.createElement('div'); el.className = 'ctov'; el.innerHTML = html; document.body.appendChild(el); return el; }

  function pick(done) {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.style.cssText = 'position:fixed;left:-9999px;opacity:0';
    document.body.appendChild(inp);
    inp.onchange = function () { var f = inp.files && inp.files[0]; inp.remove(); if (f) crop(f, done); };
    inp.click();
  }

  function crop(file, done) {
    loadBitmap(file).then(function (bmp) {
      var d = dims(bmp), AR = Math.min(.75, Math.max(.4, window.innerWidth / window.innerHeight));  // the real screen shape (limited to a sane range)
      if (d.w < 200 || d.h < 200) { if (HOOK.toast) HOOK.toast('الصورة صغيرة جدًّا، اختر صورة أكبر'); return; }
      var ov = sheet('<div class="ctb"><div class="ctt"><b>اِقْتَصَّ الصُّورَة</b><small>اسحب الصورة لتحديد الجزء الظاهر · الإطار بنسبة شاشتك فلا تتمدد الصورة</small></div>' +
        '<div class="ctfr" id="ctfr"><canvas id="ctcv"></canvas><div class="ctgrid"></div></div>' +
        '<div class="ctctl"><label>التَّكْبِير<input id="ctz" type="range" min="1" max="4" step="0.01" value="1"></label>' +
        '<div class="ctrow"><button class="btn ghost" id="ctauto">اقتراح تلقائي</button><button class="btn ghost" id="ctcancel">إلغاء</button><button class="btn" id="ctnext">التالي</button></div></div></div>');
      var fr = ov.querySelector('#ctfr'), cv = ov.querySelector('#ctcv'), z = ov.querySelector('#ctz');
      var maxH = window.innerHeight - 250, fw = Math.min(window.innerWidth - 40, maxH * AR), fh = fw / AR;
      fr.style.width = fw + 'px'; fr.style.height = fh + 'px'; var dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(fw * dpr); cv.height = Math.round(fh * dpr); cv.style.width = fw + 'px'; cv.style.height = fh + 'px';
      // view = crop rect in source pixels (always frame aspect)
      var base = (d.w / d.h > AR) ? { w: d.h * AR, h: d.h } : { w: d.w, h: d.w / AR }, V = { x: 0, y: 0, w: base.w, h: base.h };
      function fit() { V.w = clamp(V.w, 10, base.w); V.h = V.w / AR; V.x = clamp(V.x, 0, d.w - V.w); V.y = clamp(V.y, 0, d.h - V.h); }
      function draw() { fit(); var x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, V.x, V.y, V.w, V.h, 0, 0, cv.width, cv.height); }
      function setAuto() { var c = autoCrop(bmp, AR); V = { x: c.x, y: c.y, w: c.w, h: c.h }; z.value = (base.w / V.w).toFixed(2); draw(); }
      function zoomTo(k, cx, cy) { var nx = V.x + V.w * cx, ny = V.y + V.h * cy; V.w = base.w / k; V.h = V.w / AR; V.x = nx - V.w * cx; V.y = ny - V.h * cy; draw(); }
      setAuto();
      z.oninput = function () { zoomTo(+z.value, .5, .5); };
      var pts = {}, lastD = 0;
      fr.onpointerdown = function (e) { fr.setPointerCapture(e.pointerId); pts[e.pointerId] = { x: e.clientX, y: e.clientY }; lastD = 0; };
      fr.onpointermove = function (e) {
        var p = pts[e.pointerId]; if (!p) return; var ids = Object.keys(pts);
        if (ids.length >= 2) {
          var a = pts[ids[0]], b = pts[ids[1]]; if (ids[0] == e.pointerId) a = { x: e.clientX, y: e.clientY }; else b = { x: e.clientX, y: e.clientY };
          var dd = Math.hypot(a.x - b.x, a.y - b.y); if (lastD) { var k = clamp((base.w / V.w) * dd / lastD, 1, 4); z.value = k; zoomTo(k, .5, .5); } lastD = dd;
        } else { var kx = V.w / fw; V.x -= (e.clientX - p.x) * kx; V.y -= (e.clientY - p.y) * kx; draw(); }
        pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      };
      fr.onpointerup = fr.onpointercancel = function (e) { delete pts[e.pointerId]; lastD = 0; };
      fr.onwheel = function (e) { e.preventDefault(); var k = clamp((base.w / V.w) * (e.deltaY < 0 ? 1.08 : .92), 1, 4); z.value = k; zoomTo(k, .5, .5); };
      ov.querySelector('#ctauto').onclick = setAuto;
      ov.querySelector('#ctcancel').onclick = function () { ov.remove(); };
      ov.querySelector('#ctnext').onclick = function () { fit(); finish(bmp, V, ov, done); };
    }).catch(function () { if (HOOK.toast) HOOK.toast('تعذّر فتح هذه الصورة'); });
  }

  /* palette + user choices -> final variable set */
  var HUES = [['auto', 'من الصورة', null], ['gold', 'ذهبي', 42], ['green', 'أخضر', 158], ['blue', 'أزرق', 205], ['rose', 'وردي', 340], ['violet', 'بنفسجي', 268], ['orange', 'برتقالي', 20]];
  function buildWith(pal, o) {
    o = o || {}; var p = Object.assign({}, pal);
    if (o.dark === true || o.dark === false) p.dark = o.dark;
    if (typeof o.hue === 'number') { p.accH = o.hue; p.ac2H = (o.hue + 40) % 360; p.accS = Math.max(p.accS, .6); }
    var t = build(p);
    if (typeof o.clarity === 'number') t.vars['--bgo'] = (.97 - clamp(o.clarity, 0, 100) * .0062).toFixed(3);
    if (o.pat === false) t.vars['--pat'] = '0';
    return t;
  }
  function clarityOf(t, o) { return typeof o.clarity === 'number' ? o.clarity : Math.round((.97 - parseFloat(t.vars['--bgo'])) / .0062); }

  /* the "what should show" screen: live mini-preview + controls. st = { url, pal, opts, name } */
  function editor(ov, st, onSave, onCancel) {
    var o = st.opts, box = ov.querySelector('.ctb');
    var pw = Math.min(170, window.innerWidth * .42), ph = Math.round(pw / Math.min(.75, Math.max(.4, window.innerWidth / window.innerHeight)));
    function chips(name, arr, cur) { return arr.map(function (x) { return '<button type="button" class="ctchip' + (x[0] === cur ? ' on' : '') + '" data-' + name + '="' + x[0] + '">' + (x[3] ? '<i style="background:' + x[3] + '"></i>' : '') + x[1] + '</button>'; }).join(''); }
    var curHue = typeof o.hue === 'number' ? HUES.filter(function (h) { return h[2] === o.hue; })[0][0] : 'auto';
    var hueArr = HUES.map(function (h) { return [h[0], h[1], h[2], h[2] === null ? null : hex(H(h[2], .7, .55))]; });
    box.innerHTML = '<div class="ctt"><b>خَصِّصْ ثِيمَك</b><small>اختر ما يظهر في التطبيق · المعاينة تتغيّر فورًا</small></div>' +
      '<div class="ctpv" id="ctpv" style="width:' + pw + 'px;height:' + ph + 'px"><div class="ctpv-ph"></div><div class="ctpv-ov"></div><div class="ctpv-sc"></div><div class="ctpv-cd"><b></b><i></i><u></u></div><div class="ctpv-nv"></div></div>' +
      '<div class="ctctl">' +
      '<label>وُضُوحُ الصُّورَةِ في الخلفية<input id="ctcl" type="range" min="0" max="100" step="1"></label>' +
      '<label class="ctck"><input id="ctsc" type="checkbox"> إظهار الصورة في أعلى الصفحة الرئيسية</label>' +
      '<label class="ctck"><input id="ctpt" type="checkbox"> إظهار الزخارف الإسلامية الخفيفة</label>' +
      '<div class="ctlab">المظهر</div><div class="ctchips" id="ctmode">' + chips('m', [['auto', 'من الصورة'], ['dark', 'داكن'], ['light', 'فاتح']], o.dark === true ? 'dark' : (o.dark === false ? 'light' : 'auto')) + '</div>' +
      '<div class="ctlab">لَوْنُ التَّمْيِيز</div><div class="ctchips" id="cthue">' + chips('h', hueArr, curHue) + '</div>' +
      '<label>اسم الثيم<input id="ctname" type="text" maxlength="24" placeholder="مثال: غروب الصحراء" autocomplete="off"></label>' +
      '<div class="ctrow"><button class="btn ghost" id="ctcancel">إلغاء</button><button class="btn" id="ctsave">حفظ</button></div></div>';
    var nm = box.querySelector('#ctname'); nm.value = st.name || '';
    var cl = box.querySelector('#ctcl'), sc = box.querySelector('#ctsc'), pt = box.querySelector('#ctpt');
    function paint() {
      var t = buildWith(st.pal, o), v = t.vars, pv = box.querySelector('#ctpv'), q = function (c) { return pv.querySelector(c); };
      q('.ctpv-ph').style.cssText = 'background:url("' + st.url + '") center/cover';
      q('.ctpv-ov').style.background = 'rgba(' + v['--rb'] + ',' + v['--bgo'] + ')';
      q('.ctpv-sc').style.cssText = o.scene === false ? 'background:' + v['--hero'] : 'background:url("' + st.url + '") center/cover';
      var cd = q('.ctpv-cd'); cd.style.background = v['--surf']; cd.style.borderColor = v['--bd'];
      cd.querySelector('b').style.background = v['--tx']; cd.querySelector('i').style.background = v['--mu']; cd.querySelector('u').style.background = v['--ac'];
      q('.ctpv-nv').style.background = v['--surf']; q('.ctpv-nv').style.boxShadow = 'inset 0 -3px 0 ' + v['--ac'];
      pv.style.setProperty('--ptn', o.pat === false ? 0 : v['--pat']);
      var sw = box.querySelector('.ctsw'); if (sw) sw.remove();
      st.t = t;
    }
    var t0 = buildWith(st.pal, o); cl.value = clarityOf(t0, o); sc.checked = o.scene !== false; pt.checked = o.pat !== false;
    cl.oninput = function () { o.clarity = +cl.value; paint(); };
    sc.onchange = function () { o.scene = sc.checked; paint(); };
    pt.onchange = function () { o.pat = pt.checked; paint(); };
    function pickChip(boxSel, attr, fn) { box.querySelector(boxSel).onclick = function (e) { var b = e.target.closest('.ctchip'); if (!b) return; [].forEach.call(box.querySelectorAll(boxSel + ' .ctchip'), function (x) { x.classList.remove('on'); }); b.classList.add('on'); fn(b.getAttribute(attr)); paint(); }; }
    pickChip('#ctmode', 'data-m', function (m) { if (m === 'auto') delete o.dark; else o.dark = m === 'dark'; });
    pickChip('#cthue', 'data-h', function (h) { var e = HUES.filter(function (x) { return x[0] === h; })[0]; if (e[2] === null) delete o.hue; else o.hue = e[2]; });
    paint();
    box.querySelector('#ctcancel').onclick = function () { if (onCancel) onCancel(); ov.remove(); };
    box.querySelector('#ctsave').onclick = function () { st.name = (nm.value || '').trim(); onSave(st, ov); };
  }

  function finish(bmp, V, ov, done) {
    // export at the picture's own resolution (no down-scaling unless larger than 2560 px on the long side)
    var scale = Math.min(1, 2560 / Math.max(V.w, V.h)), ow = Math.round(V.w * scale), oh = Math.round(V.h * scale), c = document.createElement('canvas'); c.width = ow; c.height = oh;
    var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, V.x, V.y, V.w, V.h, 0, 0, ow, oh);
    var sm = document.createElement('canvas'); sm.width = 64; sm.height = Math.round(64 * oh / ow); sm.getContext('2d').drawImage(c, 0, 0, sm.width, sm.height);
    var pal = palette(sm.getContext('2d').getImageData(0, 0, sm.width, sm.height).data);
    c.toBlob(function (blob) {
      if (!blob) { if (HOOK.toast) HOOK.toast('تعذّر حفظ الصورة'); return; }
      var url = URL.createObjectURL(blob), st = { url: url, pal: pal, opts: {}, name: '' };
      editor(ov, st, function (s, ov2) {
        var name = s.name || 'ثيمي ' + (LIST().length + 1), id = 'u' + Date.now().toString(36), t = s.t || buildWith(s.pal, s.opts);
        putImg(id, blob).then(function () {
          URLS[id] = url; var rec = { id: id, name: name, dark: t.dark, sw: t.sw, vars: t.vars, pal: s.pal, opts: s.opts }; LIST().push(rec); SAVE(); register(rec); ov2.remove(); if (done) done(rec);
        }).catch(function () { if (HOOK.toast) HOOK.toast('التخزين ممتلئ أو غير متاح'); });
      }, function () { URL.revokeObjectURL(url); });
    }, 'image/webp', 0.96);
  }

  /* re-open the "what should show" screen for an existing custom theme */
  function customize(id, done) {
    var l = LIST(), rec = l.filter(function (c) { return c.id === id; })[0]; if (!rec || !URLS[id]) { if (HOOK.toast) HOOK.toast('تعذّر فتح الثيم'); return; }
    function open(pal) {
      var st = { url: URLS[id], pal: pal, opts: Object.assign({}, rec.opts || {}), name: rec.name };
      var ov = sheet('<div class="ctb"></div>');
      editor(ov, st, function (s, ov2) {
        var t = s.t || buildWith(s.pal, s.opts);
        rec.name = s.name || rec.name; rec.pal = s.pal; rec.opts = s.opts; rec.vars = t.vars; rec.dark = t.dark; rec.sw = t.sw;
        SAVE(); register(rec); ov2.remove(); if (done) done(rec);
      });
    }
    if (rec.pal) return open(rec.pal);
    // older themes saved before this screen existed: rebuild the palette from the stored picture
    getImg(id).then(function (blob) { return loadBitmap(blob); }).then(function (bmp) {
      var d = dims(bmp), sm = document.createElement('canvas'); sm.width = 64; sm.height = Math.max(8, Math.round(64 * d.h / d.w)); sm.getContext('2d').drawImage(bmp, 0, 0, sm.width, sm.height);
      open(palette(sm.getContext('2d').getImageData(0, 0, sm.width, sm.height).data));
    }).catch(function () { if (HOOK.toast) HOOK.toast('تعذّر فتح الصورة'); });
  }

  function remove(id) {
    var l = LIST(), i = l.map(function (c) { return c.id; }).indexOf(id); if (i < 0) return Promise.resolve();
    l.splice(i, 1); SAVE(); unregister(id); return delImg(id).catch(function () {});
  }

  root.CustomTheme = { customize: customize, buildWith: buildWith, init: init, apply: apply, pick: pick, remove: remove, register: register, palette: palette, build: build, autoCrop: autoCrop };
})(typeof window !== 'undefined' ? window : globalThis);
