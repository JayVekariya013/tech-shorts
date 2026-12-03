// Six looks for the same geometry: palette, line treatment, textures, background and captions.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { circle, type Part, type Role } from "../story/geometry";

export type StyleId = "silhouette" | "puppet" | "papercut" | "pattachitra" | "madhubani" | "warli";
export type SceneId = "arjun" | "yagya";

export type Look = {
  id: StyleId;
  name: string;
  fill: (role: Role) => string;
  stroke: string;
  strokeW: number;
  lineColor?: (role: Role) => string;
  eyeScale: number;
  hideEyes?: boolean;
  doubleOutline?: string; // paper colour between the two outlines
  partFilter?: string;
  groupFilter?: string;
  opacity?: number;
  defs?: React.ReactNode;
  Background: React.FC<{ scene: SceneId }>;
  Foreground?: React.FC<{ scene: SceneId }>;
  font: string;
  caption: { color: string; hi: string; hiText: string; shadow?: string; band?: string };
  chip: { bg: string; color: string; border: string };
};

const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };

const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, ...style }}>{children}</svg>
);

const Grain: React.FC<{ opacity: number; freq?: number; blend?: React.CSSProperties["mixBlendMode"] }> = ({ opacity, freq = 0.8, blend = "multiply" }) => (
  <Svg style={{ opacity, mixBlendMode: blend, pointerEvents: "none" }}>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={3} seed={7} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width={1080} height={1920} filter="url(#grain)" />
  </Svg>
);

const map = (m: Partial<Record<Role, string>>, other: string) => (r: Role) => m[r] ?? other;

// ---------------------------------------------------------------- 1. EPIC SILHOUETTE
const SilBg: React.FC<{ scene: SceneId }> = ({ scene }) => {
  const f = useCurrentFrame();
  const sunX = scene === "arjun" ? 610 : 700, sunY = scene === "arjun" ? 620 : 760;
  return (
    <>
      <AbsoluteFill style={{ background: scene === "arjun"
        ? "linear-gradient(180deg,#14061f 0%,#4a1136 26%,#a52a2a 48%,#f07c22 66%,#ffcf6b 74%,#3a1420 76%,#12070f 100%)"
        : "linear-gradient(180deg,#060a1f 0%,#17255a 30%,#5b3a78 52%,#e0884a 70%,#2a1530 76%,#0b0710 100%)" }} />
      <Svg>
        <radialGradient id="sun"><stop offset="0%" stopColor="#fff6d8" /><stop offset="38%" stopColor="#ffd27a" /><stop offset="42%" stopColor="#ffb347" stopOpacity={0.55} /><stop offset="100%" stopColor="#ff7a18" stopOpacity={0} /></radialGradient>
        <circle cx={sunX} cy={sunY} r={560} fill="url(#sun)" />
        {Array.from({ length: 18 }, (_, k) => (
          <path key={k} d={`M${sunX},${sunY} l-28,-1100 l56,0 Z`} fill="#ffd9a0" opacity={0.07} transform={`rotate(${k * 20 + f * 0.12} ${sunX} ${sunY})`} />
        ))}
        {scene === "arjun" ? (
          <>
            <path d="M0,1180 C180,1110 300,1170 470,1130 C700,1080 880,1170 1080,1110 L1080,1400 L0,1400 Z" fill="#4c1a2a" />
            {Array.from({ length: 46 }, (_, k) => {
              const x = k * 24 + rnd(k) * 12, h = 70 + rnd(k + 5) * 110;
              return <g key={k} fill="#2a0d1a" stroke="#2a0d1a"><line x1={x} y1={1190} x2={x + 6} y2={1190 - h} strokeWidth={4} /><path d={`M${x + 6},${1176 - h} l7,18 l-14,0 Z`} />{k % 7 === 0 && <path d={`M${x + 6},${1190 - h} l52,14 l-50,20 Z`} />}<circle cx={x} cy={1186} r={13} /></g>;
            })}
          </>
        ) : (
          <g fill="#1b0f2b">
            <path d="M0,1180 L0,760 L60,760 L90,640 L120,760 L180,760 L180,1180 Z" /><path d="M900,1180 L900,760 L960,760 L990,640 L1020,760 L1080,760 L1080,1180 Z" />
            <path d="M0,430 C200,300 340,300 540,420 C740,300 880,300 1080,430 L1080,0 L0,0 Z" opacity={0.85} />
          </g>
        )}
        <path d={`M0,1260 C260,1225 760,1290 1080,1240 L1080,1920 L0,1920 Z`} fill="#0e060d" />
        {Array.from({ length: 70 }, (_, k) => {
          const y = ((rnd(k) * 1300 - f * (1 + rnd(k + 2) * 2.5)) % 1300 + 1300) % 1300;
          return <circle key={k} cx={rnd(k + 9) * 1080} cy={y} r={1.5 + rnd(k + 4) * 4} fill="#ffca6e" opacity={0.25 + rnd(k + 6) * 0.55} />;
        })}
      </Svg>
    </>
  );
};
const SilFg: React.FC<{ scene: SceneId }> = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 38%, transparent 45%, rgba(0,0,0,0.6) 100%)" }} />
);

