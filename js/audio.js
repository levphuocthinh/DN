// Bộ tổng hợp âm thanh retro nhẹ bằng Web Audio API (không cần file mp3 ngoài)
window.GameAudio = (() => {
  let ctx = null;
  let muted = false;
  let bgmTimer = null;
  let currentTrack = null;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function playTone(freq, duration = 0.1, type = 'triangle', volume = 0.08, slideTo = null) {
    if (muted) return;
    ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  function playSfx(name) {
    if (muted) return;
    switch (name) {
      case 'blip':
        playTone(540 + Math.random() * 70, 0.035, 'square', 0.025);
        break;
      case 'select':
        playTone(660, 0.07, 'triangle', 0.06, 880);
        break;
      case 'confirm':
        playTone(523, 0.08, 'triangle', 0.07);
        setTimeout(() => playTone(784, 0.12, 'triangle', 0.07), 70);
        break;
      case 'step':
        playTone(145 + Math.random() * 25, 0.035, 'triangle', 0.022);
        break;
      case 'heal':
        playTone(523, 0.1, 'sine', 0.07);
        setTimeout(() => playTone(659, 0.1, 'sine', 0.07), 80);
        setTimeout(() => playTone(784, 0.16, 'sine', 0.07), 160);
        break;
      case 'door':
        playTone(300, 0.09, 'triangle', 0.055, 210);
        break;
      case 'horn_hit':
        // Tiếng còi xe "bíp bíp!" gấp gáp + tiếng phanh thắng khi va chạm ngoài đường
        playTone(440, 0.11, 'sawtooth', 0.075);
        setTimeout(() => playTone(520, 0.14, 'sawtooth', 0.075), 95);
        setTimeout(() => playTone(130, 0.18, 'triangle', 0.09, 75), 140);
        break;
    }
  }

  // Nhạc nền êm dịu kiểu đời thường Đà Nẵng
  const tracks = {
    home: {
      tempo: 500,
      notes: [261.6, 329.6, 392.0, 329.6, 293.7, 349.2, 440.0, 349.2, 246.9, 329.6, 392.0, 493.9, 261.6, 0, 392.0, 0]
    },
    street: {
      tempo: 420,
      notes: [329.6, 392.0, 440.0, 392.0, 523.3, 440.0, 392.0, 0, 293.7, 349.2, 392.0, 440.0, 329.6, 392.0, 261.6, 0]
    }
  };

  function playBgm(trackName) {
    if (currentTrack === trackName && bgmTimer) return;
    stopBgm();
    currentTrack = trackName;
    const track = tracks[trackName];
    if (!track) return;

    let step = 0;
    bgmTimer = setInterval(() => {
      if (muted) return;
      const note = track.notes[step % track.notes.length];
      if (note > 0) {
        playTone(note, 0.34, 'sine', 0.028);
      }
      step++;
    }, track.tempo);
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    currentTrack = null;
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  function isMuted() {
    return muted;
  }

  return { playSfx, playBgm, stopBgm, toggleMute, isMuted };
})();
