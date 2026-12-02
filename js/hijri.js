/* Hijri calendar helpers (Umm al-Qura via Intl) + Islamic seasons. Pure functions, testable in Node. */
(function (root) {
  'use strict';
  var MONTHS = ['مُحَرَّم', 'صَفَر', 'رَبِيعٌ الأَوَّل', 'رَبِيعٌ الآخِر', 'جُمَادَى الأُولَى', 'جُمَادَى الآخِرَة', 'رَجَب', 'شَعْبَان', 'رَمَضَان', 'شَوَّال', 'ذُو الْقَعْدَة', 'ذُو الْحِجَّة'];
  var fmt = null;
  function getFmt() {
    if (!fmt) fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
    return fmt;
  }
  // date: JS Date; the civil calendar day is taken in `tz` (IANA) or the device zone. adj: manual +/- days.
  function civilYMD(date, tz) {
    var f = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: tz || undefined });
    var p = f.format(date).split('-');
    return { y: +p[0], m: +p[1], d: +p[2] };
  }
  function toHijri(date, adj, tz) {
    var c = civilYMD(date, tz);
    var utcNoon = new Date(Date.UTC(c.y, c.m - 1, c.d + (adj || 0), 12, 0, 0));
    var parts = getFmt().formatToParts(utcNoon), o = {};
    parts.forEach(function (p) { if (p.type === 'day' || p.type === 'month' || p.type === 'year') o[p.type] = +p.value; });
    return { d: o.day, m: o.month, y: o.year };
  }
  function arDigits(n) { return String(n); }
  function monthName(m) { return MONTHS[m - 1]; }
  function format(h) { return arDigits(h.d) + ' ' + monthName(h.m) + ' ' + arDigits(h.y) + ' هـ'; }

  var SACRED = { 1: 'مُحَرَّم', 7: 'رَجَب', 11: 'ذُو الْقَعْدَة', 12: 'ذُو الْحِجَّة' };
  function isSacredMonth(h) { return !!SACRED[h.m]; }

  // Priority: Eid > Hajj days (1-9 Dhul-Hijjah) > Ramadan > sacred months
  function season(h) {
    if (h.m === 10 && h.d >= 1 && h.d <= 3) return 'eidFitr';      // Eid al-Fitr
    if (h.m === 12 && h.d >= 10 && h.d <= 13) return 'eidAdha';    // Eid al-Adha & tashreeq
    if (h.m === 12 && h.d >= 1 && h.d <= 9) return 'hajj';
    if (h.m === 9) return 'ramadan';
    if (isSacredMonth(h)) return 'sacred';
    return null;
  }
  // Notable days (for the home banner)
  function occasion(h) {
    if (h.m === 9 && h.d >= 21) return { id: 'tenNights', text: 'العَشْرُ الأَوَاخِرُ مِنْ رَمَضَان · تَحَرَّوْا لَيْلَةَ الْقَدْر' };
    if (h.m === 9) return { id: 'ramadan', text: 'رَمَضَانُ كَرِيم · تَقَبَّلَ اللهُ طَاعَاتِكُم' };
    if (h.m === 10 && h.d <= 3) return { id: 'eidFitr', text: 'عِيدُ الْفِطْرِ الْمُبَارَك · تَقَبَّلَ اللهُ مِنَّا وَمِنْكُم' };
    if (h.m === 12 && h.d === 9) return { id: 'arafah', text: 'يَوْمُ عَرَفَة · أَكْثِرُوا مِنَ الدُّعَاءِ وَالذِّكْر' };
    if (h.m === 12 && h.d >= 1 && h.d < 9) return { id: 'tenDays', text: 'عَشْرُ ذِي الْحِجَّة · أَيَّامٌ يُحِبُّ اللهُ فِيهَا الْعَمَلَ الصَّالِح' };
    if (h.m === 12 && h.d >= 10 && h.d <= 13) return { id: 'eidAdha', text: h.d === 10 ? 'عِيدُ الأَضْحَى الْمُبَارَك · كُلَّ عَامٍ وَأَنْتُم بِخَيْر' : 'أَيَّامُ التَّشْرِيق · أَيَّامُ أَكْلٍ وَشُرْبٍ وَذِكْرٍ لِلَّه' };
    if (h.m === 1 && (h.d === 9 || h.d === 10)) return { id: 'ashura', text: h.d === 10 ? 'يَوْمُ عَاشُورَاء · صِيَامُهُ يُكَفِّرُ السَّنَةَ الْمَاضِيَة' : 'تَاسُوعَاء · يُسْتَحَبُّ صِيَامُهُ مَعَ عَاشُورَاء' };
    if (h.d >= 13 && h.d <= 15 && h.m !== 9 && h.m !== 12) return { id: 'whiteDays', text: 'الأَيَّامُ الْبِيض · يُسْتَحَبُّ صِيَامُهَا' };
    return null;
  }
  function sacredNotice(h) {
    if (!isSacredMonth(h)) return null;
    return 'نَحْنُ فِي شَهْرِ ' + SACRED[h.m] + ' مِنَ الأَشْهُرِ الْحُرُم، وَهِيَ: ذُو الْقَعْدَة، وَذُو الْحِجَّة، وَمُحَرَّم، وَرَجَب';
  }

  var api = { MONTHS: MONTHS, SACRED: SACRED, toHijri: toHijri, format: format, monthName: monthName, arDigits: arDigits,
    isSacredMonth: isSacredMonth, season: season, occasion: occasion, sacredNotice: sacredNotice, civilYMD: civilYMD };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Hijri = api;
})(typeof window !== 'undefined' ? window : globalThis);
