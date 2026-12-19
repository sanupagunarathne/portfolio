// Synthesized sound effects for the whole site. No audio files are downloaded.
// Everything stays silent until the visitor turns sound on, and Web Audio only
// starts after a deliberate click or key press (browser autoplay rules).

export type SoundName =
  | "hover" | "click" | "link" | "toggleOn" | "toggleOff" | "open" | "close"
  | "explosion" | "whoosh" | "chime" | "success" | "drop" | "pop" | "thud"
  | "tear" | "tick" | "pluck" | "zap" | "flutter" | "screech" | "crumble" | "shuffle" | "swell" | "thunder";

export type SoundOptions = {
  /** 0–1 loudness multiplier. */
  volume?: number;
  /** -1 (left) to 1 (right). */
  pan?: number;
  /** Pitch multiplier, or a frequency in Hz for "tick" and "pluck". */
  pitch?: number;
};

let enabled = false;
let context: AudioContext | null = null;
let master: GainNode | null = null;
let reverb: ConvolverNode | null = null;
let noise: AudioBuffer | null = null;
let brown: AudioBuffer | null = null;
const lastPlayed = new Map<SoundName, number>();

// Minimum spacing per sound, so dragging or fast simulations never machine-gun.
const spacing: Partial<Record<SoundName, number>> = {
  hover: .06, click: .04, link: .04, tick: .018, pluck: .03, tear: .05, drop: .05, pop: .05,
  thud: .08, flutter: .25, crumble: .3, whoosh: .12, explosion: .8, thunder: 2.5, chime: .12, success: .2,
};

export function soundEnabled() { return enabled; }

export function setSoundEnabled(value: boolean) {
  enabled = value;
  if (value) unlockSound();
}

export function unlockSound() {
  if (!enabled || typeof window === "undefined") return;
  try {
    if (!context) build();
    if (context && context.state === "suspended") void context.resume().catch(() => {});
  } catch { /* Audio support is optional. */ }
}

export function closeSound() {
  void context?.close().catch(() => {});
  context = master = reverb = noise = brown = null;
}

function build() {
  const ctx = new AudioContext();
  const out = ctx.createGain();
  out.gain.value = .55;
  // A gentle limiter keeps layered effects (an explosion plus clicks) from clipping.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -14; limiter.knee.value = 10; limiter.ratio.value = 6;
  limiter.attack.value = .003; limiter.release.value = .2;
  out.connect(limiter); limiter.connect(ctx.destination);

  // One second of white noise, reused by every noisy effect.
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  // A small synthetic room: decaying noise as an impulse response.
  const length = Math.floor(ctx.sampleRate * 1.6);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const d = impulse.getChannelData(channel);
    for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = .22;
  room.connect(wet); wet.connect(out);

  // Four seconds of brown noise (integrated white noise): the deep, soft texture of thunder.
  const deep = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const d = deep.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }

  context = ctx; master = out; reverb = room; noise = buffer; brown = deep;
}

type Bus = { ctx: AudioContext; at: number; input: AudioNode; send: (amount: number) => AudioNode };

function bus(options: SoundOptions, length: number): Bus | null {
  const ctx = context;
  if (!enabled || !ctx || !master || ctx.state !== "running" || document.hidden) return null;
  const at = ctx.currentTime + .005;
  const level = ctx.createGain();
  level.gain.value = Math.max(0, Math.min(1.5, options.volume ?? 1));
  const panner = ctx.createStereoPanner();
  panner.pan.value = Math.max(-1, Math.min(1, options.pan ?? 0));
  level.connect(panner); panner.connect(master);
  const sends: GainNode[] = [];
  const send = (amount: number) => {
    const g = ctx.createGain(); g.gain.value = amount;
    g.connect(reverb!); sends.push(g);
    return g;
  };
  // Tear the graph down once the effect has rung out.
  setTimeout(() => { level.disconnect(); panner.disconnect(); for (const g of sends) g.disconnect(); }, (length + 1.8) * 1000);
  return { ctx, at, input: level, send };
}

function envelope(ctx: AudioContext, at: number, peak: number, attack: number, decay: number) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + attack);
  g.gain.exponentialRampToValueAtTime(.0001, at + attack + decay);
  return g;
}

function tone(b: Bus, type: OscillatorType, from: number, to: number, at: number, peak: number, attack: number, decay: number, wet = 0) {
  const osc = b.ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), at + attack + decay);
  const g = envelope(b.ctx, at, peak, attack, decay);
  osc.connect(g); g.connect(b.input);
  if (wet) g.connect(b.send(wet));
  osc.start(at); osc.stop(at + attack + decay + .02);
}

