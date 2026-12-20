// Organic Studio Sound Engine (Web Audio API) + Narration Controller
// Soft, filtered acoustic-style UI sounds & warm breathing ambient pad (zero harsh 8-bit beeps).

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterSfxBus = null;
    this.noiseBuffer = null;
    this.sfxVolume = 0.5;
    this.voiceVolume = 1.0;
    this.ambientEnabled = false;
    this.ambientGain = null;
    this.ambientNodes = [];
    this.muted = false;

    this.audio = new Audio();
    this.audio.preload = "auto";
    this.audio.playsInline = true;
    this.playbackRate = 1.0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
        // Warm master low-pass bus so every UI sound feels tactile & soft
        const lpf = this.ctx.createBiquadFilter();
        lpf.type = "lowpass";
        lpf.frequency.value = 3400;
        lpf.Q.value = 0.5;
        lpf.connect(this.ctx.destination);
        this.masterSfxBus = lpf;

        // Precompute short pink-ish noise buffer for airy silk whooshes
        const len = this.ctx.sampleRate * 0.6;
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.029;
          b1 = 0.985 * b1 + white * 0.032;
          b2 = 0.950 * b2 + white * 0.048;
          data[i] = (b0 + b1 + b2 + white * 0.02) * 0.85;
        }
        this.noiseBuffer = buf;
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setVoiceVolume(val) {
    this.voiceVolume = Math.max(0, Math.min(1, val));
    this.audio.volume = this.muted ? 0 : this.voiceVolume;
  }

  setSfxVolume(val) {
    this.sfxVolume = Math.max(0, Math.min(1, val));
  }

  setMuted(m) {
    this.muted = !!m;
    this.audio.volume = this.muted ? 0 : this.voiceVolume;
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(
        this.muted || !this.ambientEnabled ? 0.0001 : 0.028,
        this.ctx.currentTime,
        0.2
      );
    }
  }

  setPlaybackRate(rate) {
    this.playbackRate = rate;
    this.audio.playbackRate = rate;
  }

  toggleAmbient(enabled) {
    this.ambientEnabled = enabled;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (enabled) {
      if (this.ambientNodes.length === 0) {
        const master = ctx.createGain();
        master.gain.value = 0.0001;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 340;
        filter.Q.value = 0.6;

        // Gentle LFO breathing on filter cutoff
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = "sine";
        lfo.frequency.value = 0.09;
        lfoGain.gain.value = 90;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();

        master.connect(filter);
        filter.connect(ctx.destination);
        this.ambientGain = master;

        // Warm lo-fi Cmaj9 voicing (C2, G2, D3, E3, B3) — pure sine warmth
        const freqs = [65.41, 98.0, 146.83, 164.81, 246.94];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = f;
          osc.detune.value = (idx - 2) * 3.5;
          g.gain.value = idx === 0 ? 0.34 : 0.14;
          osc.connect(g);
          g.connect(master);
          osc.start();
          this.ambientNodes.push(osc);
        });
      }
      if (!this.muted) {
        this.ambientGain.gain.setTargetAtTime(0.028, ctx.currentTime, 0.6);
      }
    } else if (this.ambientGain) {
      this.ambientGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.35);
    }
  }

  // Organic Acoustic-Style Studio Sound Effects
  playSfx(type = "click") {
    if (this.muted || this.sfxVolume <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterSfxBus) return;

    const now = ctx.currentTime;
    const vol = this.sfxVolume * 0.18;

    // Warm Rhodes / marimba-like note (sine fundamental + soft 2nd harmonic)
    const warmNote = (freq, dur, delay = 0, gainMul = 1, slideTo = null) => {
      const t0 = now + delay;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g = ctx.createGain();
      const g2 = ctx.createGain();

      osc1.type = "sine";
      osc2.type = "sine";
      osc1.frequency.setValueAtTime(freq, t0);
      osc2.frequency.setValueAtTime(freq * 2, t0);
      if (slideTo) {
        osc1.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
        osc2.frequency.exponentialRampToValueAtTime(slideTo * 2, t0 + dur);
      }

      g2.gain.value = 0.14; // Subtle natural overtone
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol * gainMul, t0 + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      osc1.connect(g);
      osc2.connect(g2);
      g2.connect(g);
      g.connect(this.masterSfxBus);

      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + dur + 0.03);
      osc2.stop(t0 + dur + 0.03);
    };

    // Soft filtered air whoosh (for smooth scene transitions)
    const airWhoosh = (dur = 0.24, centerFreq = 780, gainMul = 0.45) => {
      if (!this.noiseBuffer) return;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(centerFreq * 0.6, now);
      bp.frequency.exponentialRampToValueAtTime(centerFreq * 1.4, now + dur);
      bp.Q.value = 1.6;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol * gainMul, now + dur * 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterSfxBus);
      src.start(now);
      src.stop(now + dur + 0.02);
    };

    switch (type) {
      case "click":
        // Soft tactile wooden tap
        warmNote(420, 0.045, 0, 0.45, 290);
        break;
      case "cue":
        // Ultra-subtle warm page-turn air + gentle marimba harmonic
        airWhoosh(0.14, 950, 0.28);
        warmNote(523.25, 0.11, 0.01, 0.28);
        break;
      case "transition":
        // Silk whoosh + warm open fifth chord
        airWhoosh(0.26, 720, 0.42);
        warmNote(329.63, 0.28, 0.02, 0.38);
        warmNote(493.88, 0.32, 0.08, 0.34);
        break;
      case "success":
        // Warm acoustic Rhodes major-7th chime
        warmNote(440.0, 0.22, 0, 0.55);
        warmNote(554.37, 0.26, 0.06, 0.52);
        warmNote(659.25, 0.34, 0.12, 0.55);
        break;
      case "error":
        // Soft muted low wood thud (gentle, non-harsh)
        warmNote(185, 0.14, 0, 0.6, 138);
        warmNote(148, 0.18, 0.08, 0.5, 118);
        break;
      case "collision":
        // Distinct double muted bass thump for race-condition demo
        warmNote(220, 0.13, 0, 0.65, 140);
        warmNote(165, 0.2, 0.09, 0.65, 105);
        break;
      case "webhook":
        // Clean soft glass droplet ping
        warmNote(698.46, 0.12, 0, 0.42, 880);
        break;
      case "lock":
        // Crisp organic mechanical latch
        warmNote(280, 0.055, 0, 0.55, 440);
        warmNote(523.25, 0.1, 0.045, 0.38);
        break;
      case "complete":
        // Warm resolving studio cadence
        warmNote(392.0, 0.26, 0, 0.5);
        warmNote(493.88, 0.28, 0.08, 0.5);
        warmNote(587.33, 0.32, 0.16, 0.52);
        warmNote(783.99, 0.48, 0.24, 0.55);
        break;
      default:
        warmNote(440, 0.06, 0, 0.35);
    }
  }
}

window.SoundEngine = SoundEngine;
