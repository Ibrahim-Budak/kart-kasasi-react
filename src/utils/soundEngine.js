class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setEnabled(val) {
    this.enabled = val;
  }

  playTone({ freq = 440, type = 'sine', duration = 0.15, gain = 0.15, endFreq = null }) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gainNode.gain.setValueAtTime(gain, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  sistemBaslat() {
    this.playTone({ freq: 140, endFreq: 520, type: 'sawtooth', duration: 0.55, gain: 0.18 });
    setTimeout(() => {
      this.playTone({ freq: 660, type: 'sine', duration: 0.25, gain: 0.15 });
    }, 250);
  }

  carkSesi() {
    this.playTone({ freq: 240, endFreq: 160, type: 'triangle', duration: 0.08, gain: 0.2 });
  }

  klavyeSesi() {
    this.playTone({ freq: 720, type: 'square', duration: 0.035, gain: 0.06 });
  }

  geriSayimSesi() {
    this.playTone({ freq: 880, type: 'sine', duration: 0.12, gain: 0.16 });
  }

  hataSesi() {
    this.playTone({ freq: 150, endFreq: 95, type: 'sawtooth', duration: 0.35, gain: 0.22 });
  }

  dogruSesi() {
    this.playTone({ freq: 523.25, type: 'sine', duration: 0.15, gain: 0.18 });
    setTimeout(() => {
      this.playTone({ freq: 783.99, type: 'sine', duration: 0.25, gain: 0.18 });
    }, 120);
  }

  kapiAcilmaSesi() {
    this.playTone({ freq: 90, endFreq: 210, type: 'sawtooth', duration: 0.7, gain: 0.2 });
    setTimeout(() => this.dogruSesi(), 350);
  }

  finalSesi() {
    const notalar = [523.25, 659.25, 783.99, 1046.5];
    notalar.forEach((n, idx) => {
      setTimeout(() => {
        this.playTone({ freq: n, type: 'triangle', duration: 0.35, gain: 0.18 });
      }, idx * 140);
    });
  }
}

export const soundEngine = new SoundEngine();