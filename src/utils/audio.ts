// Procedural Web Audio API sound effects (zero external assets required)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(): void {
    this.playTone(520, 0.08, 'sine', 0.05);
  }

  public playJump(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.14);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playDayUnlocked(day: number): void {
    // Ascending pentatonic chord brightening with each Creation Day
    const base = 261.63 * Math.pow(1.06, day - 1);
    const notes = [base, base * 1.25, base * 1.5, base * 2];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.85, idx % 2 === 0 ? 'triangle' : 'sine', 0.07, idx * 0.09);
    });
  }

  public playCorrect(): void {
    this.playTone(523.25, 0.25, 'sine', 0.08, 0);
    this.playTone(659.25, 0.35, 'triangle', 0.08, 0.09);
  }

  public playIncorrect(): void {
    this.playTone(230, 0.22, 'sawtooth', 0.04, 0);
    this.playTone(196, 0.3, 'triangle', 0.05, 0.1);
  }

  public playTaskComplete(): void {
    const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
    chord.forEach((freq, i) => {
      this.playTone(freq, 1.4, i < 3 ? 'triangle' : 'sine', 0.065, i * 0.09);
    });
  }
}

export const soundEngine = new SoundEngine();
