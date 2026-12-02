/* شاشة البداية (المعتمدة): الصورة تظهر من العدم ثم تبقى، مع شريط تحميل ورقم النسخة. بلا اسم ولا شعار. */
(function () {
  'use strict';
  var VER = '1.6.0';
  var DHIKR = [
    ['أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', 1], ['فَاذْكُرُونِي أَذْكُرْكُمْ', 1], ['وَلَذِكْرُ اللَّهِ أَكْبَرُ', 1],
    ['حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', 1], ['رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي', 1],
    ['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ', 0], ['لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', 0],
    ['أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', 0], ['اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', 0]
  ];
  function esc(t) { return t.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function show(variant, opt) {
    opt = opt || {};
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, done = false, DUR = reduce ? 800 : 3600;
    var d = DHIKR[Math.floor(Math.random() * DHIKR.length)], words = d[0].split(' '), n = words.length;
    var wh = words.map(function (w, i) { return '<span style="animation-delay:' + (0.55 + i * (1.7 / n)).toFixed(2) + 's">' + esc(w) + '</span>'; }).join(' ');
    var stars = '';
    for (var i = 0; i < 26; i++) {
      var sz = (1 + Math.random() * 2).toFixed(1);
      stars += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 42).toFixed(1) + '%;width:' + sz + 'px;height:' + sz + 'px;animation-delay:' + (Math.random() * 2.4).toFixed(2) + 's;animation-duration:' + (1.6 + Math.random() * 1.8).toFixed(2) + 's"></i>';
    }
    var beads = '', B = 12;
    for (var j = 0; j < B; j++) beads += '<b style="--a:' + (j * 360 / B) + 'deg;animation-delay:' + (0.4 + j * ((DUR / 1000 - 1.1) / B)).toFixed(2) + 's"></b>';
    var root = document.createElement('div'); root.id = 'splash';
    root.innerHTML = '<div class="sp-stage"><img class="sp-img" alt="" src="img/splash.webp" draggable="false"><span class="sp-glow"></span><span class="sp-glow g2"></span><div class="sp-stars" aria-hidden="true">' + stars + '</div></div>' +
      '<div class="sp-dhikr' + (d[1] ? ' q' : '') + '" dir="rtl">' + (d[1] ? '<em>﴿</em> ' : '') + wh + (d[1] ? ' <em>﴾</em>' : '') + '</div>' +
      '<div class="sp-beads" aria-hidden="true">' + beads + '</div><div class="sp-ver">v' + VER + '</div>';
    document.body.appendChild(root);
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('in'); }); });
    function end() { if (done) return; done = true; root.classList.add('out'); setTimeout(function () { root.remove(); if (opt.cb) opt.cb(); }, 420); }
    root.addEventListener('click', end);
    setTimeout(end, DUR);
  }
  window.Splash = { show: show, VERSION: VER, VARIANTS: [['I', 'الصورة']] };
})();
