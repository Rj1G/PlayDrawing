// Sound effects + background music (expo-audio). Sab kuch try/catch me hai, taaki audio fail hone par app na ruke.
let createAudioPlayer = null;
try {
  createAudioPlayer = require('expo-audio').createAudioPlayer;
} catch (e) {
  createAudioPlayer = null;
}

const state = { sound: true, music: false, click: null, success: null, bgm: null };

function make(src, opts) {
  try {
    return createAudioPlayer ? createAudioPlayer(src, opts) : null;
  } catch (e) {
    return null;
  }
}

function replay(p) {
  if (!p) return;
  try {
    p.seekTo(0);
    p.play();
  } catch (e) {
    /* ignore */
  }
}

export function playTap() {
  if (!state.sound) return;
  if (!state.click) state.click = make(require('../../assets/sounds/click.wav'));
  replay(state.click);
}

export function playSuccess() {
  if (!state.sound) return;
  if (!state.success) state.success = make(require('../../assets/sounds/success.wav'));
  replay(state.success);
}

export function setSoundEnabled(on) {
  state.sound = !!on;
}

export function setMusicEnabled(on) {
  state.music = !!on;
  try {
    if (on) {
      if (!state.bgm) {
        state.bgm = make(require('../../assets/sounds/music.wav'));
        if (state.bgm) {
          state.bgm.loop = true;
          state.bgm.volume = 0.35;
        }
      }
      if (state.bgm) state.bgm.play();
    } else if (state.bgm) {
      state.bgm.pause();
    }
  } catch (e) {
    /* ignore */
  }
}
