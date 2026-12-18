/**
 * Optional maritime audio manager.
 * Remains muted by default and only initializes Web Audio on explicit unmute.
 */
class VoyageAudioManager {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private swellSource: AudioBufferSourceNode | null = null;
  private lfoOscillator: OscillatorNode | null = null;
  private isInitialized = false;

  private initContext(): boolean {
    if (typeof window === 'undefined') return false;
    if (this.isInitialized && this.context) return true;

    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(ctx.destination);

    // Subtle ocean-swell noise buffer (2s seamless loop) for Phase 1 audio readiness
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 0.32;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.14;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 90;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    source.connect(filter);
    filter.connect(masterGain);

    source.start();
    lfo.start();

    this.context = ctx;
    this.masterGain = masterGain;
    this.swellSource = source;
    this.lfoOscillator = lfo;
    this.isInitialized = true;
    return true;
  }

  public async setMuted(muted: boolean): Promise<void> {
    if (muted) {
      if (this.context && this.masterGain) {
        const now = this.context.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0, now, 0.15);
      }
      return;
    }

    if (!this.initContext() || !this.context || !this.masterGain) {
      return;
    }

    if (this.context.state === 'suspended') {
      await this.context.resume();
    }

    const now = this.context.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.18, now, 0.25);
  }

  public dispose(): void {
    try {
      this.swellSource?.stop();
      this.lfoOscillator?.stop();
      void this.context?.close();
    } catch {
      // Ignore cleanup errors if context is already closed
    } finally {
      this.context = null;
      this.masterGain = null;
      this.swellSource = null;
      this.lfoOscillator = null;
      this.isInitialized = false;
    }
  }
}

export const voyageAudioManager = new VoyageAudioManager();