function hiss(b: Bus, filter: BiquadFilterType, from: number, to: number, at: number, peak: number, attack: number, decay: number, q = 1, wet = 0) {
  const src = b.ctx.createBufferSource();
  src.buffer = noise; src.loop = true;
  src.playbackRate.value = .7 + Math.random() * .6;
  const f = b.ctx.createBiquadFilter();
  f.type = filter; f.Q.value = q;
  f.frequency.setValueAtTime(from, at);
  if (to !== from) f.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + attack + decay);
  const g = envelope(b.ctx, at, peak, attack, decay);
  src.connect(f); f.connect(g); g.connect(b.input);
  if (wet) g.connect(b.send(wet));
  src.start(at, Math.random() * .5); src.stop(at + attack + decay + .02);
}

const jitter = (amount = .04) => 1 + (Math.random() * 2 - 1) * amount;

/** Play a named effect. Does nothing while sound is off or the tab is hidden. */
export function sfx(name: SoundName, options: SoundOptions = {}) {
  if (!enabled || !context) return;
  const now = context.currentTime;
  if (now - (lastPlayed.get(name) ?? -1) < (spacing[name] ?? .03)) return;
  lastPlayed.set(name, now);
  const p = options.pitch ?? 1;
  switch (name) {
    case "hover": { const b = bus(options, .1); if (!b) return; tone(b, "sine", 1180 * p * jitter(), 980 * p, b.at, .018, .004, .06); return; }
    case "click": { const b = bus(options, .15); if (!b) return; tone(b, "triangle", 660 * p, 330 * p, b.at, .06, .002, .07); hiss(b, "highpass", 3800, 3800, b.at, .02, .001, .02); return; }
    case "link": { const b = bus(options, .2); if (!b) return; tone(b, "sine", 523 * p, 523 * p, b.at, .04, .003, .09); tone(b, "sine", 784 * p, 784 * p, b.at + .05, .035, .003, .12, .2); return; }
    case "toggleOn": { const b = bus(options, .3); if (!b) return; tone(b, "sine", 440 * p, 440 * p, b.at, .045, .004, .08); tone(b, "sine", 660 * p, 660 * p, b.at + .07, .045, .004, .14, .2); return; }
    case "toggleOff": { const b = bus(options, .3); if (!b) return; tone(b, "sine", 660 * p, 660 * p, b.at, .04, .004, .08); tone(b, "sine", 440 * p, 440 * p, b.at + .07, .04, .004, .12); return; }
    case "open": { const b = bus(options, .4); if (!b) return; hiss(b, "bandpass", 500 * p, 2600 * p, b.at, .07, .06, .2, 1.4, .15); tone(b, "sine", 330, 495, b.at, .02, .03, .2); return; }
    case "close": { const b = bus(options, .4); if (!b) return; hiss(b, "bandpass", 2400 * p, 450 * p, b.at, .06, .03, .2, 1.4, .12); return; }
    case "whoosh": { const b = bus(options, .8); if (!b) return; hiss(b, "bandpass", 300 * p, 2200 * p, b.at, .12, .18, .45, .9, .25); return; }
    case "swell": { const b = bus(options, 1); if (!b) return; tone(b, "sine", 220 * p, 330 * p, b.at, .05, .3, .6, .4); tone(b, "triangle", 330 * p, 495 * p, b.at + .05, .025, .3, .5, .4); return; }
    case "chime": {
      const b = bus(options, 2); if (!b) return;
      // Inharmonic partials make it read as a small bell.
      for (const [ratio, level] of [[1, .05], [2.76, .022], [5.4, .012]] as const) tone(b, "sine", 880 * p * ratio, 880 * p * ratio, b.at, level, .003, 1.1 / ratio ** .3, .35);
      return;
    }
    case "success": {
      const b = bus(options, 1.6); if (!b) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(b, "triangle", f * p, f * p, b.at + i * .075, .04, .004, .4, .3));
      return;
    }
    case "drop": { const b = bus(options, .5); if (!b) return; const f = 380 * p * jitter(.15); tone(b, "sine", f, f * 2.6, b.at, .09, .002, .12, .35); return; }
    case "pop": { const b = bus(options, .3); if (!b) return; tone(b, "sine", 900 * p * jitter(.1), 220 * p, b.at, .07, .001, .06); return; }
    case "thud": { const b = bus(options, .6); if (!b) return; tone(b, "sine", 120 * p, 45 * p, b.at, .22, .003, .32, .15); hiss(b, "lowpass", 900, 200, b.at, .08, .002, .12); return; }
    case "tear": { const b = bus(options, .3); if (!b) return; hiss(b, "bandpass", 2600 * jitter(.3), 1200, b.at, .07, .002, .09, 2.5); return; }
    case "tick": { const b = bus(options, .1); if (!b) return; const f = options.pitch && options.pitch > 20 ? options.pitch : 900; tone(b, "square", f, f, b.at, .012, .001, .035); return; }
    case "pluck": { const b = bus(options, .6); if (!b) return; const f = options.pitch && options.pitch > 20 ? options.pitch : 440; tone(b, "triangle", f, f, b.at, .06, .002, .35, .25); tone(b, "sine", f * 2, f * 2, b.at, .02, .002, .15); return; }
    case "zap": { const b = bus(options, .5); if (!b) return; tone(b, "sawtooth", 180 * p, 1400 * p, b.at, .03, .01, .22, .2); hiss(b, "highpass", 2000, 6000, b.at, .03, .01, .2); return; }
    case "flutter": {
      const b = bus(options, .8); if (!b) return;
      for (let i = 0; i < 9; i++) hiss(b, "bandpass", 1400 * jitter(.3), 900, b.at + i * .045 + Math.random() * .02, .05 * (1 - i / 10), .004, .05, 1.6, .1);
      return;
    }
    case "screech": { const b = bus(options, 1); if (!b) return; tone(b, "sawtooth", 1900 * p, 1300 * p, b.at, .025, .04, .55, .3); tone(b, "sine", 2400 * p, 1700 * p, b.at, .02, .04, .5); return; }
    case "crumble": {
      const b = bus(options, 1); if (!b) return;
      hiss(b, "lowpass", 1400, 200, b.at, .12, .01, .6, .7, .2);
      for (let i = 0; i < 6; i++) tone(b, "sine", 160 * jitter(.4), 60, b.at + Math.random() * .4, .05, .002, .12);
      return;
    }
    case "shuffle": {
      const b = bus(options, .6); if (!b) return;
      for (let i = 0; i < 7; i++) tone(b, "triangle", 300 + Math.random() * 900, 300, b.at + i * .035, .025, .002, .05);
      return;
    }
    case "thunder": {
      // A nearby lightning strike: a sharp crack, a tearing sizzle, then rolling rumble.
      const b = bus(options, 6); if (!b || !brown) return;
      const { ctx, at } = b;
      // 1. The crack: a bright, very short broadband snap with a couple of echoes.
      for (const [delay, level] of [[0, .6], [.035, .35], [.09, .22]] as const) hiss(b, "highpass", 2400, 1200, at + delay, level, .001, .09, .6, .45);
      // 2. The sizzle: dense random crackles as the channel tears through the air.
      for (let i = 0; i < 40; i++) {
        const t = at + Math.random() ** 1.6 * .45;
        hiss(b, "bandpass", 1500 + Math.random() * 5000, 900, t, (.04 + Math.random() * .09) * (1 - (t - at) / .5), .0008, .012 + Math.random() * .03, 3, .3);
      }
      // 3. The ripping midrange body falling away.
      hiss(b, "bandpass", 1800, 260, at + .01, .35, .006, .9, .7, .5);
      // 4. The rumble: brown noise through a low-pass, swelling in uneven rolls for four seconds.
      const src = ctx.createBufferSource();
      src.buffer = brown;
      src.playbackRate.value = .9 + Math.random() * .2;
      const low = ctx.createBiquadFilter();
      low.type = "lowpass"; low.Q.value = .5;
      low.frequency.setValueAtTime(900, at); low.frequency.exponentialRampToValueAtTime(160, at + 3.8);
      const roll = ctx.createGain();
      roll.gain.setValueAtTime(0, at);
      roll.gain.linearRampToValueAtTime(.9, at + .08);
      let t = at + .25;
      while (t < at + 3.6) {
        // Each roll is a later, quieter reflection off distant terrain and cloud.
        const fade = 1 - (t - at) / 4;
        roll.gain.linearRampToValueAtTime((.25 + Math.random() * .55) * fade, t);
        t += .18 + Math.random() * .45;
      }
      roll.gain.exponentialRampToValueAtTime(.0001, at + 4.4);
      src.connect(low); low.connect(roll); roll.connect(b.input); roll.connect(b.send(.6));
      src.start(at); src.stop(at + 4.5);
      // 5. A felt sub-bass thump under the crack.
      tone(b, "sine", 70, 32, at, .45, .004, 1.4);
      return;
    }
    case "explosion": {
      const b = bus(options, 3.5); if (!b) return;
      // Crack: a bright noise transient.
      hiss(b, "highpass", 1800, 900, b.at, .35, .002, .16, .7, .3);
      // Body: noise through a falling low-pass, long tail into the room.
      hiss(b, "lowpass", 3200, 140, b.at, .55, .006, 2.2, .8, .55);
      // Boom: a sub-bass drop you feel more than hear.
      tone(b, "sine", 92, 28, b.at, .7, .004, 1.6, .2);
      tone(b, "triangle", 60, 30, b.at + .01, .3, .006, 1.1);
      // Debris: scattered crackles as the sparks fly.
      for (let i = 0; i < 14; i++) {
        const t = b.at + .08 + Math.random() * 1.1;
        hiss(b, "bandpass", 2500 + Math.random() * 3500, 1800, t, .05 * Math.random() + .02, .001, .03 + Math.random() * .04, 4, .3);
      }
      return;
    }
  }
}
