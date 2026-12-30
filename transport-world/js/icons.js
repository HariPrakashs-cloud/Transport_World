// Transport World - Reference-Matched 2D Play Store PNG Sprite Icons (v17)

const spr = (path, cls = 'ui-btn-sprite-icon', alt = '') =>
  `<img class="${cls}" src="${path}?v=18" alt="${alt}" draggable="false" />`;

export const ICONS = {
  // Primary Top HUD & Button Coin Sprites (Assets/UI/icons/)
  home: spr('Assets/UI/Icons/icon_home.png', 'ui-coin-sprite', 'Home'),
  back: spr('Assets/UI/Icons/icon_back.png', 'ui-coin-sprite', 'Back'),
  sound: spr('Assets/UI/Icons/icon_sound.png', 'ui-coin-sprite', 'Sound'),
  play: spr('Assets/UI/Icons/icon_play.png', 'ui-btn-sprite-icon', 'Play'),
  learn: spr('Assets/UI/Icons/icon_bulb.png', 'ui-btn-sprite-icon', 'Learn'),
  trophy: spr('Assets/UI/Icons/icon_trophy.png', 'ui-btn-sprite-icon', 'Rewards'),
  settings: spr('Assets/UI/Icons/icon_gear.png', 'ui-btn-sprite-icon', 'Settings'),
  replay: spr('Assets/UI/Icons/icon_replay.png', 'ui-btn-sprite-icon', 'Replay'),

  // Reference Action Coin Buttons (Assets/UI/buttons/)
  close: spr('Assets/UI/Buttons/btn_close.png', 'ui-coin-sprite', 'Close'),
  check: spr('Assets/UI/Buttons/btn_check.png', 'ui-state-sprite', 'Correct'),
  wrong: spr('Assets/UI/Buttons/btn_wrong.png', 'ui-state-sprite', 'Try again'),
  arrowLeft: spr('Assets/UI/Buttons/btn_arrow_left.png', 'ui-arrow-sprite', 'Previous'),
  arrowRight: spr('Assets/UI/Buttons/btn_arrow_right.png', 'ui-arrow-sprite', 'Next'),

  // Stars & Category Zone Coin Sprites (Assets/UI/rewards/ & icons/)
  star: spr('Assets/UI/rewards/star_gold.png', 'ui-star-sprite', 'Star'),
  starEmpty: spr('Assets/UI/rewards/star_empty.png', 'ui-star-sprite empty', 'Empty Star'),
  land: spr('Assets/UI/Icons/icon_road.png', 'ui-zone-sprite', 'Land'),
  water: spr('Assets/UI/Icons/icon_wave.png', 'ui-zone-sprite', 'Water'),
  air: spr('Assets/UI/Icons/icon_cloud.png', 'ui-zone-sprite', 'Air'),

  // Rewards & Rosette Medals (Assets/UI/rewards/)
  trophyGold: spr('Assets/UI/rewards/trophy_gold.png', 'ui-reward-sprite', 'Trophy'),
  medalGold: spr('Assets/UI/rewards/medal_gold.png', 'ui-medal-sprite', 'Gold Medal'),
  medalSilver: spr('Assets/UI/rewards/medal_silver.png', 'ui-medal-sprite', 'Silver Medal'),
  medalBronze: spr('Assets/UI/rewards/medal_bronze.png', 'ui-medal-sprite', 'Bronze Medal'),

  // Decorations (Assets/UI/decorations/)
  flag: spr('Assets/UI/decorations/deco_flag.png', 'ui-deco-flag', 'Finish Flag'),

  // Secondary Coin Sprites
  lock: spr('Assets/UI/Icons/icon_lock.png', 'ui-mini-sprite', 'Locked'),
  flame: spr('Assets/UI/Icons/icon_flame.png', 'ui-mini-sprite', 'Streak'),
  bulb: spr('Assets/UI/Icons/icon_bulb.png', 'ui-mini-sprite', 'Hint'),
  music: spr('Assets/UI/Icons/icon_music.png', 'ui-mini-sprite', 'Music'),
  sfx: spr('Assets/UI/Icons/icon_sound.png', 'ui-mini-sprite', 'Effects'),
  voice: spr('Assets/UI/Icons/icon_voice.png', 'ui-mini-sprite', 'Voice'),
  medal: spr('Assets/UI/rewards/medal_gold.png', 'ui-mini-sprite', 'Medal'),

  // Crisp inline arrow & drag hand
  next: `<svg viewBox="0 0 28 28" width="22" height="22"><path d="M4.5 14h17" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/><path d="M14.5 6.8l7.4 7.2-7.4 7.2" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  hand: spr('Assets/UI/Icons/icon_play.png', 'ui-mini-sprite', 'Tap'),
};

export const PLACE_ICONS = {
  HOME: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="10" y="21" width="28" height="21" rx="3" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.8"/><path d="M5 22L24 6l19 16" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="28" width="8" height="14" rx="1.6" fill="#FFD142" stroke="#0F2A52" stroke-width="2.2"/><rect x="13" y="25" width="5" height="5" rx="1" fill="#2B84F0" stroke="#0F2A52" stroke-width="1.8"/><rect x="30" y="25" width="5" height="5" rx="1" fill="#2B84F0" stroke="#0F2A52" stroke-width="1.8"/></svg>`,
  HOUSE: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="10" y="21" width="28" height="21" rx="3" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.8"/><path d="M5 22L24 6l19 16" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="28" width="8" height="14" rx="1.6" fill="#16A364" stroke="#0F2A52" stroke-width="2.2"/></svg>`,
  AIRPORT: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="5" y="25" width="38" height="16" rx="3" fill="#2B84F0" stroke="#0F2A52" stroke-width="2.5"/><rect x="18.5" y="9" width="11" height="16" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.5"/><path d="M15 9h18l-2.2 6.5H17.2L15 9z" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.3"/><rect x="9.5" y="30.5" width="29" height="6.5" rx="1.6" fill="#FFFFFF" stroke="#0F2A52" stroke-width="1.8"/></svg>`,
  SCHOOL: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="6.5" y="19" width="35" height="22.5" rx="3" fill="#FFD142" stroke="#0F2A52" stroke-width="2.5"/><path d="M14.5 19L24 8.5 33.5 19" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="14.8" r="3.2" fill="#FFFFFF" stroke="#0F2A52" stroke-width="1.9"/><rect x="19.5" y="29" width="9" height="12.5" rx="1.6" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.2"/></svg>`,
  HARBOUR: `<svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="11.5" r="4.5" fill="#FFD142" stroke="#0F2A52" stroke-width="2.8"/><path d="M24 16v22.5M15.5 22h17M10.5 30c0 7.4 6.2 11.5 13.5 11.5S37.5 37.4 37.5 30" fill="none" stroke="#0F2A52" stroke-width="3.6" stroke-linecap="round"/></svg>`,
  ISLAND: `<svg viewBox="0 0 48 48" width="48" height="48"><ellipse cx="24" cy="38.5" rx="19" ry="5.5" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.2"/><path d="M10.5 37.5c4-6.5 23-6.5 27 0z" fill="#FFD142" stroke="#0F2A52" stroke-width="2.3"/><path d="M23 33.5c0-8.5 2-15.5 5-20.5" fill="none" stroke="#8B5A2B" stroke-width="3.6" stroke-linecap="round"/><path d="M28 13c-6.5-3.2-12.5 0-14.5 4.2 4.2-1 9.2 0 14.5-4.2zm0 0c6.2-3.2 12.2 0 13.5 5.2-4.2-2-8.2-2-13.5-5.2zm0 0c-2.2-6.2 4.2-9.5 9.2-7.2-3.2 2-6.2 4-9.2 7.2z" fill="#16A364" stroke="#0F2A52" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
  CITY: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="6" y="18" width="12.5" height="23.5" rx="2" fill="#2B84F0" stroke="#0F2A52" stroke-width="2.4"/><rect x="18.5" y="8" width="13.5" height="33.5" rx="2" fill="#6B4CE6" stroke="#0F2A52" stroke-width="2.4"/><rect x="31.5" y="21.5" width="10.5" height="20" rx="2" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.4"/></svg>`,
  MOUNTAINS: `<svg viewBox="0 0 48 48" width="48" height="48"><path d="M3.5 41L19 12l13.5 29h-29z" fill="#16A364" stroke="#0F2A52" stroke-width="2.5" stroke-linejoin="round"/><path d="M18.5 41L32 16.5l12.5 24.5h-26z" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.5" stroke-linejoin="round"/><path d="M19 12l-4.8 9.6 4.8-2.2 4.8 2.2L19 12z" fill="#FFFFFF" stroke="#0F2A52" stroke-width="1.9"/></svg>`,
  DOCK: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="5" y="30" width="38" height="11.5" rx="3" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.4"/><rect x="7" y="19.5" width="34" height="6.5" rx="2" fill="#FFD142" stroke="#0F2A52" stroke-width="2.4"/><rect x="11.5" y="14" width="4.5" height="18" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.1"/><rect x="32" y="14" width="4.5" height="18" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.1"/></svg>`,
  'DEEP SEA': `<svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="18.5" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.5"/><path d="M14.5 24c4.2-6.4 12.5-6.4 17.5 0-5 6.4-13.3 6.4-17.5 0z" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.2"/><path d="M32 24l6.5-5.4v10.8L32 24z" fill="#FFD142" stroke="#0F2A52" stroke-width="2" stroke-linejoin="round"/><circle cx="19" cy="22.8" r="1.8" fill="#FFFFFF"/></svg>`,
  PARK: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="20.5" y="27" width="7" height="14.5" rx="1.6" fill="#B45309" stroke="#0F2A52" stroke-width="2.3"/><circle cx="24" cy="17.5" r="11.5" fill="#16A364" stroke="#0F2A52" stroke-width="2.5"/><circle cx="16.5" cy="21" r="7.5" fill="#22C55E" stroke="#0F2A52" stroke-width="2.3"/><circle cx="31.5" cy="21" r="7.5" fill="#22C55E" stroke="#0F2A52" stroke-width="2.3"/></svg>`,
  HOSPITAL: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="8.5" y="9.5" width="31" height="32" rx="4" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.5"/><path d="M20.8 15.5h6.4v5.5h5.5v6.4h-5.5v5.5h-6.4v-5.5h-5.5V21h5.5v-5.5z" fill="#FF5A45" stroke="#0F2A52" stroke-width="2" stroke-linejoin="round"/></svg>`,
  HILLTOP: `<svg viewBox="0 0 48 48" width="48" height="48"><path d="M4 41c6.5-17 33.5-17 40 0H4z" fill="#16A364" stroke="#0F2A52" stroke-width="2.5"/><ellipse cx="24" cy="26" rx="11.5" ry="4.5" fill="#334155" stroke="#0F2A52" stroke-width="2.3"/><path d="M20 23.6v4.8M28 23.6v4.8M20 26h8" stroke="#FFD147" stroke-width="2.3" stroke-linecap="round"/></svg>`,
};

export function starsMarkup(count, total = 3) {
  let out = '';
  for (let i = 0; i < total; i++) {
    out += `<span class="star-svg ${i < count ? 'filled' : 'empty'}">${i < count ? ICONS.star : ICONS.starEmpty}</span>`;
  }
  return out;
}
