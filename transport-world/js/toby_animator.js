// Transport World - Toby Alive Animator (v42)
// Simultaneous REAL eye blinking (3-stage Pixar blink) + REAL-TIME audio lip-sync!
// Renders tiny preloaded overlay <img> layers once and toggles ONLY CSS opacity:
// -> 0.0ms instant frame swaps, ZERO flicker, ZERO net::ERR_ABORTED!

import { TOBY_SPRITES } from './data.js';
import { sound } from './audio.js';

const OV_BASE = 'Assets/Characters/Toby/Overlays';

// Exact percentage coordinates inside each 1024x1024 (1:1) Toby pose
const OVERLAY_META = {
  happy: {
    eyes:  { left: 39.84375, top: 21.875,   width: 18.1640625, height: 8.7890625 },
    mouth: { left: 43.5546875, top: 30.078125, width: 11.71875,   height: 6.640625 },
    mouthFiles: {
      closed: `${OV_BASE}/happy_mouth_closed.png`,
      mid:    `${OV_BASE}/happy_mouth_mid.png`,
      o:      `${OV_BASE}/happy_mouth_o.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/happy_eyes_half.png`,
      blink: `${OV_BASE}/happy_eyes_blink.png`,
    },
  },
  pointing_right: {
    eyes:  { left: 36.9140625, top: 21.875,   width: 18.1640625, height: 8.7890625 },
    mouth: { left: 40.625,     top: 30.078125, width: 11.71875,   height: 6.640625 },
    mouthFiles: {
      closed: `${OV_BASE}/pointing_right_mouth_closed.png`,
      mid:    `${OV_BASE}/pointing_right_mouth_mid.png`,
      o:      `${OV_BASE}/pointing_right_mouth_o.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/pointing_right_eyes_half.png`,
      blink: `${OV_BASE}/pointing_right_eyes_blink.png`,
    },
  },
  pointing_left: {
    eyes:  { left: 44.921875, top: 21.875,   width: 18.1640625, height: 8.7890625 },
    mouth: { left: 47.65625,  top: 30.078125, width: 11.71875,   height: 6.640625 },
    mouthFiles: {
      closed: `${OV_BASE}/pointing_left_mouth_closed.png`,
      mid:    `${OV_BASE}/pointing_left_mouth_mid.png`,
      o:      `${OV_BASE}/pointing_left_mouth_o.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/pointing_left_eyes_half.png`,
      blink: `${OV_BASE}/pointing_left_eyes_blink.png`,
    },
  },
  thinking: {
    eyes:  { left: 41.6015625, top: 21.6796875, width: 18.1640625, height: 8.7890625 },
    mouth: { left: 45.703125,  top: 30.6640625, width: 9.375,      height: 4.4921875 },
    mouthFiles: {
      mid:  `${OV_BASE}/thinking_mouth_mid.png`,
      o:    `${OV_BASE}/thinking_mouth_o.png`,
      open: `${OV_BASE}/thinking_mouth_open.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/thinking_eyes_half.png`,
      blink: `${OV_BASE}/thinking_eyes_blink.png`,
    },
  },
  victory: {
    eyes:  { left: 42.1875,   top: 19.3359375, width: 19.7265625, height: 9.375 },
    mouth: { left: 46.2890625, top: 28.125,    width: 13.0859375, height: 7.421875 },
    mouthFiles: {
      closed: `${OV_BASE}/victory_mouth_closed.png`,
      mid:    `${OV_BASE}/victory_mouth_mid.png`,
      o:      `${OV_BASE}/victory_mouth_o.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/victory_eyes_half.png`,
      blink: `${OV_BASE}/victory_eyes_blink.png`,
    },
  },
};

function poseKeyFromSrc(src = '') {
  const s = String(src).toLowerCase();
  if (s.includes('thinking')) return 'thinking';
  if (s.includes('victory') || s.includes('surprised')) return 'victory';
  if (s.includes('pointing_left')) return 'pointing_left';
  if (s.includes('pointing_right') || s.includes('talking')) return 'pointing_right';
  return 'happy';
}

