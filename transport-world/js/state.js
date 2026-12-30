// Transport World - Persistent Game State

const STORAGE_KEY = 'transport_world_save_v1';

const DEFAULT_STATE = {
  totalStars: 0,
  unlockedLevel: 1,
  levelStars: {},      // { 1: 3, 2: 2, ... }
  collected: [],       // array of vehicle ids
  badges: [],          // array of badge ids
  settings: {
    music: true,
    sfx: true,
    voice: true,
  },
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetState() {
  const fresh = structuredClone(DEFAULT_STATE);
  saveState(fresh);
  return fresh;
}
