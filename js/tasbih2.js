/* السبحة (v81) — التصميم المعتمد tasbih-small-counter: الذكر في بطاقة كبيرة بارتفاع ثابت خارج العدّاد،
   عدّاد دائري صغير بحجم واحد، بطاقة «الذكر» وزر «تغيير» أعلى، والهدف 33 / 100 / بلا حد + وضع «بعد الصلاة» أسفل. */
(function () {
  'use strict';
  var AFTER = [['سُبْحَانَ اللَّهِ', 33], ['الْحَمْدُ لِلَّهِ', 33], ['اللَّهُ أَكْبَرُ', 33], ['لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', 1]];
  var C = 2 * Math.PI * 47;
  function view(X) {
    var S = X.S(), t = S.tasbih, esc = X.esc, ar = X.ar, TAS = X.TAS;
    if (!t.mode) t.mode = 'one'; if (t.mode === 'after' && !(t.step >= 0 && t.step < AFTER.length)) t.step = 0;
    if (!S.tday) S.tday = {};
    function cur() { if (t.mode === 'after') return AFTER[t.step]; return t.dhikr === TAS.length ? [t.free || 'ذِكْرٌ حُرّ', t.target] : (TAS[t.dhikr] || TAS[0]); }
    function target() { return t.mode === 'after' ? AFTER[t.step][1] : (t.mode === 'free' ? 0 : (t.target || 33)); }
    function today() { return S.tday[X.dayKey()] || 0; }
    function fs(s) { var n = String(s).replace(/[ً-ْٰ]/g, '').length; return n <= 14 ? 40 : n <= 26 ? 33 : n <= 45 ? 27 : n <= 70 ? 23 : 20; }
    function chip(id, on, lbl) { return '<button type="button" class="chip' + (on ? ' on' : '') + '" id="' + id + '">' + lbl + '</button>'; }
    function draw() {
      var d = cur(), tg = target(), motiv = X.G().motiv !== false;
      X.mount('<div class="top"><button class="ibtn" id="tsset" aria-label="صوت السبحة">' + X.svg('gear') + '</button><h1>السُّبْحَة' + (motiv ? '<a class="sub" id="tsday" href="#/stats" style="display:block;color:var(--mu);text-decoration:none"></a>' : '') + '</h1><button class="ibtn" id="tsreset" aria-label="تصفير العدّاد">' + X.svg('reset') + '</button></div>' +
        '<div class="card tsd"><div><span>الذكر</span><b>' + (t.mode === 'after' ? 'أذكار بعد الصلاة · ' + ar(Math.min(t.step + 1, 3)) + ' من 3' : (t.dhikr === TAS.length ? 'ذكر حر' : esc(X.strip(X.TAS_LBL[t.dhikr] || d[0])))) + '</b></div>' + (t.mode === 'after' ? '' : '<button type="button" class="chip" id="tschg" style="flex:none">تغيير</button>') + '</div>' +
        '<button type="button" class="card tsbig" id="tsbig" aria-label="اضغط للتسبيح"><span id="tstxt" style="font-size:' + fs(d[0]) + 'px">' + esc(d[0]) + '</span></button>' +
        '<div class="tsmid"><div class="tsmain"><div class="tscnt"><b id="tsn"></b><small id="tstg"></small></div><button type="button" class="tsbtn tsring" id="tsbtn" aria-label="اضغط للتسبيح"><i class="tsgl" aria-hidden="true"></i><i class="tsrp" aria-hidden="true"></i><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="1.8"/><circle id="tsarc" cx="50" cy="50" r="47" fill="none" style="stroke:var(--g2,#F3D48A)" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="' + C.toFixed(2) + '" transform="rotate(-90 50 50)"/></svg></button></div>' +
        '<div class="tsbeads" id="tsbeads" aria-hidden="true"></div></div>' +
        '<div class="tsrow">' + chip('tsm33', t.mode === 'one' && t.target === 33, '33') + chip('tsm100', t.mode === 'one' && t.target === 100, '100') + chip('tsmfree', t.mode === 'free', 'بلا حد') + chip('tsmafter', t.mode === 'after', 'بعد الصلاة') + '</div>', { tab: 'tasbih' });
      var $ = function (id) { return document.getElementById(id); };
      $('tsbtn').onclick = $('tsbig').onclick = tap;
      $('tsset').onclick = sndSheet;
      $('tsreset').onclick = function () { t.count = 0; if (t.mode === 'after') t.step = 0; X.save(); draw(); };
      if ($('tschg')) $('tschg').onclick = sheet;
      $('tsm33').onclick = function () { setMode('one', 33); }; $('tsm100').onclick = function () { setMode('one', 100); };
      $('tsmfree').onclick = function () { setMode('free'); }; $('tsmafter').onclick = function () { setMode('after'); };
      var tx = $('tstxt'), bg = $('tsbig'), f = parseFloat(tx.style.fontSize) || 24, cs = getComputedStyle(bg), room = bg.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), roomW = bg.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      while (f > 12 && (tx.scrollHeight > room || tx.scrollWidth > roomW)) { f -= 1; tx.style.fontSize = f + 'px'; }
      refresh();
    }
    function setMode(m, tg) { t.mode = m; if (tg) t.target = tg; t.count = 0; t.step = 0; X.save(); draw(); }
    function refresh() {
      var $ = function (id) { return document.getElementById(id); }; if (!$('tsn')) return;
      var tg = target(), c = tg ? (t.count % tg) : 0, full = tg ? (t.count > 0 && c === 0 ? tg : c) : 0;
      $('tsn').textContent = ar(tg ? full : t.count); $('tstg').textContent = tg ? 'من ' + ar(tg) : 'بلا حد';
      $('tsarc').style.strokeDashoffset = tg ? C * (1 - full / tg) : C * (1 - ((t.count % 33) / 33));
      var b = '', i, rounds = tg ? Math.floor(t.count / tg) : Math.floor(t.count / 33);
      if (t.mode === 'after' && window.segLine) b = window.segLine([t.step > 0 ? 1 : 0, t.step > 1 ? 1 : 0, t.step > 2 ? 1 : 0], t.step, 'ts');
      else if (t.mode === 'after') for (i = 0; i < 3; i++) b += '<i class="' + (i < t.step ? 'on' : (i === t.step ? 'cur' : '')) + '"></i>';
      else for (i = 0; i < Math.min(rounds, 10); i++) b += '<i class="on"></i>';
      $('tsbeads').innerHTML = b || '<i></i>';
      var dy = $('tsday'); if (dy) dy.textContent = 'اليوم ' + ar(today()) + ' تسبيحة';
    }
    function tap() {
      var tg = target(); t.count++; t.total = (t.total || 0) + 1; var k = X.dayKey(); S.tday[k] = (S.tday[k] || 0) + 1;
      var done = tg && t.count % tg === 0;
      if (done && t.mode === 'after') {
        if (t.step < AFTER.length - 1) { t.step++; t.count = 0; X.save(); X.buzz([40, 60, 120], true); draw(); return; }
        t.step = 0; t.count = 0; X.save(); X.buzz([60, 60, 60, 60, 160], true); draw(); X.toast('تَقَبَّلَ اللهُ · أتممت أذكار بعد الصلاة'); return;
      }
      X.save(); refresh(); X.buzz(done ? [30, 40, 60] : 10, !!done);
      var bt = document.getElementById('tsbtn'); if (bt) { bt.classList.remove('lit'); void bt.offsetWidth; bt.classList.add('lit'); }
    }
    /* اختصار صوت السبحة: نفس إعداد «أصوات اللمس» العام، من داخل السبحة مباشرة */
    function sndSheet() {
      var o = document.querySelector('.sheet'); if (o) o.remove();
      var g = X.G(); g.sfx = g.sfx || {}; var sx = g.sfx, on = sx.on !== false && sx.bead !== false, v = typeof sx.vol === 'number' ? sx.vol : 0.5, hm = g.hapticMode || 'all';
      var el = document.createElement('div'); el.className = 'sheet h2sheet';
      el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">صوت السبحة</div>' +
        '<div class="kv"><div class="l"><b>صوت الخرزة</b><span>نقرة خافتة مع كل تسبيحة</span></div><button class="sw" role="switch" id="tssw" aria-checked="' + on + '" aria-label="صوت الخرزة"></button></div>' +
        '<div class="kv" style="display:block"><div class="l"><b>مستوى الصوت</b></div><div class="chips" style="margin-top:8px">' + [[0.25, 'خافت جدًا'], [0.5, 'خافت'], [0.75, 'متوسط'], [1, 'واضح']].map(function (q) { return '<button type="button" class="chip' + (Math.abs(v - q[0]) < 0.01 ? ' on' : '') + '" data-tv="' + q[0] + '">' + q[1] + '</button>'; }).join('') + '</div></div>' +
        '<div class="kv"><div class="l"><b>الاهتزاز</b><span>اهتزازة خفيفة مع كل تسبيحة</span></div><button class="sw" role="switch" id="tshp" aria-checked="' + (hm === 'all') + '" aria-label="الاهتزاز"></button></div>' +
        '<p class="p2note" style="margin:8px 0 0">مستوى الصوت مشترك مع بقية أصوات التطبيق في الإعدادات.</p></div>';
      el.addEventListener('click', function (e) { if (e.target === el) el.remove(); });
      document.getElementById('app').appendChild(el);
      el.querySelector('#tssw').onclick = function () { var now = !(sx.on !== false && sx.bead !== false); if (now) { sx.on = true; sx.bead = true; } else sx.bead = false; X.save(); this.setAttribute('aria-checked', now); if (now && window.Sfx) Sfx.play('bead', true); };
      el.querySelector('#tshp').onclick = function () { var now = (g.hapticMode || 'all') !== 'all'; g.hapticMode = now ? 'all' : 'off'; X.save(); this.setAttribute('aria-checked', now); };
      [].forEach.call(el.querySelectorAll('[data-tv]'), function (b) { b.onclick = function () { sx.vol = +b.getAttribute('data-tv'); X.save(); [].forEach.call(el.querySelectorAll('[data-tv]'), function (c) { c.classList.toggle('on', c === b); }); if (window.Sfx) Sfx.play('bead', true); }; });
    }
    function sheet() {
      var o = document.querySelector('.sheet'); if (o) o.remove();
      var el = document.createElement('div'); el.className = 'sheet h2sheet';
      el.innerHTML = '<div class="in" role="dialog" aria-modal="true"><div class="dtitle" style="font-size:16px">اختر الذكر</div>' +
        TAS.map(function (x, i) { return '<button type="button" class="btn' + (i === t.dhikr ? '' : ' ghost') + '" data-ti="' + i + '" style="font-family:var(--f-text,inherit);font-size:18px;line-height:1.7">' + esc(x[0]) + '</button>'; }).join('') +
        '<div style="display:flex;gap:8px"><input id="tsfree" type="text" maxlength="80" autocomplete="off" placeholder="أو اكتب ذكرًا" value="' + esc(t.dhikr === TAS.length ? (t.free || '') : '') + '" style="flex:1;min-width:0;border-radius:14px;border:1px solid var(--bd);padding:12px;background:var(--surf);color:inherit;font:inherit"><button type="button" class="btn" id="tsfok" style="flex:none">اعتماد</button></div>' +
        '<button type="button" class="btn ghost" data-act="closesheet">إغلاق</button></div>';
      el.addEventListener('click', function (e) {
        if (e.target === el) { el.remove(); return; }
        var b = e.target.closest('[data-ti]');
        if (b) { t.dhikr = +b.getAttribute('data-ti'); t.mode = 'one'; t.target = TAS[t.dhikr][1]; t.count = 0; X.save(); el.remove(); draw(); return; }
        if (e.target.id === 'tsfok') { var v = (document.getElementById('tsfree').value || '').trim(); if (!v) return; t.free = v.slice(0, 80); t.dhikr = TAS.length; t.mode = 'one'; if (!t.target) t.target = 33; t.count = 0; X.save(); el.remove(); draw(); }
      });
      document.getElementById('app').appendChild(el);
    }
    draw();
  }
  window.Tasbih2 = { view: view, AFTER: AFTER };
})();
