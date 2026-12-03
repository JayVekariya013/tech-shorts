// Backgrounds ("settings") in each look, plus the frame/caption band drawn above the scene.
// The ground line is y = 1262: stand characters, animals and props at y ≈ 1262-1300.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useScene } from "../lib/scene";
import { useLook, type Look, type LookId } from "./looks";

export type SettingKind = "plain" | "battlefield" | "palace" | "forest" | "yagya" | "village" | "river" | "mountain" | "sky" | "cave";
export type TimeOfDay = "day" | "dusk" | "night";
export const GROUND = 1262;

const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const Grain: React.FC<{ opacity: number }> = ({ opacity }) => (
  <Img src={staticFile("textures/grain.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity }} />
);

type Tone = { sky: string; orb: string; far: string; mid: string; near: string; ground: string; detail: string };
const TONES: Record<LookId, Record<TimeOfDay, Tone>> = {
  papercut: {
    day: { sky: "linear-gradient(#f3e8c8,#cfe3cc 55%,#9cc9bd)", orb: "#fff3cf", far: "#8fc0b8", mid: "#5a9a9d", near: "#3f6f86", ground: "#40294f", detail: "#fffaf0" },
    dusk: { sky: "linear-gradient(#f8dfb4,#f9c99a 55%,#f2a681)", orb: "#fff3cf", far: "#e98d74", mid: "#b9627a", near: "#6f4470", ground: "#40294f", detail: "#fff3e0" },
    night: { sky: "linear-gradient(#141638,#28306a 55%,#51508a)", orb: "#e9ecff", far: "#474583", mid: "#352f66", near: "#2a2450", ground: "#1f1838", detail: "#cfd6ff" },
  },
  puppet: {
    day: { sky: "radial-gradient(ellipse 780px 1020px at 50% 38%, #fff6d4 0%, #ffdf8a 36%, #eda23a 64%, #96421a 86%, #2a0d08 100%)", orb: "#fff6d4", far: "#c4701f", mid: "#9a4a16", near: "#6b2c10", ground: "#3a120a", detail: "#ffd36b" },
    dusk: { sky: "radial-gradient(ellipse 760px 1000px at 50% 38%, #fff0bd 0%, #ffcf6a 34%, #e8872c 62%, #8a3412 84%, #2a0d08 100%)", orb: "#fff0bd", far: "#b4521a", mid: "#8a3412", near: "#5e200c", ground: "#3a120a", detail: "#ffd36b" },
    night: { sky: "radial-gradient(ellipse 720px 960px at 50% 38%, #f4c878 0%, #b5642c 34%, #6a2a28 60%, #2a1024 84%, #12060e 100%)", orb: "#fbe3a8", far: "#5c2224", mid: "#43161c", near: "#2c0e12", ground: "#1c0809", detail: "#ffcf6a" },
  },
  pattachitra: {
    day: { sky: "#e8a21c", orb: "#fff3cf", far: "#c47a12", mid: "#2c7a4b", near: "#1c5434", ground: "#7a1d10", detail: "#7a1d10" },
    dusk: { sky: "#9c2217", orb: "#f2b61f", far: "#c4571f", mid: "#7a1a10", near: "#1f6b45", ground: "#1f6b45", detail: "#e9a13a" },
    night: { sky: "#1c2f55", orb: "#f4ead2", far: "#2c4a7c", mid: "#14223f", near: "#1f6b45", ground: "#1f6b45", detail: "#9db4e0" },
  },
};

const hills = (y: number, k: number) => `M-20,${y + 40} C140,${y - 90 + k * 12} 300,${y + 80} 480,${y} C660,${y - 100} 850,${y + 70} 1100,${y - 30} L1100,1920 L-20,1920 Z`;
const dome = (x: number, base: number, w: number, h: number) =>
  `M${x - w},${base} C${x - w * 1.3},${base - h * 0.55} ${x - w * 0.14},${base - h * 0.56} ${x},${base - h} C${x + w * 0.14},${base - h * 0.56} ${x + w * 1.3},${base - h * 0.55} ${x + w},${base} Z`;

const Scenery: React.FC<{ kind: SettingKind; tone: Tone; look: Look; t: number }> = ({ kind, tone, look, t }) => {
  const line = look.id === "pattachitra" ? { stroke: "#150a06", strokeWidth: 5 } : {};
  const lift = look.id === "papercut" ? { filter: "drop-shadow(0 -8px 12px rgba(30,15,45,0.25))" } : {};
  const G = ({ children, fill, o = 1 }: { children: React.ReactNode; fill: string; o?: number }) => <g fill={fill} opacity={o} style={lift} {...line}>{children}</g>;
  const faded = look.id === "puppet" ? 0.5 : 1;
  switch (kind) {
    case "battlefield":
      return (
        <>
          <G fill={tone.far} o={faded}><path d={hills(1080, 1)} /></G>
          <g stroke={tone.near} strokeWidth={5} fill={tone.near} opacity={faded + 0.2}>
            {Array.from({ length: 40 }, (_, k) => {
              const x = k * 28 + rnd(k) * 12, h = 66 + rnd(k + 5) * 110;
              return <g key={k}><line x1={x} y1={1200} x2={x + 6} y2={1200 - h} /><path d={`M${x + 6},${1184 - h} l8,20 l-16,0 Z`} />{k % 7 === 3 && <path d={`M${x + 6},${1200 - h} l56,${14 + Math.sin(t * 6 + k) * 6} l-54,22 Z`} />}<circle cx={x} cy={1196} r={14} /></g>;
            })}
          </g>
          <G fill={tone.mid}><path d="M-20,1214 C300,1190 700,1236 1100,1200 L1100,1300 L-20,1300 Z" /></G>
        </>
      );
    case "palace":
      return (
        <>
          <G fill={tone.far} o={faded}><path d={dome(140, 760, 110, 220)} /><path d={dome(940, 760, 110, 220)} /><path d={dome(540, 640, 190, 280)} /><rect x={30} y={755} width={220} height={520} /><rect x={830} y={755} width={220} height={520} /></G>
          <G fill={tone.mid}>
            {[0, 1].map((k) => <g key={k} transform={k ? "translate(1080,0) scale(-1,1)" : undefined}><rect x={30} y={420} width={100} height={850} /><rect x={14} y={380} width={132} height={52} rx={12} /><rect x={14} y={1222} width={132} height={52} rx={12} /></g>)}
            <path d="M0,0 H1080 V400 C960,300 840,440 720,360 C640,300 590,330 540,290 C490,330 440,300 360,360 C240,440 120,300 0,400 Z" />
          </G>
          <g fill={tone.detail}>{Array.from({ length: 13 }, (_, i) => <circle key={i} cx={90 + i * 75} cy={i % 2 ? 330 : 366} r={11} />)}</g>
        </>
      );
    case "forest":
      return (
        <>
          <G fill={tone.far} o={faded}>{[90, 330, 760, 1000].map((x, i) => <g key={x}><rect x={x - 16} y={820} width={32} height={420} /><circle cx={x} cy={760 - i * 22} r={150} /><circle cx={x - 90} cy={850} r={90} /><circle cx={x + 90} cy={830} r={96} /></g>)}</G>
          <G fill={tone.mid}>{[-20, 1100].map((x) => <g key={x}><rect x={x - 46} y={420} width={92} height={860} /><circle cx={x} cy={380} r={230} /><circle cx={x + (x < 500 ? 150 : -150)} cy={470} r={120} /></g>)}</G>
          <G fill={tone.near}>{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 72},1270 q10,-${60 + rnd(i) * 70} ${28 + Math.sin(t * 2 + i) * 6},-${80 + rnd(i) * 80} q4,60 40,${80 + rnd(i) * 80} Z`} />)}</G>
        </>
      );
    case "yagya":
      return (
        <>
          <G fill={tone.far} o={faded}><path d={dome(180, 900, 100, 200)} /><path d={dome(900, 900, 100, 200)} /><rect x={80} y={896} width={200} height={380} /><rect x={800} y={896} width={200} height={380} /></G>
          <G fill={tone.mid}>{[70, 1010].map((x) => <rect key={x} x={x - 18} y={300} width={36} height={980} />)}<rect x={50} y={300} width={980} height={30} /></G>
          <g>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${88 + i * 77},330 l32,${74 + Math.sin(t * 3 + i) * 5} l32,-${74 + Math.sin(t * 3 + i) * 5} Z`} fill={i % 2 ? tone.detail : tone.near} {...line} />)}</g>
        </>
      );
    case "village":
      return (
        <>
          <G fill={tone.far} o={faded}><path d={hills(1000, 0)} /></G>
          <G fill={tone.mid}>{[[150, 1160, 1], [880, 1130, 0.85]].map(([x, y, s]) => <g key={x} transform={`translate(${x},${y}) scale(${s})`}><rect x={-120} y={-130} width={240} height={180} /><path d="M-164,-118 L0,-262 L164,-118 Z" /></g>)}</G>
          <G fill={tone.near}><path d="M-20,1190 C300,1150 700,1230 1100,1180 L1100,1300 L-20,1300 Z" /></G>
        </>
      );
    case "river":
      return (
        <>
          <G fill={tone.far} o={faded}><path d={hills(900, 2)} /></G>
          <rect x={-20} y={1040} width={1120} height={240} fill={look.paints.water} {...line} />
          <g stroke={tone.detail} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8}>
            {Array.from({ length: 18 }, (_, i) => { const x = ((rnd(i) * 1200 + t * (30 + rnd(i + 2) * 30)) % 1200) - 60, y = 1066 + (i % 6) * 32; return <path key={i} d={`M${x},${y} q24,-18 48,0 t48,0`} />; })}
          </g>
        </>
      );
    case "mountain":
      return (
        <>
          <G fill={tone.far} o={faded}><path d="M-60,1270 L240,640 L520,1270 Z" /><path d="M520,1270 L880,700 L1180,1270 Z" /></G>
          <G fill={tone.mid}><path d="M180,1270 L600,520 L1020,1270 Z" /></G>
          <path d="M600,520 L520,663 L566,640 L602,690 L650,636 L688,677 Z" fill={tone.detail} {...line} />
        </>
      );
    case "sky":
      return (
        <G fill={tone.detail} o={0.75}>
          {[[150, 380, 1.3], [830, 520, 1], [200, 920, 0.9], [760, 1080, 1.4], [420, 1180, 1.1]].map(([x, y, s], k) => (
            <path key={k} transform={`translate(${x + Math.sin(t * 0.7 + k) * 24},${y}) scale(${s})`} d="M0,0 c10,-46 76,-52 94,-14 c30,-34 92,-12 84,30 c40,-4 52,48 10,56 l-184,0 c-48,-4 -48,-66 -4,-72 Z" />
          ))}
        </G>
      );
    case "cave":
      return (
        <g fill={look.id === "papercut" ? tone.ground : "#150a06"}>
          <path d="M0,0 H1080 V1280 H940 C1010,800 880,420 540,380 C200,420 70,800 140,1280 H0 Z" />
          {[200, 330, 700, 860].map((x, i) => <path key={x} d={`M${x},${430 - (i % 2) * 40} l30,${130 + i * 12} l34,-${150 + i * 8} Z`} />)}
        </g>
      );
    default:
      return <G fill={tone.far} o={faded}><path d={hills(1100, 1)} /></G>;
  }
};