const silhouette: Look = {
  id: "silhouette", name: "Epic Silhouette",
  fill: map({ fire: "#ff7a18", fire2: "#ffe08a", furGold: "#ffc233", furGold2: "#e09a12", eyeWhite: "#ffd98a", iris: "#120810", gold: "#7a4d16", cloth: "#240d18", cloth2: "#2e1220", string: "#ffdca0" }, "#140912"),
  stroke: "none", strokeW: 0, lineColor: map({ string: "#ffdca0", gold: "#b87a24", wood: "#2a1420" }, "#140912"), eyeScale: 1,
  groupFilter: "drop-shadow(4px -3px 0 rgba(255,178,76,0.95)) drop-shadow(0 0 26px rgba(255,130,40,0.35))",
  Background: SilBg, Foreground: SilFg,
  font: "Georgia, 'Times New Roman', serif",
  caption: { color: "#fff3dc", hi: "transparent", hiText: "#ffc233", shadow: "0 4px 18px rgba(0,0,0,0.9)" },
  chip: { bg: "rgba(10,4,10,0.55)", color: "#ffd27a", border: "2px solid #ffb347" },
};

// ---------------------------------------------------------------- 2. SHADOW PUPPET (leather puppets, lamp-lit screen)
const PuppetBg: React.FC<{ scene: SceneId }> = () => {
  const f = useCurrentFrame(), flicker = 1 + 0.03 * Math.sin(f * 0.7) + 0.02 * Math.sin(f * 1.9);
  return (
    <>
      <AbsoluteFill style={{ background: "#2a0d08" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse ${760 * flicker}px ${1000 * flicker}px at 50% 38%, #fff0bd 0%, #ffcf6a 34%, #e8872c 62%, #8a3412 84%, #2a0d08 100%)` }} />
      <Grain opacity={0.28} freq={0.55} />
      <Svg>
        <path d="M0,0 H1080 V150 C990,240 900,90 810,170 C720,250 630,90 540,170 C450,250 360,90 270,170 C180,250 90,90 0,175 Z" fill="#6b1410" />
        {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={25 + k * 49} cy={60 + 14 * Math.sin(k)} r={11} fill="#ffd36b" />)}
        <rect x={0} y={1288} width={1080} height={22} fill="#3a120a" />
        <path d="M0,1310 H1080 V1920 H0 Z" fill="#200906" />
      </Svg>
    </>
  );
};
const PuppetFg: React.FC<{ scene: SceneId }> = ({ scene }) => (
  <Svg>
    {(scene === "arjun" ? [[520, 840], [690, 640]] : [[300, 900], [800, 1250]]).map(([x, y], k) => (
      <g key={k}><line x1={x} y1={y} x2={x + (k ? 60 : -50)} y2={1400} stroke="#24100a" strokeWidth={9} strokeLinecap="round" /><circle cx={x} cy={y} r={9} fill="#24100a" /></g>
    ))}
  </Svg>
);
const holes = (id: string, base: string, dot: string) => (
  <pattern id={id} width={26} height={26} patternUnits="userSpaceOnUse">
    <rect width={26} height={26} fill={base} /><circle cx={7} cy={7} r={4.2} fill={dot} /><circle cx={20} cy={20} r={2.4} fill={dot} />
  </pattern>
);
const puppet: Look = {
  id: "puppet", name: "Leather Shadow Puppet",
  fill: map({ skin: "#d9761f", cloth: "url(#pp-red)", cloth2: "url(#pp-green)", gold: "url(#pp-gold)", hair: "#2a0f0a", wood: "url(#pp-wood)", wood2: "#5a210e", eyeWhite: "#fff3cf", iris: "#1a0805", ink: "#2a0f0a", lip: "#8a1c10", brick: "url(#pp-red)", fire: "#e8420f", fire2: "#ffd23f", fur: "#8a4718", fur2: "#5f2d0d", furGold: "url(#pp-gold)", furGold2: "#d98f0c", white: "#fff3cf", feather: "#1f6a47" }, "#5a210e"),
  stroke: "#260b06", strokeW: 5, eyeScale: 1.5, opacity: 0.94,
  groupFilter: "drop-shadow(10px 12px 9px rgba(70,20,0,0.45))",
  defs: <>{holes("pp-red", "#a8201a", "#ffc861")}{holes("pp-green", "#17603f", "#ffd979")}{holes("pp-gold", "#e9a51b", "#7a2208")}{holes("pp-wood", "#7c3212", "#ffb54a")}</>,
  Background: PuppetBg, Foreground: PuppetFg,
  font: "Georgia, 'Times New Roman', serif",
  caption: { color: "#ffe6b0", hi: "#e8872c", hiText: "#200906" },
  chip: { bg: "#6b1410", color: "#ffd36b", border: "4px solid #ffd36b" },
};

// ---------------------------------------------------------------- 3. LAYERED PAPER CUT
const PaperBg: React.FC<{ scene: SceneId }> = ({ scene }) => {
  const f = useCurrentFrame(), sh = "drop-shadow(0 -10px 14px rgba(40,20,60,0.28))";
  const layers = scene === "arjun"
    ? [["#f6b283", 780], ["#e98d74", 900], ["#b9627a", 1030], ["#6f4470", 1150]] as const
    : [["#7fb7b0", 760], ["#5a9a9d", 900], ["#3f6f86", 1040], ["#34506f", 1150]] as const;
  return (
    <>
      <AbsoluteFill style={{ background: scene === "arjun" ? "linear-gradient(#f8dfb4,#f9c99a 55%,#f2a681)" : "linear-gradient(#f3e8c8,#cfe3cc 55%,#9cc9bd)" }} />
      <Svg>
        <circle cx={scene === "arjun" ? 770 : 540} cy={430} r={190} fill="#fff3cf" style={{ filter: "drop-shadow(0 10px 22px rgba(120,60,30,0.28))" }} />
        {[[160, 300, 1], [820, 230, 0.8], [90, 560, 0.6]].map(([x, y, s], k) => (
          <path key={k} transform={`translate(${x + Math.sin(f / 40 + k) * 14},${y}) scale(${s})`} d="M0,0 c10,-46 76,-52 94,-14 c30,-34 92,-12 84,30 c40,-4 52,48 10,56 l-184,0 c-48,-4 -48,-66 -4,-72 Z" fill="#fffaf0" style={{ filter: "drop-shadow(0 8px 8px rgba(80,40,40,0.22))" }} />
        ))}
        {layers.map(([c, y], k) => (
          <path key={k} d={`M-20,${y + 40} C140,${y - 90 + k * 12} 300,${y + 80} 480,${y} C660,${y - 100} 850,${y + 70} 1100,${y - 30} L1100,1920 L-20,1920 Z`} fill={c} style={{ filter: sh }} />
        ))}
        <path d="M-20,1268 C240,1225 780,1295 1100,1245 L1100,1920 L-20,1920 Z" fill="#40294f" style={{ filter: sh }} />
        <path d="M-20,1370 C300,1330 700,1400 1100,1350 L1100,1920 L-20,1920 Z" fill="#2e1d3b" style={{ filter: sh }} />
        {scene === "yagya" && [0, 1].map((k) => (
          <g key={k} transform={k ? "translate(1080,0) scale(-1,1)" : undefined} style={{ filter: "drop-shadow(10px 0 14px rgba(30,15,40,0.4))" }}>
            <path d="M-20,0 H190 C150,150 90,170 84,330 V1270 H-20 Z" fill="#8c3f5d" /><path d="M-20,0 H110 C90,120 44,170 40,330 V1290 H-20 Z" fill="#6d2c4c" />
          </g>
        ))}
      </Svg>
    </>
  );
};
const papercut: Look = {
  id: "papercut", name: "Layered Paper Cut",
  fill: map({ skin: "#e8a56b", cloth: "#d6453d", cloth2: "#2f8f83", gold: "#f6c045", hair: "#33213d", wood: "#a8653b", wood2: "#6f3f2c", eyeWhite: "#fffaf0", iris: "#2b1a33", ink: "#33213d", lip: "#a8362f", brick: "#c26146", fire: "#f2701d", fire2: "#ffd65a", fur: "#a9774d", fur2: "#7d5233", furGold: "#fbc934", furGold2: "#e3a51c", white: "#fffaf0", string: "#4a3550", feather: "#2f8f83" }, "#6f3f2c"),
  stroke: "none", strokeW: 0, eyeScale: 1.15,
  partFilter: "drop-shadow(0 6px 5px rgba(45,20,45,0.38))",
  Background: PaperBg,
  Foreground: () => <Grain opacity={0.22} freq={0.9} />,
  font: "Fredoka, sans-serif",
  caption: { color: "#fff6e4", hi: "#f6c045", hiText: "#2e1d3b", shadow: "0 4px 0 rgba(0,0,0,0.3)" },
  chip: { bg: "#fff6e4", color: "#40294f", border: "none" },
};

// ---------------------------------------------------------------- 4. PATTACHITRA (Odisha scroll painting)
const flower = (x: number, y: number, r: number, k: string) => (
  <g key={k} transform={`translate(${x},${y})`}>
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} rx={r * 0.34} ry={r * 0.62} cy={-r * 0.55} transform={`rotate(${i * 45})`} fill={i % 2 ? "#f4ead2" : "#f2b61f"} stroke="#150a06" strokeWidth={2.5} />)}
    <circle r={r * 0.36} fill="#b3261e" stroke="#150a06" strokeWidth={2.5} />
  </g>
);
const PattaBg: React.FC<{ scene: SceneId }> = ({ scene }) => (
  <>
    <AbsoluteFill style={{ background: "#9c2217" }} />
    <Svg>
      {Array.from({ length: 150 }, (_, i) => {
        const x = 110 + (i % 10) * 96 + (Math.floor(i / 10) % 2) * 48, y = 130 + Math.floor(i / 10) * 84;
        return y < 1250 ? <g key={i} fill="#d9803a" opacity={0.42}><circle cx={x} cy={y} r={5} />{[0, 90, 180, 270].map((a) => <circle key={a} cx={x + 13 * Math.cos(a * Math.PI / 180)} cy={y + 13 * Math.sin(a * Math.PI / 180)} r={3.4} />)}</g> : null;
      })}
      {scene === "yagya" && (
        <path d="M110,1250 V530 C110,430 190,430 230,370 C300,270 420,340 540,250 C660,340 780,270 850,370 C890,430 970,430 970,530 V1250" fill="none" stroke="#f2b61f" strokeWidth={26} />
      )}
      <rect x={56} y={1252} width={968} height={92} fill="#1f6b45" stroke="#150a06" strokeWidth={6} />
      {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${66 + i * 56},1344 C${70 + i * 56},1280 ${94 + i * 56},1268 ${94 + i * 56},1262 C${94 + i * 56},1268 ${118 + i * 56},1280 ${122 + i * 56},1344 Z`} fill="#e9d9ae" stroke="#150a06" strokeWidth={3} />)}
      <rect x={56} y={1344} width={968} height={576} fill="#f1e2bd" />
    </Svg>
  </>
);
const PattaFg: React.FC<{ scene: SceneId }> = () => (
  <>
    <Svg>
      {[[0, 0, 1080, 56], [0, 1864, 1080, 56], [0, 0, 56, 1920], [1024, 0, 56, 1920]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#150a06" />)}
      <rect x={52} y={52} width={976} height={1816} fill="none" stroke="#f2b61f" strokeWidth={8} />
      <rect x={64} y={64} width={952} height={1792} fill="none" stroke="#f4ead2" strokeWidth={3} />
      {Array.from({ length: 19 }, (_, i) => [flower(31 + i * 56.6, 29, 25, "t" + i), flower(31 + i * 56.6, 1891, 25, "b" + i)])}
      {Array.from({ length: 31 }, (_, i) => [flower(29, 90 + i * 58, 25, "l" + i), flower(1051, 90 + i * 58, 25, "r" + i)])}
    </Svg>
    <Grain opacity={0.3} freq={0.5} />
  </>
);
const motif = (id: string, base: string, a: string, b: string) => (
  <pattern id={id} width={34} height={34} patternUnits="userSpaceOnUse">
    <rect width={34} height={34} fill={base} /><circle cx={17} cy={17} r={5} fill={a} />
    {[[17, 7], [27, 17], [17, 27], [7, 17]].map(([x, y]) => <circle key={x + "-" + y} cx={x} cy={y} r={2.2} fill={b} />)}
  </pattern>
);
const pattachitra: Look = {
  id: "pattachitra", name: "Pattachitra Scroll",
  fill: map({ skin: "#eeb866", cloth: "url(#pt-y)", cloth2: "url(#pt-g)", gold: "#f6bd1c", hair: "#150a06", wood: "url(#pt-w)", wood2: "#5b2410", eyeWhite: "#fffdf2", iris: "#150a06", ink: "#150a06", lip: "#b3261e", brick: "url(#pt-b)", fire: "#e5531a", fire2: "#ffd33b", fur: "#a8672f", fur2: "#7a451d", furGold: "#ffc928", furGold2: "#e3a312", white: "#fffdf2", string: "#f4ead2", feather: "#f4ead2" }, "#5b2410"),
  stroke: "#150a06", strokeW: 6, lineColor: map({ wood: "#f6bd1c", wood2: "#5b2410", gold: "#f6bd1c", string: "#f4ead2", lip: "#8d1a12" }, "#150a06"), eyeScale: 1.75,
  defs: <>{motif("pt-y", "#f0a818", "#a01d14", "#fff3cf")}{motif("pt-g", "#1f6b45", "#f4ead2", "#f2b61f")}{motif("pt-w", "#24477a", "#f2b61f", "#f4ead2")}{motif("pt-b", "#c4571f", "#f4ead2", "#7a1d10")}</>,
  Background: PattaBg, Foreground: PattaFg,
  font: "Georgia, 'Times New Roman', serif",
  caption: { color: "#2a0f08", hi: "#9c2217", hiText: "#fff3cf" },
  chip: { bg: "#f1e2bd", color: "#7a1a10", border: "6px double #150a06" },
};

// ---------------------------------------------------------------- 5. MADHUBANI (Mithila line art)
const INK = "#1c120c", PAPER = "#f4e8c8";
const hatch = (id: string, base: string, angle: number, gap = 12, cross = false) => (
  <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
    <rect width={gap} height={gap} fill={base} /><line x1={0} y1={0} x2={0} y2={gap} stroke={INK} strokeWidth={3.2} />
    {cross && <line x1={0} y1={0} x2={gap} y2={0} stroke={INK} strokeWidth={2.4} />}
  </pattern>
);
const leaf = (x: number, y: number, a: number, c: string, k: string) => (
  <g key={k} transform={`translate(${x},${y}) rotate(${a})`}>
    <path d="M0,0 C18,-26 48,-26 70,0 C48,26 18,26 0,0 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M4,0 H64 M20,0 l12,-13 M20,0 l12,13 M36,0 l12,-12 M36,0 l12,12" stroke={INK} strokeWidth={2.2} fill="none" />
  </g>
);
const MadhuBg: React.FC<{ scene: SceneId }> = ({ scene }) => (
  <>
    <AbsoluteFill style={{ background: PAPER }} />
    <Svg>
      <g transform={scene === "arjun" ? "translate(902,356) scale(0.62)" : "translate(540,430) scale(0.78)"}>
        {Array.from({ length: 28 }, (_, i) => <path key={i} d="M-16,-118 L0,-176 L16,-118 Z" transform={`rotate(${i * 360 / 28})`} fill={i % 2 ? "#e4572e" : "#f2b134"} stroke={INK} strokeWidth={4} />)}
        <circle r={118} fill="#f2b134" stroke={INK} strokeWidth={6} /><circle r={98} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="3 12" />
        <path d="M-52,-18 q22,-18 44,0 q-22,16 -44,0 Z M8,-18 q22,-18 44,0 q-22,16 -44,0 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
        <circle cx={-28} cy={-18} r={8} fill={INK} /><circle cx={32} cy={-18} r={8} fill={INK} /><path d="M-30,36 q32,26 62,0" fill="none" stroke={INK} strokeWidth={6} />
      </g>
      {Array.from({ length: 10 }, (_, i) => [leaf(80 + i * 104, 1300, -62, i % 2 ? "#3f7d3a" : "#e4572e", "a" + i), leaf(96 + i * 104, 1300, -118, "#f2b134", "b" + i)])}
      <line x1={40} y1={1308} x2={1040} y2={1308} stroke={INK} strokeWidth={10} />
      <line x1={40} y1={1326} x2={1040} y2={1326} stroke={INK} strokeWidth={4} />
      {scene === "yagya" && [110, 970].map((x) => Array.from({ length: 11 }, (_, i) => leaf(x, 540 + i * 66, x < 500 ? (i % 2 ? -30 : 20) : (i % 2 ? 210 : 160), "#3f7d3a", x + "-" + i)))}
    </Svg>
  </>
);
const MadhuFg: React.FC<{ scene: SceneId }> = () => (
  <>
    <Svg>
      <rect x={14} y={14} width={1052} height={1892} fill="none" stroke={INK} strokeWidth={8} />
      <rect x={52} y={52} width={976} height={1816} fill="none" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 30 }, (_, i) => [<path key={"t" + i} d={`M${16 + i * 35},50 l17.5,-34 l17.5,34 Z`} fill={i % 2 ? "#e4572e" : "#2d5d8a"} stroke={INK} strokeWidth={3} />, <path key={"b" + i} d={`M${16 + i * 35},1870 l17.5,34 l17.5,-34 Z`} fill={i % 2 ? "#3f7d3a" : "#e4572e"} stroke={INK} strokeWidth={3} />])}
      {Array.from({ length: 52 }, (_, i) => [<path key={"l" + i} d={`M18,${54 + i * 35} l32,17.5 l-32,17.5 Z`} fill={i % 2 ? "#f2b134" : "#2d5d8a"} stroke={INK} strokeWidth={3} />, <path key={"r" + i} d={`M1062,${54 + i * 35} l-32,17.5 l32,17.5 Z`} fill={i % 2 ? "#f2b134" : "#e4572e"} stroke={INK} strokeWidth={3} />])}
    </Svg>
    <Grain opacity={0.2} freq={0.6} />
  </>
);
const madhubani: Look = {
  id: "madhubani", name: "Madhubani Line Art",
  fill: map({ skin: "#f6c78a", cloth: "url(#md-red)", cloth2: "url(#md-green)", gold: "#f2b134", hair: INK, wood: "url(#md-blue)", wood2: "url(#md-brown)", eyeWhite: "#fffdf5", iris: INK, ink: INK, lip: "#c0341d", brick: "url(#md-brick)", fire: "#e4572e", fire2: "#f2b134", fur: "url(#md-fur)", fur2: "#8f5a2e", furGold: "url(#md-gold)", furGold2: "#e09a1c", white: "#fffdf5", string: INK, feather: "#3f7d3a" }, "#8f5a2e"),
  stroke: INK, strokeW: 4, lineColor: map({ lip: "#c0341d", wood: "#8f3b1e", gold: "#d98a12" }, INK), eyeScale: 1.9, doubleOutline: PAPER,
  defs: <>{hatch("md-red", "#e4572e", 45, 14)}{hatch("md-green", "#58994a", -45, 12)}{hatch("md-blue", "#5b8fc0", 0, 16, true)}{hatch("md-brown", "#b5713a", 90, 11)}{hatch("md-brick", "#e8865a", 45, 18, true)}{hatch("md-fur", "#c08a52", 30, 10)}{hatch("md-gold", "#ffd04a", -30, 12)}</>,
  Background: MadhuBg, Foreground: MadhuFg,
  font: "Georgia, 'Times New Roman', serif",
  caption: { color: INK, hi: "#e4572e", hiText: "#fffdf5" },
  chip: { bg: "#f2b134", color: INK, border: `7px double ${INK}` },
};

// ---------------------------------------------------------------- 6. WARLI (white tribal art on mud wall); has its own geometry
const warli: Look = {
  id: "warli", name: "Warli Tribal Art",
  fill: () => "#f6ead6", stroke: "none", strokeW: 0, eyeScale: 1, hideEyes: true,
  Background: () => (
    <>
      <AbsoluteFill style={{ background: "#9a4427" }} />
      <Grain opacity={0.5} freq={0.35} />
      <Svg>
        {[96, 1330].map((y) => <g key={y}>{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${30 + i * 43},${y} l21.5,-34 l21.5,34 Z`} fill="#f6ead6" />)}<line x1={30} y1={y + 12} x2={1062} y2={y + 12} stroke="#f6ead6" strokeWidth={6} /></g>)}
      </Svg>
    </>
  ),
  font: "Fredoka, sans-serif",
  caption: { color: "#f6ead6", hi: "#f6ead6", hiText: "#7c2f17" },
  chip: { bg: "transparent", color: "#f6ead6", border: "5px solid #f6ead6" },
};

