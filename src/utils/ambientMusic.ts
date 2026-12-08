/**
 * Web Audio API 기반의 잔잔한 갤러리 배경음악(펠트 피아노 앰비언트)
 * - 페이지 진입 시 즉시 재생을 시도하며, 모바일 브라우저의 자동재생 정책으로 차단된 경우
 *   사용자의 첫 화면 터치/클릭 순간 자동으로 오디오 컨텍스트를 활성화해 즉시 재생합니다.
 */

interface NoteStep {
  freq: number;
  duration: number;
  gain: number;
  delayBeats: number;
}

const PROGRESSION: NoteStep[][] = [
  // Measure 1: Fmaj7
  [
    { freq: 174.61, duration: 3.4, gain: 0.16, delayBeats: 0 },
    { freq: 261.63, duration: 2.6, gain: 0.11, delayBeats: 0.7 },
    { freq: 329.63, duration: 2.4, gain: 0.1, delayBeats: 1.45 },
    { freq: 440.0, duration: 2.6, gain: 0.12, delayBeats: 2.2 },
    { freq: 392.0, duration: 1.8, gain: 0.08, delayBeats: 3.1 },
  ],
  // Measure 2: Dm9
  [
    { freq: 146.83, duration: 3.4, gain: 0.16, delayBeats: 0 },
    { freq: 220.0, duration: 2.5, gain: 0.1, delayBeats: 0.75 },
    { freq: 329.63, duration: 2.5, gain: 0.11, delayBeats: 1.5 },
    { freq: 349.23, duration: 2.2, gain: 0.1, delayBeats: 2.25 },
    { freq: 523.25, duration: 2.4, gain: 0.09, delayBeats: 3.05 },
  ],
  // Measure 3: Bbmaj7
  [
    { freq: 116.54, duration: 3.5, gain: 0.17, delayBeats: 0 },
    { freq: 174.61, duration: 2.6, gain: 0.11, delayBeats: 0.7 },
    { freq: 220.0, duration: 2.4, gain: 0.1, delayBeats: 1.45 },
    { freq: 293.66, duration: 2.5, gain: 0.11, delayBeats: 2.2 },
    { freq: 349.23, duration: 2.0, gain: 0.09, delayBeats: 3.05 },
  ],
  // Measure 4: C6
  [
    { freq: 130.81, duration: 3.4, gain: 0.16, delayBeats: 0 },
    { freq: 196.0, duration: 2.5, gain: 0.1, delayBeats: 0.75 },
    { freq: 220.0, duration: 2.3, gain: 0.09, delayBeats: 1.5 },
    { freq: 329.63, duration: 2.4, gain: 0.11, delayBeats: 2.25 },
    { freq: 293.66, duration: 2.0, gain: 0.08, delayBeats: 3.1 },
  ],
  // Measure 5: Am7
  [
    { freq: 110.0, duration: 3.5, gain: 0.16, delayBeats: 0 },
    { freq: 164.81, duration: 2.5, gain: 0.1, delayBeats: 0.7 },
    { freq: 196.0, duration: 2.4, gain: 0.1, delayBeats: 1.45 },
    { freq: 261.63, duration: 2.4, gain: 0.11, delayBeats: 2.2 },
    { freq: 329.63, duration: 2.1, gain: 0.09, delayBeats: 3.0 },
  ],
  // Measure 6: Dm7
  [
    { freq: 146.83, duration: 3.4, gain: 0.16, delayBeats: 0 },
    { freq: 220.0, duration: 2.5, gain: 0.11, delayBeats: 0.75 },
    { freq: 261.63, duration: 2.4, gain: 0.1, delayBeats: 1.5 },
    { freq: 349.23, duration: 2.5, gain: 0.11, delayBeats: 2.25 },
    { freq: 440.0, duration: 2.1, gain: 0.09, delayBeats: 3.05 },
  ],
  // Measure 7: Gm7
  [
    { freq: 98.0, duration: 3.5, gain: 0.17, delayBeats: 0 },
    { freq: 146.83, duration: 2.6, gain: 0.11, delayBeats: 0.7 },
    { freq: 174.61, duration: 2.4, gain: 0.1, delayBeats: 1.45 },
    { freq: 233.08, duration: 2.4, gain: 0.11, delayBeats: 2.2 },
    { freq: 293.66, duration: 2.0, gain: 0.09, delayBeats: 3.05 },
  ],
  // Measure 8: C9sus4 -> resolve
  [
    { freq: 130.81, duration: 3.6, gain: 0.16, delayBeats: 0 },
    { freq: 196.0, duration: 2.7, gain: 0.11, delayBeats: 0.75 },
    { freq: 233.08, duration: 2.4, gain: 0.1, delayBeats: 1.5 },
    { freq: 293.66, duration: 2.4, gain: 0.1, delayBeats: 2.3 },
    { freq: 329.63, duration: 2.6, gain: 0.1, delayBeats: 3.15 },
  ],
];

class GalleryAmbientPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private measureIndex = 0;
  private playing = false;

  private readonly beatSeconds = 0.88;

  private ensureContext() {
    if (this.ctx) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0;

    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.value = 1150;
    toneFilter.Q.value = 0.7;

    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.36;

    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.24;

    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 820;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.28;

    toneFilter.connect(master);
    toneFilter.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayFilter.connect(wetGain);
    wetGain.connect(master);

    master.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = master;
    this.filterNode = toneFilter;
  }

  private playFeltNote(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number
  ) {
    if (!this.ctx || !this.filterNode) return;

    const oscMain = this.ctx.createOscillator();
    const oscWarm = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    oscMain.type = 'triangle';
    oscMain.frequency.setValueAtTime(freq, startTime);

    oscWarm.type = 'sine';
    oscWarm.frequency.setValueAtTime(freq * 2, startTime);

    const warmMix = this.ctx.createGain();
    warmMix.gain.value = 0.16;

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(peakGain * 0.42, startTime + 0.45);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscMain.connect(noteGain);
    oscWarm.connect(warmMix);
    warmMix.connect(noteGain);
    noteGain.connect(this.filterNode);

    oscMain.start(startTime);
    oscWarm.start(startTime);
    oscMain.stop(startTime + duration + 0.05);
    oscWarm.stop(startTime + duration + 0.05);
  }

  private scheduleMeasure() {
    if (!this.ctx || !this.playing) return;

    const measure = PROGRESSION[this.measureIndex % PROGRESSION.length];
    const baseTime = this.ctx.currentTime + 0.06;

    measure.forEach((step) => {
      const noteStart = baseTime + step.delayBeats * this.beatSeconds;
      this.playFeltNote(step.freq, noteStart, step.duration, step.gain);
    });

    this.measureIndex = (this.measureIndex + 1) % PROGRESSION.length;
    const measureMs = 4 * this.beatSeconds * 1000;
    this.timerId = window.setTimeout(() => this.scheduleMeasure(), measureMs);
  }

  public async start(): Promise<boolean> {
    try {
      this.ensureContext();
      if (!this.ctx || !this.masterGain) return false;

      if (this.ctx.state === 'suspended') {
        // 사용자 제스처 없이 호출된 경우 resume()이 보류될 수 있으므로 타임아웃과 함께 상태 확인
        await Promise.race([
          this.ctx.resume(),
          new Promise<void>((resolve) => window.setTimeout(resolve, 150)),
        ]);
      }

      if (this.ctx.state !== 'running') {
        this.playing = false;
        return false;
      }

      if (this.playing) return true;
      this.playing = true;

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.55, now + 1.1);

      this.scheduleMeasure();
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const galleryMusic = new GalleryAmbientPlayer();
