// Web Audio API Sound Effects + Ambient Studio Pad + Narration Controller
// Works seamlessly over both http:// and file:// protocols.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.sfxVolume = 0.55;
    this.voiceVolume = 1.0;
    this.ambientEnabled = false;
    this.ambientGain = null;
    this.ambientNodes = [];
    this.muted = false;

    this.audio = new Audio();
    this.audio.preload = "auto";
    this.playbackRate = 1.0;

    // Fallback SpeechSynthesis state (only used if MP3 fails to load)
    this.usingFallbackSpeech = false;
    this.fallbackTimer = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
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
        this.muted || !this.ambientEnabled ? 0.0001 : 0.035,
        this.ctx.currentTime,
        0.15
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
        filter.frequency.value = 420;
        filter.Q.value = 0.8;

        master.connect(filter);
        filter.connect(ctx.destination);
        this.ambientGain = master;

        // Warm low-volume studio pad (C2 + G2 + D3 + E3 detuned sines/triangles)
        const freqs = [65.41, 98.0, 146.83, 164.81];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.value = f;
          osc.detune.value = (idx - 1.5) * 4;
          g.gain.value = idx === 0 ? 0.35 : 0.18;
          osc.connect(g);
          g.connect(master);
          osc.start();
          this.ambientNodes.push(osc);
        });
      }
      if (!this.muted) {
        this.ambientGain.gain.setTargetAtTime(0.035, ctx.currentTime, 0.4);
      }
    } else if (this.ambientGain) {
      this.ambientGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    }
  }

  // Synthesized Studio Sound Effects
  playSfx(type = "click") {
    if (this.muted || this.sfxVolume <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.sfxVolume * 0.22;

    const tone = (freq, dur, wave = "sine", delay = 0, gainMul = 1, slideTo = null) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + delay);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + delay + dur);
      }
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.linearRampToValueAtTime(vol * gainMul, now + delay + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    };

    switch (type) {
      case "click":
        tone(680, 0.055, "triangle", 0, 0.55, 420);
        break;
      case "cue":
        // Soft subtle studio cue pop
        tone(523.25, 0.09, "sine", 0, 0.38, 659.25);
        break;
      case "transition":
        // Clean rising studio chord
        tone(392.0, 0.18, "sine", 0, 0.45);
        tone(523.25, 0.22, "sine", 0.06, 0.45);
        tone(659.25, 0.26, "triangle", 0.12, 0.35);
        break;
      case "success":
        // Crisp positive chime
        tone(523.25, 0.14, "sine", 0, 0.65);
        tone(659.25, 0.16, "sine", 0.07, 0.65);
        tone(783.99, 0.26, "sine", 0.14, 0.7);
        break;
      case "error":
        // Guard rejection / alarm
        tone(220, 0.14, "sawtooth", 0, 0.45, 165);
        tone(175, 0.18, "sawtooth", 0.1, 0.45, 130);
        break;
      case "collision":
        // Race-condition / oversell alert
        tone(440, 0.1, "square", 0, 0.4, 240);
        tone(330, 0.12, "square", 0.09, 0.45, 160);
        tone(220, 0.18, "sawtooth", 0.18, 0.45, 110);
        break;
      case "webhook":
        // Crisp incoming packet ping
        tone(880, 0.07, "sine", 0, 0.45, 1174);
        break;
      case "lock":
        // Tactile DB lock click
        tone(320, 0.06, "triangle", 0, 0.55, 640);
        tone(640, 0.08, "sine", 0.05, 0.4);
        break;
      case "complete":
        tone(523.25, 0.15, "sine", 0, 0.6);
        tone(659.25, 0.15, "sine", 0.08, 0.6);
        tone(783.99, 0.18, "sine", 0.16, 0.6);
        tone(1046.5, 0.35, "sine", 0.24, 0.7);
        break;
      default:
        tone(540, 0.06, "sine", 0, 0.4);
    }
  }
}

window.SoundEngine = SoundEngine;
