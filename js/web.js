/* نسخة الويب (آيفون وغيره): طبقة خفيفة تعمل فقط حين لا يوجد جسر أندرويد.
   لا تغيّر شيئًا في منطق التطبيق: تثبيت على الشاشة الرئيسية، تنبيهات صادقة بما لا يعمل، وطلب حفظ التخزين. */
(function () {
  if (window.AndroidBridge) return;
  var ua = navigator.userAgent || '', D = document, H = D.documentElement;
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var sa = false; try { sa = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches; } catch (e) {}
  var safari = ios && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua);
  H.classList.add('web'); if (ios) H.classList.add('ios'); if (sa) H.classList.add('sa');
  window.__web = { ios: ios, standalone: sa };

  /* تنبيهات مهمة في «ما الجديد» */
  try {
    if (window.WHATSNEW && WHATSNEW.notes) WHATSNEW.notes = WHATSNEW.notes.filter(function (n) { return n[1].indexOf('توفير البطارية') < 0; });
    if (window.WHATSNEW && WHATSNEW.notes) WHATSNEW.notes.unshift(
      ['نسخة الآيفون', 'هذه نسخة ويب تُضاف إلى الشاشة الرئيسية من سفاري. الأذان والتذكيرات والمنبّه لا تصل والتطبيق مغلق، لأن نظام الآيفون لا يسمح بذلك لتطبيقات الويب. افتح التطبيق لترى المواقيت والوقت المتبقي.'],
      ['العمل بلا إنترنت', 'الأذكار والمواقيت والسبحة تعمل بلا إنترنت بعد أول فتح. أما صفحات المصحف وكتب الحديث فنزّلها مرة واحدة من الإعدادات ← الإنترنت والبيانات ← «تنزيل للعمل بلا إنترنت». وتلاوات القرّاء تُسمع بالإنترنت مباشرة ولا تُنزَّل في هذه النسخة.']
    );
  } catch (e) {}

  /* اطلب من المتصفح ألا يمسح بيانات التطبيق */
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}

  var css = D.createElement('style');
  css.textContent =
    '.webn{border:1px solid var(--ac,#D6AE78);border-radius:16px;padding:12px 14px;margin:0 0 10px;background:var(--surf,rgba(255,255,255,.06));font-size:14px;line-height:1.9}' +
    '.webn b{display:block;margin-bottom:2px;color:var(--ac,#D6AE78)}.webn .btn{margin-top:8px}.webn .wpb{height:6px;border-radius:3px;background:rgba(255,255,255,.14);margin-top:10px;overflow:hidden}.webn .wpb i{display:block;height:100%;width:0;background:var(--ac,#D6AE78)}' +
    '.weboff{opacity:.45;pointer-events:none}' +
    '#webinst{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}' +
    '#webinst .wi{width:100%;max-width:520px;background:#10202E;color:#F2EEE4;border-radius:22px 22px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));font-family:inherit;direction:rtl;text-align:right;box-shadow:0 -10px 40px rgba(0,0,0,.5)}' +
    '#webinst h3{margin:0 0 6px;font-size:19px;color:#E3C28E}#webinst p{margin:0 0 10px;font-size:14px;line-height:1.9;opacity:.9}' +
    '#webinst ol{margin:0 0 12px;padding:0;list-style:none;counter-reset:wi}' +
    '#webinst li{counter-increment:wi;display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.8;padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}' +
    '#webinst li:before{content:counter(wi);flex:none;width:26px;height:26px;border-radius:50%;background:#E3C28E;color:#10202E;font:700 14px/26px system-ui,sans-serif;text-align:center;margin-top:2px}' +
    '#webinst svg{width:20px;height:20px;vertical-align:-4px;stroke:#E3C28E;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '#webinst .wb{display:flex;gap:10px}#webinst button{flex:1;border:0;border-radius:14px;padding:12px;font:inherit;font-weight:700;font-size:15px;background:#E3C28E;color:#10202E}' +
    '#webinst button.g{background:transparent;color:#F2EEE4;border:1px solid rgba(255,255,255,.25)}';
  D.head.appendChild(css);

  var SHARE = '<svg viewBox="0 0 24 24"><path d="M12 15V3.5M8 7l4-4 4 4M6 11H5a1 1 0 00-1 1v8a1 1 0 001 1h14a1 1 0 001-1v-8a1 1 0 00-1-1h-1"/></svg>';
  function steps() {
    if (ios && safari) return ['اضغط زر المشاركة ' + SHARE + ' في شريط سفاري. إن لم تره فاضغط «•••» أولًا ثم «مشاركة».', 'مرّر القائمة واختر «إضافة إلى الشاشة الرئيسية».', 'تأكد أن خيار «فتح كتطبيق ويب» مفعّل إن ظهر، ثم اضغط «إضافة».', 'افتح التطبيق بعدها من أيقونته على الشاشة الرئيسية، لا من سفاري.'];
    if (ios) return ['الأفضل أن تفتح هذا الرابط في سفاري.', 'ثم اضغط زر المشاركة ' + SHARE + ' واختر «إضافة إلى الشاشة الرئيسية».', 'اضغط «إضافة»، وافتح التطبيق من أيقونته.'];
    return ['افتح قائمة المتصفح.', 'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'افتح التطبيق من أيقونته.'];
  }
  function showInstall(manual) {
    if (D.getElementById('webinst')) return;
    var el = D.createElement('div'); el.id = 'webinst'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'تثبيت التطبيق');
    el.innerHTML = '<div class="wi"><h3>ثبّت التطبيق على شاشتك الرئيسية</h3><p>ليفتح بملء الشاشة مثل أي تطبيق، وتبقى بياناتك محفوظة.</p><ol>' +
      steps().map(function (s) { return '<li><span>' + s + '</span></li>'; }).join('') + '</ol><div class="wb"><button type="button" id="wiok">فهمت</button>' + (manual ? '' : '<button type="button" class="g" id="wilater">لاحقًا</button>') + '</div></div>';
    function close(days) { try { localStorage.setItem('webinst', String(Date.now() + days * 864e5)); } catch (e) {} if (el.parentNode) el.parentNode.removeChild(el); }
    el.addEventListener('click', function (e) { if (e.target === el) close(1); });
    D.body.appendChild(el);
    D.getElementById('wiok').onclick = function () { close(7); };
    var l = D.getElementById('wilater'); if (l) l.onclick = function () { close(1); };
  }
  window.__webInstall = showInstall;
  function maybeInstall() {
    if (sa) return; var until = 0; try { until = +localStorage.getItem('webinst') || 0; } catch (e) {}
    if (Date.now() < until) return;
    /* لا نقاطع شاشة البداية ولا شاشات التعريف */
    var tries = 0, t = setInterval(function () {
      tries++; var busy = D.getElementById('splash') || D.querySelector('.ob, #onboard, #adhan, .sheet, #wnsheet');
      if (!busy && D.querySelector('#view > *')) { clearInterval(t); showInstall(false); } else if (tries > 60) clearInterval(t);
    }, 1500);
  }

  /* الإعدادات: تنبيه صادق فوق أقسام لا تعمل على الويب */
  function note(html) { var d = D.createElement('div'); d.className = 'webn'; d.innerHTML = html; return d; }
  function decorate() {
    var v = D.getElementById('view'); if (!v || !/^#\/settings/.test(location.hash) || v.querySelector('.webn')) return;
    var kids = [].slice.call(v.children), sec = '';
    kids.forEach(function (k) {
      if (k.classList.contains('sectitle')) {
        sec = k.textContent.trim();
        if (sec === 'الأذان') k.parentNode.insertBefore(note('<b>الأذان في هذه النسخة</b>الأذان التلقائي لا يصل والتطبيق مغلق في نسخة الويب. تستطيع سماع الأذان ورؤية شاشته من الزر التالي.<br><button type="button" class="btn" data-act="adhantest">تجربة شاشة الأذان</button>'), k.nextSibling);
        else if (sec === 'التذكيرات') k.parentNode.insertBefore(note('<b>التذكيرات في هذه النسخة</b>تذكيرات الأذكار والصيام والقيام لا تصل والتطبيق مغلق في نسخة الويب.'), k.nextSibling);
        else if (sec === 'الإنترنت والبيانات') k.parentNode.insertBefore(packCard(), k.nextSibling);
        else if (sec === 'عن التطبيق' && !sa) k.parentNode.insertBefore(note('<b>تثبيت التطبيق</b>أضف التطبيق إلى شاشتك الرئيسية ليفتح بملء الشاشة وتبقى بياناتك محفوظة.<br><button type="button" class="btn" id="webinstbtn">طريقة التثبيت</button>'), k.nextSibling);
        return;
      }
      if ((sec === 'الأذان' || sec === 'التذكيرات') && k.classList.contains('card')) { k.classList.add('weboff'); k.setAttribute('aria-disabled', 'true'); }
    });
    var b = D.getElementById('webinstbtn'); if (b) b.onclick = function () { showInstall(true); };
  }

  /* حزمة العمل بلا إنترنت: صفحات المصحف وكتب الحديث. تنزيل اختياري بحجم معلن. */
  var PK = { busy: false, stop: false };
  function packDone(v) { try { return localStorage.getItem('webpack') === v; } catch (e) { return false; } }
  function mbs(b) { return Math.round(b / 1048576); }
  function packCard() {
    var d = note('<b>العمل بلا إنترنت</b><span id="wpt">جارٍ الفحص…</span><div class="wpb" hidden><i></i></div><br><button type="button" class="btn" id="wpgo" hidden></button>');
    setTimeout(packPaint, 0); return d;
  }
  function packInfo() { return PK.info ? Promise.resolve(PK.info) : fetch('pack.json').then(function (r) { return r.json(); }).then(function (j) { PK.info = j; return j; }); }
  function packPaint() {
    var t = D.getElementById('wpt'), b = D.getElementById('wpgo'); if (!t || !b) return;
    if (!window.caches) { t.textContent = 'هذا المتصفح لا يدعم الحفظ للعمل بلا إنترنت.'; return; }
    packInfo().then(function (j) {
      if (PK.busy) { b.hidden = false; b.textContent = 'إيقاف التنزيل'; return; }
      if (packDone(j.v)) { t.textContent = 'صفحات المصحف وكتب الحديث محفوظة على جهازك وتعمل بلا إنترنت.'; b.hidden = true; return; }
      t.textContent = 'الأذكار والمواقيت تعمل بلا إنترنت من الآن. لقراءة المصحف وكتب الحديث بلا إنترنت نزّلها مرة واحدة (نحو ' + mbs(j.total) + ' ميغابايت). يُفضَّل أن تكون على واي فاي.';
      b.hidden = false; b.textContent = 'تنزيل للعمل بلا إنترنت (' + mbs(j.total) + ' م.ب)';
    }).catch(function () { t.textContent = 'تعذّر الفحص الآن. تأكد من اتصالك ثم افتح الإعدادات من جديد.'; });
    b.onclick = function () { if (PK.busy) { PK.stop = true; return; } packRun(); };
  }
  function packRun() {
    PK.busy = true; PK.stop = false; packPaint();
    packInfo().then(function (j) {
      return caches.open(j.cache).then(function (c) {
        var i = 0, got = 0, fail = 0, n = j.files.length;
        function show() { var t = D.getElementById('wpt'), bar = D.querySelector('.webn .wpb'); if (t) t.textContent = 'جارٍ التنزيل: ' + mbs(got) + ' من ' + mbs(j.total) + ' ميغابايت. أبقِ التطبيق مفتوحًا.'; if (bar) { bar.hidden = false; bar.firstChild.style.width = Math.min(100, got / j.total * 100) + '%'; } }
        function one() {
          if (PK.stop || fail > 8 || i >= n) return Promise.resolve();
          var f = j.files[i++];
          return c.match(f[0]).then(function (hit) {
            if (hit) return;
            return fetch(f[0], { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('http'); return c.put(f[0], r); });
          }).then(function () { got += f[1]; show(); }, function () { fail++; }).then(one);
        }
        show(); return Promise.all([one(), one(), one(), one()]).then(function () { return { fail: fail, done: i >= n && !PK.stop && !fail }; });
      }).then(function (r) {
        PK.busy = false; if (r.done) { try { localStorage.setItem('webpack', j.v); } catch (e) {} }
        packPaint(); var t = D.getElementById('wpt'), bar = D.querySelector('.webn .wpb'); if (bar) bar.hidden = true;
        if (!r.done && t) t.textContent = (PK.stop ? 'أُوقف التنزيل.' : 'توقف التنزيل قبل أن يكتمل (انقطاع أو امتلاء التخزين).') + ' ما نُزِّل محفوظ، واضغط الزر لإكمال الباقي.';
      });
    }).catch(function () { PK.busy = false; packPaint(); var t = D.getElementById('wpt'); if (t) t.textContent = 'تعذّر التنزيل. تأكد من اتصالك ومن وجود مساحة ثم أعد المحاولة.'; });
  }
  window.__webPack = { run: packRun, state: function () { return PK; } };

  /* التلاوة المتتابعة: سفاري على الآيفون لا يشغّل عنصر صوت جديدًا بلا لمسة من المستخدم.
     لذلك نستعمل عنصرين ثابتين يُفتحان عند أول لمسة ويتبادلان الآية الحالية والتالية. */
  var POOL = [], SIL = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  function pool() { if (!POOL.length) { POOL = [new Audio(), new Audio()]; POOL.forEach(function (a) { a.setAttribute('playsinline', ''); }); } return POOL; }
  window.__webAud = function (cur) { var p = pool(); return p[0] === cur ? p[1] : p[0]; };
  function unlock() {
    pool().forEach(function (a) {
      if (a._ul || a.src) { a._ul = 1; return; } a._ul = 1;
      try { a.src = SIL; var pr = a.play(); if (pr && pr.then) pr.then(function () { if (a.src === SIL) { a.pause(); a.removeAttribute('src'); } }, function () {}); } catch (e) {}
    });
    removeEventListener('touchend', unlock, true); removeEventListener('click', unlock, true);
  }
  addEventListener('touchend', unlock, true); addEventListener('click', unlock, true);

  var pend = 0;
  function kick() { if (pend) return; pend = setTimeout(function () { pend = 0; try { decorate(); } catch (e) {} }, 60); }
  function start() {
    var v = D.getElementById('view'); if (v && window.MutationObserver) new MutationObserver(kick).observe(v, { childList: true });
    addEventListener('hashchange', kick); kick(); maybeInstall();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
