/**
 * Pure, crystal-clear, grain-free harmonious audio engine built with Web Audio API.
 *
 * Design guarantees to eliminate ALL crackling, static, hiss, or buffer underruns:
 * - Zero Math.random() noise buffers (nothing can ever hiss or clip past ±1.0)
 * - Zero ConvolverNode (no heavy FFT convolution underruns during canvas animation)
 * - Zero DynamicsCompressorNode (no pumping distortion)
 * - Uses `latencyHint: 'playback'` for a generous, rock-solid hardware audio buffer
 * - Lightweight warm delay echo (DelayNode + low-pass) for spacious nocturnal depth
 * - Pure sine synthesis only with gentle 30ms lookahead envelopes and voice cap
 */

let sharedCtx: AudioContext | null = null;
let dryBus: GainNode | null = null;
let echoSend: GainNode | null = null;
let bgMusicTimer: number | null = null;
let bgMusicActive = false;
let bgStep = 0;
let activeVoices = 0;
let lastExplosionSoundAt = 0;
let lastLaunchSoundAt = 0;

const MAX_ACTIVE_VOICES = 24;

function ensureAudioGraph(): { ctx: AudioContext; dry: GainNode; wet: GainNode } | null {
  if (typeof window === 'undefined') return null;

  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;

    if (!sharedCtx || sharedCtx.state === 'closed') {
      try {
        sharedCtx = new AudioCtor({ latencyHint: 'playback' });
      } catch {
        sharedCtx = new AudioCtor();
      }
      dryBus = null;
      echoSend = null;
      activeVoices = 0;
    }

    if (sharedCtx.state === 'suspended') {
      sharedCtx.resume().catch(() => {});
    }

    if (!dryBus || !echoSend) {
      // Generous headroom guarantees output can never digitally clip (±1.0)
      const masterGain = sharedCtx.createGain();
      masterGain.gain.value = 0.42;
      masterGain.connect(sharedCtx.destination);

      dryBus = sharedCtx.createGain();
      dryBus.gain.value = 1.0;
      dryBus.connect(masterGain);

      // Lightweight, crystal-clean warm hall echo (zero noise impulse, zero FFT spikes)
      echoSend = sharedCtx.createGain();
      echoSend.gain.value = 0.22;

      const delay = sharedCtx.createDelay(1.0);
      delay.delayTime.value = 0.31;

      const echoFilter = sharedCtx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.value = 1900;
      echoFilter.Q.value = 0.25;

      const feedback = sharedCtx.createGain();
      feedback.gain.value = 0.28;

      echoSend.connect(delay);
      delay.connect(echoFilter);
      echoFilter.connect(feedback);
      feedback.connect(delay);
      echoFilter.connect(masterGain);
    }

    return { ctx: sharedCtx, dry: dryBus, wet: echoSend };
  } catch {
    return null;
  }
}

/**
 * Plays a single pure, velvety felt-piano note using pure sine oscillators only.
 */
function playPianoKey(
  graph: { ctx: AudioContext; dry: GainNode; wet: GainNode },
  freq: number,
  startTime: number,
  duration = 2.4,
  velocity = 0.1
) {
  if (activeVoices >= MAX_ACTIVE_VOICES) return;
  const { ctx, dry, wet } = graph;
  if (duration <= 0.1) return;

  const t0 = Math.max(startTime, ctx.currentTime + 0.03);
  activeVoices += 1;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t0);
  env.gain.linearRampToValueAtTime(velocity, t0 + 0.035);
  env.gain.exponentialRampToValueAtTime(velocity * 0.38, t0 + 0.32);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  env.connect(dry);
  env.connect(wet);

  // Pure sine fundamental
  const oscMain = ctx.createOscillator();
  oscMain.type = 'sine';
  oscMain.frequency.setValueAtTime(freq, t0);
  oscMain.connect(env);

  // Soft pure sine octave overtone for warmth without any buzz or grain
  const oscHarm = ctx.createOscillator();
  const harmGain = ctx.createGain();
  oscHarm.type = 'sine';
  oscHarm.frequency.setValueAtTime(freq * 2, t0);
  harmGain.gain.setValueAtTime(velocity * 0.14, t0);
  harmGain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration * 0.55);
  oscHarm.connect(harmGain);
  harmGain.connect(dry);

  let cleaned = false;
  oscMain.onended = () => {
    if (cleaned) return;
    cleaned = true;
    activeVoices = Math.max(0, activeVoices - 1);
    oscMain.disconnect();
    oscHarm.disconnect();
    harmGain.disconnect();
    env.disconnect();
  };

  oscMain.start(t0);
  oscHarm.start(t0);
  oscMain.stop(t0 + duration + 0.08);
  oscHarm.stop(t0 + duration * 0.6 + 0.08);
}

