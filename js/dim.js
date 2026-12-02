/* خفوت الشاشة بعد مدة بلا لمس (طبقة معتمة فوق التطبيق؛ اللمسة الأولى تعيد الإضاءة ولا تُنفَّذ على ما تحتها).
   الإعدادات: g.dimAfter بالثواني (الافتراضي 60، 0 = لا تخفت) · g.dimMushaf (الافتراضي true = المصحف مستثنى).
   مستثنى دائمًا: شاشة الأذان، والقبلة (يُمسك الهاتف بلا لمس). */
(function () {
  'use strict';
  var t = 0, el = null, on = false, chk = 0, last = 0;
  function G() { try { return (window.AzkarApp && AzkarApp.G()) || {}; } catch (e) { return {}; } }
  function secs() { var v = G().dimAfter; v = v === undefined ? 60 : +v; return /[?&]dimfast/.test(location.search) && v ? 2 : v; }
  function excluded() {
    var h = location.hash || '';
    if (document.getElementById('adhan')) return 'adhan';
    if (/^#\/qibla/.test(h)) return 'qibla';
    if (/^#\/mushaf/.test(h) && G().dimMushaf !== false) return 'mushaf';
    return '';
  }
  function css() {
    if (document.getElementById('dimcss')) return;
    var s = document.createElement('style'); s.id = 'dimcss';
    s.textContent = '#dimov{position:fixed;inset:0;z-index:99999;background:#000;opacity:0;transition:opacity 1.4s ease;display:flex;align-items:flex-end;justify-content:center;padding-bottom:16vh;touch-action:none;-webkit-tap-highlight-color:transparent}' +
      '#dimov.on{opacity:.92}#dimov.off{opacity:0;transition-duration:.25s}#dimov span{color:#fff;opacity:.3;font-size:13px;letter-spacing:.2px}';
    document.head.appendChild(s);
  }
  function show() {
    if (on) return; on = true; css();
    el = document.createElement('div'); el.id = 'dimov'; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'المس الشاشة للمتابعة'); el.innerHTML = '<span>المس الشاشة للمتابعة</span>';
    ['pointerdown', 'touchstart', 'mousedown', 'click'].forEach(function (n) { el.addEventListener(n, function (e) { e.preventDefault(); e.stopPropagation(); wake(); }, { passive: false }); });
    document.body.appendChild(el); void el.offsetWidth; el.classList.add('on');
    clearInterval(chk); chk = setInterval(function () { if (excluded()) wake(); }, 1500);   // مثلًا: حان الأذان والشاشة خافتة
  }
  function wake() {
    clearInterval(chk);
    if (on && el) { var x = el; x.classList.add('off'); setTimeout(function () { if (x.parentNode) x.remove(); }, 260); }
    on = false; el = null; arm();
  }
  function fire() { if (document.hidden || excluded()) { arm(); return; } show(); }
  function arm() { clearTimeout(t); var s = secs(); if (!s) { if (on) { on = false; if (el) el.remove(); el = null; } return; } if (!on) t = setTimeout(fire, s * 1000); }
  function act() { if (on) return; var n = Date.now(); if (n - last < 400) return; last = n; arm(); }
  ['pointerdown', 'touchstart', 'touchmove', 'keydown', 'wheel'].forEach(function (n) { window.addEventListener(n, act, { capture: true, passive: true }); });
  window.addEventListener('scroll', act, { capture: true, passive: true });
  window.addEventListener('hashchange', function () { if (on && excluded()) wake(); else if (!on) arm(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !on) arm(); });
  window.Dim = { arm: arm, wake: wake, isOn: function () { return on; }, excluded: excluded };
  if (document.readyState === 'complete') arm(); else window.addEventListener('load', arm);
})();