/** Full-screen background. Put it FIRST in every scene. */
export const Setting: React.FC<{ kind?: SettingKind; time?: TimeOfDay; orb?: boolean }> = ({ kind = "plain", time = "dusk", orb }) => {
  const look = useLook(), { t } = useScene(), tone = TONES[look.id][time];
  const showOrb = orb ?? (kind !== "cave" && kind !== "palace" && kind !== "yagya");
  const isNight = time === "night";
  return (
    <AbsoluteFill style={{ background: "#2a0d08" }}>
      <AbsoluteFill style={{ background: tone.sky }} />
      {look.id === "puppet" && <Grain opacity={0.32} />}
      <Svg>
        {look.id === "pattachitra" && Array.from({ length: 140 }, (_, i) => {
          const x = 110 + (i % 10) * 96 + (Math.floor(i / 10) % 2) * 48, y = 130 + Math.floor(i / 10) * 84;
          return <g key={i} fill={tone.detail} opacity={0.34}><circle cx={x} cy={y} r={5} />{[[13, 0], [0, 13], [-13, 0], [0, -13]].map(([dx, dy]) => <circle key={`${dx},${dy}`} cx={x + dx} cy={y + dy} r={3.4} />)}</g>;
        })}
        {isNight && Array.from({ length: 44 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={80 + rnd(i + 3) * 700} r={2 + rnd(i + 7) * 4} fill={tone.orb} opacity={0.45 + 0.45 * Math.abs(Math.sin(t * 2 + i))} />)}
        {showOrb && look.id !== "puppet" && <circle cx={isNight ? 840 : 760} cy={isNight ? 300 : 430} r={isNight ? 96 : 170} fill={tone.orb} stroke={look.id === "pattachitra" ? "#150a06" : "none"} strokeWidth={6} />}
        <Scenery kind={kind} tone={tone} look={look} t={t} />
        {look.id === "pattachitra" ? (
          <>
            <rect x={56} y={GROUND - 8} width={968} height={78} fill={tone.ground} stroke="#150a06" strokeWidth={6} />
            {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${66 + i * 56},${GROUND + 70} C${70 + i * 56},${GROUND + 20} ${94 + i * 56},${GROUND + 10} ${94 + i * 56},${GROUND + 4} C${94 + i * 56},${GROUND + 10} ${118 + i * 56},${GROUND + 20} ${122 + i * 56},${GROUND + 70} Z`} fill="#e9d9ae" stroke="#150a06" strokeWidth={3} />)}
          </>
        ) : look.id === "puppet" ? (
          <>
            <path d="M0,0 H1080 V80 C990,150 900,30 810,92 C720,154 630,30 540,92 C450,154 360,30 270,92 C180,154 90,30 0,96 Z" fill="#6b1410" />
            {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={25 + k * 49} cy={30 + 8 * Math.sin(k)} r={9} fill="#ffd36b" />)}
            <rect x={0} y={GROUND} width={1080} height={22} fill="#3a120a" />
            <rect x={0} y={GROUND + 22} width={1080} height={700} fill={tone.ground} />
          </>
        ) : (
          <path d={`M-20,${GROUND + 8} C240,${GROUND - 28} 780,${GROUND + 34} 1100,${GROUND - 8} L1100,1920 L-20,1920 Z`} fill={tone.ground} style={{ filter: "drop-shadow(0 -10px 14px rgba(30,15,45,0.3))" }} />
        )}
      </Svg>
      {look.id === "papercut" && <Grain opacity={0.2} />}
    </AbsoluteFill>
  );
};

const flower = (x: number, y: number, k: string) => (
  <g key={k} transform={`translate(${x},${y})`}>
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} rx={8.5} ry={15.5} cy={-14} transform={`rotate(${i * 45})`} fill={i % 2 ? "#f4ead2" : "#f2b61f"} stroke="#150a06" strokeWidth={2.5} />)}
    <circle r={9} fill="#b3261e" stroke="#150a06" strokeWidth={2.5} />
  </g>
);

/** Drawn above every scene: the caption band, and for Pattachitra its flower border. */
export const LookFrame: React.FC<{ look: Look }> = ({ look }) => {
  if (look.id !== "pattachitra") {
    const c = look.id === "puppet" ? "32,9,6" : "46,29,59";
    return <div style={{ position: "absolute", left: 0, right: 0, top: 1340, bottom: 0, background: `linear-gradient(rgba(${c},0), rgb(${c}) 60px)` }} />;
  }
  return (
    <Svg>
      <rect x={56} y={1344} width={968} height={576} fill="#f1e2bd" />
      <line x1={56} y1={1344} x2={1024} y2={1344} stroke="#150a06" strokeWidth={6} />
      {[[0, 0, 1080, 56], [0, 1864, 1080, 56], [0, 0, 56, 1920], [1024, 0, 56, 1920]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#150a06" />)}
      <rect x={52} y={52} width={976} height={1816} fill="none" stroke="#f2b61f" strokeWidth={8} />
      <rect x={64} y={64} width={952} height={1792} fill="none" stroke="#f4ead2" strokeWidth={3} />
      {Array.from({ length: 19 }, (_, i) => [flower(31 + i * 56.6, 29, "t" + i), flower(31 + i * 56.6, 1891, "b" + i)])}
      {Array.from({ length: 31 }, (_, i) => [flower(29, 90 + i * 58, "l" + i), flower(1051, 90 + i * 58, "r" + i)])}
    </Svg>
  );
};
