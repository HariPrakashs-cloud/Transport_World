// Transport World - Main Game Application & Screen Controller

import {
  CATEGORIES,
  TOBY_SPRITES,
  VEHICLES,
  VEHICLE_MAP,
  JOURNEYS,
  QUIZZES,
  LEVELS,
  BADGES,
} from './data.js';
import { ICONS, PLACE_ICONS, starsMarkup } from './icons.js';
import { sound } from './audio.js';
import { ParticleSystem } from './particles.js';
import { WorldFX } from './world_fx.js';
import { renderToby, mountTobyAnimations, setTobyPoseSrc, triggerTobyAction } from './toby_animator.js';
import { loadState, saveState, resetState } from './state.js';

const bgLayer = document.getElementById('bg-layer');
const bgActorsLayer = document.getElementById('bg-actors-layer');
const screenRoot = document.getElementById('screen-root');
const dragGhost = document.getElementById('drag-ghost');
const feedbackOverlay = document.getElementById('feedback-overlay');
const settingsModal = document.getElementById('settings-modal');
const particles = new ParticleSystem(document.getElementById('particles-canvas'));
const worldFX = new WorldFX(document.getElementById('world-fx-canvas'));

let state = loadState();
sound.configure(state.settings);

// Session state
let currentLevel = null;
let sessionQueue = [];
let sessionIndex = 0;
let sessionMistakes = 0;
let currentStreak = 0;
let questionHadMistake = false;
let lastAnswerSlot = -1;
let answerSlotCounts = [0, 0, 0];
let lastLevelSignatures = {};
let lastQuestionSlot = {};
let activeHintText = '';
let activeSoundKey = '';
let matchSelectedVehicle = null;
let matchCompletedIds = new Set();
let activeExploreWorld = 'land';
let activeExploreVehicleId = 'car';
let dragState = null;
let taskLocked = false;
let clickedWrongIds = new Set();
let lastOptionTapAt = 0;

function canAcceptOptionTap(optionId = null) {
  const now = Date.now();
  if (taskLocked) return false;
  if (now - lastOptionTapAt < 360) return false;
  if (optionId && clickedWrongIds.has(optionId)) return false;
  lastOptionTapAt = now;
  return true;
}

function lockCurrentTaskOptions() {
  taskLocked = true;
  screenRoot.querySelectorAll('.options-row, .options-stack, .drop-zones, .match-board, #drag-vehicle').forEach((el) => {
    el.classList.add('options-locked');
  });
}

const TOBY_CHEERS = [
  'You are doing awesome!',
  'Keep exploring with me!',
  'Tap a vehicle to hear it!',
  'Every star makes you shine!',
  'Let us learn together!',
];

function getTobySrc(pose = 'idle') {
  return TOBY_SPRITES[pose] || TOBY_SPRITES.happy;
}

function tobyImg(pose = 'idle', anim = 'idle', cls = 'toby-sprite') {
  const size = cls.includes('hero') ? 'toby-lg'
    : cls.includes('complete') ? 'toby-lg'
    : cls.includes('fb-') ? 'toby-fb'
    : cls === '' ? 'toby-sm'
    : 'toby-md';
  return renderToby(anim || pose, size);
}

let bgActorsMounted = false;

