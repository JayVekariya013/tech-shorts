// The "box world" kit. Everything is drawn from code: chunky outlined boxes, flat colours, hard shadows.
// Coordinates are pixels on the 1080x1920 canvas; x/y are the CENTRE of the thing.
// Every prop has `at` (scene seconds when it pops in, default 0.05) and optional `out` (when it leaves).
// Keep all art above y = 1380 (ART_BOTTOM); captions live below that.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { appear, easeIn, easeOut, fade, progress, shake as shakeAt, tween, wobble } from "./anim";
import { useScene } from "./scene";
import { boxStyle, FONT, useColor, useTheme } from "./theme";

type At = { at?: number; out?: number };
type Pos = { x: number; y: number; rot?: number };

/** scale for a prop that pops in at `at` and shrinks out at `out` */
export const usePop = (at = 0.05, out?: number) => {
  const { t } = useScene();
  let s = appear(t, at);
  if (out !== undefined) s *= 1 - easeIn(progress(t, out, 0.22));
  return s;
};

const Place: React.FC<Pos & At & { w: number; h: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, at, out, style, children }) => {
  const s = usePop(at, out);
  if (s <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${s}) rotate(${rot}deg)`, ...style }}>
      {children}
    </div>
  );
};

/** The basic building block: an outlined, shadowed box. `children` are laid out inside it (relative to its top-left). */
export const Box: React.FC<Pos & At & {
  w?: number; h?: number; color?: string; r?: number; label?: React.ReactNode; labelSize?: number; labelColor?: string; depth?: number; children?: React.ReactNode;
}> = ({ w = 300, h = 200, color = "blue", r = 28, label, labelSize = 56, labelColor, depth = 12, children, ...p }) => {
  const th = useTheme(), col = useColor();
  return (
    <Place {...p} w={w} h={h}>
      <div style={{ position: "absolute", inset: 0, borderRadius: r, ...boxStyle(th, col(color), depth), overflow: "hidden" }}>
        {label !== undefined && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 12,
            fontFamily: FONT, fontWeight: 700, fontSize: labelSize, lineHeight: 1.05, color: col(labelColor, th.neon ? "white" : "ink") }}>{label}</div>
        )}
        {children}
      </div>
    </Place>
  );
};

/** Big readable text, centred on x/y. `bg` gives it a pill behind. Keep on-screen text short (1-4 words). */
export const Text: React.FC<Pos & At & { children: React.ReactNode; size?: number; color?: string; weight?: number; w?: number; bg?: string }> = ({ children, size = 80, color, weight = 700, w = 960, bg, ...p }) => {
  const th = useTheme(), col = useColor();
  return (
    <Place {...p} w={w} h={size * 1.5} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.05, textAlign: "center", color: col(color, bg ? (th.neon ? "white" : "ink") : "ink"), whiteSpace: "nowrap",
        ...(bg ? { padding: `${size * 0.12}px ${size * 0.4}px`, borderRadius: size, ...boxStyle(th, col(bg), 8) } : {}) }}>{children}</div>
    </Place>
  );
};

/** Arrow (or plain line with head={false}) that draws itself from `from` to `to`. bend curves it (px, + = left). */
export const Arrow: React.FC<At & { from: [number, number]; to: [number, number]; dur?: number; color?: string; width?: number; bend?: number; head?: boolean; dashed?: boolean }> = ({
  from, to, at = 0.05, out, dur = 0.4, color = "ink", width = 14, bend = 0, head = true, dashed = false,
}) => {
  const { t } = useScene(), col = useColor();
  const p = easeOut(progress(t, at, dur)) * (out !== undefined ? 1 - progress(t, out, 0.2) : 1);
  if (p <= 0) return null;
  const [x1, y1] = from, [x2, y2] = to, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / len) * bend, cy = (y1 + y2) / 2 + (dx / len) * bend;
  const ang = Math.atan2(y2 - cy, x2 - cx), hs = width * 2.6, c = col(color);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round"
        pathLength={1} strokeDasharray={dashed ? "0.03 0.03" : `${p} 1`} opacity={dashed ? p : 1} />
      {head && p > 0.92 && (
        <polygon fill={c} transform={`translate(${x2},${y2}) rotate(${(ang * 180) / Math.PI})`} points={`${hs * 0.3},0 ${-hs},${-hs * 0.75} ${-hs},${hs * 0.75}`} />
      )}
    </svg>
  );
};

/** Round badge with a tick or a cross. */
export const Mark: React.FC<Pos & At & { kind?: "check" | "cross"; size?: number }> = ({ kind = "check", size = 150, ...p }) => {
  const th = useTheme(), col = useColor(), c = col(kind === "check" ? "green" : "red");
  return (
    <Place {...p} w={size} h={size}>
      <div style={{ position: "absolute", inset: 0, borderRadius: size, ...boxStyle(th, c, 8) }} />
      <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
        <path d={kind === "check" ? "M27 52 L44 68 L74 34" : "M32 32 L68 68 M68 32 L32 68"} fill="none" stroke={th.neon ? c : "#fff"} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Place>
  );
};

/** A grid of cells (pixels, QR modules, memory, seats...). fill(col,row) returns a colour or null (empty).
 *  Cells pop in one after another over `stagger` seconds. hide(col,row,t) can remove cells later (e.g. damage). */
export const Grid: React.FC<Pos & At & {
  cols: number; rows: number; cell?: number; gap?: number; r?: number; stagger?: number;
  fill: (c: number, r: number) => string | null; hide?: (c: number, r: number, t: number) => boolean; frame?: boolean;
}> = ({ cols, rows, cell = 40, gap = 6, r = 6, stagger = 0.6, fill, hide, frame = true, at = 0.05, out, ...p }) => {
  const { t } = useScene(), th = useTheme(), col = useColor();
  const w = cols * cell + (cols - 1) * gap, h = rows * cell + (rows - 1) * gap, pad = frame ? 28 : 0;
  const gone = out !== undefined ? 1 - easeIn(progress(t, out, 0.22)) : 1;
  if (t < at || gone <= 0) return null;
  const cells: React.ReactNode[] = [];
  for (let rr = 0; rr < rows; rr++) for (let cc = 0; cc < cols; cc++) {
    const f = fill(cc, rr);
    if (!f || (hide && hide(cc, rr, t))) continue;
    const d = ((cc + rr) / Math.max(1, cols + rows - 2)) * stagger, s = appear(t, at + d, 0.25) * gone;
    if (s <= 0) continue;
    cells.push(<div key={`${cc}-${rr}`} style={{ position: "absolute", left: pad + cc * (cell + gap), top: pad + rr * (cell + gap), width: cell, height: cell, borderRadius: r, background: col(f),
      transform: `scale(${s})`, boxShadow: th.neon ? `0 0 10px ${col(f)}` : undefined }} />);
  }
  return (
    <div style={{ position: "absolute", left: p.x - w / 2 - pad, top: p.y - h / 2 - pad, width: w + pad * 2, height: h + pad * 2, transform: `rotate(${p.rot ?? 0}deg)` }}>
      {frame && <div style={{ position: "absolute", inset: 0, borderRadius: 24, transform: `scale(${appear(t, at) * gone})`, ...boxStyle(th, col("card")) }} />}
      {cells}
    </div>
  );
};

/** A number that counts from `from` to `to`. */
export const Counter: React.FC<Pos & At & { from?: number; to: number; dur?: number; size?: number; color?: string; format?: (n: number) => string; bg?: string }> = ({
  from = 0, to, dur = 1, size = 150, color, format = (n) => String(Math.round(n)), bg, at = 0.05, ...p
}) => {
  const { t } = useScene();
  return <Text {...p} at={at} size={size} color={color} bg={bg}>{format(tween(t, at, dur, from, to))}</Text>;
};

/** A filling bar (battery, progress, storage...). value 0..1 fills over dur. */
export const Bar: React.FC<Pos & At & { w?: number; h?: number; value: number; from?: number; dur?: number; color?: string; label?: string }> = ({ w = 700, h = 90, value, from = 0, dur = 0.8, color = "green", label, at = 0.05, ...p }) => {
  const { t } = useScene(), th = useTheme(), col = useColor();
  const v = tween(t, at + 0.15, dur, from, value);
  return (
    <Place {...p} at={at} w={w} h={h}>
      <div style={{ position: "absolute", inset: 0, borderRadius: h / 2, overflow: "hidden", ...boxStyle(th, col("card"), 8) }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${v * 100}%`, background: col(color) }} />
        {label && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 700, fontSize: h * 0.5, color: col(th.neon ? "white" : "ink") }}>{label}</div>}
      </div>
    </Place>
  );
};

