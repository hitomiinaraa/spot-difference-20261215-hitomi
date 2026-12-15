// Second Glance - every sound is synthesised with WebAudio; no audio files.
// A soft gallery ambience pad sits under chimes, buzzes and fanfares.

export class GalleryAudio {
  constructor() {
    this.context = null;
    this.master = null;
    this.ambientNodes = [];
    this.muted = false;
    this.started = false;
  }

  // Browsers only allow audio after a user gesture, so this is called from
  // the first click or key press rather than at page load.
  ensureStarted() {
    if (this.started) {
      if (this.context && this.context.state === 'suspended') this.context.resume();
      return;
    }
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    this.context = new AudioCtor();
    this.master = this.context.createGain();
    this.master.gain.value = this.muted ? 0 : 0.9;
    const compressor = this.context.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.ratio.value = 6;
    this.master.connect(compressor);
    compressor.connect(this.context.destination);
    this.started = true;
    this.startAmbience();
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.9, this.context.currentTime, 0.05);
    }
  }

  toggleMuted() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  // A slow, warm two-note pad with a gentle filter sweep, like a quiet room.
  startAmbience() {
    if (!this.context || this.ambientNodes.length > 0) return;
    const ctx = this.context;
    const padGain = ctx.createGain();
    padGain.gain.value = 0.035;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    filter.Q.value = 0.6;
    padGain.connect(filter);
    filter.connect(this.master);
    const roots = [196, 246.94, 293.66];
    for (const frequency of roots) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = frequency;
      osc.detune.value = (Math.random() - 0.5) * 6;
      osc.connect(padGain);
      osc.start();
      this.ambientNodes.push(osc);
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 190;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    this.ambientNodes.push(lfo);
  }

  tone(frequency, { type = 'sine', duration = 0.3, gain = 0.16, delay = 0, slideTo = null } = {}) {
    if (!this.context || this.muted) return;
    const ctx = this.context;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(gain, start + 0.015);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(envelope);
    envelope.connect(this.master);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  noiseBurst({ duration = 0.18, gain = 0.08, delay = 0, frequency = 900 } = {}) {
    if (!this.context || this.muted) return;
    const ctx = this.context;
    const start = ctx.currentTime + delay;
    const frames = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    filter.Q.value = 0.9;
    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(gain, start);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter);
    filter.connect(envelope);
    envelope.connect(this.master);
    source.start(start);
  }

  // A bright three-note chime; higher streaks climb the scale.
  playFound(streak = 1) {
    const base = 659.25 * Math.pow(2, Math.min(streak - 1, 6) / 12);
    this.tone(base, { type: 'sine', duration: 0.42, gain: 0.18 });
    this.tone(base * 1.25, { type: 'sine', duration: 0.46, gain: 0.16, delay: 0.07 });
    this.tone(base * 1.5, { type: 'triangle', duration: 0.55, gain: 0.15, delay: 0.14 });
    this.noiseBurst({ duration: 0.12, gain: 0.03, frequency: 5200 });
  }

  playWrong() {
    this.tone(196, { type: 'square', duration: 0.22, gain: 0.055, slideTo: 147 });
    this.tone(185, { type: 'square', duration: 0.26, gain: 0.045, delay: 0.05, slideTo: 138 });
  }

  playHint() {
    for (let i = 0; i < 5; i++) {
      this.tone(880 * Math.pow(2, i / 12), {
        type: 'sine', duration: 0.34, gain: 0.07, delay: i * 0.06,
      });
    }
    this.noiseBurst({ duration: 0.3, gain: 0.025, frequency: 6800 });
  }

  playClick() {
    this.tone(523.25, { type: 'triangle', duration: 0.12, gain: 0.07 });
  }

  playLocked() {
    this.tone(311, { type: 'triangle', duration: 0.16, gain: 0.08 });
    this.tone(233, { type: 'triangle', duration: 0.22, gain: 0.08, delay: 0.1 });
  }

  playLevelComplete(stars = 3) {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((frequency, index) => {
      this.tone(frequency, {
        type: 'triangle', duration: 0.7, gain: 0.15, delay: index * 0.11,
      });
      this.tone(frequency / 2, {
        type: 'sine', duration: 0.8, gain: 0.07, delay: index * 0.11,
      });
    });
    for (let i = 0; i < stars; i++) {
      this.tone(1567.98, { type: 'sine', duration: 0.5, gain: 0.1, delay: 0.62 + i * 0.16 });
    }
    this.noiseBurst({ duration: 0.5, gain: 0.035, delay: 0.2, frequency: 7400 });
  }

  playGalleryComplete() {
    const melody = [392, 523.25, 659.25, 783.99, 659.25, 880, 1046.5, 1318.5];
    melody.forEach((frequency, index) => {
      this.tone(frequency, {
        type: 'triangle', duration: 0.85, gain: 0.14, delay: index * 0.17,
      });
    });
    this.tone(261.63, { type: 'sine', duration: 2.2, gain: 0.08, delay: 0.4 });
    this.tone(392, { type: 'sine', duration: 2.2, gain: 0.06, delay: 0.4 });
  }

  playTick() {
    this.tone(1174.66, { type: 'sine', duration: 0.07, gain: 0.045 });
  }
}
