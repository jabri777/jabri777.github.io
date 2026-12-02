/* Prayer times, Qibla and city list on top of the `adhan` library. */
(function (root) {
  'use strict';
  var adhan = root.adhan || (typeof require !== 'undefined' ? require('./adhan.umd.min.js') : null);
  var PRAYERS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var NAMES = { fajr: 'الْفَجْر', sunrise: 'الشُّرُوق', dhuhr: 'الظُّهْر', asr: 'الْعَصْر', maghrib: 'الْمَغْرِب', isha: 'الْعِشَاء' };
  var METHODS = [
    { id: 'UmmAlQura', name: 'أُمُّ الْقُرَى (مكة المكرمة)' },
    { id: 'MuslimWorldLeague', name: 'رابطة العالم الإسلامي' },
    { id: 'Egyptian', name: 'الهيئة المصرية العامة للمساحة' },
    { id: 'Karachi', name: 'جامعة العلوم الإسلامية - كراتشي' },
    { id: 'Dubai', name: 'دبي' },
    { id: 'Kuwait', name: 'الكويت' },
    { id: 'Qatar', name: 'قطر' },
    { id: 'Turkey', name: 'تركيا (ديانت)' },
    { id: 'Singapore', name: 'سنغافورة' },
    { id: 'NorthAmerica', name: 'أمريكا الشمالية (ISNA)' },
    { id: 'MoonsightingCommittee', name: 'لجنة رؤية الهلال' }
  ];
  // name, lat, lng, IANA tz, suggested method
  var CITIES = [
    ['مكة المكرمة', 21.4225, 39.8262, 'Asia/Riyadh', 'UmmAlQura'], ['المدينة المنورة', 24.4672, 39.6112, 'Asia/Riyadh', 'UmmAlQura'],
    ['الرياض', 24.7136, 46.6753, 'Asia/Riyadh', 'UmmAlQura'], ['جدة', 21.4858, 39.1925, 'Asia/Riyadh', 'UmmAlQura'],
    ['الدمام', 26.4207, 50.0888, 'Asia/Riyadh', 'UmmAlQura'], ['أبها', 18.2164, 42.5053, 'Asia/Riyadh', 'UmmAlQura'],
    ['تبوك', 28.3998, 36.5715, 'Asia/Riyadh', 'UmmAlQura'], ['بريدة', 26.326, 43.975, 'Asia/Riyadh', 'UmmAlQura'],
    ['الطائف', 21.2703, 40.4158, 'Asia/Riyadh', 'UmmAlQura'], ['حائل', 27.5114, 41.7208, 'Asia/Riyadh', 'UmmAlQura'],
    ['القاهرة', 30.0444, 31.2357, 'Africa/Cairo', 'Egyptian'], ['الإسكندرية', 31.2001, 29.9187, 'Africa/Cairo', 'Egyptian'],
    ['الخرطوم', 15.5007, 32.5599, 'Africa/Khartoum', 'Egyptian'], ['دبي', 25.2048, 55.2708, 'Asia/Dubai', 'Dubai'],
    ['أبوظبي', 24.4539, 54.3773, 'Asia/Dubai', 'Dubai'], ['الدوحة', 25.2854, 51.531, 'Asia/Qatar', 'Qatar'],
    ['الكويت', 29.3759, 47.9774, 'Asia/Kuwait', 'Kuwait'], ['المنامة', 26.2285, 50.586, 'Asia/Bahrain', 'UmmAlQura'],
    ['مسقط', 23.588, 58.3829, 'Asia/Muscat', 'UmmAlQura'], ['صنعاء', 15.3694, 44.191, 'Asia/Aden', 'UmmAlQura'],
    ['بغداد', 33.3152, 44.3661, 'Asia/Baghdad', 'MuslimWorldLeague'], ['عمّان', 31.9454, 35.9284, 'Asia/Amman', 'MuslimWorldLeague'],
    ['دمشق', 33.5138, 36.2765, 'Asia/Damascus', 'MuslimWorldLeague'], ['بيروت', 33.8938, 35.5018, 'Asia/Beirut', 'MuslimWorldLeague'],
    ['القدس', 31.7683, 35.2137, 'Asia/Jerusalem', 'MuslimWorldLeague'], ['غزة', 31.5017, 34.4668, 'Asia/Gaza', 'Egyptian'], ['خان يونس', 31.3462, 34.3063, 'Asia/Gaza', 'Egyptian'], ['رفح', 31.2969, 34.2455, 'Asia/Gaza', 'Egyptian'], ['رام الله', 31.9038, 35.2034, 'Asia/Hebron', 'Egyptian'], ['نابلس', 32.2211, 35.2544, 'Asia/Hebron', 'Egyptian'], ['الخليل', 31.5326, 35.0998, 'Asia/Hebron', 'Egyptian'], ['الدار البيضاء', 33.5731, -7.5898, 'Africa/Casablanca', 'MuslimWorldLeague'],
    ['الرباط', 34.0209, -6.8416, 'Africa/Casablanca', 'MuslimWorldLeague'], ['الجزائر', 36.7538, 3.0588, 'Africa/Algiers', 'MuslimWorldLeague'],
    ['تونس', 36.8065, 10.1815, 'Africa/Tunis', 'MuslimWorldLeague'], ['طرابلس', 32.8872, 13.1913, 'Africa/Tripoli', 'MuslimWorldLeague'],
    ['إسطنبول', 41.0082, 28.9784, 'Europe/Istanbul', 'Turkey'], ['أنقرة', 39.9334, 32.8597, 'Europe/Istanbul', 'Turkey'],
    ['كراتشي', 24.8607, 67.0011, 'Asia/Karachi', 'Karachi'], ['لاهور', 31.5204, 74.3587, 'Asia/Karachi', 'Karachi'],
    ['دكا', 23.8103, 90.4125, 'Asia/Dhaka', 'Karachi'], ['جاكرتا', -6.2088, 106.8456, 'Asia/Jakarta', 'Singapore'],
    ['كوالالمبور', 3.139, 101.6869, 'Asia/Kuala_Lumpur', 'Singapore'], ['لندن', 51.5074, -0.1278, 'Europe/London', 'MuslimWorldLeague'],
    ['باريس', 48.8566, 2.3522, 'Europe/Paris', 'MuslimWorldLeague'], ['نيويورك', 40.7128, -74.006, 'America/New_York', 'NorthAmerica'],
    ['تورنتو', 43.6532, -79.3832, 'America/Toronto', 'NorthAmerica'], ['سيدني', -33.8688, 151.2093, 'Australia/Sydney', 'MuslimWorldLeague']
  ].map(function (c) { return { name: c[0], lat: c[1], lng: c[2], tz: c[3], method: c[4] }; });
  var KAABA = { lat: 21.422487, lng: 39.826206 };

  function params(method, madhab) {
    var p = adhan.CalculationMethod[method] ? adhan.CalculationMethod[method]() : adhan.CalculationMethod.MuslimWorldLeague();
    p.madhab = madhab === 'hanafi' ? adhan.Madhab.Hanafi : adhan.Madhab.Shafi;
    return p;
  }
  // loc: {lat,lng,tz}; returns {fajr,sunrise,dhuhr,asr,maghrib,isha} as Date objects
  function timesFor(date, loc, method, madhab) {
    var c = new adhan.Coordinates(loc.lat, loc.lng);
    var p = params(method, madhab);
    if (Math.abs(loc.lat) > 48) p.highLatitudeRule = adhan.HighLatitudeRule.TwilightAngle;
    var t = new adhan.PrayerTimes(c, date, p);
    return { fajr: t.fajr, sunrise: t.sunrise, dhuhr: t.dhuhr, asr: t.asr, maghrib: t.maghrib, isha: t.isha };
  }
  function nextPrayer(now, loc, method, madhab) {
    var t = timesFor(now, loc, method, madhab), order = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    for (var i = 0; i < order.length; i++) if (t[order[i]] > now) return { id: order[i], at: t[order[i]] };
    var tm = timesFor(new Date(now.getTime() + 864e5), loc, method, madhab);
    return { id: 'fajr', at: tm.fajr };
  }
  // Next event including sunrise (for countdowns)
  function nextEvent(now, loc, method, madhab) {
    var t = timesFor(now, loc, method, madhab), order = PRAYERS;
    for (var i = 0; i < order.length; i++) if (t[order[i]] > now) return { id: order[i], at: t[order[i]] };
    return { id: 'fajr', at: timesFor(new Date(now.getTime() + 864e5), loc, method, madhab).fajr };
  }
  // The prayer whose time most recently started (for "after prayer" default)
  function currentPrayer(now, loc, method, madhab) {
    var t = timesFor(now, loc, method, madhab), order = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], cur = null;
    for (var i = 0; i < order.length; i++) if (t[order[i]] <= now) cur = order[i];
    if (!cur) { var y = timesFor(new Date(now.getTime() - 864e5), loc, method, madhab); cur = 'isha'; }
    return cur;
  }
  /* يوم الجمعة تُسمّى صلاة الظهر «الجمعة» */
  function isFriday(date, tz) { try { return new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: tz || undefined }).format(date) === 'Fri'; } catch (e) { return date.getDay() === 5; } }
  function nameOf(id, date, tz) { return id === 'dhuhr' && date && isFriday(date, tz) ? 'الْجُمُعَة' : NAMES[id]; }
  function qiblaBearing(lat, lng) { return adhan.Qibla(new adhan.Coordinates(lat, lng)); }
  function distanceKm(lat1, lng1, lat2, lng2) {
    var R = 6371, rad = Math.PI / 180, dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function fmtTime(date, tz) {
    return new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: tz || undefined }).format(date);
  }
  var api = { PRAYERS: PRAYERS, NAMES: NAMES, METHODS: METHODS, CITIES: CITIES, KAABA: KAABA, timesFor: timesFor, nextPrayer: nextPrayer, nextEvent: nextEvent,
    currentPrayer: currentPrayer, qiblaBearing: qiblaBearing, distanceKm: distanceKm, fmtTime: fmtTime, isFriday: isFriday, nameOf: nameOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Prayer = api;
})(typeof window !== 'undefined' ? window : globalThis);
