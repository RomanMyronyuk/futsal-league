// Timer signals: generated beeps (Web Audio, no sound files) + vibration.
// Browsers only allow audio after a user gesture, so call unlockAudio() from a click
// (e.g. "Почати матч" / "Продовжити"). iPhone Safari has no vibration API.

type AudioContextCtor = typeof AudioContext;
let ctx: AudioContext | null = null;

const getContext = (): AudioContext | null => {
  if (ctx) return ctx;
  const Ctor: AudioContextCtor | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioContextCtor }).webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  return ctx;
};

/** Must be called from a user gesture before signals can be heard. */
export const unlockAudio = () => {
  const c = getContext();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
};

const tone = (c: AudioContext, start: number, duration: number, freq: number, opts: { trill?: boolean } = {}) => {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = opts.trill ? 'square' : 'sine';
  osc.frequency.value = freq;
  if (opts.trill) {
    // referee-whistle warble
    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    lfo.frequency.value = 28;
    lfoGain.gain.value = 70;
    lfo.connect(lfoGain).connect(osc.frequency);
    lfo.start(start);
    lfo.stop(start + duration);
  }
  // soft attack/release to avoid clicks
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(opts.trill ? 0.25 : 0.5, start + 0.02);
  gain.gain.setValueAtTime(opts.trill ? 0.25 : 0.5, start + duration - 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(c.destination);
  osc.start(start);
  osc.stop(start + duration);
};

const vibrate = (pattern: number[]) => {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // not supported
  }
};

/** One minute left: two short high beeps. */
export const playOneMinuteSignal = () => {
  vibrate([200, 120, 200]);
  const c = getContext();
  if (!c) return;
  const t = c.currentTime + 0.05;
  tone(c, t, 0.15, 880);
  tone(c, t + 0.28, 0.15, 880);
};

/** Time is up: final whistle, short-short-long. */
export const playTimeUpSignal = () => {
  vibrate([500, 150, 500, 150, 1200]);
  const c = getContext();
  if (!c) return;
  const t = c.currentTime + 0.05;
  tone(c, t, 0.35, 2100, { trill: true });
  tone(c, t + 0.5, 0.35, 2100, { trill: true });
  tone(c, t + 1.0, 1.2, 2100, { trill: true });
};