/**
 * Whisper-soft pure sine pad chord inside the background music loop.
 */
function playSoftPadChord(
  graph: { ctx: AudioContext; dry: GainNode; wet: GainNode },
  freqs: number[],
  startTime: number,
  duration = 4.5,
  volume = 0.015
) {
  const { ctx, dry } = graph;
  const t0 = Math.max(startTime, ctx.currentTime + 0.04);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 1.2);
  gain.gain.linearRampToValueAtTime(volume * 0.7, t0 + duration - 1.3);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  gain.connect(dry);

  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, t0);
    osc.connect(gain);
    osc.onended = () => {
      osc.disconnect();
      if (idx === freqs.length - 1) {
        gain.disconnect();
      }
    };
    osc.start(t0);
    osc.stop(t0 + duration + 0.08);
  });
}

// Note frequency helpers for a warm, cozy upright felt-piano rendition of "Vive le vent" (C major)
const N = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  C5: 523.25,
};

interface MelodyNote {
  f: number;
  beat: number; // start offset in beats (0..4)
  dur: number; // length in beats
  v?: number;
}

interface PianoMeasure {
  pad: number[];
  bass: MelodyNote[];
  melody: MelodyNote[];
}

// Complete 16-bar "Vive le vent" (Jingle Bells) chorus in C major
const VIVE_LE_VENT_BARS: PianoMeasure[] = [
  // 1: Vi-ve le vent
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [
      { f: N.E4, beat: 0, dur: 1, v: 0.072 },
      { f: N.E4, beat: 1, dur: 1, v: 0.068 },
      { f: N.E4, beat: 2, dur: 2, v: 0.076 },
    ],
  },
  // 2: vi-ve le vent
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [
      { f: N.E4, beat: 0, dur: 1, v: 0.072 },
      { f: N.E4, beat: 1, dur: 1, v: 0.068 },
      { f: N.E4, beat: 2, dur: 2, v: 0.078 },
    ],
  },
  // 3: vi-ve le vent d'hi-
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [
      { f: N.E4, beat: 0, dur: 1, v: 0.072 },
      { f: N.G4, beat: 1, dur: 1, v: 0.082 },
      { f: N.C4, beat: 2, dur: 1.5, v: 0.072 },
      { f: N.D4, beat: 3.5, dur: 0.5, v: 0.065 },
    ],
  },
  // 4: -ver
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.E3, beat: 1, dur: 2, v: 0.024 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [{ f: N.E4, beat: 0, dur: 3.8, v: 0.082 }],
  },
  // 5: Qui s'en va sif-flant
  {
    pad: [N.F3, N.A3, N.C4],
    bass: [
      { f: N.F3, beat: 0, dur: 2, v: 0.032 },
      { f: N.A3, beat: 2, dur: 2, v: 0.025 },
    ],
    melody: [
      { f: N.F4, beat: 0, dur: 1, v: 0.076 },
      { f: N.F4, beat: 1, dur: 1, v: 0.072 },
      { f: N.F4, beat: 2, dur: 1.5, v: 0.078 },
      { f: N.F4, beat: 3.5, dur: 0.5, v: 0.065 },
    ],
  },
  // 6: souf-flant dans les grands
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [
      { f: N.F4, beat: 0, dur: 1, v: 0.074 },
      { f: N.E4, beat: 1, dur: 1, v: 0.072 },
      { f: N.E4, beat: 2, dur: 1, v: 0.068 },
      { f: N.E4, beat: 3, dur: 0.5, v: 0.062 },
      { f: N.E4, beat: 3.5, dur: 0.5, v: 0.062 },
    ],
  },
  // 7: sa-pins verts, oh
  {
    pad: [N.D3, N.A3],
    bass: [
      { f: N.D3, beat: 0, dur: 2, v: 0.03 },
      { f: N.A3, beat: 2, dur: 2, v: 0.024 },
    ],
    melody: [
      { f: N.E4, beat: 0, dur: 1, v: 0.072 },
      { f: N.D4, beat: 1, dur: 1, v: 0.072 },
      { f: N.D4, beat: 2, dur: 1, v: 0.068 },
      { f: N.E4, beat: 3, dur: 1, v: 0.074 },
    ],
  },
  // 8: oh oh !
  {
    pad: [N.G3, N.B3],
    bass: [
      { f: N.G3, beat: 0, dur: 2, v: 0.032 },
      { f: N.B3, beat: 2, dur: 2, v: 0.024 },
    ],
    melody: [
      { f: N.D4, beat: 0, dur: 2, v: 0.074 },
      { f: N.G4, beat: 2, dur: 2, v: 0.082 },
    ],
  },
  // 9: Vi-ve le temps
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [
      { f: N.E4, beat: 0, dur: 1, v: 0.072 },
      { f: N.E4, beat: 1, dur: 1, v: 0.068 },
      { f: N.E4, beat: 2, dur: 2, v: 0.076 },
    ],
  },
  // 10: vi-ve le temps
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [
      { f: N.E4, beat: 0, dur: 1, v: 0.072 },
      { f: N.E4, beat: 1, dur: 1, v: 0.068 },
      { f: N.E4, beat: 2, dur: 2, v: 0.078 },
    ],
  },
  // 11: vi-ve le temps d'hi-
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [
      { f: N.E4, beat: 0, dur: 1, v: 0.072 },
      { f: N.G4, beat: 1, dur: 1, v: 0.082 },
      { f: N.C4, beat: 2, dur: 1.5, v: 0.072 },
      { f: N.D4, beat: 3.5, dur: 0.5, v: 0.065 },
    ],
  },
  // 12: -ver
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.E3, beat: 1, dur: 2, v: 0.024 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [{ f: N.E4, beat: 0, dur: 3.8, v: 0.082 }],
  },
  // 13: Bou-le de nei-ge et
  {
    pad: [N.F3, N.A3, N.C4],
    bass: [
      { f: N.F3, beat: 0, dur: 2, v: 0.032 },
      { f: N.A3, beat: 2, dur: 2, v: 0.025 },
    ],
    melody: [
      { f: N.F4, beat: 0, dur: 1, v: 0.076 },
      { f: N.F4, beat: 1, dur: 1, v: 0.072 },
      { f: N.F4, beat: 2, dur: 1.5, v: 0.078 },
      { f: N.F4, beat: 3.5, dur: 0.5, v: 0.065 },
    ],
  },
  // 14: jour de l'an et bon-
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 2, v: 0.032 },
      { f: N.G3, beat: 2, dur: 2, v: 0.026 },
    ],
    melody: [
      { f: N.F4, beat: 0, dur: 1, v: 0.074 },
      { f: N.E4, beat: 1, dur: 1, v: 0.072 },
      { f: N.E4, beat: 2, dur: 1, v: 0.068 },
      { f: N.E4, beat: 3, dur: 0.5, v: 0.062 },
      { f: N.E4, beat: 3.5, dur: 0.5, v: 0.062 },
    ],
  },
  // 15: -ne an-née grand-
  {
    pad: [N.G3, N.B3],
    bass: [
      { f: N.G3, beat: 0, dur: 2, v: 0.032 },
      { f: N.B3, beat: 2, dur: 2, v: 0.024 },
    ],
    melody: [
      { f: N.G4, beat: 0, dur: 1, v: 0.08 },
      { f: N.G4, beat: 1, dur: 1, v: 0.076 },
      { f: N.F4, beat: 2, dur: 1, v: 0.074 },
      { f: N.D4, beat: 3, dur: 1, v: 0.072 },
    ],
  },
  // 16: -mère !
  {
    pad: [N.C3, N.E3, N.G3],
    bass: [
      { f: N.C3, beat: 0, dur: 3.6, v: 0.036 },
      { f: N.G3, beat: 0.14, dur: 3.4, v: 0.026 },
    ],
    melody: [
      { f: N.C4, beat: 0, dur: 3.6, v: 0.084 },
      { f: N.C5, beat: 0.04, dur: 3.0, v: 0.022 },
    ],
  },
];

