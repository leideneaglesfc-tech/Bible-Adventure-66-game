// Client-side storytelling narration engine combining:
// 1. Unlimited local neural male voices via Kokoro-82M WebAssembly (running in a background Web Worker, zero daily limits)
// 2. Optional Gemini Cloud Studio male voices via /api/tts (with automatic failover to local unlimited neural)
// 3. Safe device Web Speech API fallback only if WebAssembly/network cannot load.
import { SceneManager } from '../engine/SceneManager';

export type LocalMaleVoiceId = 'bm_george' | 'am_michael' | 'am_fenrir' | 'am_adam';
export type LocalFemaleVoiceId = 'af_heart' | 'af_bella' | 'bf_emma' | 'af_nova';
export type LocalVoiceId = LocalMaleVoiceId | LocalFemaleVoiceId;
export type CloudMaleVoiceId = 'Charon' | 'Fenrir' | 'Puck';
export type NarratorVoice = LocalVoiceId | CloudMaleVoiceId;

export interface VoiceOption {
  id: NarratorVoice;
  label: string;
  description: string;
  engine: 'local' | 'cloud';
}

export const LOCAL_MALE_VOICES: VoiceOption[] = [
  { id: 'bm_george', label: 'George', description: 'Warm British storyteller (Unlimited)', engine: 'local' },
  { id: 'am_michael', label: 'Michael', description: 'Deep American narrator (Unlimited)', engine: 'local' },
  { id: 'am_fenrir', label: 'Fenrir Local', description: 'Rich resonant voice (Unlimited)', engine: 'local' },
  { id: 'am_adam', label: 'Adam', description: 'Clear & gentle voice (Unlimited)', engine: 'local' },
];

export const LOCAL_FEMALE_VOICES: VoiceOption[] = [
  { id: 'af_heart', label: 'Heart', description: 'Warm expressive storyteller (Unlimited)', engine: 'local' },
  { id: 'bf_emma', label: 'Emma', description: 'Graceful British narrator (Unlimited)', engine: 'local' },
  { id: 'af_bella', label: 'Bella', description: 'Rich gentle voice (Unlimited)', engine: 'local' },
  { id: 'af_nova', label: 'Nova', description: 'Clear bright narrator (Unlimited)', engine: 'local' },
];

export const CLOUD_MALE_VOICES: VoiceOption[] = [
  { id: 'Charon', label: 'Charon', description: 'Cloud deep & warm storyteller', engine: 'cloud' },
  { id: 'Fenrir', label: 'Fenrir', description: 'Cloud rich & resonant voice', engine: 'cloud' },
  { id: 'Puck', label: 'Puck', description: 'Cloud clear & gentle narrator', engine: 'cloud' },
];

export const MALE_NARRATOR_VOICES: VoiceOption[] = [...LOCAL_MALE_VOICES, ...CLOUD_MALE_VOICES];
export const ALL_NARRATOR_VOICES: VoiceOption[] = [
  ...LOCAL_MALE_VOICES,
  ...LOCAL_FEMALE_VOICES,
  ...CLOUD_MALE_VOICES,
];

const LOCAL_VOICE_SET = new Set<string>([
  ...LOCAL_MALE_VOICES.map((v) => v.id),
  ...LOCAL_FEMALE_VOICES.map((v) => v.id),
]);

const FEMALE_VOICE_SET = new Set<string>(LOCAL_FEMALE_VOICES.map((v) => v.id));

export function isLocalVoice(voice: NarratorVoice): voice is LocalVoiceId {
  return LOCAL_VOICE_SET.has(voice);
}

export function isFemaleVoice(voice: NarratorVoice): boolean {
  return FEMALE_VOICE_SET.has(voice);
}

export type NarrationStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export type NarrationEngineMode = 'local' | 'tts' | 'speech';

export interface NarrationState {
  status: NarrationStatus;
  activeId: string | null;
  completedId: string | null;
  error: string | null;
  voice: NarratorVoice;
  autoNarrate: boolean;
  progress: number; // 0–1
  activeSubtitle: string;
  engine: NarrationEngineMode;
  fallbackCode: string | null;
  modelProgress: number | null; // 0–100 during one-time local download, null when idle/ready
  modelStatus: string;
  localModelReady: boolean;
  modelError: string | null;
}

type Listener = (state: NarrationState) => void;

const VOICE_STORAGE_KEY = 'bible_adventures_66_voice_v2';
const AUTO_NARRATE_KEY = 'bible_adventures_66_autonarrate_v1';
const TTS_COOLDOWN_KEY = 'bible_adventures_66_tts_cooldown_v1';
const LOCAL_MODEL_CACHED_KEY = 'bible_adventures_66_kokoro_cached_v1';

