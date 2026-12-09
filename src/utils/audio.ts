import type { VillageSpotId } from '../types/village';

/**
 * Pure Web Audio API coastal soundscape & festive chime cues for Biscuit Bay.
 * - Zero external audio files, zero network requests.
 * - Muted by default until the user toggles Sound ON.
 * - Safely no-ops if Web Audio API is unavailable or restricted.
 * Owned by Characters, Audio & UI Builder (TASK-5).
 */

type AudioContextCtor = typeof AudioContext;

interface SurfAmbienceNodes {
  source: AudioBufferSourceNode;
  filter: BiquadFilterNode;
  lfo: OscillatorNode;
  lfoGain: GainNode;
  gain: GainNode;
}

let enabled = false;
let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let pinkNoiseBuffer: AudioBuffer | null = null;
let whiteNoiseBuffer: AudioBuffer | null = null;
let surfNodes: SurfAmbienceNodes | null = null;
let stopSurfTimer: number | null = null;

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

function ensureContext(): AudioContext | null {
  try {
    if (audioCtx && audioCtx.state === 'closed') {
      audioCtx = null;
      masterGain = null;
      pinkNoiseBuffer = null;
      whiteNoiseBuffer = null;
      surfNodes = null;
    }

    if (!audioCtx) {
      const Ctor = getAudioContextCtor();
      if (!Ctor) return null;
      audioCtx = new Ctor();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {
        // Safely ignore autoplay policy rejections
      });
    }

    return audioCtx;
  } catch {
    return null;
  }
}

function getPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (pinkNoiseBuffer && pinkNoiseBuffer.sampleRate === ctx.sampleRate) {
    return pinkNoiseBuffer;
  }
  const durationSec = 4;
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Paul Kellet's warm pink noise filter with seamless loop crossfade
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    const sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.085;
    b6 = white * 0.115926;
    data[i] = sample;
  }

  // Smooth loop boundary over last 2048 samples
  const fadeSamples = Math.min(2048, Math.floor(length / 8));
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    data[length - fadeSamples + i] =
      data[length - fadeSamples + i] * (1 - t) + data[i] * t;
  }

  pinkNoiseBuffer = buffer;
  return buffer;
}

function getWhiteNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (whiteNoiseBuffer && whiteNoiseBuffer.sampleRate === ctx.sampleRate) {
    return whiteNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 1.2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  whiteNoiseBuffer = buffer;
  return buffer;
}

function startSurfAmbience(ctx: AudioContext): void {
  if (!masterGain || surfNodes) return;

  if (stopSurfTimer !== null) {
    window.clearTimeout(stopSurfTimer);
    stopSurfTimer = null;
  }

  try {
    const now = ctx.currentTime;
    const source = ctx.createBufferSource();
    source.buffer = getPinkNoiseBuffer(ctx);
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);
    filter.Q.setValueAtTime(0.9, now);

    // Gentle breathing surf swell LFO (~9 second coastal wave cycle)
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.11, now);

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(165, now);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.9);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    source.start(now);
    lfo.start(now);

    surfNodes = { source, filter, lfo, lfoGain, gain };
  } catch {
    surfNodes = null;
  }
}

function teardownSurfNodes(): void {
  if (!surfNodes) return;
  const nodes = surfNodes;
  surfNodes = null;
  try {
    nodes.source.stop();
  } catch {
    // Already stopped
  }
  try {
    nodes.lfo.stop();
  } catch {
    // Already stopped
  }
  try {
    nodes.source.disconnect();
    nodes.filter.disconnect();
    nodes.lfo.disconnect();
    nodes.lfoGain.disconnect();
    nodes.gain.disconnect();
  } catch {
    // Ignore disconnect errors
  }
}

function stopSurfAmbience(immediate = false): void {
  if (!surfNodes) return;
  if (immediate || !audioCtx) {
    teardownSurfNodes();
    return;
  }
  try {
    const now = audioCtx.currentTime;
    surfNodes.gain.gain.cancelScheduledValues(now);
    surfNodes.gain.gain.setValueAtTime(
      Math.max(surfNodes.gain.gain.value, 0.0001),
      now,
    );
    surfNodes.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    if (stopSurfTimer !== null) {
      window.clearTimeout(stopSurfTimer);
    }
    stopSurfTimer = window.setTimeout(() => {
      stopSurfTimer = null;
      if (!enabled) {
        teardownSurfNodes();
      }
    }, 280);
  } catch {
    teardownSurfNodes();
  }
}

