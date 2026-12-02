/* سمّع لي: متابعة التلاوة كلمة كلمة على الجهاز. النموذج يُنزَّل عند أول استخدام فقط ويُحفظ في IndexedDB. */
(function () {
  var AP = function () { return window.AzkarApp; };
  function $(s) { return document.querySelector(s); }
  function E(s) { return AP().esc(s); }
  var B = window.AndroidBridge;
  var Q, tl, session, mic, st = { surah: 1, from: 1, to: 7, busy: false, words: [], pos: -1, bad: {}, wordsEl: null };
  var ERR = { wrong_word: 'كلمة مختلفة', omitted_word: 'كلمة ناقصة', added_word: 'كلمة زائدة', skipped_passage: 'مقطع متروك' };

  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('script')); }; document.head.appendChild(s); }); }
  function loadQ() { if (window.QURAN) { Q = window.QURAN; return Promise.resolve(); } return loadScript('data/quran.js').then(function () { Q = window.QURAN; }); }

  /* IndexedDB storage (Cache API is unavailable on file://) */
  function idb() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open('tilawa-models', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('f'); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    });
  }
  function tx(mode, fn) { return idb().then(function (db) { return new Promise(function (res, rej) { var t = db.transaction('f', mode), o = fn(t.objectStore('f')); t.oncomplete = function () { res(o && o.result); }; t.onerror = function () { rej(t.error); }; }); }); }
  var storage = {
    get: function (k) { return tx('readonly', function (s) { return s.get(k); }).then(function (v) { return v ? new Uint8Array(v) : null; }); },
    put: function (k, b) { var c = b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); return tx('readwrite', function (s) { return s.put(c, k); }).then(function () {}); },
    delete: function (k) { return tx('readwrite', function (s) { return s.delete(k); }).then(function () {}); },
    keys: function () { return tx('readonly', function (s) { return s.getAllKeys(); }).then(function (a) { return a || []; }); }
  };

  function say(h) { var el = $('#tlmsg'); if (el) el.innerHTML = h; }
  function prog(f, txt) { var el = $('#tlbar'); if (el) { el.style.display = 'block'; el.firstChild.style.width = Math.round(f * 100) + '%'; } if (txt) say(txt); }

  function ensureEngine() {
    if (tl) return Promise.resolve(tl);
    if (!navigator.onLine && !window.__tlCached) { /* may still be cached; try anyway */ }
    return (window.TilawaLib ? Promise.resolve() : loadScript('js/tilawa.bundle.js')).then(function () {
      return window.TilawaLib.createTilawa({ storage: storage, tier: 'auto', onProgress: function (p) { prog(p.fraction || 0, 'جارٍ تنزيل النموذج (مرة واحدة فقط)… ' + Math.round((p.fraction || 0) * 100) + '٪'); } });
    }).then(function (t) { tl = t; try { localStorage.setItem('tilawaReady', '1'); } catch (e) {} return t; });
  }

  function wordsOf(surah, from, to) {
    var out = [], base = Q.O[surah - 1];
    for (var a = from; a <= to; a++) { var v = Q.V[base + a - 1] || ''; v.split(/\s+/).filter(Boolean).forEach(function (w, i) { out.push({ a: a, w: i + 1, t: w }); }); }
    return out;
  }
  /* رسم ثابت: تُبنى الكلمات مرة واحدة، ثم تُحدَّث الأصناف فقط (لا إعادة بناء ولا تمرير للصفحة = لا ارتجاف) */
  var lastTop = -1, backN = 0, backTo = -1;
  function paint() {
    var el = $('#tlwords'); if (!el) return;
    if (st.wordsEl !== st.words || el.children.length !== st.words.length) {
      el.innerHTML = st.words.map(function (w) { return '<span class="tw">' + E(w.t) + '</span>'; }).join(' ');
      st.wordsEl = st.words; lastTop = -1; el.scrollTop = 0;
    }
    var ch = el.children;
    for (var i = 0; i < ch.length; i++) {
      var w = st.words[i], c = 'tw' + (st.bad[w.a + ':' + w.w] ? ' bad' : (i < st.pos ? ' ok' : (i === st.pos ? ' cur' : '')));
      if (ch[i].className !== c) ch[i].className = c;
    }
    var cur = st.pos >= 0 ? ch[st.pos] : null;
    if (cur && cur.offsetTop !== lastTop) { lastTop = cur.offsetTop; var top = Math.max(0, cur.offsetTop - el.clientHeight * 0.4); try { el.scrollTo({ top: top, behavior: 'smooth' }); } catch (e) { el.scrollTop = top; } }
  }
  function moveTo(i) {
    if (i === st.pos) return;
    if (i < st.pos) { // رجوع: لا يُقبل إلا إذا تكرر (القارئ أعاد فعلاً)، حتى لا يهتز المؤشر
      if (st.pos - i <= 2) return;
      if (backTo >= 0 && Math.abs(backTo - i) <= 2) backN++; else { backN = 1; }
      backTo = i; if (backN < 3) return;
    }
    backN = 0; backTo = -1; st.pos = i; paint();
  }
  function idxOf(a, w) { for (var i = 0; i < st.words.length; i++) if (st.words[i].a === a && st.words[i].w === w) return i; return -1; }
  function onEvent(e) {
    if (e.type === 'position') {
      var k = -1;
      if (e.expected && e.expected.surah === st.surah) k = idxOf(e.expected.ayah, e.expected.word);
      else if (e.observed && e.observed[0] && e.observed[0].word && e.observed[0].word.surah === st.surah) k = idxOf(e.observed[0].word.ayah, e.observed[0].word.word);
      if (k >= 0) moveTo(k);
    } else if (e.type === 'checker' && e.state === 'confirmed' && e.location) {
      st.bad[e.location.ayah + ':' + e.location.word] = e.errorClass; paint();
    }
  }

  /* ===== الوضع السريع: خدمة التعرّف على الكلام في الجوال + مطابقة الكلمات هنا ===== */
  var FAST = { base: 0, on: false };
  function nz(t, dag) { return String(t || '').replace(/\u0670/g, dag ? '\u0627' : '').replace(/[\u064B-\u065F\u06D6-\u06ED\u0640\u200c-\u200f]/g, '').replace(/[\u0671\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647').replace(/\u0624/g, '\u0648').replace(/\u0626/g, '\u064A').replace(/[^\u0621-\u064A]/g, ''); }
  function lev(a, b) { var m = a.length, n = b.length, d = [], i, j; if (Math.abs(m - n) > 2) return 3; for (i = 0; i <= m; i++) d[i] = [i]; for (j = 0; j <= n; j++) d[0][j] = j; for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
  function same(w, r) { if (!w.n1) { w.n1 = nz(w.t, false); w.n2 = nz(w.t, true); } if (r === w.n1 || r === w.n2) return true; var tol = r.length >= 6 ? 2 : (r.length >= 4 ? 1 : 0); return tol > 0 && (lev(r, w.n1) <= tol || lev(r, w.n2) <= tol); }
  function fastAlign(text, commit) {
    var rec = String(text || '').split(/\s+/).map(function (x) { return nz(x, false); }).filter(Boolean), p = FAST.base, bad = {}, i, k;
    for (i = 0; i < rec.length && p < st.words.length; i++) {
      var hit = -1; for (k = 0; k < 4 && p + k < st.words.length; k++) if (same(st.words[p + k], rec[i])) { hit = k; break; }
      if (hit >= 0) { for (k = 0; k < hit; k++) bad[p + k] = 'omitted_word'; p += hit + 1; }
      else if (i + 1 < rec.length && p + 1 < st.words.length && same(st.words[p + 1], rec[i + 1])) { bad[p] = 'wrong_word'; p += 1; }
    }
    if (commit) { Object.keys(bad).forEach(function (x) { var w = st.words[+x]; st.bad[w.a + ':' + w.w] = bad[x]; }); FAST.base = p; }
    if (p !== st.pos || commit) { st.pos = Math.max(st.pos, p); paint(); }
    if (p >= st.words.length && commit) stop();
  }
  window.onStt = function (kind, text) {
    if (!FAST.on) return;
    if (kind === 'partial') fastAlign(text, false);
    else if (kind === 'final') fastAlign(text, true);
    else if (kind === 'error') { FAST.on = false; st.running = false; setBtn(); say('تعذّر التعرّف السريع (رمز ' + E(text) + '). تأكد من الإنترنت ومن خدمة «التعرّف على الكلام» في جوالك، أو استخدم الوضع الخاص.'); }
  };
  function fastOK() { try { return !!(B && B.sttAvailable && B.sttAvailable()); } catch (e) { return false; } }
  function isFast() { try { return AP().G().tlFast === true && fastOK(); } catch (e) { return false; } }
  function startFast() {
    st.busy = true; setBtn(); say('جارٍ التجهيز…');
    var ask = (B.hasMic && !B.hasMic()) ? new Promise(function (res, rej) { B.askMic(); var n = 0, t = setInterval(function () { if (B.hasMic()) { clearInterval(t); res(); } else if (++n > 60) { clearInterval(t); rej(new Error('mic')); } }, 500); }) : Promise.resolve();
    ask.then(loadQ).then(function () {
      st.words = wordsOf(st.surah, st.from, st.to); st.pos = 0; st.bad = {}; FAST.base = 0; FAST.on = true; paint();
      B.sttStart(); st.running = true; st.busy = false; say('اقرأ الآن… (الوضع السريع)'); setBtn();
    }).catch(function () { st.busy = false; setBtn(); say('يلزم السماح بالميكروفون.'); });
  }
  function stopFast() {
    FAST.on = false; st.running = false; setBtn(); try { B.sttStop(); } catch (e) {}
    var ks = Object.keys(st.bad), n = ks.length;
    say(n ? 'انتهت التلاوة. ملاحظات: ' + n + '<br>' + ks.slice(0, 20).map(function (k) { var x = k.split(':'); return E((ERR[st.bad[k]] || 'ملاحظة') + ' — آية ' + x[0] + ' كلمة ' + x[1]); }).join('<br>') : 'انتهت التلاوة بلا ملاحظات، بارك الله فيك.');
  }

  function start() {
    if (isFast()) { if (!st.busy) startFast(); return; }
    if (st.busy) return; st.busy = true; setBtn();
    var prepared = null;
    var ask = function () {
      if (B && B.hasMic && !B.hasMic()) { B.askMic(); return new Promise(function (res, rej) { var n = 0, t = setInterval(function () { if (B.hasMic()) { clearInterval(t); res(); } else if (++n > 60) { clearInterval(t); rej(new Error('mic')); } }, 500); }); }
      return Promise.resolve();
    };
    say('جارٍ التجهيز…');
    ask().then(loadQ).then(function () {
      return ensureEngine();
    }).then(function (t) {
      st.words = wordsOf(st.surah, st.from, st.to); st.pos = 0; st.bad = {}; paint();
      session = t.startMemorization({ surah: st.surah, fromAyah: st.from, toAyah: st.to }, { confirm: { after: 'next-word' } });
      session.subscribe(onEvent);
      return t.listen(session);
    }).then(function (m) { mic = m; st.running = true; st.busy = false; $('#tlbar').style.display = 'none'; say('اقرأ الآن… التطبيق يتابعك كلمة كلمة.'); setBtn(); })
      .catch(function (e) { st.busy = false; st.running = false; setBtn(); var m = String(e && (e.reason || e.message) || e); say('تعذّر البدء: ' + E(m) + (/fetch|network|Failed|load/i.test(m) ? '<br>تأكد من الإنترنت لأول مرة فقط.' : '')); });
  }
  function stop() {
    if (FAST.on) { stopFast(); return; }
    var m = mic; mic = null; st.running = false; setBtn();
    if (!m) return;
    m.stop().then(function () {
      var mis = []; try { mis = session.mistakes() || []; } catch (e) {}
      var n = mis.length;
      say(n ? 'انتهت التلاوة. ملاحظات: ' + n + '<br>' + mis.slice(0, 20).map(function (x) { var l = x.location || {}; return E((ERR[x.errorClass] || 'ملاحظة') + ' — آية ' + (l.ayah || '') + ' كلمة ' + (l.word || '')); }).join('<br>') : 'انتهت التلاوة بلا ملاحظات، بارك الله فيك.');
    }).catch(function () { say('تم الإيقاف.'); });
  }
  function setBtn() { var b = $('#tlgo'); if (!b) return; b.textContent = st.busy ? 'جارٍ التجهيز…' : st.running ? '■ إنهاء' : '● ابدأ التسميع'; b.disabled = st.busy; }

  function view() {
    var ok = false; try { ok = localStorage.getItem('tilawaReady') === '1'; } catch (e) {}
    loadQ().then(function () {
      var A = AP();
      var sopts = Q.S.map(function (s, i) { return '<option value="' + (i + 1) + '"' + (i + 1 === st.surah ? ' selected' : '') + '>' + (i + 1) + '. ' + E(s[0]) + '</option>'; }).join('');
      A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>سَمِّعْ لِي</h1><span style="width:46px"></span></div>' +
        '<div class="card" style="display:flex;flex-direction:column;gap:10px"><div style="color:var(--mu);font-size:13px;line-height:1.7">اختر السورة ونطاق الآيات ثم اقرأ من حفظك. ' + (ok ? '' : 'عند أول استخدام يُنزَّل نموذج صغير (حتى ٧٠ ميغابايت) مرة واحدة، وبعدها يعمل دون إنترنت. صوتك لا يُرفع أبدًا. ') + 'الميزة تجريبية وقد تُخطئ أحيانًا، ولا تفحص التجويد بعد.</div>' +
        '<select id="tls" aria-label="السورة" style="padding:12px;border-radius:14px;border:1px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit">' + sopts + '</select>' +
        '<div style="display:flex;gap:8px"><label style="flex:1;font-size:13px;color:var(--mu)">من آية<input id="tlf" type="number" min="1" value="' + st.from + '" style="width:100%;padding:10px;border-radius:12px;border:1px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit"></label><label style="flex:1;font-size:13px;color:var(--mu)">إلى آية<input id="tlt" type="number" min="1" value="' + st.to + '" style="width:100%;padding:10px;border-radius:12px;border:1px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit"></label></div>' +
        (fastOK() ? '<div style="display:flex;gap:6px"><button id="tlm0" class="chip" style="flex:1"></button><button id="tlm1" class="chip" style="flex:1"></button></div><div id="tlmn" style="font-size:13px;color:var(--mu);line-height:1.7"></div>' : '') + '<button id="tlgo" class="chip" style="padding:14px;font-size:16px"></button><div id="tlbar" style="display:none;height:8px;border-radius:4px;background:var(--bd);overflow:hidden"><div style="height:100%;width:0;background:var(--ac)"></div></div><div id="tlmsg" style="font-size:13px;line-height:1.8"></div></div>' +
        '<div class="card"><div id="tlwords" style="font-family:\'Amiri Quran\',\'Amiri\',serif;font-size:24px;line-height:2.2;text-align:right;max-height:46vh;overflow-y:auto;position:relative;overscroll-behavior:contain"></div></div>' +
        '<style>.tw{padding:0 2px;border-radius:6px;opacity:.55;transition:opacity .15s,background-color .15s}.tw.ok{opacity:1}.tw.cur{opacity:1;background:var(--ac);color:var(--ink)}.tw.bad{opacity:1;background:#E5484D;color:#fff}</style>');
      var s = $('#tls'), f = $('#tlf'), t = $('#tlt');
      function sync() { var n = Q.S[st.surah - 1][1]; st.from = Math.max(1, Math.min(+f.value || 1, n)); st.to = Math.max(st.from, Math.min(+t.value || n, n)); f.value = st.from; t.value = st.to; f.max = t.max = n; st.words = wordsOf(st.surah, st.from, st.to); st.pos = -1; st.bad = {}; paint(); }
      s.addEventListener('change', function () { st.surah = +s.value; f.value = 1; t.value = Q.S[st.surah - 1][1]; sync(); });
      f.addEventListener('change', sync); t.addEventListener('change', sync);
      $('#tlgo').addEventListener('click', function () { if (st.running) stop(); else { sync(); start(); } });
      function modeUI() { var f = AP().G().tlFast === true, a = $('#tlm0'), b = $('#tlm1'); if (!a) return; a.textContent = (f ? '' : '✓ ') + 'خاص (على الجهاز)'; b.textContent = (f ? '✓ ' : '') + 'سريع'; a.classList.toggle('on', !f); b.classList.toggle('on', f); $('#tlmn').textContent = f ? 'السريع يستخدم خدمة التعرّف على الكلام في جوالك: استجابة فورية، لكن الصوت يعالجه مزوّد الخدمة (مثل Google) وقد يحتاج إنترنت.' : 'الخاص يعالج الصوت على جهازك فقط ولا يُرفع، لكنه أبطأ في المتابعة.'; }
      if ($('#tlm0')) { $('#tlm0').onclick = function () { if (st.running) return; AP().G().tlFast = false; AP().save(); modeUI(); }; $('#tlm1').onclick = function () { if (st.running) return; AP().G().tlFast = true; AP().save(); modeUI(); }; modeUI(); }
      sync(); setBtn();
      window.addEventListener('hashchange', function h() { window.removeEventListener('hashchange', h); if (st.running) stop(); });
    });
  }
  window.TilawaView = { view: view, _ev: onEvent, _st: st };
})();