/** A box-world phone. `children` are drawn on its screen (coordinates relative to the screen's top-left). */
export const Phone: React.FC<Pos & At & { w?: number; h?: number; color?: string; screen?: string; children?: React.ReactNode }> = ({ w = 380, h = 760, color = "ink", screen = "card", children, ...p }) => {
  const th = useTheme(), col = useColor(), bezel = 22;
  return (
    <Place {...p} w={w} h={h}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 64, ...boxStyle(th, col(th.neon ? "blue" : color), 14) }} />
      <div style={{ position: "absolute", left: bezel, top: bezel, right: bezel, bottom: bezel, borderRadius: 46, background: col(screen), overflow: "hidden" }}>{children}</div>
      <div style={{ position: "absolute", left: w / 2 - 50, top: bezel + 14, width: 100, height: 26, borderRadius: 13, background: col(th.neon ? "blue" : color) }} />
    </Place>
  );
};

/** A simple box person. mood changes the face. */
export const Person: React.FC<Pos & At & { size?: number; color?: string; mood?: "happy" | "sad" | "shock" | "neutral" }> = ({ size = 1, color = "blue", mood = "happy", ...p }) => {
  const th = useTheme(), col = useColor(), { t } = useScene();
  const W0 = 240 * size, H0 = 380 * size, head = 150 * size, eye = 18 * size, bob = wobble(t, 4 * size, 0.7);
  const mouth = { happy: "M30 58 Q50 76 70 58", sad: "M30 70 Q50 54 70 70", shock: "", neutral: "M32 64 L68 64" }[mood];
  return (
    <Place {...p} w={W0} h={H0}>
      <div style={{ position: "absolute", left: W0 / 2 - head / 2, top: bob, width: head, height: head, borderRadius: 38 * size, ...boxStyle(th, col("yellow"), 8 * size) }}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
          <circle cx={35} cy={42} r={eye / size / 2.2} fill={th.ink} /><circle cx={65} cy={42} r={eye / size / 2.2} fill={th.ink} />
          {mood === "shock" ? <ellipse cx={50} cy={68} rx={9} ry={12} fill={th.ink} /> : <path d={mouth} fill="none" stroke={th.ink} strokeWidth={7} strokeLinecap="round" />}
        </svg>
      </div>
      <div style={{ position: "absolute", left: 20 * size, top: head + 22 * size + bob * 0.5, width: W0 - 40 * size, height: H0 - head - 30 * size, borderRadius: `${70 * size}px ${70 * size}px ${24 * size}px ${24 * size}px`, ...boxStyle(th, col(color), 10 * size) }} />
    </Place>
  );
};

