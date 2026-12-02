/* شرح الحديث (v103). المصدر: موسوعة الأحاديث النبوية HadeethEnc.com، والنصوص تُعرض كما هي بلا تعديل
   مع اسم المصدر ورقم الإصدار ورابط الحديث (شروط المصدر). البيانات في data/sharh.js وتُحمَّل عند أول طلب فقط. */
(function (root) {
  'use strict';
  var loading = null;
  function idx() { return root.SHARH_IDX || {}; }
  function has(i) { return idx()[i] != null; }
  function only() { try { return root.AzkarApp.G().hadithSharhOnly !== false; } catch (e) { return true; } }
  function load() {
    if (root.SHARH) return Promise.resolve(root.SHARH);
    if (loading) return loading;
    loading = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = 'data/sharh.js'; s.onload = function () { root.SHARH ? res(root.SHARH) : rej(new Error('empty')); }; s.onerror = function () { loading = null; rej(new Error('load')); }; document.head.appendChild(s); });
    return loading;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lines(s) { return String(s || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function blank(s) { return !s || /^[.\s…]*$/.test(s); }
  function html(D, e) {
    var wm = blank(e[3]) ? '' : '<h3>معاني الكلمات</h3><div class="shx shx-p">' + lines(e[3]).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>';
    var bn = blank(e[4]) ? '' : '<h3>فوائد الحديث</h3><ol class="shx shx-l">' + lines(e[4]).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol>';
    return '<div class="shhd"><b>شرح الحديث</b><button type="button" class="ibtn" data-shx="close" aria-label="إغلاق">×</button></div>' +
      '<div class="shbody" tabindex="0"><h3>نص الحديث</h3><div class="shx shx-h">' + lines(e[1]).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>' +
      '<div class="shgr"><span>الدرجة: <b>' + esc(e[5]) + '</b></span><span>' + lines(e[6]).map(esc).join(' · ') + '</span></div>' +
      '<h3>الشرح</h3><div class="shx shx-p">' + lines(e[2]).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>' + wm + bn +
      '<div class="shsrc"><b>المصدر</b><span>موسوعة الأحاديث النبوية <bdi>' + esc(D.src) + '</bdi> · الإصدار <bdi>' + esc(D.v) + '</bdi> (<bdi>' + esc(D.d) + '</bdi>)</span><span>النص منقول كما هو بلا تعديل.</span>' +
      '<button type="button" class="btn ghost" data-shx="ext" data-u="' + esc(e[7]) + '">فتح الحديث في موقع الموسوعة</button></div></div>';
  }
  function open(i) {
    var id = idx()[i]; if (id == null) return false;
    var o = document.querySelector('.sheet'); if (o) o.remove();
    var el = document.createElement('div'); el.className = 'sheet h2sheet shsheet'; el.innerHTML = '<div class="in" role="dialog" aria-modal="true" aria-label="شرح الحديث"><div class="shload">جارٍ فتح الشرح…</div></div>';
    el.addEventListener('click', function (ev) {
      var t = ev.target; if (t === el) { el.remove(); return; }
      var b = t.closest ? t.closest('[data-shx]') : null; if (!b) return;
      if (b.getAttribute('data-shx') === 'close') el.remove();
      else { var u = b.getAttribute('data-u'); var ok = false; try { ok = root.AzkarApp && AzkarApp.bridge && AzkarApp.bridge('openUrl', u); } catch (e2) {} if (!ok) root.open(u, '_blank'); }
    });
    document.getElementById('app').appendChild(el);
    load().then(function (D) { var e = D.e[id], box = el.querySelector('.in'); if (!e) { box.innerHTML = '<div class="shload">لا شرح لهذا الحديث.</div>'; return; } box.innerHTML = html(D, e); },
      function () { el.querySelector('.in').innerHTML = '<div class="shload">تعذّر فتح الشرح. أعد المحاولة.</div>'; });
    return true;
  }
  root.Sharh = { has: has, open: open, only: only, load: load, count: function () { return Object.keys(idx()).length; } };
})(window);