const POSE_SEQUENCES = {
  idle:         { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-idle' },
  walking:      { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-idle' },
  talking:      { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-idle' },
  explaining:   { frames: [TOBY_SPRITES.pointingRight], interval: 0, cls: 'toby-motion-idle' },
  pointing:     { frames: [TOBY_SPRITES.pointingRight], interval: 0, cls: 'toby-motion-idle' },
  thinking:     { frames: [TOBY_SPRITES.thinking], interval: 0, cls: 'toby-motion-think' },
  hint:         { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-encourage' },
  encourage:    { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-encourage' },
  happy:        { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-idle' },
  joy_jump:     { frames: [TOBY_SPRITES.victory],  interval: 0, cls: 'toby-motion-joy-jump' },
  victory:      { frames: [TOBY_SPRITES.victory],  interval: 0, cls: 'toby-motion-victory-jump' },
  surprised:    { frames: [TOBY_SPRITES.victory],  interval: 0, cls: 'toby-motion-joy-jump' },
};

// Keep strong JS references to all base poses & overlays so browser never garbage-collects decoded bitmaps
const _preloadCache = [];
Object.values(TOBY_SPRITES).forEach((src) => {
  const i = new Image();
  i.src = src;
  _preloadCache.push(i);
});
Object.values(OVERLAY_META).forEach((m) => {
  for (const url of [m.eyeFiles.half, m.eyeFiles.blink, ...Object.values(m.mouthFiles)]) {
    if (!url) continue;
    const i = new Image();
    i.src = url;
    _preloadCache.push(i);
  }
});

let animTimers = [];
let blinkTimeouts = [];
let lipRafId = null;
let lastVisemeChange = 0;
let lastViseme = 'rest';
let visemeStep = 0;

export function clearTobyAnimations() {
  animTimers.forEach((id) => clearInterval(id));
  blinkTimeouts.forEach((id) => clearTimeout(id));
  animTimers = [];
  blinkTimeouts = [];
  if (lipRafId) {
    cancelAnimationFrame(lipRafId);
    lipRafId = null;
  }
}

function trackTimeout(fn, ms) {
  const id = setTimeout(() => {
    blinkTimeouts = blinkTimeouts.filter((t) => t !== id);
    fn();
  }, ms);
  blinkTimeouts.push(id);
  return id;
}

function overlayMarkup(pk) {
  const meta = OVERLAY_META[pk] || OVERLAY_META.happy;
  const eStyle = `left:${meta.eyes.left}%;top:${meta.eyes.top}%;width:${meta.eyes.width}%;height:${meta.eyes.height}%;opacity:0;`;
  const mStyle = `left:${meta.mouth.left}%;top:${meta.mouth.top}%;width:${meta.mouth.width}%;height:${meta.mouth.height}%;opacity:0;`;
  const eyes = [
    `<img class="toby-overlay toby-ov-eye" data-eye="half" src="${meta.eyeFiles.half}" alt="" aria-hidden="true" draggable="false" style="${eStyle}" />`,
    `<img class="toby-overlay toby-ov-eye" data-eye="blink" src="${meta.eyeFiles.blink}" alt="" aria-hidden="true" draggable="false" style="${eStyle}" />`,
  ].join('');
  const mouths = Object.entries(meta.mouthFiles)
    .map(([shape, url]) => `<img class="toby-overlay toby-ov-mouth" data-mouth="${shape}" src="${url}" alt="" aria-hidden="true" draggable="false" style="${mStyle}" />`)
    .join('');
  return `<div class="toby-ov-layer">${eyes}${mouths}</div>`;
}

function rebuildOverlays(actor, pk) {
  if (!actor || actor.dataset.poseKey === pk && actor.querySelector('.toby-ov-layer')) return;
  actor.dataset.poseKey = pk;
  const rig = actor.querySelector('.toby-rig');
  if (!rig) return;
  rig.querySelector('.toby-ov-layer')?.remove();
  rig.insertAdjacentHTML('beforeend', overlayMarkup(pk));
}

function showEyeShape(actor, shape) {
  actor.querySelectorAll('.toby-ov-eye').forEach((el) => {
    el.style.opacity = el.dataset.eye === shape ? '1' : '0';
  });
}

function showMouthShape(actor, shape) {
  actor.querySelectorAll('.toby-ov-mouth').forEach((el) => {
    el.style.opacity = (shape !== 'rest' && el.dataset.mouth === shape) ? '1' : '0';
  });
}

/**
 * External helper whenever app.js changes Toby's pose (hint, hover, tap, drag).
 */
export function setTobyPoseSrc(imgOrActor, newSrc) {
  if (!imgOrActor || !newSrc) return;
  const actor = imgOrActor.classList?.contains('toby-actor')
    ? imgOrActor
    : imgOrActor.closest?.('.toby-actor');
  const img = actor ? actor.querySelector('.toby-frame') : imgOrActor;
  if (!img) return;
  const pk = poseKeyFromSrc(newSrc);
  if (img.getAttribute('src') !== newSrc) {
    img.setAttribute('src', newSrc);
  }
  if (actor) {
    rebuildOverlays(actor, pk);
    showEyeShape(actor, 'open');
    showMouthShape(actor, lastViseme);
  }
}

/**
 * Triggers a clean ONE-SHOT expressive action on Toby without any shaking:
 *   'joy_jump'  -> cheering arms-up Joy Jump with synced shrinking shadow!
 *   'encourage' -> warm smiling thumbs-up approving nod on wrong answers!
 *   'thinking'  -> calm thoughtful hand-on-chin pause!
 *   'idle'      -> calm standing smile with eye blinking!
 */
export function triggerTobyAction(actorOrImg, action = 'encourage') {
  if (!actorOrImg) return;
  const actor = actorOrImg.classList?.contains('toby-actor')
    ? actorOrImg
    : actorOrImg.closest?.('.toby-actor');
  if (!actor) return;
  const rig = actor.querySelector('.toby-rig');
  const shadow = actor.querySelector('.toby-shadow');
  if (!rig) return;

  const seq = POSE_SEQUENCES[action] || POSE_SEQUENCES.idle;
  setTobyPoseSrc(actor, seq.frames[0]);

  // Clear previous motion classes and force reflow so one-shot actions replay cleanly
  const motionClasses = [
    'toby-motion-idle', 'toby-motion-think', 'toby-motion-joy-jump',
    'toby-motion-victory-jump', 'toby-motion-encourage',
  ];
  rig.classList.remove(...motionClasses);
  if (shadow) shadow.classList.remove('toby-shadow-jump', 'toby-shadow-victory');
  void rig.offsetWidth;
  rig.classList.add(seq.cls);
  if (shadow) {
    if (action === 'joy_jump' || action === 'surprised') shadow.classList.add('toby-shadow-jump');
    if (action === 'victory') shadow.classList.add('toby-shadow-victory');
  }

  // Smoothly return one-shot actions back to calm idle breathing once finished
  if (action === 'joy_jump' || action === 'encourage' || action === 'surprised') {
    trackTimeout(() => {
      if (!document.body.contains(rig)) return;
      rig.classList.remove('toby-motion-joy-jump', 'toby-motion-encourage');
      if (shadow) shadow.classList.remove('toby-shadow-jump');
      rig.classList.add('toby-motion-idle');
    }, action === 'encourage' ? 1050 : 1200);
  }
}

function performBlink(actor, isDoubleSecond = false, onDone = null) {
  if (!document.body.contains(actor)) return;
  showEyeShape(actor, 'half');
  trackTimeout(() => {
    if (!document.body.contains(actor)) return;
    showEyeShape(actor, 'blink');
    trackTimeout(() => {
      if (!document.body.contains(actor)) return;
      showEyeShape(actor, 'half');
      trackTimeout(() => {
        if (!document.body.contains(actor)) return;
        showEyeShape(actor, 'open');
        if (!isDoubleSecond && Math.random() < 0.24) {
          trackTimeout(() => performBlink(actor, true, onDone), 130);
        } else if (onDone) {
          onDone();
        }
      }, 50);
    }, isDoubleSecond ? 95 : 120);
  }, 50);
}

function startLipSyncLoop() {
  if (lipRafId) cancelAnimationFrame(lipRafId);

  const tick = (now) => {
    const actors = document.querySelectorAll('.toby-actor[data-pose-key]');
    if (!actors.length) {
      lipRafId = null;
      return;
    }

    const speaking = sound.isSpeaking ? sound.isSpeaking() : document.body.classList.contains('toby-speaking');
    if (now - lastVisemeChange >= 68) {
      lastVisemeChange = now;
      if (speaking) {
        const lvl = sound.getVoiceLevel ? sound.getVoiceLevel() : 0.45;
        visemeStep += 1;
        if (lvl < 0.085) {
          lastViseme = 'closed';
        } else if (lvl < 0.28) {
          lastViseme = visemeStep % 4 === 0 ? 'o' : 'mid';
        } else if (lvl < 0.52) {
          lastViseme = visemeStep % 5 === 0 ? 'o' : (visemeStep % 2 === 0 ? 'open' : 'mid');
        } else {
          lastViseme = visemeStep % 6 === 0 ? 'o' : 'open';
        }
      } else {
        lastViseme = 'rest';
      }
      actors.forEach((a) => {
        if (document.body.contains(a)) showMouthShape(a, lastViseme);
      });
    }

    lipRafId = requestAnimationFrame(tick);
  };
  lipRafId = requestAnimationFrame(tick);
}

/**
 * Renders Toby with a strictly 1:1 .toby-rig so eyes & mouth stay 0.0px locked!
 */
export function renderToby(state = 'idle', sizeClass = 'toby-md', extraId = '') {
  const seq = POSE_SEQUENCES[state] || POSE_SEQUENCES.idle;
  const firstFrame = seq.frames[0];
  const pk = poseKeyFromSrc(firstFrame);
  const shCls = state === 'joy_jump' || state === 'surprised'
    ? 'toby-shadow-jump'
    : state === 'victory'
      ? 'toby-shadow-victory'
      : '';
  return `
    <div class="toby-actor ${sizeClass}" ${extraId ? `id="${extraId}"` : ''} data-toby-state="${state}" data-pose-key="${pk}">
      <div class="toby-platform" aria-hidden="true"></div>
      <div class="toby-shadow ${shCls}" aria-hidden="true"></div>
      <div class="toby-rig ${seq.cls}">
        <img class="toby-frame" src="${firstFrame}" alt="Toby" draggable="false" />
        ${overlayMarkup(pk)}
      </div>
    </div>
  `;
}

/**
 * Mounts pose cycling, simultaneous zero-abort eye blinking, AND real-time lip-sync!
 */
export function mountTobyAnimations(root = document) {
  clearTobyAnimations();
  root.querySelectorAll('.toby-actor[data-toby-state]').forEach((actor) => {
    const state = actor.dataset.tobyState;
    const seq = POSE_SEQUENCES[state] || POSE_SEQUENCES.idle;
    const img = actor.querySelector('.toby-frame');
    if (!img) return;
    rebuildOverlays(actor, poseKeyFromSrc(img.getAttribute('src') || ''));

    // 1. Subtle pose cycling (when sequence has > 1 frame)
    if (seq.frames.length > 1) {
      let idx = 0;
      const timer = setInterval(() => {
        if (!document.body.contains(actor)) {
          clearInterval(timer);
          return;
        }
        idx = (idx + 1) % seq.frames.length;
        setTobyPoseSrc(actor, seq.frames[idx]);
      }, seq.interval);
      animTimers.push(timer);
    }

    // 2. Simultaneous independent eye blinking
    const scheduleBlink = (delayMs) => {
      trackTimeout(() => {
        if (!document.body.contains(actor)) return;
        performBlink(actor, false, () => scheduleBlink(2100 + Math.random() * 2100));
      }, delayMs);
    };
    scheduleBlink(850 + Math.random() * 650);
  });

  // 3. Real-time audio lip-sync loop
  startLipSyncLoop();
}
