import * as Tone from 'tone';

class SoundEngine {
  private muted = false;
  private initialized = false;
  private synth: Tone.PolySynth | null = null;

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    return this.muted;
  }

  private async ensureReady(): Promise<boolean> {
    if (this.muted) return false;
    try {
      if (Tone.getContext().state !== 'running') {
        await Tone.start();
      }
      if (!this.initialized) {
        this.synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'triangle' },
          envelope: { attack: 0.01, decay: 0.12, sustain: 0.1, release: 0.2 },
        }).toDestination();
        this.synth.volume.value = -10;
        this.initialized = true;
      }
      return true;
    } catch {
      return false;
    }
  }

  public async playJump(): Promise<void> {
    if (!(await this.ensureReady()) || !this.synth) return;
    const now = Tone.now();
    this.synth.triggerAttackRelease('C4', '16n', now);
    this.synth.triggerAttackRelease('G4', '16n', now + 0.05);
  }

  public async playGem(): Promise<void> {
    if (!(await this.ensureReady()) || !this.synth) return;
    const now = Tone.now();
    this.synth.triggerAttackRelease('E5', '16n', now);
    this.synth.triggerAttackRelease('B5', '16n', now + 0.06);
  }

  public async playLaunch(): Promise<void> {
    if (!(await this.ensureReady()) || !this.synth) return;
    const now = Tone.now();
    this.synth.triggerAttackRelease('G3', '16n', now);
    this.synth.triggerAttackRelease('D4', '16n', now + 0.04);
  }

  public async playShoot(): Promise<void> {
    if (!(await this.ensureReady()) || !this.synth) return;
    this.synth.triggerAttackRelease('A4', '32n');
  }

  public async playPrasasti(): Promise<void> {
    if (!(await this.ensureReady()) || !this.synth) return;
    const now = Tone.now();
    this.synth.triggerAttackRelease('D5', '16n', now);
    this.synth.triggerAttackRelease('F#5', '16n', now + 0.07);
    this.synth.triggerAttackRelease('A5', '8n', now + 0.14);
  }

  public async playCorrect(): Promise<void> {
    if (!(await this.ensureReady()) || !this.synth) return;
    const now = Tone.now();
    this.synth.triggerAttackRelease(['C5', 'E5', 'G5'], '8n', now);
    this.synth.triggerAttackRelease(['E5', 'G5', 'C6'], '4n', now + 0.12);
  }

  public async playWrong(): Promise<void> {
    if (!(await this.ensureReady()) || !this.synth) return;
    const now = Tone.now();
    this.synth.triggerAttackRelease('Eb3', '8n', now);
    this.synth.triggerAttackRelease('C3', '4n', now + 0.12);
  }

  public async playVictory(): Promise<void> {
    if (!(await this.ensureReady()) || !this.synth) return;
    const now = Tone.now();
    this.synth.triggerAttackRelease('C5', '8n', now);
    this.synth.triggerAttackRelease('E5', '8n', now + 0.1);
    this.synth.triggerAttackRelease('G5', '8n', now + 0.2);
    this.synth.triggerAttackRelease(['C5', 'E5', 'G5', 'C6'], '2n', now + 0.32);
  }
}

export const soundEngine = new SoundEngine();
