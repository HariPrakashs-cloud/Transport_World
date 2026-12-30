// Transport World - Web Audio SFX, Music & Natural Human Male Voice Engine (v34)
import { VOICE_MAP } from './voice_map.js';

function normVoiceKey(text) {
  return String(text || '').replace(/\s+/g, ' ').trim().toLowerCase();
}

const MALE_VOICE_HINTS = [
  'andrew', 'brian', 'guy', 'ryan', 'prabhat', 'mark', 'david',
  'daniel', 'james', 'alex', 'fred', 'george', 'matthew', 'tom',
  'google uk english male', 'en-us-x-iom', 'en-us-x-tpd', 'en-gb-x-gbd',
  'male',
];

const FEMALE_VOICE_HINTS = [
  'zira', 'hazel', 'aria', 'jenny', 'samantha', 'victoria', 'karen',
  'moira', 'tessa', 'fiona', 'google uk english female', 'google us english',
  'female', 'susan', 'linda', 'heera', 'neerja',
];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.voiceEnabled = true;
    this.bgmTimer = null;
    this.bgmStep = 0;

    // Voice playback sync & real-time lip-sync analyser state
    this.currentAudio = null;
    this.currentSfx = null;
    this.voiceTimer = null;
    this.voiceToken = 0;
    this.preferredMaleVoice = null;
    this.onSpeakingChange = null;
    this._speaking = false;
    this._speakStartMs = 0;
    this.analyser = null;
    this._freqData = null;
    this._connectedMedia = new WeakSet();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const pick = () => { this.preferredMaleVoice = this._findBestMaleVoice(); };
      pick();
      window.speechSynthesis.addEventListener?.('voiceschanged', pick);
    }
  }

  _findBestMaleVoice() {
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      const english = voices.filter((v) => /^en/i.test(v.lang));
      if (!english.length) return null;
      let best = null;
      let bestScore = -999;
      for (const v of english) {
        const nm = `${v.name} ${v.voiceURI}`.toLowerCase();
        let score = 0;
        if (/^en-us/i.test(v.lang)) score += 3;
        if (/^en-gb|^en-in/i.test(v.lang)) score += 2;
        if (nm.includes('natural') || nm.includes('neural') || nm.includes('online')) score += 10;
        for (const h of MALE_VOICE_HINTS) {
          if (nm.includes(h)) score += 25;
        }
        for (const h of FEMALE_VOICE_HINTS) {
          if (nm.includes(h)) score -= 40;
        }
        if (score > bestScore) {
          bestScore = score;
          best = v;
        }
      }
      return best;
    } catch {
      return null;
    }
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  configure(settings) {
    this.musicEnabled = settings.music;
    this.sfxEnabled = settings.sfx;
    this.voiceEnabled = settings.voice;
    if (this.musicEnabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
    if (!this.voiceEnabled) {
      this.stopVoice();
    }
  }

  _setSpeaking(active) {
    this._speaking = !!active;
    if (active) this._speakStartMs = performance.now();
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('toby-speaking', !!active);
    }
    if (typeof this.onSpeakingChange === 'function') {
      try { this.onSpeakingChange(!!active); } catch { /* ignore */ }
    }
  }

  isSpeaking() {
    return this._speaking;
  }

  _attachLipAnalyser(audioEl) {
    if (!audioEl || this._connectedMedia.has(audioEl)) return;
    // Skip Web Audio MediaElementSource on file:// WebViews where CORS/security can silence audio
    if (typeof location !== 'undefined' && location.protocol === 'file:') return;
    try {
      this.init();
      if (!this.ctx) return;
      if (!this.analyser) {
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this.analyser.smoothingTimeConstant = 0.55;
        this._freqData = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.connect(this.ctx.destination);
      }
      const src = this.ctx.createMediaElementSource(audioEl);
      src.connect(this.analyser);
      this._connectedMedia.add(audioEl);
    } catch {
      // Fall back cleanly to syllable rhythm envelope if analyser unavailable
    }
  }

  /**
   * Returns real-time speech loudness [0..1] for Toby's lip-sync animator!
   */
  getVoiceLevel() {
    if (!this._speaking) return 0;
    if (this.analyser && this._freqData && this.currentAudio && !this.currentAudio.paused) {
      try {
        this.analyser.getByteTimeDomainData(this._freqData);
        let sumSq = 0;
        for (let i = 0; i < this._freqData.length; i++) {
          const v = (this._freqData[i] - 128) / 128;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / this._freqData.length);
        // Scale nicely so normal speech hits 0.15..0.95 and pauses drop below 0.08
        return Math.min(1, Math.max(0, rms * 5.6));
      } catch { /* fall through to rhythmic fallback */ }
    }
    // Natural syllable envelope fallback (AndroidTTS / file:// / speechSynthesis)
    const t = (performance.now() - this._speakStartMs) * 0.001;
    const wave = Math.abs(Math.sin(t * 10.5)) * 0.65 + Math.abs(Math.sin(t * 17.3 + 1.1)) * 0.35;
    const pauseGate = Math.sin(t * 3.1) > -0.62 ? 1.0 : 0.12;
    return Math.min(1, wave * pauseGate);
  }

  stopVoice() {
    this.voiceToken += 1;
    if (this.voiceTimer) {
      clearTimeout(this.voiceTimer);
      this.voiceTimer = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch { /* ignore */ }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
    if (window.AndroidTTS && typeof window.AndroidTTS.stop === 'function') {
      try { window.AndroidTTS.stop(); } catch { /* ignore */ }
    }
    this._setSpeaking(false);
  }

  playTone(freq, duration = 0.16, type = 'sine', volume = 0.14, delay = 0) {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  playClick() {
    this.playTone(540, 0.08, 'triangle', 0.11);
    this.playTone(720, 0.07, 'sine', 0.06, 0.04);
  }

  playPickup() {
    this.playTone(390, 0.09, 'sine', 0.09);
    this.playTone(520, 0.09, 'sine', 0.07, 0.04);
  }

  playCorrect() {
    this.playTone(523.25, 0.14, 'triangle', 0.13, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.13, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.15, 0.18);
  }

  playStar() {
    this.playTone(987.77, 0.12, 'sine', 0.11, 0);
    this.playTone(1318.5, 0.26, 'sine', 0.12, 0.08);
  }

  playWrong() {
    this.playTone(250, 0.15, 'sine', 0.08, 0);
    this.playTone(215, 0.18, 'sine', 0.07, 0.11);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
    notes.forEach((n, i) => {
      this.playTone(n, i === notes.length - 1 ? 0.42 : 0.16, 'triangle', 0.14, times[i]);
    });
  }

  playVehicleSound(kind, delayMs = 0) {
    if (!this.sfxEnabled || !kind) return;
    const VALID_SFX = new Set([
      'car', 'bus', 'bicycle', 'motorcycle', 'truck', 'train',
      'boat', 'ship', 'ferry', 'submarine', 'sailboat',
      'aeroplane', 'helicopter', 'hot_air_balloon', 'glider',
    ]);
    const go = () => {
      if (this.currentSfx) {
        try { this.currentSfx.pause(); this.currentSfx.currentTime = 0; } catch { /* ignore */ }
        this.currentSfx = null;
      }
      if (VALID_SFX.has(kind)) {
        try {
          const sfx = new Audio(`Assets/Audio/VehicleSounds/${kind}.wav`);
          sfx.volume = 0.92;
          this.currentSfx = sfx;
          sfx.onended = () => { if (this.currentSfx === sfx) this.currentSfx = null; };
          sfx.play().catch(() => { this._playVehicleToneFallback(kind); });
          return;
        } catch {
          // Fall through to Web Audio tone fallback
        }
      }
      this._playVehicleToneFallback(kind);
    };
    if (delayMs > 0) {
      setTimeout(go, delayMs);
    } else {
      go();
    }
  }

  _playVehicleToneFallback(kind) {
    this.init();
    if (!this.ctx) return;
    switch (kind) {
      case 'car':
      case 'bus':
      case 'truck':
        this.playTone(420, 0.11, 'sawtooth', 0.055);
        this.playTone(420, 0.13, 'sawtooth', 0.055, 0.16);
        break;
      case 'bicycle':
        this.playTone(1480, 0.12, 'sine', 0.11);
        this.playTone(1975, 0.16, 'sine', 0.08, 0.05);
        break;
      default:
        this.playClick();
    }
  }

  startMusic() {
    if (!this.musicEnabled || this.bgmTimer) return;
    this.init();
    if (!this.ctx) return;
    const notes = [
      523.25, 0, 659.25, 0, 783.99, 659.25, 587.33, 0,
      493.88, 0, 587.33, 0, 659.25, 523.25, 440, 0,
      392.0, 0, 440.0, 0, 523.25, 0, 659.25, 0,
      587.33, 523.25, 493.88, 0, 523.25, 0, 0, 0,
    ];
    this.bgmTimer = setInterval(() => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const f = notes[this.bgmStep % notes.length];
      this.bgmStep++;
      if (f > 0) {
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        // Gently duck BGM while Toby is speaking so his warm male voice stays crystal clear!
        const vol = this.currentAudio ? 0.012 : 0.026;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(vol, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      }
    }, 280);
  }

  stopMusic() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  /**
   * Speaks text using our pre-generated studio neural MALE voice MP3s when available
   * (100% offline, identical natural human male voice on web & Android APK!),
   * with synced onStart / onEnd callbacks and optional delayMs so SFX never overlap.
   */
  speak(text, opts = {}) {
    const { delayMs = 0, onStart = null, onEnd = null } = opts;
    this.stopVoice();
    if (!this.voiceEnabled || !text) {
      if (onEnd) setTimeout(onEnd, 600);
      return;
    }
    const myToken = this.voiceToken;

    const finishOnce = (() => {
      let called = false;
      return () => {
        if (called || myToken !== this.voiceToken) return;
        called = true;
        this.currentAudio = null;
        this._setSpeaking(false);
        if (onEnd) onEnd();
      };
    })();

    const run = () => {
      if (myToken !== this.voiceToken || !this.voiceEnabled) return;
      const key = normVoiceKey(text);
      const mp3 = typeof VOICE_MAP !== 'undefined' ? VOICE_MAP[key] : null;

      if (mp3) {
        try {
          const audio = new Audio(mp3);
          audio.volume = 0.96;
          this.currentAudio = audio;
          this._attachLipAnalyser(audio);
          audio.onplay = () => {
            if (myToken !== this.voiceToken) { audio.pause(); return; }
            this._setSpeaking(true);
            if (onStart) onStart();
          };
          audio.onended = finishOnce;
          audio.onerror = () => {
            if (myToken === this.voiceToken) {
              this.currentAudio = null;
              this._speakFallback(text, myToken, onStart, finishOnce);
            }
          };
          audio.play().catch(() => {
            if (myToken === this.voiceToken) {
              this.currentAudio = null;
              this._speakFallback(text, myToken, onStart, finishOnce);
            }
          });
          return;
        } catch {
          // Fall through to fallback
        }
      }
      this._speakFallback(text, myToken, onStart, finishOnce);
    };

    if (delayMs > 0) {
      this.voiceTimer = setTimeout(() => {
        this.voiceTimer = null;
        run();
      }, delayMs);
    } else {
      run();
    }
  }

  _speakFallback(text, myToken, onStart, finishOnce) {
    if (window.AndroidTTS && typeof window.AndroidTTS.speak === 'function') {
      try {
        this._setSpeaking(true);
        if (onStart) onStart();
        window.AndroidTTS.speak(String(text));
        const estMs = Math.max(1400, Math.min(6000, text.length * 68));
        this.voiceTimer = setTimeout(finishOnce, estMs);
        return;
      } catch { /* fallback to speechSynthesis */ }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        if (!this.preferredMaleVoice) this.preferredMaleVoice = this._findBestMaleVoice();
        if (this.preferredMaleVoice) utter.voice = this.preferredMaleVoice;
        utter.lang = this.preferredMaleVoice?.lang || 'en-US';
        utter.rate = 1.04;
        utter.pitch = 1.28; // Playful cartoon boy pitch fallback!
        utter.volume = 0.95;
        utter.onstart = () => {
          if (myToken !== this.voiceToken) return;
          this._setSpeaking(true);
          if (onStart) onStart();
        };
        utter.onend = finishOnce;
        utter.onerror = finishOnce;
        window.speechSynthesis.speak(utter);
        return;
      } catch { /* ignore */ }
    }
    finishOnce();
  }
}

export const sound = new SoundEngine();
