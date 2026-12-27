// Unified Male / Female Narrator Voice service wrapping our unlimited Kokoro-82M worker
// (with strict 3-second timeout + instant browser speechSynthesis fallback & mobile unlock).
import {
  NarratorVoice,
  narrationManager,
} from '../utils/narration';

export type NarratorGender = 'male' | 'female';

export const KOKORO_INIT_TIMEOUT_MS = 3000;

export interface NarratorOptions {
  clipId?: string;
  gender?: NarratorGender;
  onEnd?: () => void;
  onError?: (err: string) => void;
}

export interface NarratorVoiceState {
  gender: NarratorGender;
  isSpeaking: boolean;
  isLoading: boolean;
  activeClipId: string | null;
  usingFallback: boolean;
}

type Listener = (state: NarratorVoiceState) => void;

const GENDER_STORAGE_KEY = 'bible_adventures_66_narrator_gender_v1';
const LAST_MALE_VOICE_KEY = 'bible_adventures_66_last_male_voice_v1';
const LAST_FEMALE_VOICE_KEY = 'bible_adventures_66_last_female_voice_v1';

const FEMALE_DEFAULT_VOICE: NarratorVoice = 'af_heart';
const MALE_DEFAULT_VOICE: NarratorVoice = 'bm_george';

const FEMALE_IDS = new Set<string>(['af_heart', 'af_bella', 'bf_emma', 'af_nova']);

function loadSavedGender(): NarratorGender {
  try {
    return localStorage.getItem(GENDER_STORAGE_KEY) === 'female' ? 'female' : 'male';
  } catch {
    return 'male';
  }
}

class NarratorVoiceService {
  private gender: NarratorGender = loadSavedGender();
  private isMuted = false;
  private listeners = new Set<Listener>();
  private unsubManager: (() => void) | null = null;
  private state: NarratorVoiceState = {
    gender: this.gender,
    isSpeaking: false,
    isLoading: false,
    activeClipId: null,
    usingFallback: false,
  };

  constructor() {
    // Keep gender synced with narrationManager voice selection
    const initialVoice = narrationManager.getState().voice;
    if (FEMALE_IDS.has(initialVoice)) {
      this.gender = 'female';
      this.state = { ...this.state, gender: 'female' };
    } else if (this.gender === 'female') {
      narrationManager.setVoice(this.getPreferredVoice('female'));
    }

    if (typeof window !== 'undefined') {
      this.unsubManager = narrationManager.subscribe((nState) => {
        const nextGender: NarratorGender = FEMALE_IDS.has(nState.voice) ? 'female' : 'male';
        if (nextGender !== this.gender) {
          this.gender = nextGender;
          try {
            localStorage.setItem(GENDER_STORAGE_KEY, nextGender);
          } catch {
            // ignore storage errors
          }
        }
        this.state = {
          gender: this.gender,
          isSpeaking: nState.status === 'playing',
          isLoading: nState.status === 'loading',
          activeClipId: nState.activeId,
          usingFallback: nState.engine === 'speech',
        };
        this.notify();
      });
    }
  }

  public dispose(): void {
    this.unsubManager?.();
    this.unsubManager = null;
  }

  private getPreferredVoice(gender: NarratorGender): NarratorVoice {
    try {
      const key = gender === 'female' ? LAST_FEMALE_VOICE_KEY : LAST_MALE_VOICE_KEY;
      const saved = localStorage.getItem(key);
      if (saved) {
        if (gender === 'female' && FEMALE_IDS.has(saved)) return saved as NarratorVoice;
        if (gender === 'male' && !FEMALE_IDS.has(saved)) return saved as NarratorVoice;
      }
    } catch {
      // ignore
    }
    return gender === 'female' ? FEMALE_DEFAULT_VOICE : MALE_DEFAULT_VOICE;
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn(this.state));
  }

  public getGender(): NarratorGender {
    return this.gender;
  }

  public getState(): NarratorVoiceState {
    return this.state;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Synchronously unlocks audio playback inside a user gesture for Android / mobile Chrome.
   */
  public unlockAudio(): void {
    narrationManager.unlockAudio();
  }

  /**
   * Immediately switches an active loading narration straight to browser speechSynthesis.
   */
  public fallbackToBrowserSpeechNow(clipId: string, text: string): void {
    if (this.isMuted) return;
    narrationManager.fallbackToBrowserSpeechNow(clipId, text);
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (muted) this.stop();
  }

  public setGender(gender: NarratorGender): void {
    const currentVoice = narrationManager.getState().voice;
    try {
      if (FEMALE_IDS.has(currentVoice)) {
        localStorage.setItem(LAST_FEMALE_VOICE_KEY, currentVoice);
      } else {
        localStorage.setItem(LAST_MALE_VOICE_KEY, currentVoice);
      }
      localStorage.setItem(GENDER_STORAGE_KEY, gender);
    } catch {
      // ignore storage errors
    }

    this.gender = gender;
    const nextVoice = this.getPreferredVoice(gender);
    narrationManager.setVoice(nextVoice);
    this.state = { ...this.state, gender };
    this.notify();
  }

  public toggleGender(): NarratorGender {
    const next: NarratorGender = this.gender === 'male' ? 'female' : 'male';
    this.setGender(next);
    return next;
  }

  public async speak(text: string, clipIdOrOptions?: string | NarratorOptions): Promise<void> {
    const trimmed = text.trim();
    const options = typeof clipIdOrOptions === 'object' ? clipIdOrOptions : undefined;
    if (!trimmed || this.isMuted) {
      options?.onEnd?.();
      return;
    }

    // Unlock audio synchronously inside the user gesture before any async neural TTS call
    narrationManager.unlockAudio();

    if (options?.gender && options.gender !== this.gender) {
      this.setGender(options.gender);
    }

    const id =
      typeof clipIdOrOptions === 'string'
        ? clipIdOrOptions
        : options?.clipId || `narr_${Date.now()}`;

    try {
      await narrationManager.play(id, trimmed);
      options?.onEnd?.();
    } catch (err) {
      options?.onError?.(err instanceof Error ? err.message : String(err));
    }
  }

  public stop(): void {
    narrationManager.stop();
  }
}

export const narratorVoice = new NarratorVoiceService();
