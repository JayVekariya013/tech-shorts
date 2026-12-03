// The three story looks: how every shape is painted. Geometry lives elsewhere and is shared.
import React, { createContext, useContext } from "react";

export type LookId = "papercut" | "puppet" | "pattachitra";

/** cloth / paint colours a character or prop can ask for by name */
export const CLOTHS = ["red", "green", "yellow", "blue", "saffron", "white", "purple", "pink", "brown", "black"] as const;
export type ClothName = (typeof CLOTHS)[number];
export const SKINS = ["fair", "wheat", "dusky", "dark", "blue", "green", "ash"] as const;
export type SkinName = (typeof SKINS)[number];

export type Paints = {
  skin: string; cloth: string; cloth2: string; gold: string; hair: string; wood: string; wood2: string;
  eyeWhite: string; iris: string; ink: string; lip: string; brick: string; fire: string; fire2: string;
  fur: string; fur2: string; furGold: string; furGold2: string; white: string; string: string; feather: string;
  leaf: string; leaf2: string; stone: string; stone2: string; water: string;
};
export type Role = keyof Paints;

export type Look = {
  id: LookId;
  name: string;
  paints: Paints;
  cloth: Record<ClothName, string>;
  skin: Record<SkinName, string>;
  stroke: string;
  strokeW: number;
  /** offset shadow under every shape (cheaper than an SVG filter) */
  shadow?: { dx: number; dy: number; color: string };
  eyeScale: number;
  opacity?: number;
  defs: React.ReactNode;
  font: string;
  caption: { color: string; hi: string; hiText: string; shadow?: string };
  chip: { bg: string; color: string; border: string };
  label: Record<"main" | "alt" | "danger", { bg: string; color: string; border: string }>;
  accent: string;
};

const byName = <K extends string>(names: readonly K[], f: (n: K) => string) => Object.fromEntries(names.map((n) => [n, f(n)])) as Record<K, string>;

const PLAIN: Record<ClothName, string> = { red: "#d6453d", green: "#2f8f83", yellow: "#f6c045", blue: "#3f73b8", saffron: "#ee8127", white: "#f7efdd", purple: "#7a4fa0", pink: "#e0708f", brown: "#8a5a38", black: "#35293f" };

// ---------------------------------------------------------------- layered paper cut
const papercut: Look = {
  id: "papercut", name: "Layered Paper Cut",
  paints: {
    skin: "#e8a56b", cloth: "#d6453d", cloth2: "#2f8f83", gold: "#f6c045", hair: "#33213d", wood: "#a8653b", wood2: "#6f3f2c", eyeWhite: "#fffaf0", iris: "#2b1a33", ink: "#33213d", lip: "#a8362f",
    brick: "#c26146", fire: "#f2701d", fire2: "#ffd65a", fur: "#a9774d", fur2: "#7d5233", furGold: "#fbc934", furGold2: "#e3a51c", white: "#fffaf0", string: "#4a3550", feather: "#2f8f83",
    leaf: "#4f9a6a", leaf2: "#3a7d5c", stone: "#a99bb0", stone2: "#857591", water: "#5aa6c4",
  },
  cloth: PLAIN,
  skin: { fair: "#f3bf8d", wheat: "#e8a56b", dusky: "#c07f4f", dark: "#8d5a3c", blue: "#6f9fd8", green: "#7faa6a", ash: "#b9b0b8" },
  stroke: "none", strokeW: 0,
  shadow: { dx: 0, dy: 7, color: "rgba(45,20,45,0.28)" },
  eyeScale: 1.15,
  defs: null,
  font: "Fredoka, sans-serif",
  caption: { color: "#fff6e4", hi: "#f6c045", hiText: "#2e1d3b", shadow: "0 4px 0 rgba(0,0,0,0.3)" },
  chip: { bg: "#fff6e4", color: "#40294f", border: "none" },
  label: { main: { bg: "#fff6e4", color: "#40294f", border: "none" }, alt: { bg: "#f6c045", color: "#2e1d3b", border: "none" }, danger: { bg: "#d6453d", color: "#fff6e4", border: "none" } },
  accent: "#f6c045",
};