function setMenuBgActorsVisible(visible) {
  if (!bgActorsLayer) return;
  if (visible && !bgActorsMounted) {
    bgActorsMounted = true;
    bgActorsLayer.innerHTML = '';

    // Tap ANYWHERE on open sky / ocean / road for joyful ripples, cloud puffs & sun sparkles!
    document.getElementById('app')?.addEventListener('pointerdown', (e) => {
      if (bgActorsLayer.classList.contains('hidden')) return;
      if (e.target.closest('button, .hero-vehicle-board, .world-card, .level-card, .toby-actor, .modal-card, .feedback-card, .home-status-bar, .top-bar, .rewards-board-frame, .level-board-frame, .logo-badge')) return;
      sound.init();
      sound.playTone(e.clientY < window.innerHeight * 0.45 ? 880 : 620, 0.07, 'sine', 0.045);
      worldFX.spawnTapFX(e.clientX, e.clientY);
    });

    // Calm 2.5D mouse parallax on desktop/laptops (gentle ±5px depth shift)
    document.getElementById('app')?.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (bgActorsLayer.classList.contains('hidden')) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * -10;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * -6;
      bgLayer.style.transform = `scale(1.03) translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
    });
  }
  bgActorsLayer.classList.toggle('hidden', !visible);
  if (!visible && bgLayer) {
    bgLayer.style.transform = '';
  }
}

function setBackground(url) {
  bgLayer.style.backgroundImage = '';
  const appEl = document.getElementById('app');
  appEl.classList.remove('world-land', 'world-water', 'world-air', 'world-splash', 'world-poster');
  if (url.includes('splash_poster_bg')) {
    worldFX.setMode('splash');
    appEl.classList.add('world-poster');
    setMenuBgActorsVisible(true);
  } else if (url.includes('LandWorld')) {
    worldFX.setMode('land');
    appEl.classList.add('world-land');
    setMenuBgActorsVisible(false);
  } else if (url.includes('WaterWorld')) {
    worldFX.setMode('water');
    appEl.classList.add('world-water');
    setMenuBgActorsVisible(false);
  } else if (url.includes('AirWorld')) {
    worldFX.setMode('air');
    appEl.classList.add('world-air');
    setMenuBgActorsVisible(false);
  } else {
    worldFX.setMode('splash');
    appEl.classList.add('world-splash');
    setMenuBgActorsVisible(true);
  }
}

function launchFloatingStar(originEl) {
  const target = document.querySelector('.star-pill');
  if (!target) return;
  const oRect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const tRect = target.getBoundingClientRect();
  const star = document.createElement('div');
  star.className = 'floating-star';
  star.innerHTML = ICONS.star;
  star.style.left = `${oRect.left + oRect.width / 2}px`;
  star.style.top = `${oRect.top + oRect.height / 2}px`;
  document.body.appendChild(star);
  requestAnimationFrame(() => {
    star.style.left = `${tRect.left + tRect.width / 2}px`;
    star.style.top = `${tRect.top + tRect.height / 2}px`;
    star.style.transform = 'translate(-50%, -50%) scale(0.55) rotate(220deg)';
    star.style.opacity = '0.2';
  });
  setTimeout(() => {
    star.remove();
    target.classList.remove('star-pop');
    void target.offsetWidth;
    target.classList.add('star-pop');
  }, 640);
}

function launchVehicleToZone(vehicle, fromEl, toEl, done) {
  if (!fromEl || !toEl) {
    done();
    return;
  }
  const fRect = fromEl.getBoundingClientRect();
  const tRect = toEl.getBoundingClientRect();
  const clone = document.createElement('img');
  clone.src = vehicle.image;
  clone.className = 'travelling-vehicle';
  clone.style.width = `${Math.min(200, fRect.width * 0.72)}px`;
  clone.style.height = 'auto';
  clone.style.left = `${fRect.left + fRect.width / 2 - Math.min(100, fRect.width * 0.36)}px`;
  clone.style.top = `${fRect.top + fRect.height * 0.15}px`;
  document.body.appendChild(clone);
  const dx = tRect.left + tRect.width / 2 - (fRect.left + fRect.width / 2);
  const dy = tRect.top + tRect.height / 2 - (fRect.top + fRect.height / 2);
  requestAnimationFrame(() => {
    clone.style.transform = `translate(${dx}px, ${dy}px) scale(0.52)`;
    clone.style.opacity = '0.25';
  });
  setTimeout(() => {
    clone.remove();
    done();
  }, 580);
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Shuffles 3 options so the correct answer is evenly distributed across
 * slots A (0), B (1), and C (2), NEVER repeats the same slot twice in a row,
 * and moves to a different slot when the player replays the same question.
 */
function shuffleOptionsBalanced(items, getId, correctId, questionKey = null) {
  const correctItem = items.find((item) => getId(item) === correctId);
  const others = shuffle(items.filter((item) => getId(item) !== correctId));
  if (!correctItem || items.length !== 3) return shuffle(items);

  const prevForQuestion = questionKey && questionKey in lastQuestionSlot ? lastQuestionSlot[questionKey] : -1;
  // Avoid both the previous question's slot AND the slot used last time this question appeared
  let candidates = [0, 1, 2].filter((slot) => slot !== lastAnswerSlot && slot !== prevForQuestion);
  if (!candidates.length) candidates = [0, 1, 2].filter((slot) => slot !== prevForQuestion);
  if (!candidates.length) candidates = [0, 1, 2];

  const minCount = Math.min(...candidates.map((s) => answerSlotCounts[s]));
  const bestSlots = candidates.filter((s) => answerSlotCounts[s] === minCount);
  const chosenSlot = bestSlots[Math.floor(Math.random() * bestSlots.length)];

  lastAnswerSlot = chosenSlot;
  if (questionKey) lastQuestionSlot[questionKey] = chosenSlot;
  answerSlotCounts[chosenSlot] += 1;

  const result = [];
  let oIdx = 0;
  for (let s = 0; s < 3; s++) {
    if (s === chosenSlot) result.push(correctItem);
    else result.push(others[oIdx++]);
  }
  return result;
}

function shuffleDifferentFrom(arr, key, sigFn) {
  if (arr.length <= 1) return [...arr];
  const prevSig = lastLevelSignatures[key];
  let candidate = shuffle(arr);
  for (let attempt = 0; attempt < 8; attempt++) {
    const sig = candidate.map(sigFn).join('|');
    if (sig !== prevSig) {
      lastLevelSignatures[key] = sig;
      return candidate;
    }
    candidate = shuffle(arr);
  }
  lastLevelSignatures[key] = candidate.map(sigFn).join('|');
  return candidate;
}

function renderLevelProgressBar() {
  if (!currentLevel || !sessionQueue.length) return '';
  const pct = Math.min(100, Math.round((sessionIndex / sessionQueue.length) * 100));
  const streakHtml = currentStreak >= 2
    ? `<span class="streak-pill">${ICONS.flame} ${currentStreak} Streak!</span>`
    : '';
  return `
    <div class="level-progress-wrap" aria-label="Level progress">
      <div class="level-progress-track">
        <div class="level-progress-fill" style="width:${pct}%"></div>
      </div>
      <span class="level-progress-label">${sessionIndex} / ${sessionQueue.length} Done</span>
      ${streakHtml}
    </div>
  `;
}

function renderQuestionFooter({ showHint = true } = {}) {
  if (!currentLevel || !sessionQueue.length) return '';
  const total = sessionQueue.length;
  const maxDots = Math.min(total, 8);
  const activeDot = total <= 8 ? sessionIndex : Math.min(maxDots - 1, Math.floor((sessionIndex / total) * maxDots));
  let dots = '';
  for (let i = 0; i < maxDots; i++) {
    dots += `<span class="q-dot ${i < activeDot ? 'done' : i === activeDot ? 'active' : ''}"></span>`;
  }
  return `
    <div class="q-footer-bar">
      ${showHint ? `<button type="button" class="ref-btn ref-btn-yellow q-hint-btn" id="btn-hint" title="Get a friendly hint">${ICONS.bulb} HINT</button>` : '<span></span>'}
      <div class="q-dots" aria-hidden="true">${dots}</div>
      <div class="q-pager" aria-label="Question ${sessionIndex + 1} of ${total}">
        <button type="button" class="arrow-coin-btn" disabled aria-label="Previous question">${ICONS.arrowLeft}</button>
        <span class="q-pager-text">${sessionIndex + 1} / ${total}</span>
        <button type="button" class="arrow-coin-btn" disabled aria-label="Next question">${ICONS.arrowRight}</button>
      </div>
    </div>
  `;
}

function showHintToast(hintText) {
  if (!hintText) return;
  let toast = document.getElementById('tw-hint-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'tw-hint-toast';
    toast.className = 'hint-toast';
    document.getElementById('app')?.appendChild(toast);
  }
  toast.textContent = hintText;
  toast.classList.remove('visible');
  void toast.offsetWidth;
  toast.classList.add('visible');
  clearTimeout(showHintToast._t);
  showHintToast._t = setTimeout(() => toast.classList.remove('visible'), 3600);
}

function triggerHint(hintText) {
  if (!hintText) return;
  sound.init();
  sound.playPickup();
  sound.speak(hintText);
  showHintToast(hintText);
  const liveFrame = screenRoot.querySelector('.toby-dock .toby-frame, .toby-strip .toby-frame');
  if (liveFrame) setTobyPoseSrc(liveFrame, TOBY_SPRITES.pointingRight);
}

let tobyTapCount = 0;

function wireInteractiveToby(root = screenRoot) {
  root.querySelectorAll('.toby-actor').forEach((actor) => {
    actor.style.cursor = 'pointer';
    actor.setAttribute('title', 'Toby');
    actor.addEventListener('click', () => {
      tobyTapCount += 1;
      sound.init();
      const reactions = [
        { pose: TOBY_SPRITES.happy, msg: TOBY_CHEERS[0], sfx: () => sound.playStar() },
        { pose: TOBY_SPRITES.victory, msg: TOBY_CHEERS[1], sfx: () => sound.playCorrect() },
        { pose: TOBY_SPRITES.surprised, msg: activeHintText || TOBY_CHEERS[2], sfx: () => sound.playPickup() },
        { pose: TOBY_SPRITES.pointingRight, msg: TOBY_CHEERS[3], sfx: () => sound.playStar() },
      ];
      const rx = reactions[(tobyTapCount - 1) % reactions.length];
      rx.sfx();
      const rect = actor.getBoundingClientRect();
      particles.burst(rect.left + rect.width / 2, rect.top + rect.height * 0.35, 22, ['#FFC93C', '#16A364', '#2B74E8', '#FF5A45', '#7C65E8']);
      const img = actor.querySelector('.toby-frame');
      if (img) {
        triggerTobyAction(actor, tobyTapCount % 2 === 1 ? 'joy_jump' : 'encourage');
      }
      sound.speak(rx.msg);
    });
  });

  // Live hover reactions: Toby looks & points when hovering over choices or drop zones!
  root.querySelectorAll('.drop-zone').forEach((zone) => {
    zone.addEventListener('mouseenter', () => {
      const img = root.querySelector('.toby-dock .toby-frame');
      if (img) setTobyPoseSrc(img, TOBY_SPRITES.pointingRight);
    });
    zone.addEventListener('mouseleave', () => {
      const img = root.querySelector('.toby-dock .toby-frame');
      if (img) setTobyPoseSrc(img, TOBY_SPRITES.thinking);
    });
  });

  root.querySelectorAll('.choice-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      const img = root.querySelector('.toby-dock .toby-frame, .toby-strip .toby-frame');
      if (img) setTobyPoseSrc(img, TOBY_SPRITES.pointingRight);
    });
    card.addEventListener('mouseleave', () => {
      const img = root.querySelector('.toby-dock .toby-frame, .toby-strip .toby-frame');
      if (img) setTobyPoseSrc(img, TOBY_SPRITES.thinking);
    });
  });
}

function wireHintButton(hintText) {
  activeHintText = hintText || '';
  const btn = document.getElementById('btn-hint');
  if (btn) {
    btn.addEventListener('click', () => triggerHint(hintText));
  }
}

function recordCorrectStreak() {
  if (!questionHadMistake) currentStreak += 1;
  questionHadMistake = false;
}

function recordMistakeStreak() {
  sessionMistakes += 1;
  questionHadMistake = true;
  currentStreak = 0;
}

function unlockVehicle(vehicleId) {
  if (!state.collected.includes(vehicleId)) {
    state.collected.push(vehicleId);
    checkBadges();
    saveState(state);
  }
}

function awardStar() {
  state.totalStars += 1;
  document.querySelectorAll('.star-pill span.star-num').forEach((el) => {
    el.textContent = String(state.totalStars);
  });
  checkBadges();
  saveState(state);
}

function checkBadges() {
  for (const badge of BADGES) {
    if (!state.badges.includes(badge.id) && badge.check(state)) {
      state.badges.push(badge.id);
    }
  }
}

function bindSoundClick(selector, fn) {
  screenRoot.querySelectorAll(selector).forEach((el) => {
    el.addEventListener('click', (e) => {
      sound.init();
      sound.playClick();
      fn(el, e);
    });
  });
}

function renderTopBar({ title, backAction, showProgress = null, alignTop = true, speakText = null }) {
  screenRoot.classList.toggle('align-top', alignTop);
  return `
    <header class="top-bar">
      <div class="top-bar-left">
        <button class="icon-btn" id="btn-home" title="Home">${ICONS.home}</button>
        ${backAction ? `<button class="icon-btn lavender" id="btn-back" title="Back">${ICONS.back}</button>` : ''}
        ${speakText ? `<button class="icon-btn sun" id="btn-speak" title="Listen">${ICONS.sound}</button>` : ''}
      </div>
      <div class="banner-title">${title}</div>
      <div class="top-bar-right">
        ${showProgress ? `<div class="progress-pill">${showProgress}</div>` : ''}
        <div class="star-pill" title="Total Stars">${ICONS.star} <span class="star-num">${state.totalStars}</span></div>
      </div>
    </header>
  `;
}

function wireTopBar({ backAction, speakText }) {
  mountTobyAnimations(screenRoot);
  wireInteractiveToby(screenRoot);
  const homeBtn = document.getElementById('btn-home');
  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      sound.init();
      sound.stopVoice();
      sound.playClick();
      showHome();
    });
  }
  const backBtn = document.getElementById('btn-back');
  if (backBtn && backAction) {
    backBtn.addEventListener('click', () => {
      sound.init();
      sound.stopVoice();
      sound.playClick();
      backAction();
    });
  }
  const speakBtn = document.getElementById('btn-speak');
  if (speakBtn && speakText) {
    speakBtn.addEventListener('click', () => {
      sound.init();
      sound.speak(speakText);
    });
  }
}

// ==================== 1. FIRST SCENE -> HOME SCREEN ====================
function showSplash() {
  showHome();
}

// ==================== 2. HOME SCREEN (CENTERED VEHICLES + STACKED BUTTONS) ====================
function showHome() {
  setBackground('Assets/Environments/splash_bg.jpg?v=57');
  screenRoot.classList.remove('align-top');
  const completedCount = Object.keys(state.levelStars).length;
  const pct = Math.min(100, Math.round((completedCount / 10) * 100));
  screenRoot.innerHTML = `
    <div class="splash-wrap home-wrap enter-stage">
      <div class="home-status-bar ref-hud-cream">
        <div class="home-status-left">
          <div class="star-pill">${ICONS.star} <span class="star-num">${state.totalStars}</span></div>
        </div>
        <div class="home-progress-group">
          <span class="home-progress-mini"><i style="width:${pct}%"></i></span>
          <span class="home-progress-text">Levels: ${completedCount}/10 &nbsp;•&nbsp; Vehicles: ${state.collected.length}/15</span>
        </div>
        <button type="button" class="icon-btn home-sound-btn" id="btn-home-sound" title="Toggle Sound">${ICONS.sound}</button>
      </div>

      <div class="logo-wrap">
        <div class="logo-glow" aria-hidden="true"></div>
        <div class="logo-badge ref-banner-title">
          <h1 class="logo-title">TRANSPORT <span>WORLD</span></h1>
          <div class="logo-sub">LEARN • PLAY • EXPLORE</div>
        </div>
      </div>

      <!-- Vehicles Centered Dead-Center of the Screen -->
      <div class="hero-stage home-vehicles-centered">
        <button type="button" class="hero-vehicle-board world-tile-land" data-world="land" data-sound="bus" title="Explore Land World">
          <img class="hero-vehicle anim-drive" src="${VEHICLE_MAP.bus.image}" alt="Bus" />
          <span class="hero-cat-pill land">LAND</span>
        </button>
        <button type="button" class="hero-vehicle-board world-tile-water" data-world="water" data-sound="ship" title="Explore Water World">
          <img class="hero-vehicle anim-sail" src="${VEHICLE_MAP.ship.image}" alt="Ship" />
          <span class="hero-cat-pill water">WATER</span>
        </button>
        <button type="button" class="hero-vehicle-board world-tile-air" data-world="air" data-sound="helicopter" title="Explore Air World">
          <img class="hero-vehicle anim-hover" src="${VEHICLE_MAP.helicopter.image}" alt="Helicopter" />
          <span class="hero-cat-pill air">AIR</span>
        </button>
      </div>

      <!-- 4 Buttons Stacked One-by-One Dead-Center -->
      <div class="home-btn-stack">
        <button class="big-btn btn-play btn-cta-shine home-stack-btn" id="btn-home-play">${ICONS.play} PLAY</button>
        <button class="big-btn btn-blue home-stack-btn" id="btn-home-learn">${ICONS.learn} LEARN</button>
        <button class="round-tile-btn btn-gold-tile home-stack-btn" id="btn-home-rewards">${ICONS.trophy} REWARDS</button>
        <button class="round-tile-btn btn-sky-tile home-stack-btn" id="btn-home-settings">${ICONS.settings} SETTINGS</button>
      </div>

    </div>

    <!-- Large Joyful Hero Toby Anchored Independently on #app's Left Foreground Road -->
    <div class="home-toby-anchor">
      ${tobyImg('happy', 'happy', 'hero-toby')}
    </div>
  `;

  const homeSoundBtn = document.getElementById('btn-home-sound');
  if (homeSoundBtn) {
    homeSoundBtn.classList.toggle('is-muted', !state.settings.music && !state.settings.sfx);
    homeSoundBtn.addEventListener('click', () => {
      sound.init();
      const turningOn = !state.settings.music && !state.settings.sfx;
      state.settings.music = turningOn;
      state.settings.sfx = turningOn;
      state.settings.voice = turningOn;
      saveState(state);
      sound.configure(state.settings);
      homeSoundBtn.classList.toggle('is-muted', !turningOn);
      if (turningOn) sound.playClick();
    });
  }

  mountTobyAnimations(screenRoot);
  wireInteractiveToby(screenRoot);
  bindSoundClick('.hero-vehicle-board', (el) => {
    sound.playVehicleSound(el.dataset.sound);
    showExploreWorld(el.dataset.world);
  });
  document.getElementById('btn-home-play').addEventListener('click', () => {
    sound.init();
    sound.playClick();
    showLevelSelect();
  });
  document.getElementById('btn-home-learn').addEventListener('click', () => {
    sound.init();
    sound.playClick();
    showWorldSelect();
  });
  document.getElementById('btn-home-rewards').addEventListener('click', () => {
    sound.init();
    sound.playClick();
    showRewards();
  });
  document.getElementById('btn-home-settings').addEventListener('click', () => {
    sound.init();
    sound.playClick();
    openSettings();
  });
}

// ==================== 3. WORLD SELECTION SCREEN ====================
function showWorldSelect() {
  setBackground('Assets/Environments/splash_bg.jpg?v=57');
  const landCount = VEHICLES.filter((v) => v.category === 'land' && state.collected.includes(v.id)).length;
  const waterCount = VEHICLES.filter((v) => v.category === 'water' && state.collected.includes(v.id)).length;
  const airCount = VEHICLES.filter((v) => v.category === 'air' && state.collected.includes(v.id)).length;

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: 'CHOOSE YOUR WORLD',
      backAction: showHome,
      speakText: 'Choose a world to explore! Land World, Water World, or Air World.',
    })}
    <div class="world-grid">
      <div class="world-card land" data-world="land">
        <div class="world-card-header">LAND WORLD</div>
        <div class="world-card-scene">
          <img class="anim-drive" src="${VEHICLE_MAP.car.image}" alt="Car" />
        </div>
        <div class="world-card-body">
          Roads, buses &amp; railway tracks!
          <div><span class="world-count-badge">${landCount} / 6 Discovered</span></div>
        </div>
      </div>

      <div class="world-card water" data-world="water">
        <div class="world-card-header">WATER WORLD</div>
        <div class="world-card-scene">
          <img class="anim-sail" src="${VEHICLE_MAP.ship.image}" alt="Ship" />
        </div>
        <div class="world-card-body">
          Oceans, boats &amp; submarines!
          <div><span class="world-count-badge">${waterCount} / 5 Discovered</span></div>
        </div>
      </div>

      <div class="world-card air" data-world="air">
        <div class="world-card-header">AIR WORLD</div>
        <div class="world-card-scene">
          <img class="anim-fly" src="${VEHICLE_MAP.aeroplane.image}" alt="Aeroplane" />
        </div>
        <div class="world-card-body">
          Sky, clouds &amp; airports!
          <div><span class="world-count-badge">${airCount} / 4 Discovered</span></div>
        </div>
      </div>
    </div>
  `;
  wireTopBar({
    backAction: showHome,
    speakText: 'Choose a world to explore! Land World, Water World, or Air World.',
  });

  bindSoundClick('.world-card', (el) => {
    showExploreWorld(el.dataset.world);
  });
}

// ==================== 5/6/7. LAND / WATER / AIR WORLD EXPLORE ====================
function showExploreWorld(worldId) {
  activeExploreWorld = worldId;
  const cat = CATEGORIES[worldId];
  const worldVehicles = VEHICLES.filter((v) => v.category === worldId);
  if (!worldVehicles.some((v) => v.id === activeExploreVehicleId)) {
    activeExploreVehicleId = worldVehicles[0].id;
  }
  const active = VEHICLE_MAP[activeExploreVehicleId];
  unlockVehicle(active.id);
  setBackground(cat.bg);

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `${cat.title.toUpperCase()}`,
      backAction: showWorldSelect,
      speakText: `${active.name}! ${active.fact}`,
    })}
    <div class="explore-stage explore-stage-centered">
      <div class="explore-showcase explore-showcase-centered">
        <div class="explore-vehicle-big ref-panel-blue">
          <img id="explore-hero-img" class="anim-${active.anim}" src="${active.image}" alt="${active.name}" />
          <h2>${active.name}</h2>
          <p>${active.fact}</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
            <button class="big-btn btn-sun" style="font-size:18px;padding:10px 24px;" id="btn-veh-sound">${ICONS.sound} HEAR SOUND</button>
            <button class="big-btn btn-play" style="font-size:18px;padding:10px 24px;" id="btn-practice-world">${ICONS.play} PLAY QUIZ</button>
          </div>
        </div>
      </div>

      <div class="explore-strip">
        ${worldVehicles
          .map(
            (v) => `
          <div class="strip-thumb ${v.id === active.id ? 'active' : ''}" data-vid="${v.id}">
            <img src="${v.image}" alt="${v.name}" />
            <span>${v.name}</span>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
  wireTopBar({
    backAction: showWorldSelect,
    speakText: `${active.name}! ${active.fact}`,
  });

  const btn = document.getElementById('btn-veh-sound');
  btn.addEventListener('click', () => {
    sound.stopVoice();
    sound.playVehicleSound(active.sound);
  });
  document.getElementById('explore-hero-img').addEventListener('click', () => {
    sound.stopVoice();
    sound.playVehicleSound(active.sound);
    const rect = document.getElementById('explore-hero-img').getBoundingClientRect();
    particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
  });
  document.getElementById('btn-practice-world').addEventListener('click', () => {
    sound.playClick();
    const targetLevel = worldId === 'land' ? 2 : worldId === 'water' ? 3 : 4;
    startLevel(targetLevel);
  });

  bindSoundClick('.strip-thumb', (el) => {
    activeExploreVehicleId = el.dataset.vid;
    const v = VEHICLE_MAP[activeExploreVehicleId];
    sound.playVehicleSound(v.sound);
    showExploreWorld(worldId);
  });
}

// ==================== 4. LEVEL SELECTION SCREEN ====================
let levelSelectFocusRow = 0;

function showLevelSelect() {
  setBackground('Assets/Environments/splash_bg.jpg?v=57');
  const cardSprites = ['card_mint', 'card_mint', 'card_aqua', 'card_sky', 'card_gold', 'card_coral', 'card_violet', 'card_mint', 'card_sky', 'card_gold'];
  screenRoot.innerHTML = `
    ${renderTopBar({
      title: 'LEVELS',
      backAction: showHome,
      showProgress: `${Object.keys(state.levelStars).length} / 10 Done`,
      speakText: 'Pick a level to start playing! Complete a level to unlock the next one.',
    })}
    <div class="level-board-shell enter-stage">
      <div class="ref-tab-pill level-tab-pill">SELECT LEVEL</div>
      <div class="level-board-frame ref-panel-blue">
        <button type="button" class="arrow-coin-btn level-side-arrow" id="btn-lvl-prev" aria-label="Focus levels 1 to 5">${ICONS.arrowLeft}</button>
        <div class="level-grid" id="level-grid-list">
          ${LEVELS.map((lvl) => {
            const unlocked = lvl.id <= state.unlockedLevel;
            const stars = state.levelStars[lvl.id] || 0;
            const starIcons = unlocked ? starsMarkup(stars, 3) : ICONS.lock;
            const spriteName = unlocked ? cardSprites[lvl.id - 1] : 'card_locked';
            const rowIdx = lvl.id <= 5 ? 0 : 1;
            const rowCls = levelSelectFocusRow === rowIdx ? 'row-focus' : '';
            return `
              <button type="button" class="level-card ${unlocked ? '' : 'locked'} ${rowCls}"
                   style="background-image:url('Assets/UI/level_cards/${spriteName}.png?v=18');"
                   data-level="${lvl.id}" data-unlocked="${unlocked}" ${unlocked ? '' : 'aria-disabled="true"'}>
                <div class="level-num">${lvl.id}</div>
                <div class="level-name">${lvl.title}</div>
                <div class="level-stars">${starIcons}</div>
              </button>
            `;
          }).join('')}
        </div>
        <button type="button" class="arrow-coin-btn level-side-arrow" id="btn-lvl-next" aria-label="Focus levels 6 to 10">${ICONS.arrowRight}</button>
      </div>
    </div>
  `;
  wireTopBar({
    backAction: showHome,
    speakText: 'Pick a level to start playing!',
  });

  const prevArrow = document.getElementById('btn-lvl-prev');
  const nextArrow = document.getElementById('btn-lvl-next');
  const highlightRow = (row) => {
    levelSelectFocusRow = row;
    screenRoot.querySelectorAll('.level-card').forEach((card) => {
      const id = Number(card.dataset.level);
      card.classList.toggle('row-focus', row === (id <= 5 ? 0 : 1));
    });
  };
  prevArrow?.addEventListener('click', () => {
    sound.init();
    sound.playClick();
    highlightRow(0);
    screenRoot.querySelector('.level-card[data-level="1"]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  nextArrow?.addEventListener('click', () => {
    sound.init();
    sound.playClick();
    highlightRow(1);
    screenRoot.querySelector('.level-card[data-level="6"]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  bindSoundClick('.level-card', (el) => {
    if (el.dataset.unlocked !== 'true') {
      sound.playWrong();
      sound.speak('Finish the earlier level first to unlock this one!');
      return;
    }
    startLevel(Number(el.dataset.level));
  });
}

// ==================== LEVEL RUNNER ====================
function startLevel(levelId) {
  currentLevel = LEVELS.find((l) => l.id === levelId);
  if (!currentLevel) return;
  sessionIndex = 0;
  sessionMistakes = 0;
  currentStreak = 0;
  questionHadMistake = false;
  lastAnswerSlot = -1;
  answerSlotCounts = [0, 0, 0];
  matchSelectedVehicle = null;
  matchCompletedIds = new Set();

  if (currentLevel.mode === 'classify' || currentLevel.mode === 'identify' || currentLevel.mode === 'guess') {
    const ordered = shuffleDifferentFrom(currentLevel.vehicles, `lvl_${levelId}`, (id) => id);
    sessionQueue = ordered.map((id) => ({ type: currentLevel.mode, vehicleId: id }));
  } else if (currentLevel.mode === 'match') {
    sessionQueue = currentLevel.rounds.map((round, idx) => ({
      type: 'match',
      vehicleIds: shuffleDifferentFrom(round, `lvl_${levelId}_r${idx}`, (id) => id),
    }));
  } else if (currentLevel.mode === 'journey') {
    const ordered = shuffleDifferentFrom(currentLevel.journeyIds, `lvl_${levelId}`, (id) => id);
    sessionQueue = ordered.map((jid) => ({ type: 'journey', journeyId: jid }));
  } else if (currentLevel.mode === 'quiz') {
    const ordered = shuffleDifferentFrom(currentLevel.quizIds, `lvl_${levelId}`, (id) => id);
    sessionQueue = ordered.map((qid) => ({ type: 'quiz', quizId: qid }));
  } else if (currentLevel.mode === 'champion') {
    sessionQueue = shuffleDifferentFrom(currentLevel.tasks, `lvl_${levelId}`, (t) => `${t.type}:${t.vehicleId || t.journeyId || t.quizId}`);
  }

  sound.speak(currentLevel.intro, { delayMs: 260 });
  renderCurrentTask();
}

function renderCurrentTask() {
  if (sessionIndex >= sessionQueue.length) {
    finishLevel();
    return;
  }
  const task = sessionQueue[sessionIndex];
  questionHadMistake = false;
  taskLocked = false;
  clickedWrongIds = new Set();
  lastOptionTapAt = 0;
  activeHintText = '';
  activeSoundKey = '';
  setBackground(currentLevel.bg);
  if (task.type === 'classify') renderClassifyTask(task.vehicleId);
  else if (task.type === 'identify') renderIdentifyTask(task.vehicleId);
  else if (task.type === 'guess') renderGuessTask(task.vehicleId);
  else if (task.type === 'match') renderMatchTask(task.vehicleIds);
  else if (task.type === 'journey') renderJourneyTask(task.journeyId);
  else if (task.type === 'quiz') renderQuizTask(task.quizId);
}

// ==================== 8. VEHICLE CLASSIFICATION (DRAG & DROP + TAP) ====================
function renderClassifyTask(vehicleId) {
  const v = VEHICLE_MAP[vehicleId];
  const progress = `${sessionIndex + 1} / ${sessionQueue.length}`;

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `LEVEL ${currentLevel.id}: ${currentLevel.title.toUpperCase()}`,
      backAction: showLevelSelect,
      showProgress: progress,
      speakText: `Where does the ${v.name} travel? Drag it to Land, Water, or Air!`,
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="question-bar-inline">
          <div class="question-text">Where does this vehicle travel?</div>
          <button type="button" class="icon-btn question-speaker-btn" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
        </div>

        <div class="play-stage">
          <div class="toby-dock">
            ${tobyImg('thinking', 'thinking')}
          </div>
          <div class="vehicle-stage">
            <div class="draggable-vehicle ref-vehicle-well" id="drag-vehicle" data-category="${v.category}">
              <button type="button" class="board-sound-chip" id="btn-board-sfx" title="Hear vehicle">${ICONS.sound}</button>
              <img class="anim-${v.anim}" src="${v.image}" alt="${v.name}" />
              <div class="vehicle-label-chip">${v.name}</div>
            </div>
          </div>
        </div>

        <div class="drop-zones">
          <button class="drop-zone land" data-zone="land">
            <span class="dz-icon">${ICONS.land}</span>
            <span class="dz-label">LAND</span>
          </button>
          <button class="drop-zone water" data-zone="water">
            <span class="dz-icon">${ICONS.water}</span>
            <span class="dz-label">WATER</span>
          </button>
          <button class="drop-zone air" data-zone="air">
            <span class="dz-icon">${ICONS.air}</span>
            <span class="dz-label">AIR</span>
          </button>
        </div>
        ${renderQuestionFooter({ showHint: true })}
      </div>
    </div>
  `;

  wireTopBar({
    backAction: showLevelSelect,
    speakText: `Where does the ${v.name} travel? Drag it to Land, Water, or Air!`,
  });
  wireHintButton(v.hint);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak(`Where does the ${v.name} travel? Drag it to Land, Water, or Air!`);
  });
  activeSoundKey = v.sound;

  const handleAttempt = (chosenZone, zoneEl) => {
    if (!canAcceptOptionTap()) return;
    if (chosenZone === v.category) {
      lockCurrentTaskOptions();
      zoneEl?.classList.add('correct-flash');
      recordCorrectStreak();
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      const cardEl = document.getElementById('drag-vehicle');
      cardEl?.classList.add('board-correct');
      const rect = zoneEl ? zoneEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
      particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, currentStreak >= 3 ? 68 : 48, ['#FFC93C', '#16A364', '#2B74E8', '#FF5A45', '#6B4CE6']);
      launchFloatingStar(cardEl);
      launchVehicleToZone(v, cardEl, zoneEl, () => {
        showFeedback({
          success: true,
          title: currentStreak >= 3 ? `${currentStreak} in a Row!` : (sessionIndex % 2 === 0 ? 'Excellent!' : 'Well Done!'),
          message: `Great job! ${v.name} travels ${v.travelText}!`,
          vehicle: v,
          pose: 'victory',
          anim: 'joy_jump',
          onNext: () => {
            sessionIndex++;
            renderCurrentTask();
          },
        });
      });
    } else {
      recordMistakeStreak();
      zoneEl?.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => zoneEl?.classList.remove('wrong-shake'), 420);
      setTimeout(() => zoneEl?.classList.remove('wrong-answer'), 1200);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'You Can Do It!',
        message: v.hint,
        vehicle: v,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  };

  screenRoot.querySelectorAll('.drop-zone').forEach((zone) => {
    zone.addEventListener('click', () => handleAttempt(zone.dataset.zone, zone));
  });

  const sfxChip = document.getElementById('btn-board-sfx');
  if (sfxChip) {
    sfxChip.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    sfxChip.addEventListener('click', (ev) => {
      ev.stopPropagation();
      sound.init();
      sound.playVehicleSound(v.sound);
    });
  }

  const card = document.getElementById('drag-vehicle');
  card.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    sound.init();
    sound.playPickup();
    dragState = { vehicle: v, card };
    card.classList.add('dragging');
    dragGhost.innerHTML = `<img src="${v.image}" alt="${v.name}" />`;
    dragGhost.classList.remove('hidden');
    const appEl = document.getElementById('app');
    const appRect = appEl ? appEl.getBoundingClientRect() : { left: 0, top: 0 };
    dragGhost.style.left = `${e.clientX - appRect.left}px`;
    dragGhost.style.top = `${e.clientY - appRect.top}px`;
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const appEl = document.getElementById('app');
    const appRect = appEl ? appEl.getBoundingClientRect() : { left: 0, top: 0 };
    dragGhost.style.left = `${e.clientX - appRect.left}px`;
    dragGhost.style.top = `${e.clientY - appRect.top}px`;
    let hoveredZone = null;
    screenRoot.querySelectorAll('.drop-zone').forEach((zone) => {
      const r = zone.getBoundingClientRect();
      const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      zone.classList.toggle('drag-over', over);
      if (over) hoveredZone = zone.dataset.zone;
    });
    const tobyFrame = screenRoot.querySelector('.toby-dock .toby-frame');
    if (tobyFrame) {
      setTobyPoseSrc(tobyFrame, hoveredZone ? TOBY_SPRITES.pointingRight : TOBY_SPRITES.thinking);
    }
  });

  const endDrag = (e) => {
    if (!dragState) return;
    dragGhost.classList.add('hidden');
    card.classList.remove('dragging');
    let hitZone = null;
    screenRoot.querySelectorAll('.drop-zone').forEach((zone) => {
      zone.classList.remove('drag-over');
      const r = zone.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        hitZone = zone;
      }
    });
    dragState = null;
    if (hitZone) {
      handleAttempt(hitZone.dataset.zone, hitZone);
    }
  };

  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);
}

