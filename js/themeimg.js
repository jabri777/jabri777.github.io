/* صورة الثيم الأساسية بيد المستخدم: يختار صورة واحدة فتُستعمل للثيم الأساسي، وتُشتقّ منها تلقائيًا
   نسخ المواسم (رمضان، العيد، الأشهر الحرم) والزمردي بتدريج لوني يتبع ألوان كل ثيم.
   كل شيء يُحفظ في الجهاز (IndexedDB) ولا يخرج منه. نفس خوارزمية tools/recolor_themes.py. */
(function (root) {
  'use strict';
  var DBN = 'azkar-baseimg', ST = 'img', URLS = {}, READY = false, WAIT = [], FLAG = 'azkar.uimg';
  var NEED = { w: 1080, h: 1920, minW: 720, minH: 1280 };
  // id: [ظل, وسط, تمييز, إضاءة عليا, قوة التدريج, رفع الإضاءة]  (aqsa = الصورة كما هي)
  var PAL = { ramadan: ['#050A18', '#1D2D50', '#F4B860', '#FFE2B0', .84, 1.00], eidfitr: ['#06131A', '#1C5A6C', '#F6C36B', '#FFE9BE', .80, 1.14], sacred: ['#0E0406', '#7A1C28', '#F47C80', '#FFD3CC', .82, 1.00], emerald: ['#04140F', '#18423A', '#E2BD6B', '#F5E2AE', .82, 1.02] };
  var ALIAS = { muharram: 'sacred', rajab: 'sacred', qidah: 'sacred', hijjah: 'sacred', night: 'aqsa' };
  var CSSIDS = ['aqsa', 'day', 'night', 'emerald', 'ramadan', 'eidfitr', 'sacred', 'muharram', 'rajab', 'qidah', 'hijjah'];
  function hx(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function lut(p) {
    var d = hx(p[0]), m = hx(p[1]), a = hx(p[2]), hi = hx(p[3]), st = [[0, d], [.22, mix(d, m, .55)], [.48, mul(mix(m, a, .28), .92)], [.74, mul(a, .96)], [1, hi]], L = new Float32Array(256 * 3), i, k;
    for (i = 0; i < 256; i++) {
      var l = Math.pow(Math.min(1, i / 255 * p[5]), .94);
      for (k = 0; k < st.length - 1; k++) if (l <= st[k + 1][0] || k === st.length - 2) break;
      var t = Math.max(0, Math.min(1, (l - st[k][0]) / (st[k + 1][0] - st[k][0]))); t = t * t * (3 - 2 * t);
      var c = mix(st[k][1], st[k + 1][1], t); L[i * 3] = c[0]; L[i * 3 + 1] = c[1]; L[i * 3 + 2] = c[2];
    }
    return L;
  }
  /* إحصاء الصورة: متوسط الإضاءة ونسبة الدفء. الصور الفاتحة تُعتَّم لمستوى الصورة الأصلية (حتى تتبع لون الثيم ويبقى النص واضحًا)،
     والإبقاء على الدفء (لهب الفوانيس) يخفّ كلما كثر الدفء في الصورة. الصورة الأصلية للتطبيق لا تتأثر (gamma=1). */
  function stat(src) {
    var s = src.data, n = 0, sl = 0, sw = 0, i;
    for (i = 0; i < s.length; i += 16) { var r = s[i] / 255, g = s[i + 1] / 255, b = s[i + 2] / 255, l = 0.2126 * r + 0.7152 * g + 0.0722 * b; sl += l; sw += Math.max(0, Math.min(1, (r - b) * 2.2)) * Math.max(0, Math.min(1, (Math.pow(l, .94) - .45) / .35)); n++; }
    var ml = sl / n, mw = sw / n, TGT = .17;
    return { gamma: ml > TGT ? Math.min(2.4, Math.log(TGT) / Math.log(Math.min(.98, ml))) : 1, warm: Math.max(0, Math.min(1, 1 - (mw - .02) / .03)) };
  }
  function grade(src, p, S) {            // src: ImageData → ImageData جديدة
    var s = src.data, o = new ImageData(src.width, src.height), d = o.data, T = lut(p), K = p[4], n = s.length, i, c, G = S ? S.gamma : 1, WF = S ? S.warm : 1;
    for (i = 0; i < n; i += 4) {
      var r = s[i] / 255, g = s[i + 1] / 255, b = s[i + 2] / 255, l0 = 0.2126 * r + 0.7152 * g + 0.0722 * b, l = G === 1 ? l0 : Math.pow(l0, G), dk = l0 > 0 ? l / l0 : 1, li = Math.min(255, Math.round(l * 255)) * 3;
      var lp = Math.pow(Math.min(1, l * p[5]), .94), warm = Math.max(0, Math.min(1, (r - b) * 2.2)) * Math.max(0, Math.min(1, (lp - .45) / .35)) * WF, kk = K * (1 - .45 * warm);
      for (c = 0; c < 3; c++) { var x = (c === 0 ? r : c === 1 ? g : b) * dk, y = x * (1 - kk) + T[li + c] * kk; y = Math.max(0, Math.min(1, y)); y += .035 * Math.sin(2 * Math.PI * (y - .5)); d[i + c] = Math.max(0, Math.min(255, Math.round(y * 255))); }
      d[i + 3] = 255;
    }
    return o;
  }
  /* تدريج «النهاري»: رفع الظلال بمنحنى ناعم، تشبّع أهدأ، ظلال رمادية مخضرّة وإضاءات كريمية (مطابق لسكربت الصور المضمّنة) */
  function gradeDay(src) {
    var s = src.data, o = new ImageData(src.width, src.height), d = o.data, n = s.length, i, c;
    for (i = 0; i < n; i += 4) {
      var r = s[i] / 255, g = s[i + 1] / 255, b = s[i + 2] / 255, l = 0.2126 * r + 0.7152 * g + 0.0722 * b, l2 = 0.16 + 0.84 * (1 - Math.pow(1 - l, 2.6)), k = l > 1e-4 ? Math.min(6, l2 / l) : 1, T = [0.80 + 0.20 * l2, 0.86 + 0.105 * l2, 0.86 + 0.04 * l2];
      for (c = 0; c < 3; c++) { var x = Math.min(1, (c === 0 ? r : c === 1 ? g : b) * k); x = l2 + (x - l2) * 0.62; x = x * 0.55 + l2 * T[c] * 0.45; x = 0.06 + 0.94 * Math.max(0, Math.min(1, x)); x = 0.5 + (x - 0.5) * 1.06; d[i + c] = Math.max(0, Math.min(255, Math.round(x * 255))); }
      d[i + 3] = 255;
    }
    return o;
  }
  function cover(img, w, h, fy) {         // قصّ يملأ الإطار بلا تمطيط
    var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d'), iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, sc = Math.max(w / iw, h / ih), dw = iw * sc, dh = ih * sc;
    x.imageSmoothingQuality = 'high'; x.drawImage(img, (w - dw) / 2, (h - dh) * fy, dw, dh); return c;
  }
  function blobOf(canvas, q) { return new Promise(function (res) { canvas.toBlob(function (b) { if (b) res(b); else canvas.toBlob(res, 'image/jpeg', q); }, 'image/webp', q); }); }
  function db() { return new Promise(function (res, rej) { var r = indexedDB.open(DBN, 1); r.onupgradeneeded = function () { r.result.createObjectStore(ST); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
  function tx(mode, fn) { return db().then(function (d) { return new Promise(function (res, rej) { var t = d.transaction(ST, mode), s = t.objectStore(ST), out = fn(s); t.oncomplete = function () { d.close(); res(out); }; t.onerror = function () { d.close(); rej(t.error); }; }); }); }
  /* ---- v103: عدة صور (حتى MAX) بتبديل زمني. كل صورة «خانة» لها نسخها المشتقة. الخانة الأولى القديمة مفاتيحها بلا بادئة، والبقية «sN|مفتاح». ---- */
  var MAX = 6, SL = [], CUR = 0, IDX = 'azkar.uimg.i';
  /* v107: تصحيح ألوان الصورة نحو لون «ثيمي». PT = اللوحة الحالية، TU = روابط الصورة المصحَّحة للمصدر الحالي (الأصلية أو خانة المستخدم) */
  var PT = null, TU = {}, TC = {}, TSEQ = 0, TBOOT = null, TFLAG = 'azkar.uimg.t';
  function applyCss() {
    var el = document.getElementById('uimgcss'), css = '';
    CSSIDS.forEach(function (id) { var k = (ALIAS[id] || id) + '_bg'; if (URLS[k]) css += '[data-theme="' + id + '"]{--photo:url(' + URLS[k] + ')!important}'; });
    if (PT && TU.aqsa_bg) css += '[data-theme="aqsa"]{--photo:url(' + TU.aqsa_bg + ')!important}';
    if (!css) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('style'); el.id = 'uimgcss'; document.head.appendChild(el); } el.textContent = css;
  }
  function split(key) { var m = /^s(\d+)\|(.*)$/.exec(key); return m ? [+m[1], m[2]] : [0, key]; }
  var DATA = false; try { DATA = localStorage.getItem('azkar.uimg.data') === '1'; } catch (eD) {}
  function build(map) {                 // map: مفتاح قاعدة البيانات → Blob
    SL.forEach(function (sl) { Object.keys(sl.urls).forEach(function (k) { try { if (/^blob:/.test(sl.urls[k])) URL.revokeObjectURL(sl.urls[k]); } catch (e) {} }); });
    var tb = {}; Object.keys(map).forEach(function (k) { if (k.indexOf('tint|') === 0) { tb[k.slice(5)] = map[k]; delete map[k]; } });
    try { var tid = localStorage.getItem(TFLAG); if (tid && tb.aqsa && tb.aqsa_bg) TBOOT = { id: tid, urls: { aqsa: URL.createObjectURL(tb.aqsa), aqsa_bg: URL.createObjectURL(tb.aqsa_bg) } }; } catch (eT) {}
    var by = {}, bl = {}; Object.keys(map).forEach(function (k) { var sp = split(k); (by[sp[0]] = by[sp[0]] || {})[sp[1]] = URL.createObjectURL(map[k]); (bl[sp[0]] = bl[sp[0]] || {})[sp[1]] = map[k]; });
    SL = Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).filter(function (id) { return by[id].aqsa && by[id].aqsa_bg; }).map(function (id) { return { id: id, urls: by[id], blobs: bl[id], data: false }; });
    if (SL.length) setTimeout(check, 0);
    var i = 0; try { i = +localStorage.getItem(IDX) || 0; } catch (e) {} CUR = SL.length ? Math.max(0, Math.min(SL.length - 1, i)) : 0;
    URLS = SL.length ? SL[CUR].urls : {}; applyCss();
  }
  function toData(sl) {                 // يحوّل روابط خانة إلى data: (مرة واحدة)
    if (!sl || sl.data) return Promise.resolve(); var ks = Object.keys(sl.blobs || {});
    return Promise.all(ks.map(function (k) { return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { sl.urls[k] = fr.result; res(); }; fr.onerror = function () { res(); }; fr.readAsDataURL(sl.blobs[k]); }); })).then(function () { sl.data = true; });
  }
  function useData() {                  // كل المصغّرات + الخانة المعروضة كاملة، ثم إعادة الرسم
    DATA = true; try { localStorage.setItem('azkar.uimg.data', '1'); } catch (e) {}
    return toData(SL[CUR]).then(function () { return Promise.all(SL.map(function (sl) { if (sl.data || !sl.blobs || !sl.blobs.aqsa_th) return null; return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { sl.urls.aqsa_th = fr.result; res(); }; fr.onerror = function () { res(); }; fr.readAsDataURL(sl.blobs.aqsa_th); }); })); })
      .then(function () { if (SL[CUR]) { URLS = SL[CUR].urls; applyCss(); } try { if (root.AzkarApp) AzkarApp.rerender(); } catch (e) {} });
  }
  /* فحص ذاتي: هل يستطيع هذا الجهاز عرض رابط blob؟ إن لم يستطع نتحوّل إلى data: */
  function check() {
    if (!SL.length) return; if (DATA) { useData(); return; }
    var sl = SL[CUR], u = sl && (sl.urls.aqsa_th || sl.urls.aqsa); if (!u || !/^blob:/.test(u)) return;
    var im = new Image(), done = false; function bad() { if (done) return; done = true; useData(); }
    im.onload = function () { if (done) return; done = true; if (!im.naturalWidth) { done = false; bad(); } }; im.onerror = bad; setTimeout(function () { if (!done && !im.complete) bad(); }, 4000); im.src = u;
  }
  function readAll() { var map = {}; return tx('readonly', function (s) { var r = s.openCursor(); r.onsuccess = function () { var c = r.result; if (c) { map[c.key] = c.value; c.continue(); } }; }).then(function () { return map; }); }
  function loadAll() {
    var has = false; try { has = localStorage.getItem(FLAG) === '1' || !!localStorage.getItem(TFLAG); } catch (e) {}
    if (!has || !root.indexedDB) { done(); return; }
    readAll().then(function (map) { build(map); done(true); startRot(); }, function () { done(); });
  }
  function done(changed) { READY = true; var w = WAIT; WAIT = []; w.forEach(function (f) { try { f(changed); } catch (e) {} }); if (changed && root.AzkarApp) { try { AzkarApp.rerender(); } catch (e) {} } }
  /* 'img/t/ramadan_th.webp' → رابط صورة المستخدم إن وُجدت، وإلا المسار نفسه */
  function url(path) { var m = /img\/t\/([a-z]+)(_bg|_th)?\.webp$/.exec(path || ''); if (!m) return path; var k = (ALIAS[m[1]] || m[1]) + (m[2] || ''); if (PT && TU[k] && (k === 'aqsa' || k === 'aqsa_bg')) return TU[k]; return URLS[k] || path; }
  function has() { return !!URLS.aqsa; }
  function count() { return SL.length; }
  function thumbs() { return SL.map(function (sl) { return sl.urls.aqsa_th || sl.urls.aqsa; }); }
  /* يجهّز صورة واحدة: القصّ + نسخ المواسم والنهاري. يعيد {out: مفتاح→Blob, info} */
  function process(file, onStep) {
    return new Promise(function (res, rej) {
      if (!file || !/^image\//.test(file.type || 'image/')) { rej(new Error('type')); return; }
      decode(file).then(function (img) {
        var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
        var info = { w: iw, h: ih, small: iw < NEED.minW || ih < NEED.minH };
        var base = { '': cover(img, 1080, 1140, .42), _bg: cover(img, 540, 960, .5), _th: cover(img, 300, 250, .42) }; try { if (img.close) img.close(); } catch (e0) {}
        var S = stat(base._bg.getContext('2d').getImageData(0, 0, 540, 960));
        var jobs = [], out = {}, ids = ['aqsa', 'day'].concat(Object.keys(PAL)), n = 0, total = ids.length * 3;
        ids.forEach(function (id) { ['', '_bg', '_th'].forEach(function (sf) { jobs.push(function () {
          var c = base[sf], cv = c;
          if (id === 'day') { cv = document.createElement('canvas'); cv.width = c.width; cv.height = c.height; cv.getContext('2d').putImageData(gradeDay(c.getContext('2d').getImageData(0, 0, c.width, c.height)), 0, 0); }
          else if (PAL[id]) { cv = document.createElement('canvas'); cv.width = c.width; cv.height = c.height; cv.getContext('2d').putImageData(grade(c.getContext('2d').getImageData(0, 0, c.width, c.height), PAL[id], S), 0, 0); }
          return blobOf(cv, sf === '' ? .84 : .8).then(function (b) { out[id + sf] = b; n++; if (onStep) onStep(n / total); });
        }); }); });
        (function run(i) { if (i >= jobs.length) { res({ out: out, info: info }); return; } setTimeout(function () { try { jobs[i]().then(function () { run(i + 1); }, rej); } catch (eJ) { rej(eJ); } }, 0); })(0);
      }, rej);
    });
  }
  function viaImg(src, done) { return new Promise(function (res, rej) { var im = new Image(); im.onload = function () { if (done) done(); res(im); }; im.onerror = function () { if (done) done(); rej(new Error('load')); }; im.src = src; }); }
  function viaReader(file) { return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { viaImg(fr.result).then(res, rej); }; fr.onerror = function () { rej(new Error('read')); }; fr.readAsDataURL(file); }); }
  /* ثلاث طرق متتالية: بعض إصدارات WebView (والصفحة من file://) لا تفتح روابط blob للصور المختارة من المعرض */
  function decode(file) {
    var a = root.createImageBitmap ? root.createImageBitmap(file).then(function (b) { if (!b || !b.width) throw new Error('bmp'); return b; }) : Promise.reject(new Error('nobmp'));
    return a.then(null, function () { var u = URL.createObjectURL(file); return viaImg(u, function () { try { URL.revokeObjectURL(u); } catch (e) {} }); }).then(null, function () { return viaReader(file); });
  }
  /* ---- صورة «ثيمي» ---- */
  function tSrc(i) { return SL.length ? 's' + SL[i == null ? CUR : i].id : 'def'; }
  function fetchDecode(path) { return (root.fetch ? fetch(path).then(function (r) { if (!r.ok && r.status !== 0) throw new Error('http'); return r.blob(); }).then(decode) : Promise.reject(new Error('nofetch'))).then(null, function () { return viaImg(path); }); }
  function gradeTo(img, w, h, fy, pal, S) { var c = cover(img, w, h, fy), x = c.getContext('2d'); x.putImageData(grade(x.getImageData(0, 0, w, h), pal, S), 0, 0); return blobOf(c, .84); }
  function tBuild(i, pt) {              // يصنع الصورتين المصحَّحتين لمصدر معيّن
    var id = tSrc(i) + '|' + pt.key; if (TC[id]) return Promise.resolve(TC[id]);
    var sl = SL.length ? SL[i == null ? CUR : i] : null;
    var a = sl ? decode(sl.blobs.aqsa) : fetchDecode('img/t/aqsa.webp'), b = sl ? decode(sl.blobs.aqsa_bg) : fetchDecode('img/t/aqsa_bg.webp');
    return Promise.all([a, b]).then(function (im) {
      var S = null; if (sl) { var c0 = cover(im[1], 540, 960, .5); S = stat(c0.getContext('2d').getImageData(0, 0, 540, 960)); }
      return Promise.all([gradeTo(im[0], 1080, 1140, sl ? .5 : .5, pt.pal, S), gradeTo(im[1], 540, 960, .5, pt.pal, S)]);
    }).then(function (bl) {
      var ks = Object.keys(TC); if (ks.length > 6) ks.slice(0, ks.length - 6).forEach(function (k) { if (TC[k] !== TU) { try { URL.revokeObjectURL(TC[k].aqsa); URL.revokeObjectURL(TC[k].aqsa_bg); } catch (e) {} delete TC[k]; } });
      TC[id] = { aqsa: URL.createObjectURL(bl[0]), aqsa_bg: URL.createObjectURL(bl[1]), blobs: bl }; return TC[id];
    });
  }
  function tPaint() { applyCss(); var im = document.getElementById('h2img'); if (im && PT && TU.aqsa && document.documentElement.getAttribute('data-theme') === 'aqsa') im.src = TU.aqsa; }
  function tPersist(id, t) { try { if (!t.blobs) return; tx('readwrite', function (s) { s.put(t.blobs[0], 'tint|aqsa'); s.put(t.blobs[1], 'tint|aqsa_bg'); }).then(function () { try { localStorage.setItem(TFLAG, id); } catch (e) {} }, function () {}); } catch (e) {} }
  function setTint(pal, key) {
    if (!pal) { if (!PT) return; PT = null; TU = {}; TSEQ++; applyCss(); try { localStorage.removeItem(TFLAG); } catch (e) {} try { tx('readwrite', function (s) { s.delete('tint|aqsa'); s.delete('tint|aqsa_bg'); }); } catch (e2) {} try { if (root.AzkarApp) AzkarApp.rerender(); } catch (e3) {} return; }
    var pt = { pal: pal, key: key }, same = PT && PT.key === key; PT = pt; if (same && TU.aqsa) return;
    var go = function () {
      var id = tSrc() + '|' + key, my = ++TSEQ;
      if (TBOOT && TBOOT.id === id) { TC[id] = TBOOT.urls; TBOOT = null; }
      tBuild(null, pt).then(function (t) { if (my !== TSEQ || !PT || PT.key !== key) return; TU = t; tPaint(); tPersist(id, t); }, function () {});
    };
    if (READY) go(); else WAIT.push(go);
  }
  function setIdx(i) { CUR = i; try { localStorage.setItem(IDX, String(i)); } catch (e) {} }
  /* استبدال: تصير هذه الصورة هي الوحيدة (السلوك القديم) */
  function pick(file, onStep) {
    return process(file, onStep).then(function (r) {
      return tx('readwrite', function (s) { s.clear(); Object.keys(r.out).forEach(function (k) { s.put(r.out[k], k); }); }).then(function () {
        try { localStorage.setItem(FLAG, '1'); } catch (e) {} setIdx(0); build(r.out); startRot(); return r.info; });
    });
  }
  /* إضافة صورة أخرى إلى المجموعة (حتى MAX) */
  function add(file, onStep) {
    if (!SL.length) return pick(file, onStep);
    if (SL.length >= MAX) return Promise.reject(new Error('max'));
    var id = SL[SL.length - 1].id + 1;
    return process(file, onStep).then(function (r) {
      return tx('readwrite', function (s) { Object.keys(r.out).forEach(function (k) { s.put(r.out[k], 's' + id + '|' + k); }); }).then(readAll).then(function (map) { var keep = CUR; build(map); setIdx(Math.min(keep, SL.length - 1)); URLS = SL[CUR].urls; applyCss(); startRot(); return r.info; });
    });
  }
  function remove(i) {
    var sl = SL[i]; if (!sl) return Promise.resolve();
    if (SL.length === 1) return reset();
    return tx('readwrite', function (s) { var r = s.openCursor(); r.onsuccess = function () { var c = r.result; if (c) { if (split(c.key)[0] === sl.id) c.delete(); c.continue(); } }; }).then(readAll).then(function (map) {
      var keep = CUR > i ? CUR - 1 : (CUR === i ? 0 : CUR); try { localStorage.setItem(IDX, String(keep)); } catch (e) {} build(map); startRot(); });
  }
  function reset() { clearInterval(rotT); return tx('readwrite', function (s) { s.clear(); }).then(function () { try { localStorage.removeItem(FLAG); localStorage.removeItem(IDX); localStorage.removeItem(TFLAG); } catch (e) {} build({}); if (PT) { var k0 = PT; TU = {}; PT = null; setTint(k0.pal, k0.key); } }); }
  /* ---- التبديل والانتقالات ---- */
  var FX = { fade: 'تلاشٍ ناعم', slide: 'انزلاق', zoom: 'تكبير هادئ', none: 'فوري بلا حركة' }, DUR = 900;
  function cfg() { var g = root.AzkarApp && AzkarApp.G ? AzkarApp.G() : null; if (!g) return null; if (!g.timg) g.timg = { on: true, every: 300, fx: 'fade', at: 0 }; return g.timg; }
  function ghost(el, bg, fx) {           // طبقة فوق العنصر تحمل المظهر القديم ثم تنسحب
    var g = document.createElement(bg ? 'div' : 'img'); g.className = 'timgo ' + (bg ? 'timgo-bg' : 'h2imgc') + ' fx-' + fx; g.setAttribute('aria-hidden', 'true');
    if (bg) { g.style.background = getComputedStyle(el).background; el.classList.add('timgx'); el.insertBefore(g, el.firstChild); }
    else { g.src = el.currentSrc || el.src; g.style.cssText = el.style.cssText; el.parentNode.insertBefore(g, el.nextSibling); }
    return g;
  }
  function show(i, fx) {
    if (!SL[i]) return false; var same = i === CUR; if (same && fx !== 'force') return true;
    if (DATA && !SL[i].data) { toData(SL[i]).then(function () { show(i, fx); }); return true; }
    if (PT && !TC[tSrc(i) + '|' + PT.key]) { tBuild(i, PT).then(function () { show(i, fx); }, function () { var k = PT; PT = null; show(i, fx); PT = k; }); return true; }
    var rm = false; try { rm = !!(root.AzkarApp && AzkarApp.G().reduceMotion) || (root.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    if (!FX[fx] || rm || document.hidden) fx = 'none';
    var app = document.getElementById('app'), im = document.getElementById('h2img'), gs = [];
    var usesPhoto = app && /blob:|data:image/.test(getComputedStyle(app).backgroundImage || '');
    if (fx !== 'none') { [].forEach.call(document.querySelectorAll('.timgo'), function (o) { o.remove(); }); if (usesPhoto) gs.push(ghost(app, true, fx)); if (im && /^(blob:|data:image)/.test(im.src)) gs.push(ghost(im, false, fx)); }
    var old = URLS; setIdx(i); URLS = SL[i].urls; if (PT && TC[tSrc(i) + '|' + PT.key]) { TU = TC[tSrc(i) + '|' + PT.key]; tPersist(tSrc(i) + '|' + PT.key, TU); } applyCss();
    if (im && PT && TU.aqsa) im.src = TU.aqsa; else if (im) { Object.keys(old).some(function (k) { if (old[k] === im.src && URLS[k]) { im.src = URLS[k]; return true; } return false; }); }
    [].forEach.call(document.querySelectorAll('img'), function (x) { if (x === im || x.classList.contains('timgo') || x.hasAttribute('data-tslot')) return; Object.keys(old).some(function (k) { if (old[k] === x.src && URLS[k]) { x.src = URLS[k]; return true; } return false; }); });
    if (gs.length) { requestAnimationFrame(function () { requestAnimationFrame(function () { gs.forEach(function (g) { g.classList.add('go'); }); }); });
      setTimeout(function () { gs.forEach(function (g) { g.remove(); }); if (app) app.classList.remove('timgx'); }, DUR + 120); }
    return true;
  }
  var rotT = null;
  function due(now) { var c = cfg(); if (!c || !c.on || SL.length < 2) return false; var ev = Math.max(5, +c.every || 300) * 1000; if (!c.at) { c.at = now; return false; } return now - c.at >= ev; }
  function rot() { if (document.hidden) return; var now = Date.now(); if (!due(now)) return; var c = cfg(); c.at = now; try { AzkarApp.save(); } catch (e) {} show((CUR + 1) % SL.length, c.fx || 'fade'); }
  function startRot() { clearInterval(rotT); if (PT) { var k0 = PT; TU = {}; PT = null; setTint(k0.pal, k0.key); } if (SL.length < 2) return; rotT = setInterval(rot, 1000); }
  root.ThemeImg = { raw: function (path) { var k = PT; PT = null; var u = url(path); PT = k; return u; }, setTint: setTint, _tint: function () { return PT ? { key: PT.key, ready: !!TU.aqsa } : null; }, _useData: useData, _mode: function () { return DATA ? 'data' : 'blob'; }, url: url, has: has, pick: pick, add: add, remove: remove, count: count, thumbs: thumbs, show: show, cur: function () { return CUR; }, MAX: MAX, FX: FX, DUR: DUR, cfg: cfg, restart: startRot, _rot: rot, reset: reset, NEED: NEED, ready: function (f) { if (READY) f(); else WAIT.push(f); }, _grade: grade, _PAL: PAL };
  loadAll();
  try { if (root.Tint && Tint.imgPal) { var p0 = Tint.imgPal(); if (p0) setTint(p0.pal, p0.key); } } catch (eP) {}
})(window);