// ---------------------------------------------------------------- leather shadow puppet
const PUPPET: Record<ClothName, [string, string]> = {
  red: ["#a8201a", "#ffc861"], green: ["#17603f", "#ffd979"], yellow: ["#e9a51b", "#7a2208"], blue: ["#1f4a7a", "#ffd979"], saffron: ["#d8630f", "#ffe3a0"],
  white: ["#f2dca6", "#a8201a"], purple: ["#5c2a63", "#ffc861"], pink: ["#b23a5a", "#ffd979"], brown: ["#7c3212", "#ffb54a"], black: ["#2a130c", "#c8801f"],
};
const holes = (id: string, [base, dot]: [string, string]) => (
  <pattern key={id} id={id} width={26} height={26} patternUnits="userSpaceOnUse">
    <rect width={26} height={26} fill={base} /><circle cx={7} cy={7} r={4.2} fill={dot} /><circle cx={20} cy={20} r={2.4} fill={dot} />
  </pattern>
);
const puppet: Look = {
  id: "puppet", name: "Leather Shadow Puppet",
  paints: {
    skin: "#d9761f", cloth: "url(#sk-pp-red)", cloth2: "url(#sk-pp-green)", gold: "url(#sk-pp-yellow)", hair: "#2a0f0a", wood: "url(#sk-pp-brown)", wood2: "#5a210e", eyeWhite: "#fff3cf", iris: "#1a0805", ink: "#2a0f0a", lip: "#8a1c10",
    brick: "url(#sk-pp-red)", fire: "#e8420f", fire2: "#ffd23f", fur: "#8a4718", fur2: "#5f2d0d", furGold: "url(#sk-pp-yellow)", furGold2: "#d98f0c", white: "#fff3cf", string: "#2a0f0a", feather: "#1f6a47",
    leaf: "url(#sk-pp-green)", leaf2: "#124a30", stone: "#8c5a2e", stone2: "#5f3718", water: "url(#sk-pp-blue)",
  },
  cloth: byName(CLOTHS, (n) => `url(#sk-pp-${n})`),
  skin: { fair: "#ee9a3c", wheat: "#d9761f", dusky: "#b4571a", dark: "#7a3512", blue: "#2f6d94", green: "#4d7a2a", ash: "#a88a68" },
  stroke: "#260b06", strokeW: 5,
  shadow: { dx: 9, dy: 11, color: "rgba(80,25,0,0.22)" },
  eyeScale: 1.5, opacity: 0.95,
  defs: CLOTHS.map((n) => holes(`sk-pp-${n}`, PUPPET[n])),
  font: "Georgia, 'Times New Roman', serif",
  caption: { color: "#ffe6b0", hi: "#e8872c", hiText: "#200906" },
  chip: { bg: "#6b1410", color: "#ffd36b", border: "4px solid #ffd36b" },
  label: { main: { bg: "#6b1410", color: "#ffe6b0", border: "4px solid #ffd36b" }, alt: { bg: "#ffd36b", color: "#3a0f08", border: "4px solid #6b1410" }, danger: { bg: "#c0300f", color: "#fff3cf", border: "4px solid #2a0f0a" } },
  accent: "#ffb53a",
};

