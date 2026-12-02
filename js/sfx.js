/* أصوات اللمس v94 — نقرات قصيرة خافتة تُصنع داخل التطبيق (Web Audio)، بلا ملفات صوت ولا ألحان.
   الإعداد: g.sfx = { on, vol(0..1), tap, nav, toggle, bead, done, back } — مفتاح عام ومفتاح لكل نوع.
   تصمت تلقائيًا: في المصحف، أثناء شاشة الأذان، وأثناء تشغيل أي صوت (تلاوة/أذان). */
(function () {
  'use strict';
  var AC = window.AudioContext || window.webkitAudioContext, ctx = null, master = null, last = 0, noiseBuf = null;
  var KINDS = ['tap', 'nav', 'toggle', 'bead', 'done', 'back'];
  function cfg() { var A = window.AzkarApp, g = A && A.G ? A.G() : null; if (!g) return null; if (!g.sfx || typeof g.sfx !== 'object') g.sfx = {}; return g.sfx; }
  function enabled(k) { var c = cfg(); return !!c && c.on !== false && c[k] !== false; }
  function vol() { var c = cfg(), v = c && typeof c.vol === 'number' ? c.vol : 0.5; return Math.max(0, Math.min(1, v)); }
  function busy() {
    try {
      if (/^#\/mushaf/.test(location.hash)) return true;
      if (document.getElementById('adhan')) return true;
      var a = document.querySelectorAll('audio'), i; for (i = 0; i < a.length; i++) if (!a[i].paused) return true;
      if (window.__sfxBusy && window.__sfxBusy()) return true;
    } catch (e) {}
    return false;
  }
  function ensure() {
    if (!AC) return false;
    if (!ctx) { try { ctx = new AC(); master = ctx.createGain(); master.connect(ctx.destination); } catch (e) { ctx = null; return false; } }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e2) {} }
    return true;
  }
  function tone(t0, f1, f2, dur, decay, gain, attack) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(f1, t0); if (f2 && f2 !== f1) o.frequency.linearRampToValueAtTime(f2, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(gain, t0 + (attack || 0.002)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(dur, decay * 5));
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + Math.max(dur, decay * 5) + 0.02);
  }
  function noise(t0, dur, gain, cutoff) {
    if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.06), ctx.sampleRate); var d = noiseBuf.getChannelData(0), i; for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.value = cutoff;
    g.gain.setValueAtTime(gain, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); s.connect(f); f.connect(g); g.connect(master); s.start(t0); s.stop(t0 + dur + 0.01);
  }
  var SND = {
    tap: function (t) { tone(t, 880, 620, 0.09, 0.018, 0.50); noise(t, 0.03, 0.12, 5000); },
    nav: function (t) { tone(t, 520, 430, 0.14, 0.035, 0.45); noise(t, 0.04, 0.09, 2500); },
    toggle: function (t) { tone(t, 700, 700, 0.05, 0.012, 0.40); tone(t + 0.085, 930, 930, 0.09, 0.02, 0.45); },
    bead: function (t) { tone(t, 1500, 1100, 0.07, 0.009, 0.55); tone(t, 310, 310, 0.09, 0.02, 0.32); noise(t, 0.02, 0.2, 8000); },
    done: function (t) { tone(t, 660, 660, 0.5, 0.16, 0.36, 0.004); tone(t, 1320, 1320, 0.5, 0.10, 0.20, 0.004); tone(t, 1980, 1980, 0.4, 0.06, 0.09, 0.004); },
    back: function (t) { tone(t, 430, 330, 0.11, 0.03, 0.40); }
  };
  function play(k, force) {
    if (!SND[k]) return false; if (!force && (!enabled(k) || busy())) return false; if (!ensure()) return false;
    var now = Date.now(); if (k !== 'done' && now - last < 35) return false; last = now;
    try { master.gain.value = 0.55 * vol(); SND[k](ctx.currentTime + (k === 'done' ? 0.07 : 0.005)); } catch (e) { return false; }
    return true;
  }
  function kindOf(el) {
    if (!el || !el.closest) return '';
    if (el.closest('#tsbtn,#tsbig,#ring')) return 'bead';   /* كل زر فيه عدّاد = صوت الخرزة */
    var c = el.closest('a,button,[role="button"],[role="switch"],[data-act],.chip,select,label'); if (!c) return '';
    if (c.disabled || c.getAttribute('aria-disabled') === 'true') return '';
    if (c.closest('#nav')) return 'nav';
    if (c.getAttribute('role') === 'switch' || c.classList.contains('sw')) return 'toggle';
    if (c.classList.contains('back') || c.hasAttribute('data-back') || c.hasAttribute('data-close') || /رجوع|إغلاق|اغلاق|إلغاء/.test(c.getAttribute('aria-label') || '')) return 'back';
    if (c.tagName === 'SELECT' || c.tagName === 'LABEL') return '';
    return 'tap';
  }
  document.addEventListener('click', function (e) { var k = kindOf(e.target); if (k) play(k); }, true);
  window.Sfx = { play: play, kinds: KINDS, enabled: enabled, cfg: cfg, kindOf: kindOf, busy: busy };
})();
