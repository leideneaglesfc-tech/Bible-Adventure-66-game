// Procedural Web Audio API ambient background soundscapes (zero downloads, zero external files)
import { narrationManager } from './narration';

export type SoundscapeId =
  | 'off'
  | 'gentle_rain'
  | 'wilderness_winds'
  | 'sanctuary_echoes'
  | 'river_jordan'
  | 'evening_crickets'
  | 'dawn_birds';

export interface SoundscapeOption {
  id: SoundscapeId;
  label: string;
  description: string;
}

export const SOUNDSCAPE_OPTIONS: SoundscapeOption[] = [
  { id: 'off', label: 'Off', description: 'Quiet exploration with chimes only' },
  { id: 'gentle_rain', label: 'Gentle Rain', description: 'Warm soft patter and distant droplets' },
  { id: 'wilderness_winds', label: 'Wilderness Winds', description: 'Rolling breeze across desert ridges' },
  { id: 'sanctuary_echoes', label: 'Sanctuary Echoes', description: 'Warm stone-hall chord resonance' },
  { id: 'river_jordan', label: 'River & Brook', description: 'Babbling stream along rocky banks' },
  { id: 'evening_crickets', label: 'Evening Garden', description: 'Soft dusk breeze and gentle crickets' },
  { id: 'dawn_birds', label: 'Morning Meadow', description: 'Airy dawn breeze and distant birdsong' },
];

const SOUNDSCAPE_STORAGE_KEY = 'bible_adventures_66_soundscape_v1';
const VOLUME_STORAGE_KEY = 'bible_adventures_66_soundscape_vol_v1';

export interface SoundscapeState {
  activeId: SoundscapeId;
  volume: number; // 0 to 1
  soundEnabled: boolean;
  duckedForNarration: boolean;
}

type Listener = (state: SoundscapeState) => void;

function loadSavedSoundscape(): SoundscapeId {
  try {
    const val = localStorage.getItem(SOUNDSCAPE_STORAGE_KEY);
    if (val && SOUNDSCAPE_OPTIONS.some((o) => o.id === val)) {
      return val as SoundscapeId;
    }
  } catch {
    // ignore storage errors
  }
  return 'off';
}

function loadSavedVolume(): number {
  try {
    const raw = Number(localStorage.getItem(VOLUME_STORAGE_KEY));
    if (Number.isFinite(raw) && raw >= 0 && raw <= 1) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 0.35;
}

interface ActiveGraph {
  id: SoundscapeId;
  master: GainNode;
  stop: () => void;
}

function createPinkNoiseBuffer(ctx: AudioContext, durationSec = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * durationSec;
  const buffer = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const out = buffer.getChannelData(ch);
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
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }
  }
  return buffer;
}

function createBrownNoiseBuffer(ctx: AudioContext, durationSec = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * durationSec;
  const buffer = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const out = buffer.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      out[i] = last * 2.2;
    }
  }
  return buffer;
}

function createReverbImpulse(ctx: AudioContext, seconds = 3.2, decay = 2.6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const t = i / length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay);
    }
  }
  return impulse;
}

class AmbientSoundscapeEngine {
  private ctx: AudioContext | null = null;
  private graph: ActiveGraph | null = null;
  private pinkBuffer: AudioBuffer | null = null;
  private brownBuffer: AudioBuffer | null = null;
  private listeners = new Set<Listener>();
  private state: SoundscapeState = {
    activeId: loadSavedSoundscape(),
    volume: loadSavedVolume(),
    soundEnabled: true,
    duckedForNarration: false,
  };
  private unsubNarration: (() => void) | null = null;
  private hasUserGesture = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const unlock = () => {
        this.hasUserGesture = true;
        if (this.state.soundEnabled && this.state.activeId !== 'off' && !this.graph) {
          this.rebuildGraph();
        }
        if (this.ctx && this.ctx.state === 'suspended' && this.state.soundEnabled) {
          this.ctx.resume().catch(() => {});
        }
      };
      window.addEventListener('pointerdown', unlock, { passive: true, once: true });
      window.addEventListener('keydown', unlock, { passive: true, once: true });

