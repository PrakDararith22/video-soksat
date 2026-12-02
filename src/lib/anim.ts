import {Easing, interpolate, spring} from 'remotion';

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const easeOut = Easing.out(Easing.cubic);
export const easeInOut = Easing.inOut(Easing.cubic);
export const easeOutExpo = Easing.out(Easing.exp);

/** 0 → 1 with clamped ends, default ease-out cubic. */
export const progress = (
  frame: number,
  start: number,
  duration: number,
  easing: (input: number) => number = easeOut,
) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

/** Linear 0 → 1 progress, for matching non-eased offsets. */
export const linear = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const SPRING_SNAPPY = {damping: 18, stiffness: 150, mass: 0.7};
export const SPRING_SOFT = {damping: 200, stiffness: 90, mass: 0.9};
export const SPRING_POP = {damping: 12, stiffness: 180, mass: 0.6};

/** Spring 0 → 1 from a given frame, optionally bouncy. */
export const springIn = (
  frame: number,
  fps: number,
  start: number,
  config: {damping?: number; stiffness?: number; mass?: number} = SPRING_SOFT,
) =>
  spring({
    frame: frame - start,
    fps,
    config: {damping: 200, stiffness: 100, mass: 1, ...config},
    durationInFrames: undefined,
  });

/** Staggered delay helper. */
export const stagger = (i: number, base: number, step: number) => base + i * step;

/** Deterministic pseudo-random in [0,1) from an integer seed. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export type CursorKey = {
  at: number;
  x: number;
  y: number;
  click?: boolean;
  /** length of the click ripple, frames */
  clickDur?: number;
};

export type CursorState = {
  x: number;
  y: number;
  visible: number;
  click: number; // 0 → 1 → 0 ripple
  clicking: boolean;
};

const smooth = (v: number) => v * v * (3 - 2 * v);

/**
 * Computes a deterministic cursor position from keyframes. Between keys the
 * cursor eases with a smoothstep so movement always feels human, never linear.
 */
export const cursorAt = (
  frame: number,
  keys: CursorKey[],
  fade: {inAt: number; outAt: number},
): CursorState => {
  const first = keys[0];
  const last = keys[keys.length - 1];
  let x = first.x;
  let y = first.y;

  if (frame <= first.at) {
    x = first.x;
    y = first.y;
  } else if (frame >= last.at) {
    x = last.x;
    y = last.y;
  } else {
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i];
      const b = keys[i + 1];
      if (frame >= a.at && frame <= b.at) {
        const p = smooth(clamp01((frame - a.at) / Math.max(1, b.at - a.at)));
        x = a.x + (b.x - a.x) * p;
        y = a.y + (b.y - a.y) * p;
        break;
      }
    }
  }

  let click = 0;
  for (const k of keys) {
    if (k.click && frame >= k.at) {
      const len = k.clickDur ?? 26;
      const p = (frame - k.at) / len;
      if (p >= 0 && p <= 1) click = Math.sin(p * Math.PI);
    }
  }

  const visible = interpolate(frame, [fade.inAt, fade.inAt + 12, fade.outAt - 12, fade.outAt], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return {x, y, visible, click, clicking: click > 0.05};
};

/** Khmer numerals, for KPI cards (Latin digits stay in tables/axes). */
const KHMER_DIGITS = '០១២៣៤៥៦៧៨៩';
export const khmerNum = (value: number | string) =>
  String(value).replace(/[0-9]/g, (d) => KHMER_DIGITS[Number(d)]);