function loadLocalModelCached(): boolean {
  try {
    return localStorage.getItem(LOCAL_MODEL_CACHED_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveLocalModelCached(cached: boolean): void {
  try {
    if (cached) {
      localStorage.setItem(LOCAL_MODEL_CACHED_KEY, 'true');
    } else {
      localStorage.removeItem(LOCAL_MODEL_CACHED_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function loadTtsCooldown(): number {
  try {
    const val = Number(sessionStorage.getItem(TTS_COOLDOWN_KEY) || 0);
    return Number.isFinite(val) && val > Date.now() ? val : 0;
  } catch {
    return 0;
  }
}

function saveTtsCooldown(untilMs: number): void {
  try {
    sessionStorage.setItem(TTS_COOLDOWN_KEY, String(untilMs));
  } catch {
    // ignore storage errors
  }
}

function loadSavedVoice(): NarratorVoice {
  try {
    const val = localStorage.getItem(VOICE_STORAGE_KEY);
    if (val && ALL_NARRATOR_VOICES.some((v) => v.id === val)) {
      return val as NarratorVoice;
    }
  } catch {
    // ignore storage errors
  }
  // Default to unlimited local neural male storyteller (zero API limits!)
  return 'bm_george';
}

function loadAutoNarrate(): boolean {
  try {
    return localStorage.getItem(AUTO_NARRATE_KEY) === 'true';
  } catch {
    return false;
  }
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

function writeAscii(view: DataView, offset: number, str: string): void {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

function pcmSamplesToWavBlob(samples: Float32Array, sampleRate = 24000): Blob {
  const len = samples.length;
  const buffer = new ArrayBuffer(44 + len * 2);
  const view = new DataView(buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + len * 2, true);
  writeAscii(view, 8, 'WAVE');
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeAscii(view, 36, 'data');
  view.setUint32(40, len * 2, true);

  let offset = 44;
  for (let i = 0; i < len; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function float32ToWavBlobUrl(samples: Float32Array, sampleRate = 24000): string {
  return URL.createObjectURL(pcmSamplesToWavBlob(samples, sampleRate));
}

function cleanSpeakableText(rawText: string): string {
  return rawText
    .replace(/\r?\n/g, ' ')
    .replace(/(^|\s)(\d{1,3})([A-Za-z“"‘'])/g, '$1$3')
    .replace(/(^|\n)\s*\d{1,3}[.):\s]+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitIntoSubtitleChunks(rawText: string): string[] {
  const cleaned = cleanSpeakableText(rawText);
  if (!cleaned) return [];
  const sentences = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  if (!sentences) return [cleaned];
  return sentences.map((s) => s.trim()).filter(Boolean);
}

/** Groups sentences into ~190–230 char synthesis chunks for fast first-word playback with zero clipping. */
function splitIntoSynthesisChunks(rawText: string, maxLen = 210): string[] {
  const sentences = splitIntoSubtitleChunks(rawText);
  if (sentences.length === 0) return [];
  const chunks: string[] = [];
  let buf = '';
  for (const s of sentences) {
    if (!buf) {
      buf = s;
    } else if (buf.length + 1 + s.length <= maxLen) {
      buf += ` ${s}`;
    } else {
      chunks.push(buf);
      buf = s;
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

function pickSubtitleAtProgress(chunks: string[], progress: number): string {
  if (chunks.length === 0) return '';
  if (chunks.length === 1) return chunks[0];
  const idx = Math.min(chunks.length - 1, Math.max(0, Math.floor(progress * chunks.length)));
  return chunks[idx];
}

function cancelWebSpeech(): void {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // ignore speech cancel errors
  }
}

function mapCloudVoiceToLocal(voice: NarratorVoice): LocalVoiceId {
  if (isLocalVoice(voice)) return voice;
  if (voice === 'Fenrir') return 'am_fenrir';
  if (voice === 'Puck') return 'am_adam';
  return 'bm_george';
}

interface PendingSynth {
  resolve: (blobUrl: string) => void;
  reject: (err: Error) => void;
}

interface PendingRawSynth {
  resolve: (data: { samples: Float32Array; samplingRate: number }) => void;
  reject: (err: Error) => void;
}

class NarrationManager {
  private audio: HTMLAudioElement | null = null;
  private cache = new Map<string, string>();
  private tempUrls = new Set<string>();
  private listeners = new Set<Listener>();
  private requestToken = 0;
  private activeChunks: string[] = [];
  private activeText = '';
  private speechFallbackUsed = false;
  private ttsCooldownUntil = loadTtsCooldown();

  private worker: Worker | null = null;
  private workerRequestSeq = 1;
  private pendingSynth = new Map<number, PendingSynth>();
  private pendingRawSynth = new Map<number, PendingRawSynth>();
  private preloadWaiters: { resolve: (ok: boolean) => void }[] = [];
  private localModelReady = loadLocalModelCached();
  private preloadInFlight = false;
  private localInitTimedOut = false;
  private audioUnlocked = false;
  private readonly localTtsTimeoutMs = 3000;
  private readonly localReadySynthTimeoutMs = 25000;

  private state: NarrationState = {
    status: 'idle',
    activeId: null,
    completedId: null,
    error: null,
    voice: loadSavedVoice(),
    autoNarrate: loadAutoNarrate(),
    progress: 0,
    activeSubtitle: '',
    engine: isLocalVoice(loadSavedVoice()) ? 'local' : 'tts',
    fallbackCode: null,
    modelProgress: null,
    modelStatus: '',
    localModelReady: loadLocalModelCached(),
    modelError: null,
  };

  public getState(): NarrationState {
    return this.state;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(patch: Partial<NarrationState>): void {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((fn) => fn(this.state));
  }

  public setVoice(voice: NarratorVoice): void {
    try {
      localStorage.setItem(VOICE_STORAGE_KEY, voice);
    } catch {
      // ignore storage errors
    }
    this.stop();
    this.emit({
      voice,
      engine: isLocalVoice(voice) ? 'local' : 'tts',
      error: null,
      fallbackCode: null,
    });
  }

  public setAutoNarrate(enabled: boolean): void {
    try {
      localStorage.setItem(AUTO_NARRATE_KEY, enabled ? 'true' : 'false');
    } catch {
      // ignore storage errors
    }
    this.emit({ autoNarrate: enabled });
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    const worker = new Worker(new URL('../workers/kokoroWorker.ts', import.meta.url), {
      type: 'module',
    });

    worker.onmessage = (event: MessageEvent) => {
      const data = event.data as {
        type: 'progress' | 'ready' | 'audio' | 'error';
        requestId?: number;
        progress?: number;
        statusText?: string;
        samples?: Float32Array;
        samplingRate?: number;
        error?: string;
      };

      if (data.type === 'progress') {
        if (this.localInitTimedOut && !this.preloadInFlight) {
          return;
        }
        this.emit({
          modelProgress: data.progress ?? 0,
          modelStatus: data.statusText ?? 'Loading local voice…',
        });
        return;
      }

      if (data.type === 'ready') {
        this.localModelReady = true;
        this.localInitTimedOut = false;
        this.preloadInFlight = false;
        saveLocalModelCached(true);
        this.emit({
          modelProgress: null,
          modelStatus: '',
          localModelReady: true,
          modelError: null,
        });
        const waiters = this.preloadWaiters.splice(0);
        waiters.forEach((w) => w.resolve(true));
        return;
      }

      if (data.type === 'audio' && typeof data.requestId === 'number' && data.samples) {
        const rawPending = this.pendingRawSynth.get(data.requestId);
        if (rawPending) {
          this.pendingRawSynth.delete(data.requestId);
          rawPending.resolve({
            samples: data.samples,
            samplingRate: data.samplingRate || 24000,
          });
          return;
        }
        const pending = this.pendingSynth.get(data.requestId);
        if (pending) {
          this.pendingSynth.delete(data.requestId);
          const url = float32ToWavBlobUrl(data.samples, data.samplingRate || 24000);
          pending.resolve(url);
        }
        return;
      }

      if (data.type === 'error') {
        if (typeof data.requestId === 'number' && data.requestId > 0) {
          const rawPending = this.pendingRawSynth.get(data.requestId);
          if (rawPending) {
            this.pendingRawSynth.delete(data.requestId);
            rawPending.reject(new Error(data.error || 'Local voice synthesis failed.'));
            return;
          }
          const pending = this.pendingSynth.get(data.requestId);
          if (pending) {
            this.pendingSynth.delete(data.requestId);
            pending.reject(new Error(data.error || 'Local voice synthesis failed.'));
          }
        } else {
          // Global model load error
          this.preloadInFlight = false;
          const errMsg = data.error || 'Local voice engine failed to load.';
          this.emit({
            modelProgress: null,
            modelStatus: '',
            modelError: errMsg,
          });
          this.pendingSynth.forEach((p) => p.reject(new Error(errMsg)));
          this.pendingSynth.clear();
          this.pendingRawSynth.forEach((p) => p.reject(new Error(errMsg)));
          this.pendingRawSynth.clear();
          const waiters = this.preloadWaiters.splice(0);
          waiters.forEach((w) => w.resolve(false));
        }
      }
    };

    worker.onerror = () => {
      this.preloadInFlight = false;
      const errMsg = 'Background voice worker encountered an error.';
      this.emit({ modelProgress: null, modelStatus: '', modelError: errMsg });
      this.pendingSynth.forEach((p) => p.reject(new Error(errMsg)));
      this.pendingSynth.clear();
      this.pendingRawSynth.forEach((p) => p.reject(new Error(errMsg)));
      this.pendingRawSynth.clear();
      const waiters = this.preloadWaiters.splice(0);
      waiters.forEach((w) => w.resolve(false));
    };

    this.worker = worker;
    return worker;
  }

  /**
   * Explicitly downloads and caches the Kokoro-82M neural male voices inside the browser
   * (George, Michael, Fenrir Local, Adam) for unlimited offline storytelling.
   */
  public preloadLocalVoices(force = false): Promise<boolean> {
    if (typeof Worker === 'undefined' || typeof WebAssembly === 'undefined') {
      this.emit({
        modelError: 'This browser does not support WebAssembly offline voices.',
      });
      return Promise.resolve(false);
    }
    if (this.localModelReady && !force) {
      return Promise.resolve(true);
    }
    if (force) {
      this.localModelReady = false;
      saveLocalModelCached(false);
      this.emit({ localModelReady: false });
    }
    this.localInitTimedOut = false;
    const worker = this.ensureWorker();
    return new Promise<boolean>((resolve) => {
      this.preloadWaiters.push({ resolve });
      if (this.preloadInFlight) return;
      this.preloadInFlight = true;
      this.emit({
        modelProgress: 2,
        modelStatus: 'Starting Kokoro-82M offline voice download…',
        modelError: null,
      });
      worker.postMessage({ type: 'preload' });
    });
  }

  /**
   * Synthesizes an entire readable chapter offline using Kokoro-82M (unlimited, zero API quota)
   * and triggers a local `.wav` file download so users can listen anywhere offline.
   */
  public async exportChapterWav(
    text: string,
    fileLabel: string,
    onProgress?: (pct: number, statusText: string) => void
  ): Promise<boolean> {
    if (typeof Worker === 'undefined' || typeof WebAssembly === 'undefined') {
      throw new Error('Offline audio export requires WebAssembly support in your browser.');
    }
    const chunks = splitIntoSynthesisChunks(text, 220);
    if (chunks.length === 0) {
      throw new Error('No readable chapter text available to export.');
    }

    const ready = await this.preloadLocalVoices();
    if (!ready) {
      throw new Error('Download the offline Kokoro-82M voice pack first to save chapter audio.');
    }

    const activeVoice = this.state.voice;
    const localVoice: LocalVoiceId = isLocalVoice(activeVoice)
      ? activeVoice
      : mapCloudVoiceToLocal(activeVoice);
    const speed =
      localVoice === 'bm_george'
        ? 0.92
        : localVoice === 'am_adam' || localVoice === 'af_heart'
        ? 0.95
        : 0.93;

    const worker = this.ensureWorker();
    const parts: Float32Array[] = [];
    let sampleRate = 24000;

    for (let i = 0; i < chunks.length; i++) {
      onProgress?.(
        Math.round((i / chunks.length) * 92),
        `Rendering part ${i + 1} of ${chunks.length}…`
      );
      const requestId = ++this.workerRequestSeq;
      const result = await new Promise<{ samples: Float32Array; samplingRate: number }>(
        (resolve, reject) => {
          this.pendingRawSynth.set(requestId, { resolve, reject });
          worker.postMessage({
            type: 'synthesize',
            requestId,
            text: chunks[i],
            voice: localVoice,
            speed,
          });
        }
      );
      sampleRate = result.samplingRate || 24000;
      parts.push(result.samples);
    }

    onProgress?.(96, 'Saving offline WAV audio…');
    const pauseSamples = Math.round(sampleRate * 0.24);
    const totalLength =
      parts.reduce((sum, p) => sum + p.length, 0) +
      Math.max(0, parts.length - 1) * pauseSamples;
    const merged = new Float32Array(totalLength);
    let cursor = 0;
    parts.forEach((p, idx) => {
      merged.set(p, cursor);
      cursor += p.length;
      if (idx < parts.length - 1) {
        cursor += pauseSamples;
      }
    });

    const blob = pcmSamplesToWavBlob(merged, sampleRate);
    const url = URL.createObjectURL(blob);
    const safeName = `${fileLabel}-${localVoice}`
      .replace(/[^a-z0-9-_]+/gi, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${safeName || 'bible-chapter'}.wav`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // ignore revoke errors
      }
    }, 5000);

    onProgress?.(100, 'Downloaded');
    return true;
  }

  /**
   * Unlocks audio playback synchronously inside a user gesture (critical for Android / mobile Chrome).
   */
  public unlockAudio(): void {
    if (typeof window === 'undefined') return;
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.setAttribute('playsinline', 'true');
      this.audio.preload = 'auto';
    }
    if (!this.audioUnlocked) {
      this.audioUnlocked = true;
      try {
        // Tiny silent WAV data URI unlocks HTMLAudioElement on mobile browsers inside a user tap
        this.audio.src =
          'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
        const p = this.audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (this.state.status === 'idle') {
              this.audio?.pause();
            }
          }).catch(() => {
            // Allow retry on next user gesture
            this.audioUnlocked = false;
          });
        }
      } catch {
        this.audioUnlocked = false;
      }
    }
    try {
      if ('speechSynthesis' in window) {
        // Prime browser voices list early on Chrome / Android
        window.speechSynthesis.getVoices();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      }
    } catch {
      // ignore
    }
  }

  private synthesizeLocalChunk(
    text: string,
    voice: LocalVoiceId,
    timeoutMs = 0
  ): Promise<string> {
    const worker = this.ensureWorker();
    const requestId = ++this.workerRequestSeq;
    return new Promise<string>((resolve, reject) => {
      let settled = false;
      let timer: number | null = null;
      const cleanup = () => {
        if (timer !== null) {
          window.clearTimeout(timer);
          timer = null;
        }
        this.pendingSynth.delete(requestId);
      };

      if (timeoutMs > 0 && typeof window !== 'undefined') {
        timer = window.setTimeout(() => {
          if (settled) return;
          settled = true;
          cleanup();
          reject(new Error(`Local voice timed out after ${timeoutMs}ms`));
        }, timeoutMs);
      }

      this.pendingSynth.set(requestId, {
        resolve: (url) => {
          if (settled) return;
          settled = true;
          cleanup();
          resolve(url);
        },
        reject: (err) => {
          if (settled) return;
          settled = true;
          cleanup();
          reject(err);
        },
      });

      worker.postMessage({
        type: 'synthesize',
        requestId,
        text,
        voice,
        speed:
          voice === 'bm_george'
            ? 0.92
            : voice === 'am_adam' || voice === 'af_heart'
            ? 0.95
            : 0.93,
      });
    });
  }

  private clearTempUrls(): void {
    this.tempUrls.forEach((u) => {
      try {
        URL.revokeObjectURL(u);
      } catch {
        // ignore revoke error
      }
    });
    this.tempUrls.clear();
  }

  public stop(): void {
    this.requestToken++;
    if (this.worker) {
      this.worker.postMessage({ type: 'cancel', requestId: this.workerRequestSeq });
    }
    this.pendingSynth.forEach((p) => p.reject(new Error('Cancelled')));
    this.pendingSynth.clear();

    if (this.audio) {
      this.audio.ontimeupdate = null;
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio.pause();
      try {
        this.audio.currentTime = 0;
      } catch {
        // ignore if media not loaded yet
      }
    }
    this.clearTempUrls();
    cancelWebSpeech();
    this.speechFallbackUsed = false;
    this.activeChunks = [];
    this.emit({
      status: 'idle',
      activeId: null,
      completedId: null,
      error: null,
      progress: 0,
      activeSubtitle: '',
    });
  }

  public togglePause(): void {
    if (
      this.state.engine === 'speech' &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      if (this.state.status === 'playing') {
        window.speechSynthesis.pause();
        this.emit({ status: 'paused' });
      } else if (this.state.status === 'paused') {
        window.speechSynthesis.resume();
        this.emit({ status: 'playing' });
      }
      return;
    }

    if (!this.audio) return;
    if (this.state.status === 'playing') {
      this.audio.pause();
      this.emit({ status: 'paused' });
    } else if (this.state.status === 'paused') {
      this.audio.play().catch(() => {
        this.emit({ status: 'error', error: 'Audio playback was blocked by the browser.' });
      });
      this.emit({ status: 'playing' });
    }
  }

  public async replay(id: string, text: string): Promise<void> {
    this.stop();
    await this.play(id, text);
  }

  private playAudioUrl(url: string, token: number, onTime?: (pct: number) => void): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      if (token !== this.requestToken) {
        reject(new Error('Cancelled'));
        return;
      }
      if (!this.audio) {
        this.audio = new Audio();
      }
      this.audio.ontimeupdate = () => {
        if (token !== this.requestToken || !this.audio) return;
        const dur = this.audio.duration;
        if (Number.isFinite(dur) && dur > 0) {
          onTime?.(Math.min(1, Math.max(0, this.audio.currentTime / dur)));
        }
      };
      this.audio.onended = () => {
        if (token === this.requestToken) resolve();
      };
      this.audio.onerror = () => {
        reject(new Error('Could not play narration audio on this device.'));
      };
      this.audio.src = url;
      this.audio.play().catch(reject);
    });
  }

  /**
   * Streams sentence chunks locally using Kokoro-82M WASM (unlimited, free, cached in browser).
   * Pre-synthesizes the next chunk while the current chunk plays for seamless storytelling!
   */
  private async playWithLocalNeural(
    id: string,
    text: string,
    localVoice: LocalVoiceId,
    token: number,
    fallbackCode: string | null = null
  ): Promise<boolean> {
    if (typeof Worker === 'undefined' || typeof WebAssembly === 'undefined') {
      return false;
    }
    // If neural TTS already timed out and isn't cached/ready yet, skip straight to browser speech in 0ms
    if (this.localInitTimedOut && !this.localModelReady) {
      return false;
    }
    const synthChunks = splitIntoSynthesisChunks(text);
    if (synthChunks.length === 0) return false;

    this.emit({
      status: 'loading',
      activeId: id,
      engine: 'local',
      fallbackCode,
      error: null,
      progress: 0,
      activeSubtitle: synthChunks[0],
      modelProgress: this.localModelReady ? null : 2,
      modelStatus: this.localModelReady ? '' : 'Preparing voice…',
    });

    try {
      // Use a strict 3-second timeout when model isn't downloaded yet so Play never hangs;
      // once downloaded offline, give WASM plenty of headroom to synthesize full passages.
      const firstChunkTimeout = this.localModelReady
        ? this.localReadySynthTimeoutMs
        : this.localTtsTimeoutMs;
      let nextPromise: Promise<string> | null = this.synthesizeLocalChunk(
        synthChunks[0],
        localVoice,
        firstChunkTimeout
      );

      for (let i = 0; i < synthChunks.length; i++) {
        if (token !== this.requestToken) return true;

        const currentUrl = await nextPromise!;
        if (token !== this.requestToken) {
          try {
            URL.revokeObjectURL(currentUrl);
          } catch {
            // ignore
          }
          return true;
        }
        this.tempUrls.add(currentUrl);

        // Kick off background synthesis for the next sentence chunk while this one plays
        if (i + 1 < synthChunks.length) {
          nextPromise = this.synthesizeLocalChunk(synthChunks[i + 1], localVoice);
          nextPromise.catch(() => {
            // Handled when awaited in next iteration
          });
        } else {
          nextPromise = null;
        }

        const chunkText = synthChunks[i];
        const basePct = i / synthChunks.length;
        const spanPct = 1 / synthChunks.length;
        this.emit({
          status: 'playing',
          activeId: id,
          engine: 'local',
          error: null,
          modelProgress: null,
          modelStatus: '',
          progress: basePct,
          activeSubtitle: chunkText,
        });

        await this.playAudioUrl(currentUrl, token, (innerPct) => {
          this.emit({ progress: Math.min(1, basePct + innerPct * spanPct) });
        });

        // Reclaim finished chunk memory promptly on mobile browsers
        this.tempUrls.delete(currentUrl);
        try {
          URL.revokeObjectURL(currentUrl);
        } catch {
          // ignore
        }
      }

      if (token === this.requestToken) {
        this.emit({
          status: 'idle',
          activeId: null,
          completedId: id,
          error: null,
          progress: 1,
          activeSubtitle: '',
        });
      }
      return true;
    } catch (err) {
      if (token !== this.requestToken) return true;
      console.warn('Local neural TTS unavailable or timed out, falling back to browser speech:', err);
      if (!this.localModelReady) {
        this.localInitTimedOut = true;
      }
      this.emit({
        status: 'idle',
        activeId: null,
        modelProgress: null,
        modelStatus: '',
      });
      return false;
    }
  }

  private playWithWebSpeechFallback(id: string, text: string, token: number): boolean {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }
    try {
      cancelWebSpeech();
      const utterance = new SpeechSynthesisUtterance(cleanSpeakableText(text));
      const wantsFemale = isFemaleVoice(this.state.voice);
      utterance.lang = 'en-US';
      utterance.rate = this.state.voice === 'am_adam' || this.state.voice === 'Puck' || wantsFemale ? 0.94 : 0.9;
      utterance.pitch = wantsFemale
        ? 1.04
        : this.state.voice === 'am_fenrir' || this.state.voice === 'Fenrir'
        ? 0.84
        : 0.88;

      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = wantsFemale
        ? voices.find(
            (v) =>
              /en/i.test(v.lang) &&
              /(natural|neural|online)/i.test(v.name) &&
              /(aria|jenny|sonia|emma|libby|clara|samantha|ava|michelle|female)/i.test(v.name)
          ) ??
          voices.find(
            (v) =>
              /en/i.test(v.lang) &&
              /(samantha|victoria|karen|zira|susan|tessa|moira|google uk english female|female|emma|aria)/i.test(
                v.name
              )
          ) ??
          voices.find((v) => /en-US/i.test(v.lang)) ??
          voices.find((v) => /en/i.test(v.lang))
        : voices.find(
            (v) =>
              /en/i.test(v.lang) &&
              /(natural|neural|online)/i.test(v.name) &&
              /(guy|andrew|brian|christopher|ryan|eric|william|daniel|george|male)/i.test(v.name)
          ) ??
          voices.find(
            (v) =>
              /en/i.test(v.lang) &&
              /(google uk english male|daniel|david|mark|alex|matthew|guy|james|male|george|oliver|arthur)/i.test(
                v.name
              )
          ) ??
          voices.find((v) => /en-US/i.test(v.lang)) ??
          voices.find((v) => /en/i.test(v.lang));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      this.activeChunks = splitIntoSubtitleChunks(text);
      this.speechFallbackUsed = true;

      utterance.onboundary = (event) => {
        if (token !== this.requestToken) return;
        const pct = Math.min(1, Math.max(0, event.charIndex / Math.max(1, text.length)));
        this.emit({
          progress: pct,
          activeSubtitle: pickSubtitleAtProgress(this.activeChunks, pct),
        });
      };

      utterance.onend = () => {
        if (token === this.requestToken) {
          this.emit({
            status: 'idle',
            activeId: null,
            completedId: id,
            error: null,
            progress: 1,
            activeSubtitle: '',
          });
        }
      };

      utterance.onerror = (event) => {
        if (token === this.requestToken) {
          const cancelled =
            event?.error === 'canceled' || event?.error === 'interrupted';
          this.emit({
            status: cancelled ? 'idle' : 'error',
            activeId: cancelled ? null : id,
            error: cancelled ? null : 'Narration could not play on this device.',
            activeSubtitle: '',
            modelProgress: null,
            modelStatus: '',
          });
        }
      };

      this.emit({
        status: 'playing',
        activeId: id,
        error: null,
        engine: 'speech',
        progress: 0,
        activeSubtitle: this.activeChunks[0] ?? '',
        modelProgress: null,
        modelStatus: '',
      });

      // Chrome / Android fix: ensure speechSynthesis is not silently paused
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      this.emit({
        status: 'idle',
        activeId: null,
        modelProgress: null,
        modelStatus: '',
      });
      return false;
    }
  }

  /**
   * Immediately cancels any pending neural load and switches straight to browser speech playback.
   */
  public fallbackToBrowserSpeechNow(id: string, text: string): void {
    const trimmed = text.trim();
    if (!trimmed) return;
    this.unlockAudio();
    this.localInitTimedOut = true;
    this.stop();
    const token = ++this.requestToken;
    this.activeText = trimmed;
    this.activeChunks = splitIntoSubtitleChunks(trimmed);
    const fellBack = this.playWithWebSpeechFallback(id, trimmed, token);
    if (!fellBack) {
      this.emit({
        status: 'idle',
        activeId: null,
        modelProgress: null,
        modelStatus: '',
        error: 'Device speech synthesis is unavailable in this browser.',
      });
    }
  }

  public async play(id: string, text: string): Promise<void> {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (this.state.activeId === id && this.state.status === 'paused') {
      this.togglePause();
      return;
    }
    if (this.state.activeId === id && this.state.status === 'playing') {
      this.togglePause();
      return;
    }

    this.unlockAudio();
    this.stop();
    const token = ++this.requestToken;
    const voice = this.state.voice;
    this.activeText = trimmed;
    this.activeChunks = splitIntoSubtitleChunks(trimmed);
    this.speechFallbackUsed = false;

    // 1. If a Local Unlimited neural voice is selected, try WASM with a 3s timeout, then instant browser speech
    if (isLocalVoice(voice)) {
      const ok = await this.playWithLocalNeural(id, trimmed, voice, token, null);
      if (ok || token !== this.requestToken) return;
      const fellBack = this.playWithWebSpeechFallback(id, trimmed, token);
      if (fellBack) return;
      this.emit({
        status: 'idle',
        activeId: null,
        modelProgress: null,
        modelStatus: '',
        error: 'Narration could not play on this device.',
      });
      return;
    }

    // 2. Otherwise try Cloud Studio Gemini TTS (/api/tts), automatically failing over to Local Unlimited neural
    const cacheKey = `${voice}::${trimmed}`;
    this.emit({
      status: 'loading',
      activeId: id,
      completedId: null,
      error: null,
      engine: 'tts',
      fallbackCode: null,
      progress: 0,
      activeSubtitle: this.activeChunks[0] ?? '',
    });

    try {
      let blobUrl = this.cache.get(cacheKey);
      if (!blobUrl) {
        if (Date.now() < this.ttsCooldownUntil) {
          const okLocal = await this.playWithLocalNeural(
            id,
            trimmed,
            mapCloudVoiceToLocal(voice),
            token,
            'RATE_LIMITED'
          );
          if (okLocal || token !== this.requestToken) return;
          const fellBack = this.playWithWebSpeechFallback(id, trimmed, token);
          if (fellBack) return;
          throw new Error('Voice narration is paused briefly on the device.');
        }

        if (this.cache.size >= 8) {
          const oldestKey = this.cache.keys().next().value;
          if (oldestKey) {
            const oldUrl = this.cache.get(oldestKey);
            if (oldUrl) {
              try {
                URL.revokeObjectURL(oldUrl);
              } catch {
                // ignore
              }
            }
            this.cache.delete(oldestKey);
          }
        }

        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: trimmed, voice }),
        });

        const data = (await response.json().catch(() => ({}))) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
          fallback?: string;
          code?: string;
          retryAfterSeconds?: number;
        };

        if (token !== this.requestToken) return;

        if (response.status === 429 || data.fallback === 'browser') {
          const serverSecs = Number(data.retryAfterSeconds || 120);
          const clientSecs = Math.min(120, Math.max(30, serverSecs));
          this.ttsCooldownUntil = Date.now() + clientSecs * 1000;
          saveTtsCooldown(this.ttsCooldownUntil);
          const okLocal = await this.playWithLocalNeural(
            id,
            trimmed,
            mapCloudVoiceToLocal(voice),
            token,
            data.code || 'RATE_LIMITED'
          );
          if (okLocal || token !== this.requestToken) return;
          const fellBack = this.playWithWebSpeechFallback(id, trimmed, token);
          if (fellBack) return;
          throw new Error(data.error || 'Voice narration switched to device speech.');
        }

        if (!response.ok || !data.audioBase64) {
          throw new Error(data.error || 'Unable to generate narration audio.');
        }

        blobUrl = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
        this.cache.set(cacheKey, blobUrl);
      }

      if (token !== this.requestToken) return;

      this.emit({
        status: 'playing',
        activeId: id,
        error: null,
        engine: 'tts',
        activeSubtitle: this.activeChunks[0] ?? '',
      });

      await this.playAudioUrl(blobUrl, token, (pct) => {
        this.emit({
          progress: pct,
          activeSubtitle: pickSubtitleAtProgress(this.activeChunks, pct),
        });
      });

      if (token === this.requestToken) {
        this.emit({
          status: 'idle',
          activeId: null,
          completedId: id,
          error: null,
          progress: 1,
          activeSubtitle: '',
        });
      }
    } catch (err: unknown) {
      if (token !== this.requestToken) return;
      const okLocal = await this.playWithLocalNeural(
        id,
        trimmed,
        mapCloudVoiceToLocal(voice),
        token,
        'UNAVAILABLE'
      );
      if (okLocal || token !== this.requestToken) return;
      const fellBack = this.playWithWebSpeechFallback(id, trimmed, token);
      if (fellBack) return;

      const message =
        err instanceof Error ? err.message : 'Narration failed to load. Please try again.';
      this.emit({ status: 'error', error: message, activeSubtitle: '' });
    }
  }

  public retryStudioVoice(id: string, text: string): Promise<void> {
    this.ttsCooldownUntil = 0;
    this.localInitTimedOut = false;
    try {
      sessionStorage.removeItem(TTS_COOLDOWN_KEY);
    } catch {
      // ignore storage errors
    }
    this.emit({ fallbackCode: null });
    return this.replay(id, text);
  }

  /**
   * Stops playback, cancels Web Speech synthesis, and revokes cached audio Blob URLs to reclaim mobile RAM.
   * Keeps the loaded Kokoro worker alive across chapters so there is never a repeat download!
   */
  public releaseCache(): void {
    this.stop();
    if (this.audio) {
      this.audio.src = '';
      this.audio.load();
    }
    this.cache.forEach((blobUrl) => {
      try {
        URL.revokeObjectURL(blobUrl);
      } catch {
        // ignore revoke error
      }
    });
    this.cache.clear();
  }
}

export const narrationManager = new NarrationManager();
SceneManager.registerAudioCleanup(() => narrationManager.releaseCache());
