// ============================================================================
// FrameEXIF Pro 5.1 - Seasonal Holiday Unlock Engine (Scheme A)
// Auto-unlocks 15 days before -> hides 15 days after; favorited/preset items
// stay permanently accessible + optional archive switch for delayed editing.
// ============================================================================

const LUNAR_FESTIVALS = {
  cny: {
    2025: '01-29', 2026: '02-17', 2027: '02-06', 2028: '01-26', 2029: '02-13',
    2030: '02-02', 2031: '01-23', 2032: '02-11', 2033: '01-31', 2034: '02-19',
    2035: '02-08', 2036: '01-28', 2037: '02-15', 2038: '02-04', 2039: '01-24', 2040: '02-12'
  },
  lantern: {
    2025: '02-12', 2026: '03-03', 2027: '02-20', 2028: '02-09', 2029: '02-27',
    2030: '02-16', 2031: '02-06', 2032: '02-25', 2033: '02-14', 2034: '03-05',
    2035: '02-22', 2036: '02-11', 2037: '03-01', 2038: '02-18', 2039: '02-07', 2040: '02-26'
  },
  dragonboat: {
    2025: '05-31', 2026: '06-19', 2027: '06-09', 2028: '05-28', 2029: '06-16',
    2030: '06-05', 2031: '06-24', 2032: '06-12', 2033: '06-01', 2034: '06-20',
    2035: '06-10', 2036: '05-30', 2037: '06-18', 2038: '06-07', 2039: '05-27', 2040: '06-14'
  },
  qixi: {
    2025: '08-29', 2026: '08-19', 2027: '08-08', 2028: '08-26', 2029: '08-16',
    2030: '08-05', 2031: '08-24', 2032: '08-12', 2033: '08-01', 2034: '08-20',
    2035: '08-10', 2036: '08-28', 2037: '08-17', 2038: '08-07', 2039: '08-26', 2040: '08-14'
  },
  midautumn: {
    2025: '10-06', 2026: '09-25', 2027: '09-15', 2028: '10-03', 2029: '09-22',
    2030: '09-12', 2031: '10-01', 2032: '09-19', 2033: '09-08', 2034: '09-27',
    2035: '09-16', 2036: '10-04', 2037: '09-24', 2038: '09-13', 2039: '10-02', 2040: '09-20'
  }
};

const SEASONS = [
  { id: 'newyear',     name: '元旦新年',   icon: '🎆', solar: '01-01', windowDays: 15 },
  { id: 'cny',         name: '农历春节',   icon: '🏮', lunar: 'cny',   windowDays: 15 },
  { id: 'lantern',     name: '元宵花灯',   icon: '🪔', lunar: 'lantern', windowDays: 15 },
  { id: 'valentine',   name: '情人节',     icon: '💌', solar: '02-14', windowDays: 15 },
  { id: 'qingming',    name: '春日樱花',   icon: '🌸', solar: '04-04', windowDays: 15 },
  { id: 'mayday',      name: '五一假期',   icon: '☀️', solar: '05-01', windowDays: 15 },
  { id: 'dragonboat',  name: '端午安康',   icon: '🌿', lunar: 'dragonboat', windowDays: 15 },
  { id: 'qixi',        name: '七夕星河',   icon: '✨', lunar: 'qixi',  windowDays: 15 },
  { id: 'midautumn',   name: '中秋月圆',   icon: '🌕', lunar: 'midautumn', windowDays: 15 },
  { id: 'nationalday', name: '国庆金秋',   icon: '🎇', solar: '10-01', windowDays: 15 },
  { id: 'halloween',   name: '万圣奇夜',   icon: '🎃', solar: '10-31', windowDays: 15 },
  { id: 'xmas',        name: '冬日圣诞',   icon: '🎄', solar: '12-25', windowDays: 15 }
];

const SEASON_MAP = new Map(SEASONS.map(s => [s.id, s]));

const SeasonEngine = (() => {
  const MS_DAY = 86400000;

  function stripTime(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function dateForSeasonInYear(season, year) {
    let md = season.solar;
    if (!md && season.lunar) {
      const tbl = LUNAR_FESTIVALS[season.lunar];
      md = tbl[year] || tbl[2026];
    }
    if (!md) return null;
    const [m, d] = md.split('-').map(Number);
    return new Date(year, m - 1, d);
  }

  // Evaluate nearest occurrence of `season` across [year-1, year, year+1] (handles Dec/Jan rollover cleanly!)
  function evaluateSeason(season, now = new Date()) {
    const today = stripTime(now);
    const y = today.getFullYear();
    let best = null;
    for (const yr of [y - 1, y, y + 1]) {
      const target = dateForSeasonInYear(season, yr);
      if (!target) continue;
      const diffDays = Math.round((today.getTime() - target.getTime()) / MS_DAY);
      if (!best || Math.abs(diffDays) < Math.abs(best.diffDays)) {
        best = { season, target, diffDays, year: yr };
      }
    }
    const win = season.windowDays || 15;
    const active = best ? (best.diffDays >= -win && best.diffDays <= win) : false;
    const daysUntilEnd = best ? (win - best.diffDays) : 0;
    const unlockDate = best ? new Date(best.target.getTime() - win * MS_DAY) : null;
    return { ...best, active, daysUntilEnd, unlockDate };
  }

  function getActiveSeasons(now = new Date()) {
    return SEASONS.map(s => evaluateSeason(s, now)).filter(r => r.active);
  }

  function getNextUpcomingSeason(now = new Date()) {
    const today = stripTime(now);
    const y = today.getFullYear();
    let soonest = null;
    for (const s of SEASONS) {
      const win = s.windowDays || 15;
      for (const yr of [y, y + 1]) {
        const target = dateForSeasonInYear(s, yr);
        if (!target) continue;
        const unlock = new Date(target.getTime() - win * MS_DAY);
        if (unlock.getTime() > today.getTime()) {
          const waitDays = Math.round((unlock.getTime() - today.getTime()) / MS_DAY);
          if (!soonest || waitDays < soonest.waitDays) {
            soonest = { season: s, target, unlock, waitDays };
          }
          break;
        }
      }
    }
    return soonest;
  }

  function isSeasonUnlocked(seasonId, now = new Date()) {
    const s = SEASON_MAP.get(seasonId);
    if (!s) return true;
    return evaluateSeason(s, now).active;
  }

  // Scheme A Visibility Rule:
  // Visible in Plaza if: not seasonal, OR currently in ±15d window, OR user favorited it, OR user toggled archive switch
  function isTemplateVisible(tpl, now = new Date()) {
    if (!tpl.season) return true;
    if (AppState.ui.showAllHolidays) return true;
    if (AppState.favorites.includes(tpl.id)) return true;
    return isSeasonUnlocked(tpl.season, now);
  }

  function formatDateYMD(d) {
    if (!d) return '';
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  }

  return {
    SEASONS,
    SEASON_MAP,
    evaluateSeason,
    getActiveSeasons,
    getNextUpcomingSeason,
    isSeasonUnlocked,
    isTemplateVisible,
    formatDateYMD
  };
})();
