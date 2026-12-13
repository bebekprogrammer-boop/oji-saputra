/**
 * Romantic Soundtrack Controller
 * Plays the custom studio-mastered piano & strings MP3 via HTML5 Audio
 * for guaranteed rich, audible playback across mobile & desktop browsers,
 * paired with gentle Web Audio chimes for interactive feedback.
 */

const TRACK_URL = '/src/assets/audio/romantic_birthday.mp3';

class RomanticMusicController {
  private audio: HTMLAudioElement | null = null;
  private sfxCtx: AudioContext | null = null;
  private fadeTimer: number | null = null;
  private playing = false;
  private listeners = new Set<(playing: boolean) => void>();

  private notify() {
    this.listeners.forEach((cb) => cb(this.playing));
  }

  subscribe(cb: (playing: boolean) => void): () => void {
    this.listeners.add(cb);
    cb(this.playing);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(TRACK_URL);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.78;
      el.addEventListener('play', () => {
        this.playing = true;
        this.notify();
      });
      el.addEventListener('pause', () => {
        this.playing = false;
        this.notify();
      });
      this.audio = el;
    }
    return this.audio;
  }

  async start(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;

    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }

    if (!audio.paused) {
      audio.volume = 0.8;
      this.playing = true;
      this.notify();
      return true;
    }

    try {
      audio.volume = 0.15;
      await audio.play();
      this.playing = true;
      this.notify();

      // Smooth 1-second swell to lush audible volume
      let v = 0.15;
      this.fadeTimer = window.setInterval(() => {
        v = Math.min(0.82, v + 0.08);
        if (this.audio) this.audio.volume = v;
        if (v >= 0.82 && this.fadeTimer !== null) {
          window.clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
      }, 90);
      return true;
    } catch {
      this.playing = false;
      this.notify();
      return false;
    }
  }

  stop() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    this.playing = false;
    this.notify();
  }

  getPlaying(): boolean {
    return this.playing;
  }

  /** Delicate acoustic chime SFX for page flips and passcode unlock */
  playChime(variant: 'page' | 'success' | 'gentle-wrong' = 'page') {
    if (typeof window === 'undefined') return;
    try {
      if (!this.sfxCtx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        this.sfxCtx = new AudioCtx();
      }
      const ctx = this.sfxCtx;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;

      const triggerTone = (freq: number, delay: number, dur: number, vol: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.0001, now + delay);
        gain.gain.linearRampToValueAtTime(vol, now + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur + 0.05);
      };

      if (variant === 'success') {
        triggerTone(587.33, 0, 0.55, 0.12); // D5
        triggerTone(739.99, 0.09, 0.65, 0.12); // F#5
        triggerTone(880.0, 0.18, 0.85, 0.14); // A5
        triggerTone(1174.66, 0.28, 1.1, 0.12); // D6
      } else if (variant === 'gentle-wrong') {
        triggerTone(349.23, 0, 0.22, 0.09);
        triggerTone(311.13, 0.12, 0.3, 0.08);
      } else {
        triggerTone(659.25, 0, 0.24, 0.055);
      }
    } catch {
      // Non-fatal if SFX context unavailable
    }
  }
}

export const romanticMusic = new RomanticMusicController();
