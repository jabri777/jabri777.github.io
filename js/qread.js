/* القراءة بالتظليل في القيام v97 — داخل المصحف: يظلِّل ما يُقرأ في الركعة الحالية فقط، وشريط سفلي فيه «تم» ينقل للركعة التالية.
   لا يغيّر شكل المصحف: تظليل خفيف فوق الكلمات وشريط عائم. الحالة: S.qiyam.rd = { on, i, at, next } (صالحة 18 ساعة من بدئها، فلا تنقطع عند منتصف الليل) والخطة S.qiyam.plan. */
(function () {
  'use strict';
  var bar = null, tm = 0, lastSig = '';
  function A() { return window.AzkarApp; }
  function Qm() { try { var S = A().S(); return S.qiyam || null; } catch (e) { return null; } }
  function active() { var q = Qm(); return !!(q && q.rd && q.rd.on && q.plan && q.plan[q.rd.i] && /^#\/mushaf\/\d/.test(location.hash) && (Date.now() - (q.rd.at || 0)) < 18 * 3600000); }
  function inR(k, R) { for (var i = 0; i < R.length; i++) if (k >= R[i][0] && k <= R[i][1]) return true; return false; }
  function paint() {
    var on = active(), q = Qm(), R = on ? q.plan[q.rd.i].k : null;
    var sp = document.querySelectorAll('.mzq span[data-k]'), i, e, want;
    for (i = 0; i < sp.length; i++) { e = sp[i]; want = on && inR(+e.getAttribute('data-k'), R); if (want !== e.classList.contains('qr')) e.classList.toggle('qr', want); }
  }
  function ensureBar() {
    var on = active(), q = Qm();
    if (!on) { if (bar) { bar.remove(); bar = null; lastSig = ''; } return; }
    var it = q.plan[q.rd.i], sig = q.rd.i + '|' + q.plan.length;
    if (!bar) { bar = document.createElement('div'); bar.id = 'qrbar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'قراءة القيام'); document.body.appendChild(bar); lastSig = ''; }
    if (sig !== lastSig) {
      lastSig = sig;
      bar.innerHTML = '<button type="button" id="qrx" aria-label="إيقاف قراءة القيام">×</button><div class="qrt" title="' + A().esc(it.l) + '"><b>' + A().esc(it.t) + '</b><small>' + (q.rd.i + 1) + ' من ' + q.plan.length + (it.sal ? ' · ثم ' + (it.sal.indexOf('تشهّد') > -1 ? 'تشهّد وسلّم' : 'سلّم') : '') + '</small>' + (window.segLine ? window.segLine(q.plan.map(function (x, j) { return j < q.rd.i ? 1 : 0; }), q.rd.i, 'qr') : '') + '</div><button type="button" id="qrok">تم ✓</button>';
      bar.querySelector('#qrok').onclick = done; bar.querySelector('#qrx').onclick = stop;
    }
  }
  function stop() { var q = Qm(); if (q && q.rd) { q.rd.on = false; A().save(); } loop(); A().toast('أوقفتَ القراءة بالتظليل · تكملها من خطة ليلتك'); }
  function done() {
    var q = Qm(); if (!q || !q.rd) return; var it = q.plan[q.rd.i];
    if (window.Sfx) Sfx.play('done'); q.rd.i++;
    if (q.rd.i >= q.plan.length) { q.rd.on = false; q.rd.i = 999; q.done = q.done || {}; q.done[A().dayKey()] = 1; if (typeof q.rd.next === 'number') q.next = q.rd.next; A().save(); loop(); A().toast('تقبّل الله قيامك'); location.hash = '#/qiyam'; return; }
    A().save(); if (it && it.sal) A().toast(it.sal);
    var nx = q.plan[q.rd.i]; lastSig = ''; if (location.hash !== '#/mushaf/' + nx.p) location.hash = '#/mushaf/' + nx.p; loop();
  }
  function loop() { ensureBar(); paint(); }
  function start() { clearInterval(tm); loop(); tm = setInterval(function () { if (document.hidden) return; if (!/^#\/mushaf/.test(location.hash) && !bar) return; loop(); }, 400); }
  window.addEventListener('hashchange', function () { setTimeout(loop, 60); setTimeout(loop, 600); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.QRead = { active: active, done: done, stop: stop, paint: loop };
})();