/* ==================== SYNTHESIS VOICES ==================== */

function playMarimba(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration = 0.24,
  volume = 0.14,
  glideToFreq?: number,
): void {
  if (!masterGain) return;
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const overGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);
  if (glideToFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(glideToFreq, startTime + duration * 0.45);
  }

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 4, startTime);
  if (glideToFreq !== undefined) {
    overtone.frequency.exponentialRampToValueAtTime(
      glideToFreq * 4,
      startTime + duration * 0.45,
    );
  }

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  overGain.gain.setValueAtTime(0.0001, startTime);
  overGain.gain.linearRampToValueAtTime(volume * 0.22, startTime + 0.006);
  overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.35);

  osc.connect(gain);
  overtone.connect(overGain);
  overGain.connect(gain);
  gain.connect(masterGain);

  osc.start(startTime);
  overtone.start(startTime);
  osc.stop(startTime + duration + 0.04);
  overtone.stop(startTime + duration + 0.04);
}

function playBell(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration = 0.65,
  volume = 0.11,
  brightRatio = 2.756,
): void {
  if (!masterGain) return;
  const fundamental = ctx.createOscillator();
  const partial = ctx.createOscillator();
  const gain = ctx.createGain();
  const partialGain = ctx.createGain();

  fundamental.type = 'sine';
  fundamental.frequency.setValueAtTime(freq, startTime);

  partial.type = 'sine';
  partial.frequency.setValueAtTime(freq * brightRatio, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  partialGain.gain.setValueAtTime(0.0001, startTime);
  partialGain.gain.linearRampToValueAtTime(volume * 0.38, startTime + 0.006);
  partialGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.55);

  fundamental.connect(gain);
  partial.connect(partialGain);
  partialGain.connect(gain);
  gain.connect(masterGain);

  fundamental.start(startTime);
  partial.start(startTime);
  fundamental.stop(startTime + duration + 0.05);
  partial.stop(startTime + duration + 0.05);
}

function playPluck(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration = 0.32,
  volume = 0.1,
): void {
  if (!masterGain) return;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, startTime);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(freq * 4.5, startTime);
  filter.frequency.exponentialRampToValueAtTime(freq * 1.4, startTime + duration);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.04);
}

function playNoiseBurst(
  ctx: AudioContext,
  startTime: number,
  duration: number,
  filterType: BiquadFilterType,
  freqStart: number,
  freqEnd: number,
  volume: number,
  q = 1.4,
): void {
  if (!masterGain) return;
  const src = ctx.createBufferSource();
  src.buffer = getWhiteNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freqStart, startTime);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + duration);
  filter.Q.setValueAtTime(q, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + Math.min(0.025, duration * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);

  src.start(startTime);
  src.stop(startTime + duration + 0.04);
}

/* ==================== PUBLIC API ==================== */

export function isSoundEnabled(): boolean {
  return enabled;
}

export function setSoundEnabled(next: boolean): void {
  enabled = next;

  if (next) {
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;
    try {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.linearRampToValueAtTime(0.58, now + 0.14);
      startSurfAmbience(ctx);
    } catch {
      // Never let audio setup fail UI state
    }
  } else {
    if (audioCtx && masterGain) {
      try {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      } catch {
        // Ignore ramp errors
      }
    }
    stopSurfAmbience(false);
  }
}