/** Speech/thought bubble. */
export const Bubble: React.FC<Pos & At & { w?: number; h?: number; children: React.ReactNode; size?: number; tail?: "left" | "right" | "down" }> = ({ w = 520, h = 200, size = 60, tail = "down", children, ...p }) => {
  const th = useTheme(), col = useColor(), st = boxStyle(th, col("card"), 10);
  const tp: React.CSSProperties = tail === "down" ? { left: w / 2 - 28, bottom: -24 } : tail === "left" ? { left: 40, bottom: -24 } : { right: 40, bottom: -24 };
  return (
    <Place {...p} w={w} h={h}>
      <div style={{ position: "absolute", width: 56, height: 56, transform: "rotate(45deg)", ...st, ...tp }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 40, ...st, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 20,
        fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.05, color: col(th.neon ? "white" : "ink") }}>{children}</div>
    </Place>
  );
};

/** Emphasis rays that burst out once. */
export const Burst: React.FC<{ x: number; y: number; at?: number; color?: string; r?: number }> = ({ x, y, at = 0.05, color = "yellow", r = 200 }) => {
  const { t } = useScene(), col = useColor(), p = progress(t, at, 0.45);
  if (p <= 0 || p >= 1) return null;
  return (
    <svg width={r * 2.4} height={r * 2.4} style={{ position: "absolute", left: x - r * 1.2, top: y - r * 1.2, opacity: 1 - p }}>
      {Array.from({ length: 10 }, (_, k) => {
        const a = (k / 10) * Math.PI * 2, r1 = r * (0.5 + 0.5 * easeOut(p)), r2 = r1 + r * 0.25;
        return <line key={k} x1={r * 1.2 + Math.cos(a) * r1} y1={r * 1.2 + Math.sin(a) * r1} x2={r * 1.2 + Math.cos(a) * r2} y2={r * 1.2 + Math.sin(a) * r2} stroke={col(color)} strokeWidth={14} strokeLinecap="round" />;
      })}
    </svg>
  );
};

