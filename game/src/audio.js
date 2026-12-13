import { random } from './random.js';

let audioCtx = null;
let muted = false;

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

export function setMuted(val) {
  muted = val;
}

export function getMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function playTone(freq, type, duration, vol = 0.1, freqEnd = null) {
  if (muted) return;
  initAudio();
  if (!audioCtx) return;

  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(10, freqEnd), audioCtx.currentTime + duration);
    }
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Ignore audio errors if blocked by browser policy
  }
}

export function playCast() {
  if (muted) return;
  initAudio();
  if (!audioCtx) return;
  try {
    // Whoosh noise / ramped tone
    const bufferSize = audioCtx.sampleRate * 0.3;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(300, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.25);
    filter.Q.value = 3;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    noise.start();
    noise.stop(audioCtx.currentTime + 0.3);
  } catch (e) {}
}

export function playPlop() {
  playTone(180, 'sine', 0.15, 0.2, 70);
}

export function playTick() {
  playTone(600, 'triangle', 0.05, 0.05);
}

export function playBite() {
  if (muted) return;
  initAudio();
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  playTone(440, 'sine', 0.2, 0.2);
  setTimeout(() => playTone(880, 'sine', 0.3, 0.25), 100);
}

export function playReelClick() {
  playTone(900, 'square', 0.03, 0.04);
}

export function playSplash() {
  if (muted) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const bufferSize = audioCtx.sampleRate * 0.4;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.4);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    noise.start();
    noise.stop(audioCtx.currentTime + 0.4);
  } catch (e) {}
}

export function playSnap() {
  playTone(120, 'sawtooth', 0.25, 0.3, 40);
}

export function playCatch() {
  if (muted) return;
  initAudio();
  if (!audioCtx) return;
  const notes = [523.25, 659.25, 783.99, 1046.50];
  notes.forEach((freq, idx) => {
    setTimeout(() => playTone(freq, 'triangle', 0.25, 0.15), idx * 90);
  });
}

export function playCoin() {
  if (muted) return;
  initAudio();
  if (!audioCtx) return;
  playTone(987.77, 'sine', 0.12, 0.15);
  setTimeout(() => playTone(1318.51, 'sine', 0.2, 0.2), 80);
}

export function playBuy() {
  playCatch();
}

export function playError() {
  playTone(150, 'sawtooth', 0.2, 0.2, 100);
}