export function playSpotCue(
  id: VillageSpotId,
  mode: 'select' | 'action' = 'select',
): void {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || !masterGain) return;

  try {
    const t = ctx.currentTime + 0.01;
    const boost = mode === 'action' ? 1.15 : 1.0;

    switch (id) {
      case 'surfclub': {
        // Crisp brass patrol bell triad (double clang!)
        playBell(ctx, 523.25, t, 0.55, 0.11 * boost, 2.756);
        playBell(ctx, 659.25, t + 0.09, 0.55, 0.1 * boost, 2.756);
        playBell(ctx, 783.99, t + 0.18, 0.72, 0.12 * boost, 2.756);
        playBell(ctx, 1046.5, t + 0.32, 0.65, 0.09 * boost, 2.756);
        break;
      }

      case 'bakery': {
        // Cheerful warm marimba arpeggio (fresh pavlova sparkle!)
        const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
        notes.forEach((n, idx) => {
          playMarimba(ctx, n, t + idx * 0.072, 0.28, 0.13 * boost);
        });
        break;
      }

      case 'jetty': {
        // Gentle harbour buoy bell + turquoise splash
        playBell(ctx, 392.0, t, 0.85, 0.11 * boost, 2.0);
        playBell(ctx, 587.33, t + 0.14, 0.75, 0.08 * boost, 2.4);
        playNoiseBurst(ctx, t + 0.08, 0.38, 'bandpass', 1100, 420, 0.075 * boost, 1.8);
        break;
      }

      case 'lighthouse': {
        // Mellow low brass foghorn fifth + shimmering high beacon chime
        const hornFreqs = [87.31, 130.81]; // F2 + C3
        hornFreqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = idx === 0 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(f, t);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(320, t);

          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime((idx === 0 ? 0.09 : 0.065) * boost, t + 0.14);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.78);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(masterGain!);
          osc.start(t);
          osc.stop(t + 0.84);
        });
        playBell(ctx, 1046.5, t + 0.34, 0.65, 0.075 * boost, 2.0);
        playBell(ctx, 1567.98, t + 0.46, 0.75, 0.07 * boost, 2.0);
        break;
      }

      case 'barbie': {
        // Playful prawn sizzle burst + sunny coastal ukulele strum
        playNoiseBurst(ctx, t, 0.28, 'highpass', 3600, 2200, 0.065 * boost, 0.9);
        const chord = [392.0, 493.88, 587.33, 783.99]; // G major
        chord.forEach((freq, idx) => {
          playPluck(ctx, freq, t + 0.14 + idx * 0.045, 0.38, 0.11 * boost);
        });
        break;
      }

      case 'treehouse': {
        // Gentle eucalyptus wind-chime lullaby
        const chimes = [880.0, 1108.73, 1318.51, 987.77, 880.0];
        chimes.forEach((freq, idx) => {
          playBell(ctx, freq, t + idx * 0.11, 0.78, 0.072 * boost, 2.01);
        });
        break;
      }

      case 'santa': {
        // Sleigh-bell surf chord (jingle shimmer + sunny major-9 surf chord!)
        playNoiseBurst(ctx, t, 0.14, 'bandpass', 6200, 7400, 0.055 * boost, 3.2);
        playNoiseBurst(ctx, t + 0.13, 0.18, 'bandpass', 6600, 7800, 0.06 * boost, 3.2);
        const surfChord = [523.25, 659.25, 783.99, 1174.66];
        surfChord.forEach((freq, idx) => {
          playBell(ctx, freq, t + 0.04 + idx * 0.055, 0.62, 0.088 * boost, 2.0);
        });
        break;
      }

      case 'kangaroos': {
        // Bouncy plucked marimba double-hop with playful upward pitch springs!
        playMarimba(ctx, 293.66, t, 0.2, 0.15 * boost, 587.33);
        playMarimba(ctx, 392.0, t + 0.14, 0.22, 0.15 * boost, 783.99);
        playMarimba(ctx, 987.77, t + 0.28, 0.22, 0.11 * boost);
        playMarimba(ctx, 1174.66, t + 0.37, 0.26, 0.11 * boost);
        break;
      }

      case 'kookaburra': {
        // Rhythmic staccato kookaburra laugh: "koo-koo-kaa-kaa-kaa-kaa!"
        const laughPattern: Array<{ dt: number; f1: number; f2: number; dur: number }> = [
          { dt: 0.0, f1: 720, f2: 960, dur: 0.075 },
          { dt: 0.1, f1: 760, f2: 1020, dur: 0.075 },
          { dt: 0.2, f1: 1120, f2: 780, dur: 0.085 },
          { dt: 0.295, f1: 1060, f2: 710, dur: 0.085 },
          { dt: 0.39, f1: 980, f2: 640, dur: 0.09 },
          { dt: 0.49, f1: 880, f2: 560, dur: 0.11 },
        ];
        laughPattern.forEach(({ dt, f1, f2, dur }) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f1, t + dt);
          osc.frequency.exponentialRampToValueAtTime(f2, t + dt + dur);

          filter.type = 'bandpass';
          filter.frequency.setValueAtTime((f1 + f2) * 0.65, t + dt);
          filter.Q.setValueAtTime(2.6, t + dt);

          gain.gain.setValueAtTime(0.0001, t + dt);
          gain.gain.linearRampToValueAtTime(0.16 * boost, t + dt + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + dt + dur);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(masterGain!);
          osc.start(t + dt);
          osc.stop(t + dt + dur + 0.03);
        });
        break;
      }

      case 'wombat': {
        // Cute cozy low marimba boop + tiny gingerbread star crunch
        playMarimba(ctx, 174.61, t, 0.2, 0.16 * boost, 220.0);
        playMarimba(ctx, 261.63, t + 0.12, 0.22, 0.15 * boost);
        playMarimba(ctx, 220.0, t + 0.24, 0.22, 0.14 * boost, 196.0);
        playNoiseBurst(ctx, t + 0.32, 0.08, 'bandpass', 2400, 1200, 0.055 * boost, 2.2);
        break;
      }
    }
  } catch {
    // Audio playback must never break interaction
  }
}

