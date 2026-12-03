// Animation helpers. Every function takes t = seconds since the scene started (from useScene()).
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const progress = (t: number, start: number, dur: number) => (dur <= 0 ? (t >= start ? 1 : 0) : clamp01((t - start) / dur));
export const easeOut = (x: number) => 1 - (1 - x) ** 3;
export const easeIn = (x: number) => x ** 3;
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
export const backOut = (x: number) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2; };

/** 0 before `at`, then pops to 1 with a small overshoot (scale-in). */
export const appear = (t: number, at = 0.05, dur = 0.35) => (t < at ? 0 : backOut(progress(t, at, dur)));
/** 0 -> 1 smoothly from `at`. */
export const fade = (t: number, at = 0.05, dur = 0.25) => easeOut(progress(t, at, dur));
/** Value going from `from` to `to` between at and at+dur. */
export const tween = (t: number, at: number, dur: number, from: number, to: number) => from + (to - from) * easeInOut(progress(t, at, dur));
/** Gentle idle wobble, use for "alive" props. */
export const wobble = (t: number, amp = 6, speed = 0.8, phase = 0) => Math.sin((t * speed + phase) * Math.PI * 2) * amp;
/** Fast shake (px offset) between at and at+dur. */
export const shake = (t: number, at: number, dur = 0.4, amp = 14) =>
  t < at || t > at + dur ? 0 : Math.sin((t - at) * 70) * amp * (1 - (t - at) / dur);
