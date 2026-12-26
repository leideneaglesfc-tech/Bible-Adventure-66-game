// Client-side storytelling narration engine backed by /api/tts (Gemini natural male voices)
// with synced subtitles, replay, auto-narration, and safe Web Speech API fallback.
import { SceneManager } from '../engine/SceneManager';

export type NarratorVoice = 'Charon' | 'Fenrir' | 'Puck';

export interface VoiceOption {
  id: NarratorVoice;
  label: string;
  description: string;
}

export const MALE_NARRATOR_VOICES: VoiceOption[] = [
  { id: 'Charon', label: 'Charon', description: 'Deep & warm storyteller' },
  { id: 'Fenrir', label: 'Fenrir', description: 'Rich & resonant voice' },
  { id: 'Puck', label: 'Puck', description: 'Clear & gentle narrator' },
];

export type NarrationStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export type NarrationEngineMode = 'tts' | 'speech';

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
}

type Listener = (state: NarrationState) => void;

const VOICE_STORAGE_KEY = 'bible_adventures_66_voice_v1';
const AUTO_NARRATE_KEY = 'bible_adventures_66_autonarrate_v1';
const TTS_COOLDOWN_KEY = 'bible_adventures_66_tts_cooldown_v1';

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
    if (val === 'Charon' || val === 'Fenrir' || val === 'Puck') return val;
  } catch {
    // ignore storage errors
  }
  return 'Charon';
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

