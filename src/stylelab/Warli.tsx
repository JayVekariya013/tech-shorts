// Warli uses its own vocabulary (circles, triangles, thin limbs), so it does not share the figure geometry.
import React from "react";
import type { SceneId } from "./styles";

const W = "#f6ead6";
const L: React.FC<{ d: string; w?: number }> = ({ d, w = 11 }) => <path d={d} fill="none" stroke={W} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;

/** origin = feet; about 330 tall at s=1 */
const Man: React.FC<{ x: number; y: number; s?: number; pose?: "bow" | "bless" | "dance" | "stand"; crown?: boolean; swing?: number }> = ({ x, y, s = 1, pose = "stand", crown, swing = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-52,-230 H52 L0,-160 Z" fill={W} />
    <path d="M0,-165 L-46,-96 H46 Z" fill={W} />
    <L d={pose === "bow" ? "M-18,-100 L-52,-48 L-76,0 M18,-100 L44,-54 L64,0" : "M-18,-100 L-34,-50 L-28,0 M18,-100 L34,-50 L40,0"} />
    <L d="M0,-232 V-250" />
    <circle cx={0} cy={-278} r={32} fill={W} />
    {crown && <path d="M-34,-300 L-30,-346 L-12,-320 L0,-362 L12,-320 L30,-346 L34,-300 Z" fill={W} />}
    {pose === "bow" && (
      <>
        <L d="M44,-226 L100,-222 L148,-222" />
        <L d="M-44,-226 L-96,-200 L-8,-232" />
        <L d="M122,-362 Q214,-222 122,-82" w={13} />
        <L d="M122,-362 L-8,-228 L122,-82" w={4} />
        <L d="M-20,-229 H236" w={6} />
        <path d="M232,-248 L278,-229 L232,-210 Z" fill={W} />
      </>
    )}
    {pose === "bless" && <><L d="M46,-226 L86,-176 L108,-250" /><L d="M-46,-226 L-70,-170 L-66,-118" /></>}
    {pose === "dance" && <L d={`M46,-226 L90,${-190 - swing} L122,${-262 - swing} M-46,-226 L-90,${-190 + swing} L-122,${-262 + swing}`} />}
    {pose === "stand" && <L d="M46,-226 L74,-170 L70,-110 M-46,-226 L-74,-170 L-70,-110" />}
  </g>
);

const Tree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <L d="M0,0 C-6,-110 8,-210 0,-330" w={14} />
    {Array.from({ length: 11 }, (_, i) => {
      const yy = -80 - i * 24, len = 105 - i * 8;
      return <g key={i}><L d={`M0,${yy} q${-len * 0.5},-8 ${-len},-46 M0,${yy} q${len * 0.5},-8 ${len},-46`} w={5} /><circle cx={-len} cy={yy - 46} r={8} fill={W} /><circle cx={len} cy={yy - 46} r={8} fill={W} /></g>;
    })}
  </g>
);

const Sun: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x},${y}) rotate(${t * 6})`}>
    <circle r={78} fill="none" stroke={W} strokeWidth={10} /><circle r={52} fill={W} />
    {Array.from({ length: 24 }, (_, i) => <path key={i} d="M-7,-90 L0,-128 L7,-90 Z" fill={W} transform={`rotate(${i * 15})`} />)}
  </g>
);

const Wheel: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => (
  <g transform={`translate(${x},${y}) rotate(${t * 40})`}>
    <circle r={r} fill="none" stroke={W} strokeWidth={14} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={0} x2={r} y2={0} stroke={W} strokeWidth={7} transform={`rotate(${i * 45})`} />)}
    <circle r={18} fill={W} />
  </g>
);

export const WarliScene: React.FC<{ scene: SceneId; t: number }> = ({ scene, t }) => {
  const swing = Math.sin(t * 7) * 26;
  if (scene === "arjun") {
    return (
      <>
        <Sun x={830} y={420} t={t} />
        <Tree x={130} y={720} s={0.75} />
        {[620, 710, 800, 890, 980].map((x, i) => <Man key={x} x={x} y={760} s={0.42} pose="dance" swing={i % 2 ? swing : -swing} />)}
        <L d="M580,764 H1020" w={6} />
        <Man x={370} y={1060} s={1.45} pose="bow" crown />
        {/* chariot and horse */}
        <path d="M150,1060 H640 L600,1150 H190 Z" fill="none" stroke={W} strokeWidth={13} strokeLinejoin="round" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${200 + i * 52},1070 l26,70 l26,-70 Z`} fill={W} />)}
        <Wheel x={300} y={1185} r={82} t={t} />
        <L d="M640,1085 L760,1075" w={8} />
        <path d="M760,1040 L860,1075 L760,1110 Z M960,1040 L860,1075 L960,1110 Z" fill={W} />
        <L d="M940,1052 L985,965 L1030,990 M780,1100 L760,1180 L772,1262 M810,1092 L828,1182 L808,1262 M920,1092 L900,1180 L914,1262 M950,1100 L976,1180 L962,1262 M766,1050 q-50,20 -52,80" w={12} />
        <L d="M80,1268 H1000" w={7} />
      </>
    );
  }
  return (
    <>
      <Sun x={540} y={390} t={t} />
      <Tree x={140} y={745} s={0.78} /><Tree x={940} y={745} s={0.78} />
      {[250, 370, 710, 830].map((x, i) => <Man key={x} x={x} y={715} s={0.46} pose="dance" swing={i % 2 ? swing : -swing} />)}
      <Man x={190} y={1255} s={1.35} pose="bless" crown />
      {/* altar and fire */}
      {[0, 1, 2].map((i) => <rect key={i} x={630 + i * 34} y={1212 - i * 52} width={260 - i * 68} height={44} fill="none" stroke={W} strokeWidth={11} />)}
      {[-46, 0, 46].map((dx, i) => <path key={i} d={`M${760 + dx - 30},1096 L${760 + dx + Math.sin(t * 15 + i) * 10},${i === 1 ? 910 : 975} L${760 + dx + 30},1096 Z`} fill={W} />)}
      {/* mongoose: gold head half is solid, the other half hatched */}
      <g transform={`translate(468,${1156 - Math.abs(Math.sin(t * 3)) * 14}) scale(0.85)`}>
        <L d="M-110,40 q-60,-4 -66,-70" w={12} />
        <path d="M-110,40 L0,0 V80 Z" fill="none" stroke={W} strokeWidth={8} />
        {[-70, -44, -18].map((x) => <L key={x} d={`M${x},${25 + (x + 70) * -0.25} v34`} w={5} />)}
        <path d="M0,0 L120,40 L0,80 Z" fill={W} />
        <path d="M100,34 L170,18 L112,62 Z" fill={W} />
        <circle cx={126} cy={22} r={9} fill={W} />
        <circle cx={128} cy={38} r={5} fill="#9a4427" />
        <L d="M-70,62 L-80,100 M-20,76 L-14,100 M30,70 L22,100 M76,54 L90,100" w={9} />
      </g>
      <L d="M80,1268 H1000" w={7} />
    </>
  );
};