      this.unsubNarration = narrationManager.subscribe((nState) => {
        const shouldDuck = nState.status === 'playing';
        if (shouldDuck !== this.state.duckedForNarration) {
          this.state = { ...this.state, duckedForNarration: shouldDuck };
          this.applyGain();
          this.notify();
        }
      });
    }
  }

  public dispose(): void {
    this.unsubNarration?.();
    this.unsubNarration = null;
    this.teardownGraph();
  }

  public getState(): SoundscapeState {
    return this.state;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn(this.state));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getPinkBuffer(ctx: AudioContext): AudioBuffer {
    if (!this.pinkBuffer || this.pinkBuffer.sampleRate !== ctx.sampleRate) {
      this.pinkBuffer = createPinkNoiseBuffer(ctx, 4);
    }
    return this.pinkBuffer;
  }

  private getBrownBuffer(ctx: AudioContext): AudioBuffer {
    if (!this.brownBuffer || this.brownBuffer.sampleRate !== ctx.sampleRate) {
      this.brownBuffer = createBrownNoiseBuffer(ctx, 4);
    }
    return this.brownBuffer;
  }

  private targetGain(): number {
    if (!this.state.soundEnabled || this.state.activeId === 'off') return 0;
    const duckFactor = this.state.duckedForNarration ? 0.38 : 1;
    // Scale gently so 100% slider is rich yet never harsh
    return this.state.volume * 0.65 * duckFactor;
  }

  private applyGain(): void {
    if (!this.ctx || !this.graph) return;
    const now = this.ctx.currentTime;
    const g = this.graph.master.gain;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(this.targetGain(), now + 0.45);
  }

  private teardownGraph(): void {
    if (!this.graph) return;
    const active = this.graph;
    this.graph = null;
    try {
      if (this.ctx) {
        const now = this.ctx.currentTime;
        active.master.gain.cancelScheduledValues(now);
        active.master.gain.setValueAtTime(active.master.gain.value, now);
        active.master.gain.linearRampToValueAtTime(0, now + 0.35);
      }
      window.setTimeout(() => {
        try {
          active.stop();
        } catch {
          // ignore already-stopped nodes
        }
      }, 400);
    } catch {
      try {
        active.stop();
      } catch {
        // ignore
      }
    }
  }

  public setSoundEnabled(enabled: boolean): void {
    if (this.state.soundEnabled === enabled) return;
    this.state = { ...this.state, soundEnabled: enabled };
    if (!enabled) {
      this.teardownGraph();
    } else if (this.state.activeId !== 'off' && this.hasUserGesture) {
      this.rebuildGraph();
    }
    this.notify();
  }

  public setSoundscape(id: SoundscapeId): void {
    this.hasUserGesture = true;
    this.state = { ...this.state, activeId: id };
    try {
      localStorage.setItem(SOUNDSCAPE_STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }

    if (id === 'off' || !this.state.soundEnabled) {
      this.teardownGraph();
    } else {
      this.rebuildGraph();
    }
    this.notify();
  }

  public setVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(1, Number.isFinite(volume) ? volume : 0.35));
    this.state = { ...this.state, volume: clamped };
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
    } catch {
      // ignore storage errors
    }
    this.applyGain();
    this.notify();
  }

  private rebuildGraph(): void {
    this.teardownGraph();
    if (!this.state.soundEnabled || this.state.activeId === 'off') return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const id = this.state.activeId;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.connect(ctx.destination);

    const stopFns: Array<() => void> = [];
    const registerSource = (node: AudioScheduledSourceNode) => {
      stopFns.push(() => {
        try {
          node.stop();
          node.disconnect();
        } catch {
          // ignore
        }
      });
    };
    const registerNode = (node: AudioNode) => {
      stopFns.push(() => {
        try {
          node.disconnect();
        } catch {
          // ignore
        }
      });
    };
    const registerTimer = (timerId: number) => {
      stopFns.push(() => window.clearInterval(timerId));
    };

    if (id === 'gentle_rain') {
      // Main rain patter (filtered pink noise)
      const patter = ctx.createBufferSource();
      patter.buffer = this.getPinkBuffer(ctx);
      patter.loop = true;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 320;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1850;
      const patterGain = ctx.createGain();
      patterGain.gain.value = 0.72;
      patter.connect(hp).connect(lp).connect(patterGain).connect(master);
      patter.start();
      registerSource(patter);

      // Soft low rain warmth (brown noise)
      const rumble = ctx.createBufferSource();
      rumble.buffer = this.getBrownBuffer(ctx);
      rumble.loop = true;
      const rLp = ctx.createBiquadFilter();
      rLp.type = 'lowpass';
      rLp.frequency.value = 260;
      const rGain = ctx.createGain();
      rGain.gain.value = 0.38;
      rumble.connect(rLp).connect(rGain).connect(master);
      rumble.start();
      registerSource(rumble);

      // Subtle random raindrop plinks
      const dropTimer = window.setInterval(() => {
        if (!this.ctx || !this.graph || this.graph.id !== 'gentle_rain') return;
        if (Math.random() > 0.65) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        const base = 900 + Math.random() * 1400;
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 0.58, now + 0.06);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.025 + Math.random() * 0.02, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
        osc.connect(g).connect(master);
        osc.start(now);
        osc.stop(now + 0.1);
      }, 420);
      registerTimer(dropTimer);
    } else if (id === 'wilderness_winds') {
      // Sweeping desert ridge gusts with two out-of-phase bandpass filters
      const windA = ctx.createBufferSource();
      windA.buffer = this.getPinkBuffer(ctx);
      windA.loop = true;
      const bpA = ctx.createBiquadFilter();
      bpA.type = 'bandpass';
      bpA.frequency.value = 340;
      bpA.Q.value = 1.8;
      const lfoA = ctx.createOscillator();
      lfoA.frequency.value = 0.08;
      const lfoAGain = ctx.createGain();
      lfoAGain.gain.value = 175;
      lfoA.connect(lfoAGain).connect(bpA.frequency);
      const gainA = ctx.createGain();
      gainA.gain.value = 0.85;
      windA.connect(bpA).connect(gainA).connect(master);
      windA.start();
      lfoA.start();
      registerSource(windA);
      registerSource(lfoA);

      // Slow breathy harmonic gust
      const windB = ctx.createBufferSource();
      windB.buffer = this.getBrownBuffer(ctx);
      windB.loop = true;
      const bpB = ctx.createBiquadFilter();
      bpB.type = 'bandpass';
      bpB.frequency.value = 540;
      bpB.Q.value = 3.2;
      const lfoB = ctx.createOscillator();
      lfoB.frequency.value = 0.055;
      const lfoBGain = ctx.createGain();
      lfoBGain.gain.value = 210;
      lfoB.connect(lfoBGain).connect(bpB.frequency);
      const gainB = ctx.createGain();
      gainB.gain.value = 0.42;
      windB.connect(bpB).connect(gainB).connect(master);
      windB.start();
      lfoB.start();
      registerSource(windB);
      registerSource(lfoB);
    } else if (id === 'sanctuary_echoes') {
      // Warm cathedral/temple stone resonance (D major add9 drone through procedural convolution reverb)
      const convolver = ctx.createConvolver();
      convolver.buffer = createReverbImpulse(ctx, 3.4, 2.5);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1150;
      const wet = ctx.createGain();
      wet.gain.value = 0.7;
      const dry = ctx.createGain();
      dry.gain.value = 0.25;
      lp.connect(dry).connect(master);
      lp.connect(convolver).connect(wet).connect(master);
      registerNode(convolver);
      registerNode(lp);

      const chord: Array<{ freq: number; gain: number; type: OscillatorType; lfoRate: number }> = [
        { freq: 73.42, gain: 0.22, type: 'sine', lfoRate: 0.05 }, // D2
        { freq: 110.0, gain: 0.16, type: 'triangle', lfoRate: 0.07 }, // A2
        { freq: 146.83, gain: 0.15, type: 'sine', lfoRate: 0.06 }, // D3
        { freq: 185.0, gain: 0.08, type: 'sine', lfoRate: 0.09 }, // F#3
        { freq: 220.0, gain: 0.075, type: 'triangle', lfoRate: 0.045 }, // A3
        { freq: 329.63, gain: 0.04, type: 'sine', lfoRate: 0.11 }, // E4 soft shimmer
      ];

      chord.forEach((voice) => {
        const osc = ctx.createOscillator();
        osc.type = voice.type;
        osc.frequency.value = voice.freq;
        osc.detune.value = (Math.random() - 0.5) * 6;
        const g = ctx.createGain();
        g.gain.value = voice.gain;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = voice.lfoRate;
        const lfoG = ctx.createGain();
        lfoG.gain.value = voice.gain * 0.35;
        lfo.connect(lfoG).connect(g.gain);
        osc.connect(g).connect(lp);
        osc.start();
        lfo.start();
        registerSource(osc);
        registerSource(lfo);
      });
    } else if (id === 'river_jordan') {
      // Babbling stream using two modulated bandpass layers
      const streamLow = ctx.createBufferSource();
      streamLow.buffer = this.getBrownBuffer(ctx);
      streamLow.loop = true;
      const bpLow = ctx.createBiquadFilter();
      bpLow.type = 'bandpass';
      bpLow.frequency.value = 440;
      bpLow.Q.value = 0.9;
      const lowGain = ctx.createGain();
      lowGain.gain.value = 0.72;
      streamLow.connect(bpLow).connect(lowGain).connect(master);
      streamLow.start();
      registerSource(streamLow);

      const streamSparkle = ctx.createBufferSource();
      streamSparkle.buffer = this.getPinkBuffer(ctx);
      streamSparkle.loop = true;
      const bpHi = ctx.createBiquadFilter();
      bpHi.type = 'bandpass';
      bpHi.frequency.value = 1150;
      bpHi.Q.value = 1.6;
      const rippleLfo = ctx.createOscillator();
      rippleLfo.frequency.value = 0.35;
      const rippleGain = ctx.createGain();
      rippleGain.gain.value = 320;
      rippleLfo.connect(rippleGain).connect(bpHi.frequency);
      const hiGain = ctx.createGain();
      hiGain.gain.value = 0.55;
      streamSparkle.connect(bpHi).connect(hiGain).connect(master);
      streamSparkle.start();
      rippleLfo.start();
      registerSource(streamSparkle);
      registerSource(rippleLfo);
    } else if (id === 'evening_crickets') {
      // Soft dusk breeze bed
      const breeze = ctx.createBufferSource();
      breeze.buffer = this.getBrownBuffer(ctx);
      breeze.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 280;
      const bGain = ctx.createGain();
      bGain.gain.value = 0.28;
      breeze.connect(lp).connect(bGain).connect(master);
      breeze.start();
      registerSource(breeze);

      // Gentle periodic cricket chirps
      const chirpTimer = window.setInterval(() => {
        if (!this.ctx || !this.graph || this.graph.id !== 'evening_crickets') return;
        if (Math.random() > 0.65) return;
        const startAt = ctx.currentTime;
        const freq = 3950 + Math.random() * 650;
        const pulses = 3 + Math.floor(Math.random() * 2);
        for (let p = 0; p < pulses; p++) {
          const t = startAt + p * 0.055;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.022, t + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);
          osc.connect(g).connect(master);
          osc.start(t);
          osc.stop(t + 0.048);
        }
      }, 1500);
      registerTimer(chirpTimer);
    } else if (id === 'dawn_birds') {
      // Light airy meadow breeze
      const meadow = ctx.createBufferSource();
      meadow.buffer = this.getPinkBuffer(ctx);
      meadow.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 620;
      bp.Q.value = 0.7;
      const mGain = ctx.createGain();
      mGain.gain.value = 0.26;
      meadow.connect(bp).connect(mGain).connect(master);
      meadow.start();
      registerSource(meadow);

      // Distant gentle pentatonic birdsong chirps
      const notes = [1174.66, 1318.51, 1479.98, 1760.0, 1975.53];
      const birdTimer = window.setInterval(() => {
        if (!this.ctx || !this.graph || this.graph.id !== 'dawn_birds') return;
        if (Math.random() > 0.52) return;
        const startAt = ctx.currentTime;
        const count = 2 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i++) {
          const t = startAt + i * (0.14 + Math.random() * 0.08);
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const base = notes[Math.floor(Math.random() * notes.length)];
          osc.type = 'sine';
          osc.frequency.setValueAtTime(base * 0.96, t);
          osc.frequency.exponentialRampToValueAtTime(base * (1.06 + Math.random() * 0.08), t + 0.09);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.032, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
          osc.connect(g).connect(master);
          osc.start(t);
          osc.stop(t + 0.14);
        }
      }, 2400);
      registerTimer(birdTimer);
    }

    this.graph = {
      id,
      master,
      stop: () => {
        stopFns.forEach((fn) => fn());
        try {
          master.disconnect();
        } catch {
          // ignore
        }
      },
    };

    this.applyGain();
  }
}

export const ambientSoundscapes = new AmbientSoundscapeEngine();
