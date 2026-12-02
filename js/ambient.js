/* الجو يتبع وقت اليوم v95 — يلوّن خلفية كل الصفحات تدريجيًا مع السماء (فجر، نهار، غروب، ليل).
   يعمل مع الثيم الأساسي فقط وفي النمطين الجديد والخفيف. الإعداد: g.amb (افتراضي مفعّل). */
(function () {
  'use strict';
  var NIGHT = [[5, 10, 22, .94], [7, 13, 28, .935], [9, 16, 34, .93]], FAJR = [[16, 28, 62, .90], [52, 50, 96, .87], [128, 84, 104, .80]],
    DAY = [[12, 40, 74, .92], [18, 56, 92, .91], [30, 74, 108, .88]]   /* أغمق من النسخة الأولى: حتى يبقى النص الرمادي والبطاقات الزجاجية مقروءة نهارًا */, DUSK = [[40, 24, 62, .90], [96, 44, 60, .86], [150, 78, 38, .78]];
  function mix(a, b, u) { return a.map(function (s, i) { return s.map(function (v, j) { return v + (b[i][j] - v) * u; }); }); }
  /* v107: مع «ثيمي» تبقى إضاءة كل وقت كما هي (فجر، نهار، غروب، ليل) لكن بصبغة لون المستخدم بدل الأزرق */
  /* v114: نفس تدرّج الوقت يعمّ الثيمات الداكنة الأخرى، كلٌّ بصبغة لونه (الليلي يبقى أسود والنهاري فاتحًا فلا يدخلان) */
  var TH = { emerald: { h: 170, s: 46 }, ramadan: { h: 250, s: 48 }, eidfitr: { h: 207, s: 46 }, sacred: { h: 352, s: 50 }, muharram: { h: 352, s: 50 }, rajab: { h: 352, s: 50 }, qidah: { h: 352, s: 50 }, hijjah: { h: 352, s: 50 } };
  /* v118 (معتمد): لكل ثيم موسمي ألوان يومه الخاصة — فجر ونهار وغروب وليل حقيقية، لكن بشخصية الموسم: رمضان بنفسجي بمغرب ذهبي، العيد فيروزي بهيج، الأشهر الحرم خمري قاتم وقور */
  function SET(n, f, d, k) { var al = [[.94, .935, .93], [.90, .87, .80], [.92, .91, .88], [.90, .86, .78]]; return [n, f, d, k].map(function (p, j) { return p.map(function (c, i) { return c.concat([al[j][i]]); }); }); }
  var SACRED = SET([[14, 6, 8], [20, 8, 11], [26, 11, 14]], [[34, 16, 30], [62, 30, 44], [104, 62, 66]], [[46, 18, 24], [62, 26, 32], [80, 38, 42]], [[40, 14, 22], [82, 30, 30], [118, 66, 34]]);
  var TP = {
    ramadan: SET([[12, 8, 30], [18, 12, 42], [26, 18, 56]], [[26, 20, 70], [70, 46, 110], [150, 92, 110]], [[30, 30, 84], [44, 44, 108], [64, 64, 128]], [[48, 22, 78], [120, 50, 84], [176, 110, 40]]),
    eidfitr: SET([[4, 16, 26], [6, 22, 34], [8, 30, 44]], [[12, 40, 66], [40, 80, 110], [150, 110, 110]], [[8, 58, 84], [14, 80, 104], [30, 104, 122]], [[30, 40, 72], [110, 60, 70], [176, 104, 50]]),
    sacred: SACRED, muharram: SACRED, rajab: SACRED, qidah: SACRED, hijjah: SACRED };
  function tinted(p) {
    if (TP[document.documentElement.getAttribute('data-theme')]) return p;
    var T = window.Tint, b = T && T.baseCur ? T.baseCur() : null; if (!b) b = TH[document.documentElement.getAttribute('data-theme')] || null; if (!b || !T) return p; var k = Math.max(0, Math.min(100, b.s)) / 100;
    return p.map(function (s) { var r = s[0] / 255, g = s[1] / 255, bl = s[2] / 255, mx = Math.max(r, g, bl), mn = Math.min(r, g, bl), l = (mx + mn) / 2, d = mx - mn, sat = d ? (l > .5 ? d / (2 - mx - mn) : d / (mx + mn)) : 0;
      var c = T.hsl(b.h, Math.min(.7, sat * (k / .55)), l); return [c[0], c[1], c[2], s[3]]; });
  }
  function css(p) { return 'linear-gradient(180deg,' + p.map(function (s, i) { return 'rgba(' + Math.round(s[0]) + ',' + Math.round(s[1]) + ',' + Math.round(s[2]) + ',' + s[3].toFixed(3) + ') ' + [0, 58, 100][i] + '%'; }).join(',') + ')'; }
  /* مفاتيح الزمن بالدقائق من منتصف الليل */
  function palette(m, T) {
    var S4 = TP[document.documentElement.getAttribute('data-theme')], NIGHT_ = S4 ? S4[0] : NIGHT, FAJR_ = S4 ? S4[1] : FAJR, DAY_ = S4 ? S4[2] : DAY, DUSK_ = S4 ? S4[3] : DUSK;
    var K = [[T.fajr - 45, NIGHT_], [T.fajr + 15, FAJR_], [T.sunrise + 10, FAJR_], [T.sunrise + 75, DAY_], [T.maghrib - 70, DAY_], [T.maghrib - 5, DUSK_], [T.maghrib + 20, DUSK_], [T.isha + 10, NIGHT_]], i;
    if (m <= K[0][0] || m >= K[K.length - 1][0]) return NIGHT_;
    for (i = 0; i < K.length - 1; i++) if (m >= K[i][0] && m <= K[i + 1][0]) { var d = K[i + 1][0] - K[i][0]; return mix(K[i][1], K[i + 1][1], d > 0 ? (m - K[i][0]) / d : 0); }
    return NIGHT_;
  }
  function mins(d, tz) { try { var p = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone: tz }).formatToParts(d), o = {}; p.forEach(function (x) { o[x.type] = +x.value; }); return o.hour * 60 + o.minute; } catch (e) { return d.getHours() * 60 + d.getMinutes(); } }
  function apply(at) {
    var A = window.AzkarApp, root = document.documentElement; if (!A || !A.G) return;
    var g = A.G(), th = root.getAttribute('data-theme'), on = g.amb !== false && (th === 'aqsa' || !!TH[th]) && g.ui !== 'classic';
    root.classList.toggle('amb', !!on); if (!on) return;
    try {
      var n = at || new Date(), tz = g.loc && g.loc.tz, t = A.locTimes(n), T = { fajr: mins(t.fajr, tz), sunrise: mins(t.sunrise, tz), maghrib: mins(t.maghrib, tz), isha: mins(t.isha, tz) };
      var P = tinted(palette(mins(n, tz), T)), L = P[2], dk = function (f, add, a) { return 'rgba(' + [0, 1, 2].map(function (i) { return Math.round(L[i] * f + add); }).join(',') + ',' + a + ')'; };
      root.style.setProperty('--amb-g', css(P));
      /* v108: الشريط السفلي وبطاقة «وقتها الآن» يأخذان درجة داكنة من لون الوقت نفسه بدل الكحلي الثابت */
      root.style.setProperty('--amb-nav', dk(.50, 6, .80)); root.style.setProperty('--amb-hot', dk(.42, 4, .62));
      /* v109: النمط الخفيف (بطاقات مصمتة بلا زجاج) — كانت البطاقات والشريط كحلية ثابتة فوق خلفية بلون الوقت. الآن درجات مصمتة من لون الوقت نفسه */
      var M = P[1], so = function (f, add) { return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(((L[i] + M[i]) / 2) * f + add); }).join(',') + ')'; };
      root.style.setProperty('--amb-l1', so(.46, 10)); root.style.setProperty('--amb-l0', so(.34, 6)); root.style.setProperty('--amb-l2', so(.60, 16));
      /* v109: كل الصفحات الداخلية (القوائم، القارئ، المشغّل، الحقول) تأخذ أسطحها من لون الوقت بدل الكحلي الثابت */
      root.style.setProperty('--amb-bd', so(.78, 30)); root.style.setProperty('--amb-b0', [0, 1, 2].map(function (i) { return Math.round(((L[i] + M[i]) / 2) * .30 + 5); }).join(','));
    } catch (e) { root.classList.remove('amb'); }
  }
  window.Ambient = { apply: apply, palette: palette };
  window.addEventListener('hashchange', function () { apply(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) apply(); });
  setInterval(function () { if (!document.hidden) apply(); }, 60000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(apply, 0); }); else setTimeout(apply, 0);
  setTimeout(apply, 1200);
})();