// ==================== ACTIVITY A: VEHICLE IDENTIFICATION ====================
function renderIdentifyTask(vehicleId) {
  const v = VEHICLE_MAP[vehicleId];
  const distractors = shuffle(VEHICLES.filter((x) => x.id !== v.id)).slice(0, 2);
  const options = shuffleOptionsBalanced([v, ...distractors], (x) => x.id, v.id, `identify:${v.id}`);

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `LEVEL ${currentLevel.id}: MEET THE VEHICLES`,
      backAction: showLevelSelect,
      showProgress: `${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: 'What is the name of this vehicle?',
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="identify-row-layout">
        <div class="toby-dock identify-toby-left">
          ${tobyImg('thinking', 'thinking', 'toby-sprite')}
        </div>
        <div class="ref-panel-blue question-shell identify-shell identify-shell-compact">
          <button type="button" class="icon-btn question-speaker-btn corner-speaker" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
          <div class="identify-grid">
            <div class="ref-vehicle-well identify-vehicle-well" style="cursor:pointer;" id="id-veh-pic">
              <img class="anim-${v.anim}" src="${v.image}" alt="Mystery vehicle" />
              <span class="tap-sound-hint">Tap to hear!</span>
            </div>
            <div class="identify-right-col">
              <div class="question-text identify-q">What is this vehicle called?</div>
              <div class="options-stack">
                ${options
                  .map((opt) => `
                    <button class="choice-card name-only ref-pill-choice" data-id="${opt.id}">
                      <span class="choice-label">${opt.name}</span>
                      <span class="choice-state-slot" aria-hidden="true"></span>
                    </button>`)
                  .join('')}
              </div>
            </div>
          </div>
          ${renderQuestionFooter({ showHint: true })}
        </div>
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: 'What is the name of this vehicle?' });
  wireHintButton(v.clue);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak('What is this vehicle called?');
  });
  activeSoundKey = v.sound;
  document.getElementById('id-veh-pic').addEventListener('click', (e) => {
    sound.playVehicleSound(v.sound);
    e.currentTarget.classList.remove('board-pop');
    void e.currentTarget.offsetWidth;
    e.currentTarget.classList.add('board-pop');
    const r = e.currentTarget.getBoundingClientRect();
    particles.burst(r.left + r.width / 2, r.top + r.height / 2, 14, ['#FFC93C', '#2B74E8', '#FFFFFF']);
  });

  bindSoundClick('.choice-card', (el) => {
    if (!canAcceptOptionTap(el.dataset.id)) return;
    const slot = el.querySelector('.choice-state-slot');
    if (el.dataset.id === v.id) {
      lockCurrentTaskOptions();
      recordCorrectStreak();
      el.classList.remove('wrong-shake', 'wrong-answer');
      el.classList.add('correct-flash', 'selected');
      if (slot) slot.innerHTML = ICONS.check;
      launchFloatingStar(el);
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      particles.burst(window.innerWidth / 2, window.innerHeight * 0.45, currentStreak >= 3 ? 64 : 42, ['#FFC93C', '#16A364', '#2B74E8', '#FF5A45']);
      showFeedback({
        success: true,
        title: currentStreak >= 3 ? `${currentStreak} in a Row!` : 'Awesome!',
        message: `Yes! That is a ${v.name}! ${v.fact}`,
        vehicle: v,
        pose: 'victory',
        anim: 'joy_jump',
        onNext: () => {
          sessionIndex++;
          renderCurrentTask();
        },
      });
    } else {
      clickedWrongIds.add(el.dataset.id);
      recordMistakeStreak();
      el.classList.add('wrong-shake', 'wrong-answer');
      if (slot) slot.innerHTML = ICONS.wrong;
      setTimeout(() => {
        el.classList.remove('wrong-shake');
      }, 420);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'Nice Try!',
        message: `Listen to the clue: ${v.clue}`,
        vehicle: v,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  });
}

// ==================== ACTIVITY C: GUESS THE VEHICLE ====================
function renderGuessTask(vehicleId) {
  const v = VEHICLE_MAP[vehicleId];
  const distractors = shuffle(VEHICLES.filter((x) => x.id !== v.id)).slice(0, 2);
  const options = shuffleOptionsBalanced([v, ...distractors], (x) => x.id, v.id, `guess:${v.id}`);

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `LEVEL ${currentLevel.id}: GUESS THE VEHICLE`,
      backAction: showLevelSelect,
      showProgress: `${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: v.clue,
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="question-bar-inline">
          <div class="question-text">Guess the Vehicle!</div>
          <button type="button" class="icon-btn question-speaker-btn" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
        </div>
        <div class="play-stage">
          <div class="toby-dock">
            ${tobyImg('thinking', 'thinking')}
          </div>
          <div class="clue-card">“${v.clue}”</div>
        </div>
        <div class="options-row">
          ${options
            .map(
              (opt) => `
            <button class="choice-card" data-id="${opt.id}">
              <img src="${opt.image}" alt="${opt.name}" />
              <span>${opt.name}</span>
            </button>`
            )
            .join('')}
        </div>
        ${renderQuestionFooter({ showHint: true })}
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: v.clue });
  wireHintButton(`Hint: This vehicle travels ${v.travelText}!`);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak(v.clue);
  });
  activeSoundKey = v.sound;
  bindSoundClick('.choice-card', (el) => {
    if (!canAcceptOptionTap(el.dataset.id)) return;
    if (el.dataset.id === v.id) {
      lockCurrentTaskOptions();
      recordCorrectStreak();
      el.classList.add('correct-flash');
      launchFloatingStar(el);
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      particles.burst(window.innerWidth / 2, window.innerHeight * 0.5, currentStreak >= 3 ? 64 : 42, ['#FFC93C', '#16A364', '#2B74E8', '#6B4CE6']);
      showFeedback({
        success: true,
        title: currentStreak >= 3 ? `${currentStreak} in a Row!` : 'You Guessed It!',
        message: `Hooray! It's a ${v.name}!`,
        vehicle: v,
        pose: 'victory',
        anim: 'joy_jump',
        onNext: () => {
          sessionIndex++;
          renderCurrentTask();
        },
      });
    } else {
      clickedWrongIds.add(el.dataset.id);
      recordMistakeStreak();
      el.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => el.classList.remove('wrong-shake'), 420);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'Nice Try!',
        message: `Hint: This vehicle travels ${v.travelText}!`,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  });
}