const ICONS: Record<string, (c: string, ink: string) => React.ReactNode> = {
  bolt: (c, ink) => <polygon points="58,4 18,56 46,56 36,96 82,40 54,40" fill={c} stroke={ink} strokeWidth={6} strokeLinejoin="round" />,
  heat: (c) => <g fill="none" stroke={c} strokeWidth={8} strokeLinecap="round">{[25, 50, 75].map((x) => <path key={x} d={`M${x} 92 C${x - 14} 76 ${x + 14} 62 ${x} 48 S${x - 14} 20 ${x} 8`} />)}</g>,
  plug: (c, ink) => <g stroke={ink} strokeWidth={6} strokeLinejoin="round"><rect x={34} y={6} width={8} height={22} fill={ink} /><rect x={58} y={6} width={8} height={22} fill={ink} /><rect x={22} y={26} width={56} height={40} rx={10} fill={c} /><path d="M50 66 V94" fill="none" strokeWidth={10} strokeLinecap="round" /></g>,
  socket: (c, ink) => <g stroke={ink} strokeWidth={6}><rect x={8} y={8} width={84} height={84} rx={18} fill={c} /><rect x={32} y={34} width={9} height={24} rx={3} fill={ink} /><rect x={59} y={34} width={9} height={24} rx={3} fill={ink} /><circle cx={50} cy={72} r={6} fill={ink} /></g>,
  battery: (c, ink) => <g stroke={ink} strokeWidth={6}><rect x={8} y={26} width={76} height={48} rx={10} fill="none" /><rect x={84} y={40} width={10} height={20} rx={3} fill={ink} /><rect x={16} y={34} width={44} height={32} rx={4} fill={c} stroke="none" /></g>,
  wifi: (c) => <g fill="none" stroke={c} strokeWidth={9} strokeLinecap="round"><path d="M10 40 Q50 4 90 40" /><path d="M24 56 Q50 32 76 56" /><path d="M38 72 Q50 62 62 72" /><circle cx={50} cy={86} r={5} fill={c} /></g>,
  lock: (c, ink) => <g stroke={ink} strokeWidth={6}><path d="M30 46 V32 a20 20 0 0 1 40 0 V46" fill="none" strokeWidth={9} /><rect x={18} y={44} width={64} height={48} rx={10} fill={c} /><circle cx={50} cy={66} r={6} fill={ink} /></g>,
  warning: (c, ink) => <g stroke={ink} strokeWidth={6} strokeLinejoin="round"><polygon points="50,8 94,88 6,88" fill={c} /><path d="M50 36 V62" strokeWidth={9} strokeLinecap="round" /><circle cx={50} cy={75} r={5} fill={ink} /></g>,
  eye: (c, ink) => <g stroke={ink} strokeWidth={6}><path d="M6 50 Q50 6 94 50 Q50 94 6 50 Z" fill="#fff" /><circle cx={50} cy={50} r={16} fill={c} /><circle cx={50} cy={50} r={6} fill={ink} stroke="none" /></g>,
  signal: (c, ink) => <g stroke={ink} strokeWidth={5}>{[0, 1, 2, 3].map((k) => <rect key={k} x={10 + k * 22} y={74 - k * 20} width={16} height={18 + k * 20} rx={3} fill={c} />)}</g>,
  cloud: (c, ink) => <path d="M26 78 a18 18 0 0 1 0-36 a24 24 0 0 1 46-6 a20 20 0 0 1 4 42 Z" fill={c} stroke={ink} strokeWidth={6} strokeLinejoin="round" />,
  coin: (c, ink) => <g stroke={ink} strokeWidth={6}><circle cx={50} cy={50} r={40} fill={c} /><text x={50} y={66} fontSize={46} fontWeight={700} textAnchor="middle" fill={ink} stroke="none" fontFamily={FONT}>$</text></g>,
  question: (c, ink) => <g stroke={ink} strokeWidth={6}><circle cx={50} cy={50} r={42} fill={c} /><text x={50} y={68} fontSize={56} fontWeight={700} textAnchor="middle" fill={ink} stroke="none" fontFamily={FONT}>?</text></g>,
};
export type IconName = keyof typeof ICONS;

