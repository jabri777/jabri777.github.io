/* مكتبة الحديث v99 — صحيح البخاري، صحيح مسلم، رياض الصالحين كاملة داخل التطبيق (بلا إنترنت).
   البيانات: data/hb_<book>.js تُحمَّل عند فتح الكتاب فقط. المصدر: مستودع AhmedBaset/hadith-json عن sunnah.com.
   المسارات: #/hlib · #/hlib/<book> · #/hlib/<book>/<chapter> · #/hlib/<book>/s/<query> */
(function () {
  'use strict';
  var BOOKS = [
    { k: 'bukhari', t: 'صحيح البخاري', a: 'الإمام محمد بن إسماعيل البخاري', n: 7277, c: 97 },
    { k: 'muslim', t: 'صحيح مسلم', a: 'الإمام مسلم بن الحجاج', n: 7459, c: 57 },
    { k: 'riyad', t: 'رياض الصالحين', a: 'الإمام يحيى بن شرف النووي', n: 1896, c: 20, solo: 1 }   /* كتاب مستقل: مدخله من «المزيد» لا من مكتبة الحديث */
  ], PER = 15, loading = {};
  function A() { return window.AzkarApp; }
  function book(k) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].k === k) return BOOKS[i]; return null; }
  function load(k, cb) {
    if (window.HB && window.HB[k]) { cb(window.HB[k]); return; }
    if (loading[k]) { loading[k].push(cb); return; } loading[k] = [cb];
    var s = document.createElement('script'); s.src = 'data/hb_' + k + '.js';
    s.onload = function () { var L = loading[k]; loading[k] = null; L.forEach(function (f) { f(window.HB && window.HB[k]); }); };
    s.onerror = function () { var L = loading[k]; loading[k] = null; L.forEach(function (f) { f(null); }); };
    document.head.appendChild(s);
  }
  function norm(s) { return String(s || '').replace(/[\u064b-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه'); }
  function head(X, title, sub, back) { return '<div class="top"><a class="ibtn" href="' + back + '" aria-label="رجوع">' + X.svg('back') + '</a><h1>' + X.esc(title) + (sub ? '<span class="sub">' + X.esc(sub) + '</span>' : '') + '</h1><span style="width:46px"></span></div>'; }
  function src(B, d, h) { return B.t + ' · ' + d.c[h[0]] + ' · رقم ' + h[1]; }
  function item(X, B, d, h, idx) {
    var S = X.S(), fav = (S.hfav || []).some(function (f) { return f.t === h[2]; });
    return '<div class="card hlh" data-i="' + idx + '"><div class="hlno">' + X.esc(B.t) + ' · ' + h[1] + '</div><p>' + X.esc(h[2]).replace(/\n+/g, '<br>') + '</p><small>' + X.esc(d.c[h[0]]) + '</small>' +
      '<div class="hlact"><button type="button" class="chip" data-hl="copy">نسخ</button><button type="button" class="chip" data-hl="share">مشاركة</button><button type="button" class="chip' + (fav ? ' on' : '') + '" data-hl="fav">' + (fav ? 'في المفضلة ✓' : 'حفظ') + '</button></div></div>';
  }
  /* مستمع واحد فقط على الصفحة (لا يتراكم مع كل فتح)، يقرأ السياق الحالي */
  var ctx = null, wired = false;
  function wire(X, B, d, list) {
    ctx = { X: X, B: B, d: d, list: list }; if (wired) return; wired = true;
    document.getElementById('view').addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-hl]'); if (!b || !ctx) return; var c = b.closest('.hlh'); if (!c) return;
      var X = ctx.X, B = ctx.B, d = ctx.d, h = ctx.list[+c.getAttribute('data-i')], S = X.S(), a = b.getAttribute('data-hl'); if (!h) return;
      var txt = h[2] + '\n' + src(B, d, h);
      if (a === 'copy') { try { navigator.clipboard.writeText(txt).then(function () { X.toast('نُسخ الحديث'); }, function () { X.shareText(txt); }); } catch (e1) { X.shareText(txt); } }
      else if (a === 'share') X.shareText(txt + '\n— ولذكر الله أكبر');
      else if (a === 'fav') { S.hfav = S.hfav || []; var on = S.hfav.some(function (f) { return f.t === h[2]; }); if (on) S.hfav = S.hfav.filter(function (f) { return f.t !== h[2]; }); else { S.hfav.unshift({ t: h[2], s: src(B, d, h) }); if (S.hfav.length > 200) S.hfav.length = 200; } X.save(); b.classList.toggle('on', !on); b.textContent = on ? 'حفظ' : 'في المفضلة ✓'; X.toast(on ? 'أُزيل من المفضلة' : 'حُفظ في المفضلة (تجدها في صفحة الحديث)'); }
    });
  }
  function more(X, B, d, list, shown, box) {
    var n = Math.min(list.length, shown + PER), o = '', i; for (i = shown; i < n; i++) o += item(X, B, d, list[i], i);
    var mb = document.getElementById('hlmore'); if (mb) mb.remove();
    box.insertAdjacentHTML('beforeend', o + (n < list.length ? '<button type="button" class="btn ghost" id="hlmore" style="width:100%">المزيد (' + (list.length - n) + ' باقية)</button>' : '<div class="p2note" style="text-align:center">انتهى · ' + list.length + ' حديثًا</div>'));
    var nb = document.getElementById('hlmore'); if (nb) nb.onclick = function () { more(X, B, d, list, n, box); };
    return n;
  }
  function viewIndex(X) {
    var S = X.S(), last = S.hlib && S.hlib.last, lb = last && book(last.k); if (lb && lb.solo) lb = null;
    X.mount(head(X, 'مكتبة الحديث', 'الصحيحان كاملين · تعمل بلا إنترنت', '#/hadith') +
      (lb ? '<a class="card hlb on" href="#/hlib/' + lb.k + '/' + last.c + '"><div><b>تابع القراءة</b><span>' + X.esc(lb.t) + ' · ' + X.esc(last.n || '') + '</span></div></a>' : '') +
      BOOKS.filter(function (b) { return !b.solo; }).map(function (b) { return '<a class="card hlb" href="#/hlib/' + b.k + '"><div><b>' + b.t + '</b><span>' + b.a + '</span><small>' + b.n + ' حديثًا · ' + b.c + ' كتابًا</small></div></a>'; }).join('') +
      '<div class="p2note">النصوص منقولة كما هي عن موقع sunnah.com. إن رأيت خطأً في نص فراجع أصل الكتاب.</div>', { tab: 'home' });
  }
  function viewBook(X, k) {
    var B = book(k); if (!B) { viewIndex(X); return; }
    X.mount(head(X, B.t, B.a, B.solo ? '#/more' : '#/hlib') + '<div class="card" id="hlwait">جارٍ فتح الكتاب…</div>', { tab: 'home' });
    load(k, function (d) {
      if (!document.getElementById('hlwait')) return;
      if (!d) { document.getElementById('hlwait').textContent = 'تعذّر فتح الكتاب.'; return; }
      var cnt = d.c.map(function () { return 0; }); d.h.forEach(function (h) { cnt[h[0]]++; });
      X.mount(head(X, B.t, d.h.length + ' حديثًا · ' + d.c.length + ' كتابًا', B.solo ? '#/more' : '#/hlib') +
        (B.solo && X.S().hlib && X.S().hlib.solo && X.S().hlib.solo[k] != null ? '<a class="card hlb on" href="#/hlib/' + k + '/' + X.S().hlib.solo[k] + '"><div><b>تابع القراءة</b><span>' + X.esc(d.c[X.S().hlib.solo[k]] || '') + '</span></div></a>' : '') +
        '<form class="hls" id="hlsf"><input id="hlq" type="search" enterkeyhint="search" placeholder="ابحث في ' + B.t + ' بكلمة أو برقم الحديث" aria-label="بحث"><button class="btn" type="submit">بحث</button></form>' +
        d.c.map(function (c, i) { return cnt[i] ? '<a class="card hlc" href="#/hlib/' + k + '/' + i + '"><span class="hln">' + (i + 1) + '</span><b>' + X.esc(c) + '</b><small>' + cnt[i] + '</small></a>' : ''; }).join(''), { tab: 'home' });
      document.getElementById('hlsf').onsubmit = function (e) { e.preventDefault(); var q = document.getElementById('hlq').value.trim(); if (q) location.hash = '#/hlib/' + k + '/s/' + encodeURIComponent(q); };
    });
  }
  function viewList(X, k, ci, q) {
    var B = book(k); if (!B) { viewIndex(X); return; }
    X.mount(head(X, B.t, '', '#/hlib/' + k) + '<div class="card" id="hlwait">جارٍ التحميل…</div>', { tab: 'home' });
    load(k, function (d) {
      if (!document.getElementById('hlwait')) return;
      if (!d) { document.getElementById('hlwait').textContent = 'تعذّر فتح الكتاب.'; return; }
      var list, title, sub;
      if (q != null) {
        var num = /^\d+$/.test(q) ? +q : 0, nq = norm(q);
        list = num ? d.h.filter(function (h) { return h[1] === num; }) : d.h.filter(function (h) { return norm(h[2]).indexOf(nq) > -1; });
        title = 'نتائج البحث'; sub = '«' + q + '» · ' + list.length + ' نتيجة';
      } else {
        ci = Math.max(0, Math.min(d.c.length - 1, +ci || 0)); list = d.h.filter(function (h) { return h[0] === ci; }); title = d.c[ci]; sub = B.t + ' · ' + list.length + ' حديثًا';
        var S = X.S(); S.hlib = S.hlib || {}; if (B.solo) { S.hlib.solo = S.hlib.solo || {}; S.hlib.solo[k] = ci; } else S.hlib.last = { k: k, c: ci, n: d.c[ci] }; X.save();
      }
      X.mount(head(X, title, sub, '#/hlib/' + k) + '<div id="hlbox"></div>' +
        (q == null ? '<div class="hdnav">' + (ci > 0 ? '<a class="btn ghost" href="#/hlib/' + k + '/' + (ci - 1) + '">الكتاب السابق</a>' : '<span></span>') + (ci < d.c.length - 1 ? '<a class="btn ghost" href="#/hlib/' + k + '/' + (ci + 1) + '">الكتاب التالي</a>' : '<span></span>') + '</div>' : ''), { tab: 'home' });
      var box = document.getElementById('hlbox');
      if (!list.length) { box.innerHTML = '<div class="card">لا نتائج. جرّب كلمة أقصر أو بلا تشكيل.</div>'; return; }
      wire(X, B, d, list); more(X, B, d, list, 0, box);
    });
  }
  function view(X, p) {
    if (!p[1]) return viewIndex(X);
    if (p[2] === 's') { var q = ''; try { q = decodeURIComponent(p.slice(3).join('/')); } catch (e) { q = p[3] || ''; } return viewList(X, p[1], 0, q); }
    if (p[2] != null && p[2] !== '') return viewList(X, p[1], p[2], null);
    return viewBook(X, p[1]);
  }
  window.HLib = { view: view, books: BOOKS, norm: norm };
})();
