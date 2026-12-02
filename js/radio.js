/* Islamic radio: mp3quran.net live radios (classified) + worldwide search by language through radio-browser.info.
   Needs internet (the only online feature of the app). Audio element lives on <body> so playback survives navigation. */
(function () {
  'use strict';
  var AP = function () { return window.AzkarApp; };
  function $(s, r) { return (r || document).querySelector(s); }
  function E(s) { return AP().esc(s); }

  // mp3quran.net language codes -> native names
  var QL = { ar: 'العربية', eng: 'English', fr: 'Français', ru: 'Русский', de: 'Deutsch', es: 'Español', tr: 'Türkçe', cn: '中文', th: 'ไทย', ur: 'اردو', bn: 'বাংলা', bs: 'Bosanski', ug: 'ئۇيغۇرچە', fa: 'فارسی', tg: 'тоҷикӣ', ml: 'മലയാളം', tl: 'Tagalog', id: 'Indonesia', pt: 'Português', ha: 'Hausa', sw: 'Kiswahili' };
  // radio-browser languages (name used by the API -> native name)
  var WL = [['arabic', 'العربية'], ['english', 'English'], ['urdu', 'اردو'], ['indonesian', 'Indonesia'], ['turkish', 'Türkçe'], ['bengali', 'বাংলা'], ['persian', 'فارسی'], ['french', 'Français'], ['malay', 'Melayu'], ['italian', 'Italiano'], ['spanish', 'Español'], ['german', 'Deutsch'], ['russian', 'Русский'], ['hindi', 'हिन्दी'], ['pashto', 'پښتو'], ['somali', 'Soomaali'], ['swahili', 'Kiswahili'], ['hausa', 'Hausa'], ['bosnian', 'Bosanski'], ['albanian', 'Shqip'], ['chinese', '中文'], ['portuguese', 'Português'], ['dutch', 'Nederlands'], ['tamil', 'தமிழ்'], ['malayalam', 'മലയാളം'], ['kurdish', 'Kurdî'], ['uzbek', 'Oʻzbek'], ['kazakh', 'Қазақша'], ['azerbaijani', 'Azərbaycan'], ['tajik', 'тоҷикӣ'], ['uyghur', 'ئۇيغۇرچە'], ['thai', 'ไทย'], ['tagalog', 'Tagalog'], ['amharic', 'አማርኛ'], ['yoruba', 'Yorùbá'], ['wolof', 'Wolof'], ['punjabi', 'ਪੰਜਾਬੀ'], ['sindhi', 'سنڌي'], ['gujarati', 'ગુજરાતી'], ['telugu', 'తెలుగు'], ['sinhala', 'සිංහල'], ['greek', 'Ελληνικά'], ['hungarian', 'Magyar'], ['korean', '한국어'], ['japanese', '日本語']];
  // slugs that are NOT reciter radios -> category
  var CATS = { quran: 'القرآن الكريم · القرّاء', ilm: 'تفسير · فتاوى · سيرة · حديث', tr: 'ترجمات معاني القرآن', misc: 'قنوات وإذاعات عامة' };
  var ILM = /^(fatwa|roqiah|tafseer|mukhtasartafsir|tabri|sahabah|fi_zilal_alsiyra|almukhtasar_fi_alsiyra|alaikhtiarat_alfiqhayh_bin_baz|saheh-muslim|saheh-bokharee|alanbiya|riyad|gareeb-quran|shmaeel|athkar_sabah|athkar_masa|ramadan|eid|sakeenah)$/;
  var MISC = /^(mix|salma|albaqarah|tarateel|Surah_Al-Mulk)$/;
  function slug(u) { var m = /\/radio\/([^/?#]+)/.exec(u || ''); return m ? m[1] : ''; }
  function catOf(r) { var s = slug(r.url); if (/^translation_quran|^Translation_Quran/i.test(s)) return 'tr'; if (!s) return 'misc'; if (ILM.test(s)) return 'ilm'; if (MISC.test(s)) return 'misc'; return 'quran'; }
  var TRLANG = { urdu: 'ur', spanish: 'es', albanian: 'sq', german: 'de', tamazight: 'zgh', english: 'eng', portuguese: 'pt', bosnia: 'bs', turkish: 'tr', russia: 'ru', chinese: 'cn', farsi: 'fa', french: 'fr', kurdish: 'ku', korean: 'ko', hungarian: 'hu', greek: 'el', hausa: 'ha' };
  var TRNAME = { sq: 'Shqip', zgh: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', ku: 'Kurdî', ko: '한국어', hu: 'Magyar', el: 'Ελληνικά' };
  function trLang(r) { var m = /translation_quran_([a-z]+)/i.exec(r.url || ''); var k = m ? m[1].toLowerCase() : ''; var c = TRLANG[k]; return c ? (QL[c] || TRNAME[c] || c) : 'أخرى'; }

  // embedded fallback (names in Arabic for non-reciters). Reciters come from the live API.
  var EMB = [
    ['إذاعة القرآن الكريم - السعودية', 'https://stream.radiojar.com/0tpy1h0kxtzuv'],
    ['الإذاعة العامة (قرآن مختلف)', 'https://backup.qurango.net/radio/mix'], ['تلاوات خاشعة', 'https://backup.qurango.net/radio/salma'], ['تلاوات قصيرة', 'https://backup.qurango.net/radio/tarateel'],
    ['سورة البقرة بأصوات القراء', 'https://backup.qurango.net/radio/albaqarah'], ['سورة الملك', 'https://backup.qurango.net/radio/Surah_Al-Mulk'],
    ['تفسير القرآن الكريم', 'https://backup.qurango.net/radio/tafseer'], ['المختصر في تفسير القرآن الكريم', 'https://backup.qurango.net/radio/mukhtasartafsir'], ['الخلاصة من تفسير الطبري', 'https://backup.qurango.net/radio/tabri'], ['تفسير غريب القرآن', 'https://backup.qurango.net/radio/gareeb-quran'],
    ['الفتاوى العامة', 'https://backup.qurango.net/radio/fatwa'], ['الرقية الشرعية', 'https://backup.qurango.net/radio/roqiah'], ['صحيح البخاري', 'https://backup.qurango.net/radio/saheh-bokharee'], ['صحيح مسلم', 'https://backup.qurango.net/radio/saheh-muslim'], ['رياض الصالحين', 'https://backup.qurango.net/radio/riyad'],
    ['قصص الأنبياء', 'https://backup.qurango.net/radio/alanbiya'], ['الشمائل المحمدية', 'https://backup.qurango.net/radio/shmaeel'], ['في ظلال السيرة النبوية', 'https://backup.qurango.net/radio/fi_zilal_alsiyra'], ['المختصر في السيرة النبوية', 'https://backup.qurango.net/radio/almukhtasar_fi_alsiyra'],
    ['صور من حياة الصحابة والتابعين', 'https://backup.qurango.net/radio/sahabah'], ['أذكار الصباح', 'https://backup.qurango.net/radio/athkar_sabah'], ['أذكار المساء', 'https://backup.qurango.net/radio/athkar_masa'], ['فضل شهر رمضان', 'https://backup.qurango.net/radio/ramadan'], ['تكبيرات العيد', 'https://backup.qurango.net/radio/eid'],
    ['ترجمة معاني القرآن - الأوردية', 'https://backup.qurango.net/radio/translation_quran_urdu_basit'], ['ترجمة معاني القرآن - الإسبانية', 'https://backup.qurango.net/radio/translation_quran_spanish_afs'], ['ترجمة معاني القرآن - الألبانية', 'https://backup.qurango.net/radio/translation_quran_albanian'], ['ترجمة معاني القرآن - الألمانية', 'https://backup.qurango.net/radio/translation_quran_german'],
    ['ترجمة معاني القرآن - الأمازيغية', 'https://backup.qurango.net/radio/translation_quran_tamazight'], ['ترجمة معاني القرآن - الإنجليزية', 'https://backup.qurango.net/radio/translation_quran_english_basit'], ['ترجمة معاني القرآن - البرتغالية', 'https://backup.qurango.net/radio/translation_quran_portuguese'], ['ترجمة معاني القرآن - البوسنية', 'https://backup.qurango.net/radio/translation_quran_bosnia'],
    ['ترجمة معاني القرآن - التركية', 'https://backup.qurango.net/radio/translation_quran_turkish'], ['ترجمة معاني القرآن - الروسية', 'https://backup.qurango.net/radio/translation_quran_Russia'], ['ترجمة معاني القرآن - الصينية', 'https://backup.qurango.net/radio/translation_quran_chinese'], ['ترجمة معاني القرآن - الفارسية', 'https://backup.qurango.net/radio/translation_quran_farsi'],
    ['ترجمة معاني القرآن - الفرنسية', 'https://backup.qurango.net/radio/translation_quran_french'], ['ترجمة معاني القرآن - الكردية', 'https://backup.qurango.net/radio/translation_quran_kurdish'], ['ترجمة معاني القرآن - الكورية', 'https://backup.qurango.net/radio/translation_quran_Korean'], ['ترجمة معاني القرآن - المجرية', 'https://backup.qurango.net/radio/translation_quran_hungarian'],
    ['ترجمة معاني القرآن - اليونانية', 'https://backup.qurango.net/radio/translation_quran_greek'], ['ترجمة معاني القرآن - الهوسا', 'https://backup.qurango.net/radio/Translation_Quran_Hausa'],
    ['إبراهيم الأخضر', 'https://backup.qurango.net/radio/ibrahim_alakdar'], ['ماهر المعيقلي', 'https://backup.qurango.net/radio/maher'], ['سعد الغامدي', 'https://backup.qurango.net/radio/saad_alghamdi'], ['سعود الشريم', 'https://backup.qurango.net/radio/saud_alshuraim'], ['عبدالرحمن السديس', 'https://backup.qurango.net/radio/abdulrahman_alsudaes'],
    ['مشاري العفاسي', 'https://backup.qurango.net/radio/mishary_alafasi'], ['ياسر الدوسري', 'https://backup.qurango.net/radio/yasser_aldosari'], ['ناصر القطامي', 'https://backup.qurango.net/radio/nasser_alqatami'], ['هاني الرفاعي', 'https://backup.qurango.net/radio/hani_arrifai'], ['أحمد العجمي', 'https://backup.qurango.net/radio/ahmad_alajmy'],
    ['عبدالباسط عبدالصمد', 'https://backup.qurango.net/radio/abdulbasit_abdulsamad'], ['محمود خليل الحصري', 'https://backup.qurango.net/radio/mahmoud_khalil_alhussary'], ['محمد صديق المنشاوي', 'https://backup.qurango.net/radio/mohammed_siddiq_alminshawi'], ['مصطفى إسماعيل', 'https://backup.qurango.net/radio/mustafa_ismail'], ['خالد الجليل', 'https://backup.qurango.net/radio/khalid_aljileel'],
    ['علي جابر', 'https://backup.qurango.net/radio/ali_jaber'], ['عبدالله الجهني', 'https://backup.qurango.net/radio/abdullah_aljohany'], ['صلاح البدير', 'https://backup.qurango.net/radio/salah_albudair'], ['بندر بليلة', 'https://backup.qurango.net/radio/bandar_balilah'], ['ياسر القرشي', 'https://backup.qurango.net/radio/yasser_alqurashi']
  ].map(function (x, i) { return { id: 'e' + i, name: x[0], url: x[1] }; });

  var CACHE = {}, au, cur = null, state = { tab: 'quran', lang: 'arabic', q: '' };
  function ensureAudio() {
    if (au) return au;
    au = document.createElement('audio'); au.preload = 'none'; au.setAttribute('playsinline', ''); document.body.appendChild(au);
    ['playing', 'pause', 'waiting', 'error', 'ended'].forEach(function (ev) { au.addEventListener(ev, bar); });
    return au;
  }
  function apiLang() { var s = (window.I18n && window.I18n.lang()) || 'ar'; var map = { en: 'eng', zh: 'cn' }; var c = map[s] || s; return QL[c] ? c : 'ar'; }

  function getJSON(url, timeout) {
    return new Promise(function (res, rej) {
      var done = false, t = setTimeout(function () { if (!done) { done = true; rej(new Error('timeout')); } }, timeout || 12000);
      function ok(j) { if (!done) { done = true; clearTimeout(t); res(j); } }
      function bad(e) { if (!done) { done = true; clearTimeout(t); rej(e); } }
      function native() { var B = window.AndroidBridge; if (window.__nget && window.__nget(url, function (k, t) { try { if (k && t) ok(JSON.parse(t)); else bad(new Error('empty')); } catch (e) { bad(e); } })) return; if (B && B.httpGet) { setTimeout(function () { try { var s = B.httpGet(url); if (s) ok(JSON.parse(s)); else bad(new Error('empty')); } catch (e) { bad(e); } }, 0); } else bad(new Error('offline')); }
      /* non-blocking fetch first; the synchronous native bridge only if fetch fails or stalls */
      /* v116: الجسر متزامن ويجمّد الواجهة، فلا نلجأ إليه عند تعثّر الشبكة أو انقطاعها؛ فقط إن فشل fetch سريعًا (حجب المصدر) */
      var tried = false, t0 = Date.now(); function nat(e) { if (tried || done) return; tried = true; if (navigator.onLine !== false && ((window.AndroidBridge && AndroidBridge.httpGetAsync) || Date.now() - t0 < 4000)) native(); else bad(e || new Error('slow')); }
      if (window.fetch) { fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(ok, nat); } else nat();
    });
  }
  function loadMp3(lang) {
    if (CACHE['mq' + lang]) return Promise.resolve(CACHE['mq' + lang]);
    return getJSON('https://www.mp3quran.net/api/v3/radios?language=' + lang).then(function (j) {
      var l = (j.radios || []).filter(function (r) { return r.url; }).map(function (r) { return { id: 'q' + r.id, name: r.name, url: r.url }; });
      if (!l.length) throw new Error('none'); CACHE['mq' + lang] = l; return l;
    });
  }

  /* ---- world search (radio-browser.info) ---- */
  var HOSTS = ['https://de1.api.radio-browser.info', 'https://fi1.api.radio-browser.info', 'https://nl1.api.radio-browser.info', 'https://at1.api.radio-browser.info'];
  function rb(path) {
    var i = 0;
    return (function next() { return getJSON(HOSTS[i] + path, 10000).catch(function (e) { if (++i < HOSTS.length) return next(); throw e; }); })();
  }
  function loadWorld(lang) {
    if (CACHE['w' + lang]) return Promise.resolve(CACHE['w' + lang]);
    var base = '&hidebroken=true&order=clickcount&reverse=true&limit=80&language=' + encodeURIComponent(lang);
    return Promise.all(['quran', 'islam', 'islamic'].map(function (t) { return rb('/json/stations/search?tag=' + t + base).catch(function () { return []; }); })).then(function (a) {
      var seen = {}, out = [];
      [].concat.apply([], a).forEach(function (s) {
        var u = s.url_resolved || s.url; if (!u || seen[u] || s.hls) return;
        if (location.protocol === 'https:' && u.indexOf('http://') === 0) return;
        seen[u] = 1; out.push({ id: 'w' + s.stationuuid, name: (s.name || '').trim() || 'Radio', url: u, c: s.countrycode || '', br: s.bitrate || 0, lg: s.language || '', hp: s.homepage || '', cd: s.codec || '' });
      });
      if (!out.length) throw new Error('none'); CACHE['w' + lang] = out; return out;
    });
  }

  /* ---- player ---- */
  function play(st) {
    var a = ensureAudio(); cur = st; a.src = st.url; a.play().catch(function () {}); bar(); try { AP().S().radioLast = st; AP().save(); } catch (e) {}
  }
  function stopAll() { if (au) { au.pause(); au.removeAttribute('src'); au.load(); } cur = null; bar(); }
  var showInfo = false, lastRep = '';
  function report() { var B = window.AndroidBridge, k = cur ? (au && !au.paused ? '1' : '1') + cur.name : ''; if (k === lastRep) return; lastRep = k; try { if (B && B.radioState) B.radioState(!!cur, cur ? cur.name : ''); } catch (e) {} }
  var KIND = { quran: 'تلاوات القرآن الكريم', ilm: 'علوم ومحاضرات إسلامية', tr: 'ترجمات معاني القرآن', misc: 'منوّعات إسلامية' };
  function info() {
    if (!cur) return '';
    var rows = [['الاسم', cur.name], ['النوع', cur.id && cur.id[0] === 'w' ? 'إذاعة إسلامية عالمية' : (KIND[catOf(cur)] || 'إذاعة')]];
    if (cur.lg) rows.push(['اللغة', cur.lg]); if (cur.c) rows.push(['الدولة', cur.c]);
    if (cur.br) rows.push(['الجودة', cur.br + ' kbps' + (cur.cd ? ' · ' + cur.cd : '')]);
    var h = '<div class="rinfo">' + rows.map(function (r) { return '<div><span>' + E(r[0]) + '</span><b>' + E(String(r[1])) + '</b></div>'; }).join('') +
      '<div class="rnp">القارئ والموضوع الحاليان: هذه الإذاعة لا تُرسل معلومات البث، فلا يمكن عرض اسم المقرئ أو السورة.</div></div>';
    return h;
  }
  function bar() {
    report();
    var b = $('#rbar'); if (!cur) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'rbar'; document.body.appendChild(b); }
    var playing = au && !au.paused && !au.error, wait = au && au.readyState < 3 && !au.paused;
    b.innerHTML = '<span class="rd' + (playing && !wait ? ' on' : '') + '"></span><div class="rt"><b>' + E(cur.name) + '</b><small>' + (au && au.error ? 'تعذّر تشغيل هذه القناة، جرّب قناة أخرى' : wait ? 'جارٍ الاتصال…' : playing ? 'بث مباشر' : 'متوقف مؤقتًا') + '</small></div><button class="rb" data-r="info" aria-label="معلومات البث">ⓘ</button><button class="rb" data-r="toggle" aria-label="تشغيل/إيقاف">' + (playing ? '❚❚' : '▶') + '</button><button class="rb" data-r="stop" aria-label="إغلاق">✕</button>' + (showInfo ? info() : '');
  }
  function css() {
    if ($('#rcss')) return; var s = document.createElement('style'); s.id = 'rcss';
    s.textContent = '#rbar{flex-wrap:wrap}#rbar .rinfo{width:100%;border-top:1px solid var(--bd);padding-top:8px;font-size:13px}#rbar .rinfo div{display:flex;justify-content:space-between;gap:10px;padding:3px 0}#rbar .rinfo span{color:var(--mu)}#rbar .rnp{display:block!important;color:var(--mu);font-size:13px;line-height:1.6}#rbar{position:fixed;left:10px;right:10px;bottom:calc(86px + env(safe-area-inset-bottom));z-index:900;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:20px;background:var(--surf,#222);color:var(--tx);border:1px solid var(--ac);box-shadow:0 10px 30px rgba(0,0,0,.4);direction:rtl}#rbar .rt{flex:1;min-width:0;display:flex;flex-direction:column}#rbar b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rbar small{font-size:13px;color:var(--mu)}#rbar .rb{width:38px;height:38px;border-radius:19px;border:0;background:var(--ac);color:var(--ink);font-size:14px}#rbar .rb[data-r=stop]{background:transparent;color:var(--mu);border:1px solid var(--bd)}#rbar .rd{width:10px;height:10px;border-radius:5px;background:var(--mu)}#rbar .rd.on{background:#E5484D;animation:rdp 1.2s infinite}@keyframes rdp{50%{opacity:.3}}' +
      '.rtabs{display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px}.rtabs button{flex:none;padding:9px 14px;border-radius:16px;border:1.5px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit;font-size:14px}.rtabs button.on{background:var(--ac);color:var(--ink);border-color:var(--ac)}.rrow{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:16px;border:1px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit;text-align:right;margin-bottom:8px}.rrow.on{border-color:var(--ac);background:var(--surf2)}.rrow .pl{flex:none;width:34px;height:34px;border-radius:17px;background:var(--ac);color:var(--ink);display:flex;align-items:center;justify-content:center;font-size:13px}.rrow .nm{flex:1;min-width:0}.rrow .nm small{display:block;color:var(--mu);font-size:13px;margin-top:2px}.rgroup{font-weight:700;margin:12px 4px 8px;color:var(--ac)}';
    document.head.appendChild(s);
  }

  /* ---- view ---- */
  var LIST = [];
  function row(r) { var on = cur && cur.url === r.url; return '<button class="rrow' + (on ? ' on' : '') + '" data-r="play" data-i="' + r.__i + '"><span class="pl">' + (on ? '●' : '▶') + '</span><span class="nm">' + E(r.name) + (r.c ? '<small>' + E(r.c) + (r.br ? ' · ' + r.br + ' kbps' : '') + '</small>' : '') + '</span></button>'; }
  function renderList(items, grouped) {
    LIST = []; var html = '', q = state.q.replace(/[ً-ٟ]/g, '').toLowerCase();
    items = items.filter(function (r) { return !q || (r.name || '').replace(/[ً-ٟ]/g, '').toLowerCase().indexOf(q) > -1; });
    if (!items.length) return '<div class="card" style="text-align:center;color:var(--mu)">لا توجد نتائج</div>';
    if (grouped) {
      var g = {}, order = []; items.forEach(function (r) { var k = trLang(r); if (!g[k]) { g[k] = []; order.push(k); } g[k].push(r); });
      order.forEach(function (k) { html += '<div class="rgroup">' + E(k) + '</div>'; g[k].forEach(function (r) { r.__i = LIST.push(r) - 1; html += row(r); }); });
    } else items.forEach(function (r) { r.__i = LIST.push(r) - 1; html += row(r); });
    return html;
  }
  function fill(h) { var el = $('#rbody'); if (el) el.innerHTML = h; }
  function load() {
    var tab = state.tab; fill('<div class="card" style="text-align:center;color:var(--mu)">جارٍ التحميل…</div>');
    var done = function (list) { if (state.tab !== tab) return; var arr = tab === 'world' ? list : list.filter(function (r) { return catOf(r) === tab; }); fill(renderList(arr, tab === 'tr')); };
    var fail = function () {
      if (state.tab !== tab) return;
      if (tab === 'world') { fill('<div class="card" style="text-align:center;color:var(--mu)">تعذّر الاتصال. تأكد من الإنترنت ثم حاول مجددًا.</div>'); return; }
      var arr = EMB.filter(function (r) { return catOf(r) === tab; }); fill('<div class="card" style="font-size:13px;color:var(--mu)">تعذّر تحديث القائمة، هذه القائمة المحفوظة.</div>' + renderList(arr, tab === 'tr'));
    };
    (tab === 'world' ? loadWorld(state.lang) : loadMp3(apiLang())).then(done, fail);
  }
  function view() {
    var A = AP(); css();
    var tabs = [['quran', CATS.quran], ['ilm', CATS.ilm], ['tr', CATS.tr], ['misc', CATS.misc], ['world', 'إذاعات العالم بحسب اللغة']];
    var langsel = '<select id="rlang" aria-label="اللغة" style="width:100%;padding:12px;border-radius:14px;border:1px solid var(--bd);background:var(--surf);color:var(--tx);font:inherit;margin-bottom:10px">' + WL.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === state.lang ? ' selected' : '') + '>' + l[1] + ' — ' + l[0] + '</option>'; }).join('') + '</select>';
    A.mount('<div class="top"><a class="ibtn" href="#/more" aria-label="رجوع">' + A.svg('back') + '</a><h1>الْإِذَاعَاتُ الْإِسْلَامِيَّة<span class="sub">بث مباشر · يحتاج إنترنت</span></h1><span style="width:46px"></span></div>' +
      '<div class="rtabs" role="tablist">' + tabs.map(function (t) { return '<button data-r="tab" data-t="' + t[0] + '" class="' + (t[0] === state.tab ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      (state.tab === 'world' ? langsel : '') +
      '<div class="card" style="padding:10px"><input id="rq" type="search" placeholder="ابحث عن إذاعة…" value="' + E(state.q) + '" style="width:100%;border:0;background:transparent;color:var(--tx);font:inherit;font-size:16px;outline:none;text-align:right"></div><div id="rbody"></div>', { tab: 'home' });
    $('#rq').addEventListener('input', function (e) { state.q = e.target.value; load(); });
    var ls = $('#rlang'); if (ls) ls.addEventListener('change', function (e) { state.lang = e.target.value; load(); });
    load(); bar();
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-r]'); if (!el) return; var a = el.getAttribute('data-r');
    if (a === 'tab') { state.tab = el.getAttribute('data-t'); view(); }
    else if (a === 'play') { var r = LIST[+el.getAttribute('data-i')]; if (r) { if (cur && cur.url === r.url && au && !au.paused) au.pause(); else play(r); setTimeout(function () { var b = $('#rbody'); if (b && state.tab) { load(); } }, 50); } }
    else if (a === 'toggle') { if (au) { if (au.paused) au.play().catch(function () {}); else au.pause(); } }
    else if (a === 'stop') stopAll();
    else if (a === 'info') { showInfo = !showInfo; bar(); }
  });
  window.Radio = { view: view, stop: stopAll };
})();
