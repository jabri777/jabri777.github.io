/* Theme catalogue + automatic seasonal resolution. Pure; testable in Node. */
(function (root) {
  'use strict';
  // Each theme maps to CSS variables set on <html data-theme="id"> (see css/app.css).
  var THEMES = [
    { id: 'aqsa',     name: 'الأَسَاسِيّ',         dark: true,  sw: ['#0C1824', '#1B3550', '#E3B96E'], note: 'الثيم الأساسي', art: 1 },
    { id: 'emerald',  name: 'الزُّمُرُّدِيّ',       dark: true,  sw: ['#0C2B27', '#18423A', '#E2BD6B'], note: 'اختياري', art: 1, pick: 1 },
    { id: 'night',    name: 'اللَّيْلِيّ',         dark: true,  sw: ['#000000', '#1B1B1E', '#D9B45A'], note: 'اختياري', pick: 1 },
    { id: 'day',      name: 'النَّهَارِيّ',        dark: false, sw: ['#F3EFE6', '#FFFFFF', '#8C6212'], note: 'اختياري · فاتح', art: 1, pick: 1 },
    { id: 'ramadan',  name: 'رَمَضَان',          dark: true,  sw: ['#0B1226', '#1D2D50', '#F4B860'], note: 'موسمي', season: 'ramadan', art: 1 },
    { id: 'eidfitr',  name: 'الْعِيد',     dark: true,  sw: ['#0E1826', '#1D3B52', '#F6C36B'], note: 'موسمي', season: 'eidFitr', art: 1 },
    { id: 'muharram', name: 'مُحَرَّم',          dark: true,  sw: ['#16070A', '#7E2A30', '#D6AE78'], note: 'شهر حرام', season: 'sacred', art: 1 },
    { id: 'rajab',    name: 'رَجَب',            dark: true,  sw: ['#16070A', '#7E2A30', '#D6AE78'], note: 'شهر حرام', season: 'sacred', art: 1 },
    { id: 'qidah',    name: 'ذُو الْقَعْدَة',     dark: true,  sw: ['#16070A', '#7E2A30', '#D6AE78'], note: 'شهر حرام', season: 'sacred', art: 1 },
    { id: 'hijjah',   name: 'ذُو الْحِجَّة',      dark: true, sw: ['#16070A', '#7E2A30', '#D6AE78'], note: 'شهر حرام', season: 'sacred', art: 1 },
    { id: 'sacred',   name: 'الأَشْهُرُ الْحُرُم', dark: true,  sw: ['#16070A', '#7E2A30', '#D6AE78'], note: 'موسمي', season: 'sacred', art: 1 }
  ];
  var BY_ID = {}; THEMES.forEach(function (t) { BY_ID[t.id] = t; });
  var SEASON_THEME = { ramadan: 'ramadan', eidFitr: 'eidfitr', eidAdha: 'eidfitr', hajj: 'hijjah', sacred: 'sacred' };

  // settings: { theme: 'auto'|id, autoSeason: bool, seasonThemes: { ramadan:true,eid:true,hajj:true,sacred:true } }
  function resolve(settings, season, systemDark) {
    var chosen = settings.theme || 'auto';
    if (chosen === 'mine') return { id: 'aqsa', reason: 'mine' };   // ثيم المستخدم بلونه: ثابت لا تغيّره المواسم
    if (settings.autoSeason !== false && season && SEASON_THEME[season]) {
      var allowed = settings.seasonThemes ? settings.seasonThemes[season] !== false : true;
      if (allowed) return { id: SEASON_THEME[season], reason: 'season:' + season };
    }
    if (chosen === 'auto') return { id: 'aqsa', reason: 'system' };
    if (!BY_ID[chosen]) return { id: 'aqsa', reason: 'fallback' };
    return { id: chosen, reason: 'user' };
  }
  var api = { THEMES: THEMES, BY_ID: BY_ID, resolve: resolve };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Themes = api;
})(typeof window !== 'undefined' ? window : globalThis);