/** Simple drawn icons: bolt heat plug socket battery wifi lock warning eye signal cloud coin question. */
export const Icon: React.FC<Pos & At & { name: IconName; size?: number; color?: string }> = ({ name, size = 160, color = "yellow", ...p }) => {
  const th = useTheme(), col = useColor(), c = col(color);
  return (
    <Place {...p} w={size} h={size} style={th.neon ? { filter: `drop-shadow(0 0 10px ${c})` } : undefined}>
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: "visible" }}>{ICONS[name](c, th.neon ? th.bg : th.ink)}</svg>
    </Place>
  );
};

/** Moves its children by (dx, dy) between at and at+dur. */
export const Move: React.FC<{ at?: number; dur?: number; dx?: number; dy?: number; scale?: number; children: React.ReactNode }> = ({ at = 0.3, dur = 0.5, dx = 0, dy = 0, scale = 1, children }) => {
  const { t } = useScene(), k = tween(t, at, dur, 0, 1);
  return <AbsoluteFill style={{ transform: `translate(${dx * k}px, ${dy * k}px) scale(${1 + (scale - 1) * k})` }}>{children}</AbsoluteFill>;
};

/** Shakes its children (impact, error, "nope"). */
export const Shake: React.FC<{ at: number; dur?: number; amp?: number; children: React.ReactNode }> = ({ at, dur = 0.4, amp = 16, children }) => {
  const { t } = useScene();
  return <AbsoluteFill style={{ transform: `translateX(${shakeAt(t, at, dur, amp)}px)` }}>{children}</AbsoluteFill>;
};

/** Gentle idle bobbing so still props feel alive. */
export const Float: React.FC<{ amp?: number; speed?: number; children: React.ReactNode }> = ({ amp = 10, speed = 0.5, children }) => {
  const { t } = useScene();
  return <AbsoluteFill style={{ transform: `translateY(${wobble(t, amp, speed)}px)` }}>{children}</AbsoluteFill>;
};

/** Fades its children in at `at` (and out at `out`). */
export const FadeIn: React.FC<At & { children: React.ReactNode }> = ({ at = 0.05, out, children }) => {
  const { t } = useScene();
  const o = fade(t, at) * (out !== undefined ? 1 - progress(t, out, 0.2) : 1);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

/** Sound effect: beep ding pop click clunk buzz whoosh error success tick. Put it in the scene at the word. */
export const Sfx: React.FC<{ name: "beep" | "ding" | "pop" | "click" | "clunk" | "buzz" | "whoosh" | "error" | "success" | "tick"; at: number; volume?: number }> = ({ name, at, volume = 0.5 }) => {
  const { fps } = useVideoConfig();
  return <Sequence from={Math.round(at * fps)} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>;
};