// ---------------------------------------------------------------- pattachitra
const PATTA: Record<ClothName, [string, string, string]> = {
  red: ["#a32016", "#f2b61f", "#fff3cf"], green: ["#1f6b45", "#f4ead2", "#f2b61f"], yellow: ["#f0a818", "#a01d14", "#fff3cf"], blue: ["#24477a", "#f2b61f", "#f4ead2"], saffron: ["#e07018", "#fff3cf", "#7a1d10"],
  white: ["#f4ead2", "#a32016", "#1f6b45"], purple: ["#56255f", "#f2b61f", "#f4ead2"], pink: ["#bf3f64", "#fff3cf", "#f2b61f"], brown: ["#7a451d", "#f4ead2", "#f2b61f"], black: ["#1b100c", "#f2b61f", "#f4ead2"],
};
const motif = (id: string, [base, a, b]: [string, string, string]) => (
  <pattern key={id} id={id} width={34} height={34} patternUnits="userSpaceOnUse">
    <rect width={34} height={34} fill={base} /><circle cx={17} cy={17} r={5} fill={a} />
    {[[17, 7], [27, 17], [17, 27], [7, 17]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} fill={b} />)}
  </pattern>
);
const pattachitra: Look = {
  id: "pattachitra", name: "Pattachitra Scroll",
  paints: {
    skin: "#eeb866", cloth: "url(#sk-pt-yellow)", cloth2: "url(#sk-pt-green)", gold: "#f6bd1c", hair: "#150a06", wood: "url(#sk-pt-blue)", wood2: "#5b2410", eyeWhite: "#fffdf2", iris: "#150a06", ink: "#150a06", lip: "#b3261e",
    brick: "url(#sk-pt-saffron)", fire: "#e5531a", fire2: "#ffd33b", fur: "#a8672f", fur2: "#7a451d", furGold: "#ffc928", furGold2: "#e3a312", white: "#fffdf2", string: "#f4ead2", feather: "#f4ead2",
    leaf: "#2c7a4b", leaf2: "#1c5434", stone: "#d9b98a", stone2: "#b08a58", water: "url(#sk-pt-blue)",
  },
  cloth: byName(CLOTHS, (n) => `url(#sk-pt-${n})`),
  skin: { fair: "#f7d596", wheat: "#eeb866", dusky: "#cd8a45", dark: "#8f5428", blue: "#4f86c6", green: "#5f9a52", ash: "#d6cbb8" },
  stroke: "#150a06", strokeW: 6,
  eyeScale: 1.75,
  defs: CLOTHS.map((n) => motif(`sk-pt-${n}`, PATTA[n])),
  font: "Georgia, 'Times New Roman', serif",
  caption: { color: "#2a0f08", hi: "#9c2217", hiText: "#fff3cf" },
  chip: { bg: "#f1e2bd", color: "#7a1a10", border: "6px double #150a06" },
  label: { main: { bg: "#f1e2bd", color: "#5a130b", border: "6px double #150a06" }, alt: { bg: "#f2b61f", color: "#2a0f08", border: "5px solid #150a06" }, danger: { bg: "#150a06", color: "#ffd33b", border: "5px solid #f2b61f" } },
  accent: "#f2b61f",
};

export const LOOKS: Record<LookId, Look> = { papercut, puppet, pattachitra };

export const LookCtx = createContext<Look>(papercut);
export const useLook = () => useContext(LookCtx);

/** One shared <defs> block per frame; patterns are referenced by every svg on the page. */
export const LookDefs: React.FC<{ look: Look }> = ({ look }) => (
  <svg width={0} height={0} style={{ position: "absolute" }}><defs>{look.defs}</defs></svg>
);

/** A shape. `line` strokes the path (limbs, strings, poles) instead of filling it. */
export type Part = { role: Role; d: string; line?: number; eye?: boolean; color?: string };

export const Paint: React.FC<{ parts: Part[]; paints?: Partial<Paints>; transform?: string; eyeAt?: [number, number]; flat?: boolean }> = ({ parts, paints, transform, eyeAt = [43, -629], flat }) => {
  const look = useLook();
  const col = (p: Part) => p.color ?? paints?.[p.role] ?? look.paints[p.role];
  const sh = flat ? undefined : look.shadow;
  return (
    <g transform={transform}>
      {sh && parts.filter((p) => !p.eye).map((p, i) => (
        <path key={`s${i}`} d={p.d} transform={`translate(${sh.dx},${sh.dy})`} fill={p.line ? "none" : sh.color} stroke={p.line ? sh.color : "none"} strokeWidth={p.line} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {parts.map((p, i) => {
        const t = p.eye && look.eyeScale !== 1 ? `translate(${eyeAt[0]},${eyeAt[1]}) scale(${look.eyeScale}) translate(${-eyeAt[0]},${-eyeAt[1]})` : undefined;
        if (p.line) {
          const c = p.role === "ink" || p.role === "lip" || p.role === "string" ? col(p) : col(p);
          return (
            <g key={i} transform={t}>
              {look.stroke !== "none" && p.line > 8 && <path d={p.d} fill="none" stroke={look.stroke} strokeWidth={p.line + look.strokeW * 1.8} strokeLinecap="round" strokeLinejoin="round" />}
              <path d={p.d} fill="none" stroke={c} strokeWidth={p.line} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        }
        const small = p.eye || p.role === "iris";
        return (
          <path key={i} transform={t} d={p.d} fill={col(p)} fillOpacity={small ? 1 : look.opacity} stroke={look.stroke} strokeWidth={small ? look.strokeW * 0.4 : look.strokeW} strokeLinejoin="round" />
        );
      })}
    </g>
  );
};