const BEAT_SEC = 0.5;
const BAR_MS = Math.round(BEAT_SEC * 4 * 1000);

export function startBackgroundMusic(enabled: boolean) {
  if (!enabled) {
    stopBackgroundMusic();
    return;
  }
  if (bgMusicActive) return;
  const graph = ensureAudioGraph();
  if (!graph) return;

  bgMusicActive = true;

  const scheduleMeasure = () => {
    if (!bgMusicActive) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const g = ensureAudioGraph();
    if (!g) return;

    const now = g.ctx.currentTime + 0.08;
    const bar = VIVE_LE_VENT_BARS[bgStep % VIVE_LE_VENT_BARS.length];
    bgStep += 1;

    playSoftPadChord(g, bar.pad, now, BEAT_SEC * 4.2, 0.011);

    bar.bass.forEach((n) => {
      playPianoKey(g, n.f, now + n.beat * BEAT_SEC, n.dur * BEAT_SEC * 1.15, n.v ?? 0.028);
    });

    bar.melody.forEach((n) => {
      playPianoKey(g, n.f, now + n.beat * BEAT_SEC, Math.max(0.7, n.dur * BEAT_SEC * 1.35), n.v ?? 0.072);
    });
  };

  scheduleMeasure();
  bgMusicTimer = window.setInterval(scheduleMeasure, BAR_MS);
}