export function playToggleChime(
  kind: 'time' | 'snow' | 'lights' | 'ui' = 'ui',
): void {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || !masterGain) return;

  try {
    const t = ctx.currentTime + 0.005;
    switch (kind) {
      case 'time':
        playBell(ctx, 587.33, t, 0.34, 0.075, 2.0);
        playBell(ctx, 880.0, t + 0.06, 0.42, 0.08, 2.0);
        break;
      case 'snow':
        playBell(ctx, 1046.5, t, 0.36, 0.065, 2.0);
        playBell(ctx, 1318.51, t + 0.05, 0.4, 0.065, 2.0);
        break;
      case 'lights':
        playBell(ctx, 783.99, t, 0.32, 0.075, 2.0);
        playBell(ctx, 987.77, t + 0.055, 0.38, 0.075, 2.0);
        break;
      case 'ui':
      default:
        playBell(ctx, 783.99, t, 0.28, 0.07, 2.0);
        playBell(ctx, 1046.5, t + 0.055, 0.34, 0.075, 2.0);
        break;
    }
  } catch {
    // Ignore audio errors
  }
}

export function playFireworksFanfare(): void {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || !masterGain) return;

  try {
    const t = ctx.currentTime + 0.01;

    // Gentle ascending rocket whistle + warm burst puffs
    playNoiseBurst(ctx, t, 0.36, 'bandpass', 700, 3200, 0.055, 2.4);
    playNoiseBurst(ctx, t + 0.34, 0.42, 'lowpass', 920, 180, 0.11, 1.0);
    playNoiseBurst(ctx, t + 0.96, 0.46, 'lowpass', 1050, 210, 0.1, 1.0);

    // Radiant ascending pentatonic Southern Cross chime cascade
    const cascade = [
      { dt: 0.34, freq: 523.25 },
      { dt: 0.42, freq: 659.25 },
      { dt: 0.5, freq: 783.99 },
      { dt: 0.58, freq: 1046.5 },
      { dt: 0.68, freq: 1174.66 },
      { dt: 0.78, freq: 1318.51 },
      { dt: 0.94, freq: 1567.98 },
      { dt: 1.04, freq: 1318.51 },
      { dt: 1.14, freq: 1567.98 },
      { dt: 1.26, freq: 2093.0 },
      { dt: 1.44, freq: 1567.98 },
      { dt: 1.58, freq: 1046.5 },
    ];
    cascade.forEach(({ dt, freq }) => {
      playBell(ctx, freq, t + dt, 0.85, 0.075, 2.01);
    });

    // Shimmering fairy dust sparkles
    playNoiseBurst(ctx, t + 0.98, 0.55, 'highpass', 5400, 7200, 0.04, 1.8);
  } catch {
    // Ignore audio errors
  }
}

export function disposeAudio(): void {
  enabled = false;
  if (stopSurfTimer !== null) {
    window.clearTimeout(stopSurfTimer);
    stopSurfTimer = null;
  }
  stopSurfAmbience(true);
  if (audioCtx) {
    const ctx = audioCtx;
    audioCtx = null;
    masterGain = null;
    pinkNoiseBuffer = null;
    whiteNoiseBuffer = null;
    try {
      ctx.close().catch(() => {
        // Ignore close rejections
      });
    } catch {
      // Ignore close errors
    }
  }
}
