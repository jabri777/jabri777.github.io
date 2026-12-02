/* إعادة ضبط التطبيق كاملًا (v104): يعود كما كان عند أول تنزيل، ولا يبقى شيء:
   الإعدادات والتقدم والموقع، صور الثيم وألوانه، التفسير والتلاوات المنزَّلة، الأذان المخصّص، التنبيهات المجدولة.
   يعمل على مرحلتين: يمسح ثم يعيد التحميل، وعند الإقلاع يكمل ما تعذّر مسحه (قواعد بيانات كانت مفتوحة). يُحمَّل أول ملف. */
(function (root) {
  'use strict';
  var RECS = ["Alafasy_128kbps", "Abdul_Basit_Murattal_192kbps", "Abdul_Basit_Mujawwad_128kbps", "Husary_128kbps", "Minshawy_Murattal_128kbps", "Minshawy_Mujawwad_192kbps", "Abdurrahmaan_As-Sudais_192kbps", "Saood_ash-Shuraym_128kbps", "MaherAlMuaiqly128kbps", "Abu_Bakr_Ash-Shaatree_128kbps", "Hudhaify_128kbps", "Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net", "Hani_Rifai_192kbps", "Muhammad_Ayyoub_128kbps", "Nasser_Alqatami_128kbps", "Yasser_Ad-Dussary_128kbps", "Abdullah_Basfar_192kbps", "Alafasy_64kbps", "Abdul_Basit_Murattal_64kbps", "Husary_128kbps_Mujawwad", "Husary_Muallim_128kbps", "Ghamadi_40kbps", "Ibrahim_Akhdar_64kbps", "Mohammad_al_Tablaway_128kbps", "Muhammad_Jibreel_128kbps", "Mustafa_Ismail_48kbps", "Salaah_AbdulRahman_Bukhatir_128kbps", "Muhsin_Al_Qasim_192kbps", "Abdullaah_3awwaad_Al-Juhaynee_128kbps", "Salah_Al_Budair_128kbps", "Abdullah_Matroud_128kbps", "Ahmed_Neana_128kbps", "Muhammad_AbdulKareem_128kbps", "khalefa_al_tunaiji_64kbps", "mahmoud_ali_al_banna_32kbps", "Khaalid_Abdullaah_al-Qahtaanee_192kbps", "Ali_Hajjaj_AlSuesy_128kbps", "Sahl_Yassin_128kbps", "aziz_alili_128kbps", "Yaser_Salamah_128kbps", "Akram_AlAlaqimy_128kbps", "Ali_Jaber_64kbps", "Fares_Abbad_64kbps", "Ayman_Sowaid_64kbps", "Karim_Mansoori_40kbps", "Menshawi_32kbps"];
  var FLAG = 'azkar.wipe', DBS = ['azkar-baseimg', 'azkar-themes', 'azkar-tafsir', 'tilawa-models'];
  function dbs() {
    var del = function (n) { return new Promise(function (res) { try { var r = indexedDB.deleteDatabase(n); r.onsuccess = r.onerror = r.onblocked = function () { res(); }; setTimeout(res, 2500); } catch (e) { res(); } }); };
    var list = (root.indexedDB && indexedDB.databases) ? indexedDB.databases().then(function (a) { return a.map(function (x) { return x.name; }).filter(Boolean); }, function () { return []; }) : Promise.resolve([]);
    return list.then(function (names) { DBS.forEach(function (n) { if (names.indexOf(n) < 0) names.push(n); }); return Promise.all(names.map(del)); });
  }
  function cachesDel() { try { if (!root.caches) return Promise.resolve(); return caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }, function () {}); } catch (e) { return Promise.resolve(); } }
  function native(recs) {
    var B = root.AndroidBridge; if (!B) return;
    try { if (B.stopAdhan) B.stopAdhan(); } catch (e) {} try { if (B.stopAdhanPreview) B.stopAdhanPreview(); } catch (e) {}
    try { if (B.scheduleReminders) B.scheduleReminders('[]'); } catch (e) {}
    try { if (B.removeCustomAdhan) { B.removeCustomAdhan('regular'); B.removeCustomAdhan('fajr'); } } catch (e) {}
    (recs && recs.length ? recs : RECS).forEach(function (f) { try { if (B.recDelete) B.recDelete(f); } catch (e) {} });
    try { if (B.setPrayerTimes) B.setPrayerTimes('{}'); } catch (e) {} try { if (B.setDhikrList) B.setDhikrList('[]'); } catch (e) {}
    try { if (B.keepScreenOn) B.keepScreenOn(false); } catch (e) {}
  }
  function store() { try { localStorage.clear(); } catch (e) {} try { sessionStorage.clear(); } catch (e) {} }
  /* المرحلة الأولى: من زر «إعادة ضبط التطبيق» */
  function run(recs) {
    native(recs); store(); try { localStorage.setItem(FLAG, '1'); } catch (e) {}
    var go = function () { try { location.replace(location.pathname + location.search.replace(/[?&]skip(new|splash)/g, '')); } catch (e) { location.reload(); } };
    Promise.all([dbs(), cachesDel()]).then(go, go); setTimeout(go, 4000);
  }
  /* المرحلة الثانية: عند الإقلاع بعد المسح، قبل أن يفتح أي ملف آخر قاعدة بيانات */
  try { if (localStorage.getItem(FLAG) === '1') { store(); dbs(); cachesDel(); } } catch (e) {}
  root.AzkarWipe = { run: run };
})(window);