export const LOOKS: Record<StyleId, Look> = { silhouette, puppet, papercut, pattachitra, madhubani, warli };

/** Paint a list of parts in a look. */
export const Paint: React.FC<{ parts: Part[]; look: Look; transform?: string; eyeAt?: [number, number] }> = ({ parts, look, transform, eyeAt = [43, -629] }) => (
  <g transform={transform}>
    {parts.map((p, i) => {
      if (p.eye && look.hideEyes) return null;
      const t = p.eye && look.eyeScale !== 1 ? `translate(${eyeAt[0]},${eyeAt[1]}) scale(${look.eyeScale}) translate(${-eyeAt[0]},${-eyeAt[1]})` : undefined;
      const filter = look.partFilter && !p.eye ? look.partFilter : undefined;
      if (p.line) {
        const c = (look.lineColor ?? look.fill)(p.role);
        return (
          <g key={i} transform={t} style={{ filter }}>
            {look.stroke !== "none" && p.line > 6 && <path d={p.d} fill="none" stroke={look.stroke} strokeWidth={p.line + look.strokeW * 1.6} strokeLinecap="round" strokeLinejoin="round" />}
            <path d={p.d} fill="none" stroke={c.startsWith("url") ? look.stroke : c} strokeWidth={p.line} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      }
      const small = p.eye || p.role === "iris";
      return (
        <g key={i} transform={t} style={{ filter }}>
          {look.doubleOutline && !small && (
            <>
              <path d={p.d} fill="none" stroke={look.stroke} strokeWidth={17} strokeLinejoin="round" />
              <path d={p.d} fill="none" stroke={look.doubleOutline} strokeWidth={10} strokeLinejoin="round" />
            </>
          )}
          <path d={p.d} fill={look.fill(p.role)} fillOpacity={small ? 1 : look.opacity} stroke={look.stroke} strokeWidth={small ? look.strokeW * 0.4 : look.strokeW} strokeLinejoin="round" />
        </g>
      );
    })}
  </g>
);

export { circle };