function splitIntoSubtitleChunks(rawText: string): string[] {
  const cleaned = rawText
    .replace(/\r?\n/g, ' ')
    .replace(/(^|\s)\d{1,3}(?=[A-Za-z“"‘'])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return [];
  const sentences = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  if (!sentences) return [cleaned];
  return sentences.map((s) => s.trim()).filter(Boolean);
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

class NarrationManager {
  private audio: HTMLAudioElement | null = null;
  private cache = new Map<string, string>();
  private listeners = new Set<Listener>();
  private requestToken = 0;
  private activeChunks: string[] = [];
  private activeText = '';
  private speechFallbackUsed = false;
  private ttsCooldownUntil = loadTtsCooldown();
  private state: NarrationState = {
    status: 'idle',
    activeId: null,
    completedId: null,
    error: null,
    voice: loadSavedVoice(),
    autoNarrate: loadAutoNarrate(),
    progress: 0,
    activeSubtitle: '',
    engine: 'tts',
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
    this.emit({ voice, error: null });
  }

  public setAutoNarrate(enabled: boolean): void {
    try {
      localStorage.setItem(AUTO_NARRATE_KEY, enabled ? 'true' : 'false');
    } catch {
      // ignore storage errors
    }
    this.emit({ autoNarrate: enabled });
  }

  public stop(): void {
    this.requestToken++;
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
    if (this.state.engine === 'speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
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

  private playWithWebSpeechFallback(id: string, text: string, token: number): boolean {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }
    try {
      cancelWebSpeech();
      const utterance = new SpeechSynthesisUtterance(
        text.replace(/(^|\s)\d{1,3}(?=[A-Za-z“"‘'])/g, '$1')
      );
      utterance.lang = 'en-US';
      const voicePreset =
        this.state.voice === 'Charon'
          ? { rate: 0.9, pitch: 0.88 }
          : this.state.voice === 'Fenrir'
          ? { rate: 0.93, pitch: 0.82 }
          : { rate: 0.95, pitch: 0.98 };
      utterance.rate = voicePreset.rate;
      utterance.pitch = voicePreset.pitch;

      const voices = window.speechSynthesis.getVoices();
      const preferredMale =
        voices.find((v) => /en/i.test(v.lang) && /(google uk english male|daniel|david|mark|alex|matthew|guy|james|male|george|oliver|arthur)/i.test(v.name)) ??
        voices.find((v) => /en-US/i.test(v.lang)) ??
        voices.find((v) => /en/i.test(v.lang));
      if (preferredMale) {
        utterance.voice = preferredMale;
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

      utterance.onerror = () => {
        if (token === this.requestToken) {
          this.emit({
            status: 'error',
            error: 'Narration could not play on this device.',
            activeSubtitle: '',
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
      });
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      return false;
    }
  }

  public async play(id: string, text: string): Promise<void> {
    const trimmed = text.trim();
    if (!trimmed) return;

    // Clicking play on currently active paused clip resumes it
    if (this.state.activeId === id && this.state.status === 'paused') {
      this.togglePause();
      return;
    }
    // Clicking play on currently playing clip pauses it
    if (this.state.activeId === id && this.state.status === 'playing') {
      this.togglePause();
      return;
    }

    this.stop();
    const token = ++this.requestToken;
    const voice = this.state.voice;
    const cacheKey = `${voice}::${trimmed}`;
    this.activeText = trimmed;
    this.activeChunks = splitIntoSubtitleChunks(trimmed);
    this.speechFallbackUsed = false;

    this.emit({
      status: 'loading',
      activeId: id,
      completedId: null,
      error: null,
      engine: 'tts',
      progress: 0,
      activeSubtitle: this.activeChunks[0] ?? '',
    });

    try {
      let blobUrl = this.cache.get(cacheKey);
      if (!blobUrl) {
        // Avoid calling /api/tts while rate-limit cooldown is active
        if (Date.now() < this.ttsCooldownUntil) {
          const fellBack = this.playWithWebSpeechFallback(id, trimmed, token);
          if (fellBack) return;
          throw new Error('Voice narration is paused briefly on the device.');
        }

        // Keep client-side audio blob cache small for mobile RAM safety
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
          retryAfterSeconds?: number;
        };

        if (token !== this.requestToken) return;

        if (response.status === 429 || data.fallback === 'browser') {
          const secs = Math.max(60, Number(data.retryAfterSeconds || 900));
          this.ttsCooldownUntil = Date.now() + secs * 1000;
          saveTtsCooldown(this.ttsCooldownUntil);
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

      if (!this.audio) {
        this.audio = new Audio();
      }
      this.audio.ontimeupdate = () => {
        if (token !== this.requestToken || !this.audio) return;
        const dur = this.audio.duration;
        if (Number.isFinite(dur) && dur > 0) {
          const pct = Math.min(1, Math.max(0, this.audio.currentTime / dur));
          this.emit({
            progress: pct,
            activeSubtitle: pickSubtitleAtProgress(this.activeChunks, pct),
          });
        }
      };
      this.audio.onended = () => {
        if (this.state.activeId === id) {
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
      this.audio.onerror = () => {
        if (this.state.activeId === id && !this.speechFallbackUsed) {
          const fellBack = this.playWithWebSpeechFallback(id, this.activeText, token);
          if (!fellBack) {
            this.emit({
              status: 'error',
              error: 'Could not play narration audio on this device.',
              activeSubtitle: '',
            });
          }
        }
      };

      this.audio.src = blobUrl;
      await this.audio.play();
      if (token === this.requestToken) {
        this.emit({
          status: 'playing',
          activeId: id,
          error: null,
          engine: 'tts',
          activeSubtitle: this.activeChunks[0] ?? '',
        });
      }
    } catch (err: unknown) {
      if (token !== this.requestToken) return;
      // Seamless fallback to device speech synthesis if /api/tts is unavailable
      const fellBack = this.playWithWebSpeechFallback(id, trimmed, token);
      if (fellBack) return;

      const message =
        err instanceof Error ? err.message : 'Narration failed to load. Please try again.';
      this.emit({ status: 'error', error: message, activeSubtitle: '' });
    }
  }

  /**
   * Stops playback, cancels Web Speech synthesis, and revokes all cached audio Blob URLs to reclaim mobile RAM.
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