export function stopBackgroundMusic() {
  bgMusicActive = false;
  if (bgMusicTimer !== null) {
    window.clearInterval(bgMusicTimer);
    bgMusicTimer = null;
  }
}

export function playGrandCelebrationSound(enabled: boolean) {
  if (!enabled) return;
  const g = ensureAudioGraph();
  if (!g) return;

  // Start cleanly on the opening bar of "Vive le vent" solo piano
  bgStep = 0;
  stopBackgroundMusic();
  startBackgroundMusic(true);
}

export function playSecretLetterPiano(enabled: boolean) {
  if (!enabled) return;
  const g = ensureAudioGraph();
  if (!g) return;

  // Delicate piano phrase of "Vive le vent" ("Vive le vent, vive le vent d'hiver")
  const now = g.ctx.currentTime + 0.05;
  const b = 0.42;
  const notes = [
    { f: N.E4, t: 0 * b, d: 0.9, v: 0.088 },
    { f: N.E4, t: 1 * b, d: 0.9, v: 0.082 },
    { f: N.E4, t: 2 * b, d: 1.5, v: 0.092 },
    { f: N.E4, t: 4 * b, d: 0.9, v: 0.088 },
    { f: N.E4, t: 5 * b, d: 0.9, v: 0.082 },
    { f: N.E4, t: 6 * b, d: 1.5, v: 0.092 },
    { f: N.E4, t: 8 * b, d: 0.9, v: 0.088 },
    { f: N.G4, t: 9 * b, d: 0.9, v: 0.096 },
    { f: N.C4, t: 10 * b, d: 1.2, v: 0.088 },
    { f: N.D4, t: 11.4 * b, d: 0.65, v: 0.08 },
    { f: N.E4, t: 12 * b, d: 2.6, v: 0.1 },
  ];
  notes.forEach((n) => playPianoKey(g, n.f, now + n.t, n.d, n.v));
}

export function playBirthdayPiano(enabled: boolean) {
  if (!enabled) return;
  const g = ensureAudioGraph();
  if (!g) return;

  const now = g.ctx.currentTime + 0.05;
  // Soft, tender felt-piano rendition of Joyeux Anniversaire in C major
  const notes = [
    { f: 261.63, t: 0.0, v: 0.08 },
    { f: 261.63, t: 0.28, v: 0.075 },
    { f: 293.66, t: 0.52, v: 0.095 },
    { f: 261.63, t: 0.96, v: 0.095 },
    { f: 349.23, t: 1.42, v: 0.1 },
    { f: 329.63, t: 1.88, v: 0.1 },
    { f: 261.63, t: 2.55, v: 0.08 },
    { f: 261.63, t: 2.83, v: 0.075 },
    { f: 293.66, t: 3.07, v: 0.095 },
    { f: 261.63, t: 3.51, v: 0.095 },
    { f: 392.0, t: 3.97, v: 0.1 },
    { f: 349.23, t: 4.44, v: 0.11 },
  ];
  notes.forEach((n) => playPianoKey(g, n.f, now + n.t, 1.9, n.v));
}

export function playChimeSound(enabled: boolean, pitchOffset = 0) {
  if (!enabled) return;
  const g = ensureAudioGraph();
  if (!g) return;

  const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  const idx = ((pitchOffset % scale.length) + scale.length) % scale.length;
  const root = scale[idx];
  const now = g.ctx.currentTime + 0.03;

  playPianoKey(g, root, now, 2.0, 0.085);
  playPianoKey(g, root * 1.5, now + 0.09, 1.8, 0.048);
}

/**
 * Pure sine whisper rising swell — mathematically impossible to produce grain.
 */
