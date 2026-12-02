/* Builds the list of local notifications to schedule natively (Android AlarmManager). Pure; testable in Node. */
(function (root) {
  'use strict';
  var Prayer = root.Prayer || (typeof require !== 'undefined' ? require('./prayer.js') : null);
  var PN = { fajr: 'الْفَجْر', dhuhr: 'الظُّهْر', asr: 'الْعَصْر', maghrib: 'الْمَغْرِب', isha: 'الْعِشَاء' };
  function atLocalTime(date, hhmm, tz) {
    // construct the instant whose wall-clock time in tz is date(Y-M-D) hh:mm
    var f = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: tz }).format(date).split('-');
    var hm = hhmm.split(':');
    var guess = Date.UTC(+f[0], +f[1] - 1, +f[2], +hm[0], +hm[1], 0);
    var off = tzOffsetMs(new Date(guess), tz);
    return new Date(guess - off);
  }
  function tzOffsetMs(d, tz) {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(d), o = {};
    p.forEach(function (x) { o[x.type] = +x.value; });
    return Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute, o.second) - Math.floor(d.getTime() / 1000) * 1000;
  }
  // settings: full settings object; returns [{id, at(ms), title, body, route, ch}]
  function build(settings, now, days) {
    var out = [], n = settings.notif || {}, loc = settings.loc, tz = loc.tz;
    days = days || 14;
    for (var i = 0; i < days; i++) {
      var day = new Date(now.getTime() + i * 864e5);
      var t = Prayer.timesFor(day, loc, settings.method, settings.madhab);
      var key = new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(day);
      function push(id, at, title, body, route, ch) { if (at.getTime() > now.getTime() + 15000) out.push({ id: id + ':' + key, at: at.getTime(), title: title, body: body, route: route, ch: ch }); }
      if (n.morning && n.morning.on) {
        var at = n.morning.mode === 'fixed' ? atLocalTime(day, n.morning.time || '05:30', tz) : new Date(t.fajr.getTime() + (n.morning.min || 20) * 60000);
        push('morning', at, 'أَذْكَارُ الصَّبَاح', 'حَانَ وَقْتُ أَذْكَارِ الصَّبَاحِ · اضْغَطْ لِلْبَدْء', 'read/morning/0', 'adhkar');
      }
      if (n.evening && n.evening.on) {
        var at2 = n.evening.mode === 'fixed' ? atLocalTime(day, n.evening.time || '16:30', tz) : new Date(t.asr.getTime() + (n.evening.min || 20) * 60000);
        push('evening', at2, 'أَذْكَارُ الْمَسَاء', 'حَانَ وَقْتُ أَذْكَارِ الْمَسَاءِ · اضْغَطْ لِلْبَدْء', 'read/evening/0', 'adhkar');
      }
      if (n.qiyam && n.qiyam.on) {
        var tn = Prayer.timesFor(new Date(day.getTime() + 864e5), loc, settings.method, settings.madhab);
        if (t.maghrib && tn.fajr) push('qiyam', new Date(t.maghrib.getTime() + (tn.fajr.getTime() - t.maghrib.getTime()) * 2 / 3), 'قِيَامُ اللَّيْل', 'بَدَأَ الثُّلُثُ الْأَخِيرُ مِنَ اللَّيْلِ · وَقْتُ التَّهَجُّد', 'qiyam', 'adhkar');
      }
      if (n.duha && n.duha.on && t.sunrise) push('duha', new Date(t.sunrise.getTime() + 20 * 60000), 'صَلَاةُ الضُّحَى', 'قُمْ لِصَلَاةِ الضُّحَى وَلَوْ رَكْعَتَيْن', 'times', 'adhkar');
      if ((n.fastMT && n.fastMT.on) || (n.fastWhite && n.fastWhite.on)) {
        var nx = new Date(day.getTime() + 864e5), wd = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: tz }).format(nx), at8 = atLocalTime(day, '20:00', tz);
        if (n.fastMT && n.fastMT.on && (wd === 'Mon' || wd === 'Thu')) push('fastmt', at8, 'صِيَامُ الْغَد', 'غَدًا ' + (wd === 'Mon' ? 'الِاثْنَيْن' : 'الْخَمِيس') + ' · يُسْتَحَبُّ صِيَامُه', 'fast', 'adhkar');
        if (n.fastWhite && n.fastWhite.on && root.Hijri) {
          try { var hh = root.Hijri.toHijri(nx, settings.hijriAdj || 0, tz); if (hh && hh.d >= 13 && hh.d <= 15) push('fastwhite', at8, 'الْأَيَّامُ الْبِيض', 'غَدًا مِنَ الْأَيَّامِ الْبِيضِ · يُسْتَحَبُّ صِيَامُه', 'fast', 'adhkar'); } catch (e) {}
        }
      }
      if (n.khatma && n.khatma.on) push('khatma', atLocalTime(day, n.khatma.time || '21:00', tz), 'وِرْدُ الْقُرْآن', 'حَانَ وَقْتُ وِرْدِكَ مِنَ الْقُرْآنِ الْكَرِيم', 'mushaf/last', 'adhkar');
      ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(function (p) {
        var ad = n.adhan && n.adhan.on, al = n.prayerAlert && n.prayerAlert.on && (!n.prayerAlert.prayers || n.prayerAlert.prayers[p] !== false);
        if (ad || al) {
          push('alert-' + p, t[p], 'حَانَ وَقْتُ صَلَاةِ ' + (p === 'dhuhr' && Prayer.isFriday && Prayer.isFriday(t[p], tz) ? 'الْجُمُعَة' : PN[p]), 'قُمْ إِلَى الصَّلَاةِ', ad && n.adhan.visual !== false ? 'adhan/' + p : 'times', 'prayer');
          if (ad) { var last = out[out.length - 1]; if (last && last.id === 'alert-' + p + ':' + key) { last.adhan = 1; last.prayer = p; var po = (n.adhan.per && n.adhan.per[p]) || n.adhan.out || 'both'; if (po === 'off') last.adhan = 0; last.out = po === 'off' ? 'both' : po; last.vis = n.adhan.visual !== false ? 1 : 0; last.voice = n.adhan.voice === 'custom' ? 'custom' : 'makkah'; last.fvoice = 'makkah'; } }
        }
        if (ad && p === 'dhuhr' && (!n.jumua1 || n.jumua1.on !== false) && Prayer.isFriday && Prayer.isFriday(t[p], tz)) {
          /* الأذان الأول يوم الجمعة: أذان كامل بالصوت العادي قبل وقت الجمعة */
          push('jumua1', new Date(t[p].getTime() - ((n.jumua1 && n.jumua1.min) || 30) * 60000), 'الْأَذَانُ الْأَوَّلُ · الْجُمُعَة', 'تَهَيَّأْ لِصَلَاةِ الْجُمُعَة', n.adhan.visual !== false ? 'adhan/jumua1' : 'times', 'prayer');
          var lj = out[out.length - 1];
          if (lj && lj.id === 'jumua1:' + key) { var pj = (n.adhan.per && n.adhan.per.dhuhr) || n.adhan.out || 'both'; lj.adhan = pj === 'off' ? 0 : 1; lj.prayer = 'jumua1'; lj.out = pj === 'off' ? 'both' : pj; lj.vis = n.adhan.visual !== false ? 1 : 0; lj.voice = n.adhan.voice === 'custom' ? 'custom' : 'makkah'; lj.fvoice = 'makkah'; }
        }
        if (n.afterPrayer && n.afterPrayer.on && (!n.afterPrayer.prayers || n.afterPrayer.prayers[p] !== false))
          push('after-' + p, new Date(t[p].getTime() + (n.afterPrayer.min || 10) * 60000), 'أَذْكَارُ بَعْدَ صَلَاةِ ' + (p === 'dhuhr' && Prayer.isFriday && Prayer.isFriday(t[p], tz) ? 'الْجُمُعَة' : PN[p]), 'لَا تَنْسَ أَذْكَارَ مَا بَعْدَ الصَّلَاة', 'read/after-' + p + '/0', 'adhkar');
      });
    }
    out.sort(function (a, b) { return a.at - b.at; });
    return out.slice(0, 400);
  }
  var api = { build: build, atLocalTime: atLocalTime };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Reminders = api;
})(typeof window !== 'undefined' ? window : globalThis);