// ==================== ACTIVITY B: MATCH THE VEHICLES ====================
function renderMatchTask(vehicleIds) {
  const remaining = vehicleIds.filter((id) => !matchCompletedIds.has(id));
  if (remaining.length === 0) {
    awardStar();
    matchCompletedIds = new Set();
    matchSelectedVehicle = null;
    sessionIndex++;
    renderCurrentTask();
    return;
  }

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `LEVEL ${currentLevel.id}: MATCH THE VEHICLES`,
      backAction: showLevelSelect,
      showProgress: `Round ${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: 'First tap a vehicle, then tap Land, Water, or Air to match it!',
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="question-bar-inline">
          <div class="question-text">1. Tap a vehicle &nbsp;→&nbsp; 2. Tap LAND, WATER or AIR!</div>
        </div>
        <div class="match-board">
          ${vehicleIds
            .map((id) => {
              const v = VEHICLE_MAP[id];
              const isMatched = matchCompletedIds.has(id);
              const isSel = matchSelectedVehicle === id;
              return `
                <button class="match-vehicle ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-vid="${v.id}" ${isMatched ? 'disabled' : ''}>
                  <img src="${v.image}" alt="${v.name}" />
                  <span>${v.name}</span>
                </button>`;
            })
            .join('')}
        </div>
        <div class="drop-zones">
          <button class="drop-zone land" data-zone="land"><span class="dz-icon">${ICONS.land}</span><span class="dz-label">LAND</span></button>
          <button class="drop-zone water" data-zone="water"><span class="dz-icon">${ICONS.water}</span><span class="dz-label">WATER</span></button>
          <button class="drop-zone air" data-zone="air"><span class="dz-icon">${ICONS.air}</span><span class="dz-label">AIR</span></button>
        </div>
        ${renderQuestionFooter({ showHint: false })}
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: 'First tap a vehicle, then tap Land, Water, or Air!' });

  bindSoundClick('.match-vehicle', (el) => {
    const id = el.dataset.vid;
    if (matchCompletedIds.has(id)) return;
    matchSelectedVehicle = id;
    sound.playPickup();
    renderMatchTask(vehicleIds);
  });

  bindSoundClick('.drop-zone', (el) => {
    if (!matchSelectedVehicle) {
      if (!canAcceptOptionTap()) return;
      sound.speak('Tap a vehicle picture first!');
      return;
    }
    if (!canAcceptOptionTap()) return;
    const v = VEHICLE_MAP[matchSelectedVehicle];
    if (el.dataset.zone === v.category) {
      matchCompletedIds.add(v.id);
      unlockVehicle(v.id);
      matchSelectedVehicle = null;
      sound.playCorrect();
      const r = el.getBoundingClientRect();
      particles.burst(r.left + r.width / 2, r.top + r.height / 2, 26);
      renderMatchTask(vehicleIds);
    } else {
      sessionMistakes++;
      el.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => el.classList.remove('wrong-shake'), 420);
      setTimeout(() => el.classList.remove('wrong-answer'), 1200);
      sound.playWrong();
      sound.speak(v.hint, { delayMs: 220 });
    }
  });
}

// ==================== ACTIVITY D: COMPLETE THE JOURNEY ====================
function renderJourneyTask(journeyId) {
  const j = JOURNEYS.find((x) => x.id === journeyId);
  const options = shuffleOptionsBalanced(j.options.map((id) => VEHICLE_MAP[id]), (x) => x.id, j.answer, `journey:${j.id}`);
  const ansVehicle = VEHICLE_MAP[j.answer];

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `COMPLETE THE JOURNEY`,
      backAction: showLevelSelect,
      showProgress: `${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: j.prompt,
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="journey-route-wrap">
          <div class="journey-route">
            <div class="route-stop"><span class="r-icon">${PLACE_ICONS[j.fromLabel] || ICONS.home}</span><span>${j.fromLabel}</span></div>
            <div class="route-arrow">${ICONS.next}</div>
            <div class="route-stop"><span class="r-icon">${PLACE_ICONS[j.toLabel] || ICONS.learn}</span><span>${j.toLabel}</span></div>
          </div>
          <button type="button" class="icon-btn question-speaker-btn" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
        </div>
        <div class="play-stage">
          <div class="toby-dock">
            ${tobyImg('thinking', 'thinking')}
          </div>
          <div class="clue-card" style="border-color:var(--emerald);">${j.prompt}</div>
        </div>
        <div class="options-row">
          ${options
            .map(
              (opt) => `
            <button class="choice-card" data-id="${opt.id}">
              <img src="${opt.image}" alt="${opt.name}" />
              <span>${opt.name}</span>
            </button>`
            )
            .join('')}
        </div>
        ${renderQuestionFooter({ showHint: true })}
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: j.prompt });
  wireHintButton(ansVehicle.hint);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak(j.prompt);
  });
  activeSoundKey = ansVehicle.sound;

  bindSoundClick('.choice-card', (el) => {
    if (!canAcceptOptionTap(el.dataset.id)) return;
    const v = VEHICLE_MAP[j.answer];
    if (el.dataset.id === j.answer) {
      lockCurrentTaskOptions();
      recordCorrectStreak();
      el.classList.add('correct-flash');
      launchFloatingStar(el);
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      particles.burst(window.innerWidth / 2, window.innerHeight * 0.48, currentStreak >= 3 ? 64 : 44, ['#FFC93C', '#16A364', '#2B74E8', '#FF5A45']);
      showFeedback({
        success: true,
        title: currentStreak >= 3 ? `${currentStreak} in a Row!` : 'Great Choice!',
        message: j.successText,
        vehicle: v,
        pose: 'victory',
        anim: 'joy_jump',
        onNext: () => {
          sessionIndex++;
          renderCurrentTask();
        },
      });
    } else {
      clickedWrongIds.add(el.dataset.id);
      recordMistakeStreak();
      el.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => el.classList.remove('wrong-shake'), 420);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'You Can Do It!',
        message: v.hint,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  });
}

