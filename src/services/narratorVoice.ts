export type NarratorGender = 'male' | 'female';

export interface NarratorOptions {
  gender?: NarratorGender;
  rate?: number;   // Default 0.92 for warm, reverent pacing
  pitch?: number;  // Adjusted automatically by gender if omitted
  onEnd?: () => void;
  onError?: (err: string) => void;
}

class BibleNarratorService {
  private synth: SpeechSynthesis | null =
    typeof window !== 'undefined' && 'speechSynthesis' in window
      ? window.speechSynthesis
      : null;

  private voices: SpeechSynthesisVoice[] = [];
  private selectedGender: NarratorGender = 'male';
  private isMuted: boolean = false;

  constructor() {
    if (this.synth) {
      this.loadVoices();
      if (typeof this.synth.onvoiceschanged !== 'undefined') {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices(): void {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
  }

  private pickVoice(gender: NarratorGender): SpeechSynthesisVoice | null {
    if (this.voices.length === 0) this.loadVoices();

    const englishVoices = this.voices.filter((v) =>
      v.lang.toLowerCase().startsWith('en')
    );
    const pool = englishVoices.length > 0 ? englishVoices : this.voices;

    const maleKeywords = [
      'male', 'david', 'daniel', 'james', 'george', 'mark', 'guy', 'arthur', 'christopher', 'en-gb-x-gbd', 'en-us-x-iom'
    ];
    const femaleKeywords = [
      'female', 'samantha', 'victoria', 'zira', 'hazel', 'susan', 'aria', 'jenny', 'karen', 'moira', 'en-gb-x-gba', 'en-us-x-sfg'
    ];

    const keywords = gender === 'male' ? maleKeywords : femaleKeywords;

    const matched = pool.find((voice) => {
      const name = voice.name.toLowerCase();
      return keywords.some((kw) => name.includes(kw));
    });

    return matched || pool[0] || null;
  }

  public setGender(gender: NarratorGender): void {
    this.selectedGender = gender;
  }

  public getGender(): NarratorGender {
    return this.selectedGender;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (muted) this.stop();
  }

  public speak(text: string, options: NarratorOptions = {}): void {
    if (!this.synth || this.isMuted || !text.trim()) {
      options.onEnd?.();
      return;
    }

    // Cancel any active speech first to prevent overlapping or Android memory buildup
    this.stop();

    const gender = options.gender ?? this.selectedGender;
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = this.pickVoice(gender);

    if (voice) {
      utterance.voice = voice;
    }

    // Warm storytelling cadence + subtle pitch fallback if device only has one generic voice
    utterance.rate = options.rate ?? 0.92;
    utterance.pitch = options.pitch ?? (gender === 'male' ? 0.9 : 1.12);
    utterance.volume = 1.0;

    utterance.onend = () => {
      options.onEnd?.();
    };

    utterance.onerror = (event) => {
      if (event.error !== 'interrupted' && event.error !== 'canceled') {
        options.onError?.(event.error);
      }
    };

    this.synth.speak(utterance);
  }

  public pause(): void {
    if (this.synth && this.synth.speaking && !this.synth.paused) {
      this.synth.pause();
    }
  }

  public resume(): void {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
    }
  }

  public stop(): void {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const narratorVoice = new BibleNarratorService();