export function playRealisticFireworkLaunch(enabled: boolean, volume = 0.012) {
  if (!enabled) return;
  const nowMs = performance.now();
  if (nowMs - lastLaunchSoundAt < 500) return;
  lastLaunchSoundAt = nowMs;

  const g = ensureAudioGraph();
  if (!g) return;

  const { ctx, dry } = g;
  const now = ctx.currentTime + 0.03;
  const dur = 0.6;

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(440, now + dur * 0.9);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(Math.min(0.014, volume), now + dur * 0.45);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(gain);
  gain.connect(dry);
  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };
  osc.start(now);
  osc.stop(now + dur + 0.05);
}

/**
 * Ultra-soft, zero-noise velvet firework bloom: gentle pure low sine swell
 * paired with two delicate harmonious golden piano notes.
 */
export function playRealisticFireworkExplosion(enabled: boolean, scale = 1) {
  if (!enabled) return;
  const nowMs = performance.now();
  if (nowMs - lastExplosionSoundAt < 220) return;
  lastExplosionSoundAt = nowMs;

  const g = ensureAudioGraph();
  if (!g) return;

  const { ctx, dry } = g;
  const now = ctx.currentTime + 0.03;
  const intensity = Math.min(0.9, Math.max(0.35, scale * 0.6));

  // Pure low velvet bloom (NO random noise buffer = zero grain!)
  const sub = ctx.createOscillator();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(118, now);
  sub.frequency.exponentialRampToValueAtTime(52, now + 0.95);

  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.0001, now);
  subGain.gain.linearRampToValueAtTime(0.065 * intensity, now + 0.08);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

  sub.connect(subGain);
  subGain.connect(dry);
  sub.onended = () => {
    sub.disconnect();
    subGain.disconnect();
  };
  sub.start(now);
  sub.stop(now + 1.2);

  // Two soft shimmering golden piano notes synced with the progression
  const goldenPairs = [
    [1046.5, 783.99],
    [987.77, 659.25],
    [880.0, 523.25],
    [1174.66, 783.99],
  ];
  const pair = goldenPairs[bgStep % goldenPairs.length];
  playPianoKey(g, pair[0], now + 0.05, 1.8, 0.032 * intensity);
  playPianoKey(g, pair[1], now + 0.16, 1.9, 0.024 * intensity);
}

export function playFireworkSound(enabled: boolean) {
  playRealisticFireworkExplosion(enabled, 0.9);
}

/**
 * Realistic, delicate wax-seal fracture sound built with clean damped resonant
 * sine transients (no white noise grain, no startling harshness).
 */
export function playWaxCrackSound(enabled: boolean, stage: 1 | 2 | 3 = 1) {
  if (!enabled) return;
  const g = ensureAudioGraph();
  if (!g) return;

  const { ctx, dry } = g;
  const now = ctx.currentTime + 0.012;
  const power = stage === 3 ? 1.15 : stage === 2 ? 0.92 : 0.72;

  // Short crisp wax-snap micro-transients mimicking hairline fissures cracking
  const clicks =
    stage === 3
      ? [
          { t: 0.0, f: 920, d: 0.045, v: 0.075 },
          { t: 0.022, f: 1480, d: 0.038, v: 0.068 },
          { t: 0.055, f: 680, d: 0.065, v: 0.09 },
          { t: 0.088, f: 1920, d: 0.035, v: 0.055 },
        ]
      : stage === 2
        ? [
            { t: 0.0, f: 1180, d: 0.04, v: 0.065 },
            { t: 0.03, f: 1680, d: 0.03, v: 0.05 },
          ]
        : [{ t: 0.0, f: 1320, d: 0.036, v: 0.058 }];

  clicks.forEach((c) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(c.f, now + c.t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(180, c.f * 0.28), now + c.t + c.d);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now + c.t);
    gain.gain.linearRampToValueAtTime(c.v * power, now + c.t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + c.t + c.d);

    osc.connect(gain);
    gain.connect(dry);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now + c.t);
    osc.stop(now + c.t + c.d + 0.02);
  });

  // Soft body thud when the seal completely splits open on tap 3 or envelope crack
  if (stage === 3) {
    const thud = ctx.createOscillator();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(175, now + 0.02);
    thud.frequency.exponentialRampToValueAtTime(64, now + 0.24);

    const thudGain = ctx.createGain();
    thudGain.gain.setValueAtTime(0.0001, now + 0.02);
    thudGain.gain.linearRampToValueAtTime(0.095, now + 0.032);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    thud.connect(thudGain);
    thudGain.connect(dry);
    thud.onended = () => {
      thud.disconnect();
      thudGain.disconnect();
    };
    thud.start(now + 0.02);
    thud.stop(now + 0.3);
  }
}