// ==================== ACTIVITY E: TRANSPORT QUIZ ====================
function renderQuizTask(quizId) {
  const q = QUIZZES.find((x) => x.id === quizId);
  const options = shuffleOptionsBalanced(q.options.map((id) => VEHICLE_MAP[id]), (x) => x.id, q.answer, `quiz:${q.id}`);
  const ansVehicle = VEHICLE_MAP[q.answer];

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `TRANSPORT QUIZ`,
      backAction: showLevelSelect,
      showProgress: `${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: q.question,
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="question-bar-inline">
          <div class="question-text">Quiz Time! Pick the best answer</div>
          <button type="button" class="icon-btn question-speaker-btn" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
        </div>
        <div class="play-stage">
          <div class="toby-dock">
            ${tobyImg('thinking', 'thinking')}
          </div>
          <div class="clue-card" style="border-color:var(--violet);">${q.question}</div>
        </div>
        <div class="options-row">
          ${options
            .map(
              (opt) => `
            <button class="choice-card" data-id="${opt.id}">
              <img src="${opt.image}" alt="${opt.name}" />
              <span>${opt.name}</span>
            </button>`
            )
            .join('')}
        </div>
        ${renderQuestionFooter({ showHint: true })}
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: q.question });
  wireHintButton(ansVehicle.hint);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak(q.question);
  });
  activeSoundKey = ansVehicle.sound;

  bindSoundClick('.choice-card', (el) => {
    if (!canAcceptOptionTap(el.dataset.id)) return;
    const v = VEHICLE_MAP[q.answer];
    if (el.dataset.id === q.answer) {
      lockCurrentTaskOptions();
      recordCorrectStreak();
      el.classList.add('correct-flash');
      launchFloatingStar(el);
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      particles.burst(window.innerWidth / 2, window.innerHeight * 0.48, currentStreak >= 3 ? 64 : 42, ['#FFC93C', '#16A364', '#2B74E8', '#6B4CE6']);
      showFeedback({
        success: true,
        title: currentStreak >= 3 ? `${currentStreak} in a Row!` : 'Super Smart!',
        message: q.fact,
        vehicle: v,
        pose: 'victory',
        anim: 'joy_jump',
        onNext: () => {
          sessionIndex++;
          renderCurrentTask();
        },
      });
    } else {
      clickedWrongIds.add(el.dataset.id);
      recordMistakeStreak();
      el.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => el.classList.remove('wrong-shake'), 420);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'You Can Do It!',
        message: v.hint,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  });
}

// ==================== STREAMLINED FEEDBACK MECHANISM ====================
// Wrong answers show an instant inline hint right in Toby's speech bubble (zero annoying full-screen popup!).
// Correct answers show a compact celebration card on a vehicle board and auto-advance smoothly!
let feedbackAutoTimer = null;

function showFeedback({ success, title, message, vehicle = null, pose = 'happy', anim = 'happy', onNext = null }) {
  if (feedbackAutoTimer) {
    clearTimeout(feedbackAutoTimer);
    feedbackAutoTimer = null;
  }

  if (!success) {
    sound.speak(message, { delayMs: 240 });
    showHintToast(message);
    const liveActor = screenRoot.querySelector('.toby-dock .toby-actor, .toby-strip .toby-actor');
    if (liveActor) triggerTobyAction(liveActor, 'encourage');
    return;
  }

  feedbackOverlay.classList.remove('hidden');
  feedbackOverlay.innerHTML = `
    <div class="feedback-card ${success ? 'success ref-panel-gold' : 'hint ref-panel-blue'}">
      <button type="button" class="icon-btn fb-close-btn" id="btn-fb-close" aria-label="Close">${ICONS.close}</button>
      <div class="feedback-title">${success ? ICONS.star : ICONS.bulb} ${title}</div>
      <div class="feedback-body">
        ${vehicle ? `<div class="fb-vehicle-board ref-vehicle-well"><img class="fb-vehicle anim-${vehicle.anim}" src="${vehicle.image}" alt="${vehicle.name}" /></div>` : ''}
        ${tobyImg(pose, anim, 'fb-toby')}
      </div>
      <div class="feedback-msg">${message}</div>
      <button class="big-btn ${success ? 'btn-play' : 'btn-sun'}" id="btn-fb-continue">
        ${success ? `NEXT ${ICONS.next}` : 'TRY AGAIN'}
      </button>
    </div>
  `;
  mountTobyAnimations(feedbackOverlay);

  const proceed = () => {
    if (feedbackAutoTimer) {
      clearTimeout(feedbackAutoTimer);
      feedbackAutoTimer = null;
    }
    sound.stopVoice();
    feedbackOverlay.classList.add('hidden');
    if (onNext) onNext();
  };

  document.getElementById('btn-fb-continue').addEventListener('click', () => {
    sound.playClick();
    proceed();
  });
  document.getElementById('btn-fb-close')?.addEventListener('click', () => {
    sound.playClick();
    proceed();
  });

  // Sync voice AFTER celebration chime finishes, and auto-advance ONLY AFTER Toby finishes speaking + 750ms pause!
  const fbTobyFrame = feedbackOverlay.querySelector('.toby-frame');
  const originalPose = fbTobyFrame ? fbTobyFrame.src : null;
  const speakLine = message;
  if (success && onNext) {
    // Hold the correct panel cleanly until Toby finishes speaking + 850ms pause (safety cap 15s)
    // Keep Toby's joyful cheering arms-up pose while his real-time lip-sync mouth talks!
    feedbackAutoTimer = setTimeout(proceed, 15000);
    sound.speak(speakLine, {
      delayMs: 280,
      onEnd: () => {
        if (feedbackAutoTimer) clearTimeout(feedbackAutoTimer);
        feedbackAutoTimer = setTimeout(proceed, 850);
      },
    });
  } else {
    sound.speak(speakLine, { delayMs: 240 });
  }
}

// ==================== 9 & 10. LEVEL COMPLETE & FINAL CHAMPION ====================
function finishLevel() {
  const earnedStars = sessionMistakes === 0 ? 3 : sessionMistakes <= 2 ? 2 : 1;
  const prevBest = state.levelStars[currentLevel.id] || 0;
  if (earnedStars > prevBest) {
    state.totalStars += earnedStars - prevBest;
    state.levelStars[currentLevel.id] = earnedStars;
  }
  if (currentLevel.id < LEVELS.length && state.unlockedLevel < currentLevel.id + 1) {
    state.unlockedLevel = currentLevel.id + 1;
  }
  checkBadges();
  saveState(state);

  const isChampion = currentLevel.id === 10;
  sound.playVictory();
  sound.playStar();
  particles.celebrationRain();
  sound.speak(
    isChampion
      ? 'Hooray! You are the Transport World Champion!'
      : `Level complete! You earned ${earnedStars} stars!`,
    { delayMs: 620 }
  );

  setBackground(currentLevel.bg);
  screenRoot.classList.remove('align-top');
  screenRoot.innerHTML = `
    <div class="complete-card ref-panel-gold">
      <div class="complete-title">${isChampion ? 'WORLD CHAMPION!' : 'Level Complete!'}</div>
      <div class="complete-stars">${starsMarkup(earnedStars, 3)}</div>
      ${tobyImg('victory', 'victory', 'complete-toby')}
      <div class="feedback-msg">
        ${
          isChampion
            ? 'Amazing job! You explored Land, Water and Air and mastered Transport World!'
            : `You finished Level ${currentLevel.id}: ${currentLevel.title}!`
        }
      </div>
      <div class="complete-actions">
        <button class="big-btn btn-blue" id="btn-cmp-home">${ICONS.home} HOME</button>
        <button class="big-btn btn-sun" id="btn-cmp-replay">${ICONS.replay} REPLAY</button>
        ${
          !isChampion
            ? `<button class="big-btn btn-play" id="btn-cmp-next">NEXT ${ICONS.next}</button>`
            : `<button class="big-btn btn-lavender" id="btn-cmp-rewards">${ICONS.trophy} REWARDS</button>`
        }
      </div>
    </div>
  `;

  mountTobyAnimations(screenRoot);
  document.getElementById('btn-cmp-home').addEventListener('click', () => { sound.playClick(); showHome(); });
  document.getElementById('btn-cmp-replay').addEventListener('click', () => { sound.playClick(); startLevel(currentLevel.id); });
  const nextBtn = document.getElementById('btn-cmp-next');
  if (nextBtn) nextBtn.addEventListener('click', () => { sound.playClick(); startLevel(currentLevel.id + 1); });
  const rewBtn = document.getElementById('btn-cmp-rewards');
  if (rewBtn) rewBtn.addEventListener('click', () => { sound.playClick(); showRewards(); });
}

// ==================== REWARDS / VEHICLE COLLECTION BOOK ====================
function showRewards() {
  setBackground('Assets/Environments/splash_bg.jpg?v=57');
  const groups = ['land', 'water', 'air'];
  const medalIconForBadge = (idx, earned) => {
    if (!earned) return ICONS.lock;
    if (idx === 6 || idx === 5) return ICONS.trophyGold;
    if (idx === 0 || idx === 1) return ICONS.medalGold;
    if (idx === 2 || idx === 3) return ICONS.medalSilver;
    return ICONS.medalBronze;
  };
  screenRoot.innerHTML = `
    ${renderTopBar({
      title: 'REWARDS',
      backAction: showHome,
      showProgress: `${state.collected.length} / ${VEHICLES.length} Collected`,
      speakText: `You have collected ${state.collected.length} vehicles and ${state.totalStars} stars! You are doing amazing!`,
    })}
    <div class="rewards-board-shell enter-stage">
      <div class="ref-tab-pill level-tab-pill">MY VEHICLE COLLECTION</div>
      <div class="rewards-board-frame ref-panel-blue">
        <div class="rewards-hero-strip">
          <div class="rewards-hero-item">${ICONS.trophyGold}<span><strong>${state.totalStars}</strong> Total Stars</span></div>
          <div class="rewards-hero-item">${ICONS.medalGold}<span><strong>${state.badges.length} / ${BADGES.length}</strong> Medals</span></div>
          <div class="rewards-hero-item">${ICONS.flag}<span><strong>${Object.keys(state.levelStars).length} / 10</strong> Levels</span></div>
        </div>
        <div class="rewards-grid">
          ${groups
            .map((catId) => {
              const cat = CATEGORIES[catId];
              const list = VEHICLES.filter((v) => v.category === catId);
              const got = list.filter((v) => state.collected.includes(v.id)).length;
              return `
                <div class="collection-col ${catId}">
                  <div class="collection-col-head">${cat.title.toUpperCase()} (${got}/${list.length})</div>
                  <div class="collection-items">
                    ${list
                      .map((v) => {
                        const unlocked = state.collected.includes(v.id);
                        return `
                          <button type="button" class="coll-tile ${unlocked ? 'unlocked' : 'locked'}" data-vid="${v.id}" data-unlocked="${unlocked}" ${unlocked ? '' : 'disabled'}>
                            <img src="${v.image}" alt="${v.name}" />
                            <span>${unlocked ? v.name : '???'}</span>
                          </button>`;
                      })
                      .join('')}
                  </div>
                </div>`;
            })
            .join('')}
        </div>
        <div class="badges-row">
          ${BADGES.map((b, idx) => {
            const earned = state.badges.includes(b.id);
            return `
              <div class="badge-chip ${earned ? 'earned' : ''}" title="${b.desc}">
                <span class="b-icon">${medalIconForBadge(idx, earned)}</span>
                <div>
                  <div class="badge-title-txt">${b.title}</div>
                  <div class="badge-desc-txt">${b.desc}</div>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>
    </div>
  `;

  wireTopBar({
    backAction: showHome,
    speakText: `You have collected ${state.collected.length} vehicles and ${state.totalStars} stars!`,
  });

  // When a child taps a vehicle card in the collection book, play its REAL vehicle sound cleanly first, then Toby reads the fact!
  bindSoundClick('.coll-tile', (el) => {
    if (el.dataset.unlocked !== 'true') return;
    const v = VEHICLE_MAP[el.dataset.vid];
    sound.stopVoice();
    sound.playVehicleSound(v.sound);
    sound.speak(`${v.name}. ${v.fact}`, { delayMs: 950 });
  });
}

// ==================== SETTINGS MODAL (IN-PLACE TOGGLES — ZERO PANEL BLINK!) ====================
function syncSettingsToggleButtons() {
  const m = document.getElementById('tog-music');
  const s = document.getElementById('tog-sfx');
  const v = document.getElementById('tog-voice');
  if (m) {
    m.classList.toggle('on', state.settings.music);
    m.classList.toggle('off', !state.settings.music);
    m.textContent = state.settings.music ? 'ON' : 'OFF';
  }
  if (s) {
    s.classList.toggle('on', state.settings.sfx);
    s.classList.toggle('off', !state.settings.sfx);
    s.textContent = state.settings.sfx ? 'ON' : 'OFF';
  }
  if (v) {
    v.classList.toggle('on', state.settings.voice);
    v.classList.toggle('off', !state.settings.voice);
    v.textContent = state.settings.voice ? 'ON' : 'OFF';
  }
  const homeSoundBtn = document.getElementById('btn-home-sound');
  if (homeSoundBtn) {
    homeSoundBtn.classList.toggle('is-muted', !state.settings.music && !state.settings.sfx);
  }
}

function openSettings() {
  if (!settingsModal.querySelector('.modal-card')) {
    settingsModal.innerHTML = `
      <div class="modal-card ref-panel-blue">
        <button type="button" class="icon-btn fb-close-btn" id="btn-settings-x" aria-label="Close">${ICONS.close}</button>
        <div class="ref-tab-pill" style="margin-bottom:6px;">SETTINGS</div>
        <div class="setting-row">
          <span class="setting-label">${ICONS.music} Background Music</span>
          <button type="button" class="toggle-btn" id="tog-music">ON</button>
        </div>
        <div class="setting-row">
          <span class="setting-label">${ICONS.sfx} Sound Effects</span>
          <button type="button" class="toggle-btn" id="tog-sfx">ON</button>
        </div>
        <div class="setting-row">
          <span class="setting-label">${ICONS.voice} Toby's Voice</span>
          <button type="button" class="toggle-btn" id="tog-voice">ON</button>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
          <button type="button" class="big-btn btn-coral" style="font-size:18px;padding:10px 24px;" id="btn-reset-save">Reset Progress</button>
          <button type="button" class="big-btn btn-play" style="font-size:18px;padding:10px 28px;" id="btn-close-settings">DONE</button>
        </div>
      </div>
    `;

    document.getElementById('tog-music').addEventListener('click', () => {
      state.settings.music = !state.settings.music;
      saveState(state);
      sound.configure(state.settings);
      sound.playClick();
      syncSettingsToggleButtons();
    });
    document.getElementById('tog-sfx').addEventListener('click', () => {
      state.settings.sfx = !state.settings.sfx;
      saveState(state);
      sound.configure(state.settings);
      sound.playClick();
      syncSettingsToggleButtons();
    });
    document.getElementById('tog-voice').addEventListener('click', () => {
      state.settings.voice = !state.settings.voice;
      saveState(state);
      sound.configure(state.settings);
      sound.playClick();
      syncSettingsToggleButtons();
    });
    document.getElementById('btn-reset-save').addEventListener('click', () => {
      sound.stopVoice();
      state = resetState();
      sound.configure(state.settings);
      sound.playWrong();
      settingsModal.classList.add('hidden');
      showHome();
    });
    document.getElementById('btn-close-settings').addEventListener('click', () => {
      sound.playClick();
      settingsModal.classList.add('hidden');
    });
    document.getElementById('btn-settings-x')?.addEventListener('click', () => {
      sound.playClick();
      settingsModal.classList.add('hidden');
    });
  }

  syncSettingsToggleButtons();
  settingsModal.classList.remove('hidden');
}

// Keyboard shortcuts for desktop/laptop play (1/2/3 select, H hint, S sound, Enter/Space next)
document.addEventListener('keydown', (e) => {
  if (!settingsModal.classList.contains('hidden')) return;
  if (!feedbackOverlay.classList.contains('hidden')) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      document.getElementById('btn-fb-continue')?.click();
    }
    return;
  }
  if (['1', '2', '3'].includes(e.key)) {
    const idx = Number(e.key) - 1;
    const btns = screenRoot.querySelectorAll('.choice-card, .drop-zone');
    if (btns[idx]) btns[idx].click();
  } else if (e.key.toLowerCase() === 'h' && activeHintText) {
    triggerHint(activeHintText);
  } else if (e.key.toLowerCase() === 's' && activeSoundKey) {
    sound.init();
    sound.playVehicleSound(activeSoundKey);
  }
});

function tryLockLandscape() {
  try {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
      screen.orientation.lock('landscape').catch(() => {});
    }
  } catch (_) {
    // Orientation lock is only allowed in fullscreen/PWA on supported Android browsers
  }
}

function onFirstUserGesture() {
  tryLockLandscape();
  sound.init();
  sound.startMusic();
  sound.speak("Welcome to Transport World! I'm Toby! Let's play!", { delayMs: 180 });
}

document.addEventListener('click', onFirstUserGesture, { once: true });

// Start the game directly on the Home Screen!
showHome();
