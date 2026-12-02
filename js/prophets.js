/* قصص الأنبياء للصغار + اختبار نهاية القصة. المحتوى: القرآن الكريم وصحيح البخاري فقط، ويحتاج مراجعة شرعية قبل النشر. */
(function () {
  'use strict';
  var AP = function () { return window.AzkarApp; };
  function E(s) { return AP().esc(s); }
  var COL = { adam: ['#2FBF6B', '#1C8A4B'], nuh: ['#FF9A4D', '#E0702A'], ibrahim: ['#A57BFF', '#7A4DE0'], yusuf: ['#FF6FA3', '#E0457F'], musa: ['#FFC857', '#E0A020'] };
  var BOOK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5C20 4.7 19.3 4 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/></svg>';
  var CH = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
  var BK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  function bg() { var f = (AP().G().gender === 'f'); return f ? '#35203F' : '#12294A'; }
  function wrap(inner, title, backHref) {
    return '<div class="pk" style="background:' + bg() + '"><div class="top"><a class="ibtn" href="' + backHref + '" aria-label="رجوع">' + BK + '</a><h1 style="color:#FFD76B">' + E(title) + '</h1><span style="width:46px"></span></div>' + inner + '</div>';
  }
  function byId(id) { var a = window.PROPHETS || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var Q = null;
  function list() {
    var P = window.PROPHETS || [];
    var out = '<div class="pk-intro">قصص مبسّطة للصغار، مأخوذة من القرآن الكريم والسنة الصحيحة فقط، وتحت كل قصة مراجعها.</div>' + P.map(function (s) {
      var c = COL[s.id] || COL.adam;
      return '<a class="pk-row" href="#/prophet/' + s.id + '"><span class="pk-ic" style="background:linear-gradient(145deg,' + c[0] + ',' + c[1] + ')">' + BOOK + '</span><span class="pk-t"><b>' + E(s.name) + '</b><span>' + E(s.tag) + ' · ' + E(s.summary) + '</span></span><span class="pk-ch">' + CH + '</span></a>';
    }).join('');
    AP().mount(wrap(out, 'قصص الأنبياء', '#/home'), { nav: false });
  }
  function story(id) {
    var s = byId(id); if (!s) return list();
    var out = '<div class="pk-card"><span class="pk-tag">' + E(s.tag) + '</span>' + s.paras.map(function (p) { return '<p>' + E(p) + '</p>'; }).join('') +
      '<div class="pk-h">ماذا نتعلم؟</div><ul>' + s.learn.map(function (l) { return '<li>' + E(l) + '</li>'; }).join('') + '</ul>' +
      '<div class="pk-refs"><b>المراجع</b>' + s.refs.map(function (r) { return '<div>' + E(r) + '</div>'; }).join('') + '</div></div>' +
      (s.quiz && s.quiz.length ? '<a class="pk-btn" href="#/pquiz/' + s.id + '/0">ابدأ الاختبار</a>' : '');
    AP().mount(wrap(out, s.name, '#/prophets'), { nav: false });
  }
  function quiz(id, n) {
    var s = byId(id); if (!s || !s.quiz) return list();
    if (!Q || Q.id !== id || n === 0) Q = { id: id, qs: s.quiz.map(function (q) { var opts = q.options.map(function (t, i) { return { t: t, ok: i === q.answer }; }); return { q: q.q, o: shuffle(opts), note: q.note }; }), score: 0, picked: {} };
    if (n >= Q.qs.length) return result(s);
    var q = Q.qs[n], dots = Q.qs.map(function (_, i) { return '<i class="' + (i === n ? 'on' : '') + '"></i>'; }).join('');
    var out = '<div class="pk-dots">' + dots + '</div><div class="pk-qn">السؤال ' + (n + 1) + ' من ' + Q.qs.length + '</div><div class="pk-q">' + E(q.q) + '</div><div class="pk-opts">' +
      q.o.map(function (o, i) { return '<button class="pk-o" data-i="' + i + '"><span class="pk-r"></span><span>' + E(o.t) + '</span></button>'; }).join('') + '</div><div class="pk-fb" hidden></div><a class="pk-btn pk-next" hidden href="#/pquiz/' + id + '/' + (n + 1) + '">' + (n + 1 >= Q.qs.length ? 'النتيجة' : 'التالي') + '</a>';
    AP().mount(wrap(out, 'اختبار: ' + s.name, '#/prophet/' + id), { nav: false });
    var box = document.querySelector('.pk-opts'); if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.pk-o'); if (!b || box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
      var o = q.o[+b.getAttribute('data-i')];
      Array.prototype.forEach.call(box.children, function (c, i) { c.classList.add(q.o[i].ok ? 'ok' : (c === b ? 'bad' : 'dim')); if (q.o[i].ok) c.querySelector('.pk-r').innerHTML = '✓'; });
      if (o.ok) Q.score++;
      var fb = document.querySelector('.pk-fb'); fb.hidden = false; fb.innerHTML = '<b class="' + (o.ok ? 'g' : 'r') + '">' + (o.ok ? 'أحسنت!' : 'حاول مرة أخرى في القادم.') + '</b> ' + E(q.note || '');
      document.querySelector('.pk-next').hidden = false;
    });
  }
  function result(s) {
    var g = AP().G(); g.pq = g.pq || {}; if ((g.pq[s.id] || 0) < Q.score) g.pq[s.id] = Q.score; AP().save();
    var stars = ''; for (var i = 0; i < Q.qs.length; i++) stars += '<svg viewBox="0 0 24 24" width="52" height="52"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="' + (i < Q.score ? '#FFD35A' : 'none') + '" stroke="#FFD35A" stroke-width="1.6"/></svg>';
    var msg = Q.score === Q.qs.length ? 'ما شاء الله، ممتاز!' : (Q.score >= Q.qs.length / 2 ? 'ما شاء الله، أحسنت!' : 'محاولة جميلة!');
    var out = '<div class="pk-card pk-res"><div class="pk-stars">' + stars + '</div><div class="pk-score">' + Q.score + ' / ' + Q.qs.length + '</div><b>' + msg + '</b><p>تعلّمتَ قصة ' + E(s.name) + '. يمكنك قراءة القصة مرة أخرى لتتذكر ما فاتك.</p></div>' +
      '<a class="pk-btn" href="#/pquiz/' + s.id + '/0">إعادة الاختبار</a><a class="pk-btn" href="#/prophets">قصة أخرى</a>';
    AP().mount(wrap(out, 'نتيجة الاختبار', '#/prophet/' + s.id), { nav: false });
  }
  window.Prophets = { route: function (page, p) { if (page === 'prophets') list(); else if (page === 'prophet') story(p[1]); else if (page === 'pquiz') quiz(p[1], +p[2] || 0); else return false; return true; } };
})();
