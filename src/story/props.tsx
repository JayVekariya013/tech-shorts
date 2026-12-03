// Story props. Anchor = ground point under the middle for things that stand; the centre for things that float
// (sun, moon, chakra, arrow, crown, lotus, conch, scroll, dice, coins, bow, sword, mace).
import React from "react";
import { easeOut, progress } from "../lib/anim";
import { usePop } from "../lib/kit";
import { useScene } from "../lib/scene";
import { altar, chariot, circle, flame, wheel } from "./geometry";
import { Character, type CharacterProps } from "./characters";
import { Paint, useLook, type ClothName, type Part } from "./looks";
import { Sprite, type Place } from "./sprite";

export type PropKind =
  | "fire" | "altar" | "tree" | "hut" | "throne" | "pot" | "bowl" | "scroll" | "lotus" | "sun" | "moon" | "rock"
  | "bow" | "arrow" | "sword" | "mace" | "chakra" | "conch" | "coins" | "crown" | "scales" | "dice" | "drum" | "palace" | "mountain";
export type PropProps = Place & {
  kind: PropKind;
  color?: ClothName;
  /** scales only: -1..1, which side is heavier (negative = left) */
  tilt?: number;
  /** bowl / pot: show the food heap inside */
  full?: boolean;
};

const P = (role: Part["role"], d: string, line?: number): Part => ({ role, d, line });
const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0 Z`;
const rect = (x: number, y: number, w: number, h: number) => `M${x},${y} h${w} v${h} h${-w} Z`;
const rays = (n: number, r1: number, r2: number, role: Part["role"], spin = 0): Part[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + spin, w = Math.PI / n / 1.4;
    return P(role, `M${Math.cos(a - w) * r1},${Math.sin(a - w) * r1} L${Math.cos(a) * r2},${Math.sin(a) * r2} L${Math.cos(a + w) * r1},${Math.sin(a + w) * r1} Z`);
  });

const treeParts: Part[] = [
  P("wood2", "M-30,0 C-14,-90 -22,-170 -12,-250 L20,-250 C26,-170 14,-90 34,0 Z"), P("wood2", "M-8,-180 L-92,-280 M10,-200 L96,-290", 20),
  ...[[-116, -312, 86], [116, -318, 84], [-44, -408, 100], [66, -404, 94], [0, -300, 92], [8, -482, 74]].map(([x, y, r]) => P("leaf", circle(x, y, r))),
  ...[[-80, -350, 34], [50, -430, 30], [90, -300, 28], [-10, -250, 26]].map(([x, y, r]) => P("leaf2", circle(x, y, r))),
];

const parts = (kind: PropKind, t: number, tilt: number, full: boolean): Part[] => {
  switch (kind) {
    case "tree": return treeParts;
    case "hut": return [
      P("stone", rect(-150, -190, 300, 190)), P("wood2", "M-46,0 L-46,-110 C-46,-150 46,-150 46,-110 L46,0 Z"),
      P("wood", "M-206,-176 L0,-360 L206,-176 Z"), P("gold", "M-160,-190 L0,-330 M-90,-190 L0,-330 M90,-190 L0,-330 M160,-190 L0,-330", 7), P("cloth", rect(-206, -192, 412, 22)),
      P("fire2", circle(96, -112, 26)), P("wood2", "M96,-138 L96,-86 M70,-112 L122,-112", 7),
    ];
    case "palace": return [
      P("stone", rect(-300, -230, 600, 230)), P("brick", rect(-320, -250, 640, 30)),
      ...[-230, 0, 230].map((x, i) => P(i === 1 ? "gold" : "brick", `M${x - 70},-250 C${x - 92},-${i === 1 ? 380 : 340} ${x - 10},-${i === 1 ? 380 : 340} ${x},-${i === 1 ? 460 : 400} C${x + 10},-${i === 1 ? 380 : 340} ${x + 92},-${i === 1 ? 380 : 340} ${x + 70},-250 Z`)),
      ...[-230, -80, 80, 230].map((x) => P("wood2", `M${x - 40},0 L${x - 40},-100 C${x - 40},-160 ${x},-150 ${x},-178 C${x},-150 ${x + 40},-160 ${x + 40},-100 L${x + 40},0 Z`)),
    ];
    case "throne": return [
      P("gold", "M-150,-130 L-170,-420 C-90,-440 -70,-500 0,-540 C70,-500 90,-440 170,-420 L150,-130 Z"), P("cloth", "M-116,-150 L-130,-396 C-60,-420 -40,-460 0,-484 C40,-460 60,-420 130,-396 L116,-150 Z"),
      P("gold", rect(-190, -160, 380, 56)), P("cloth2", rect(-170, -192, 340, 36)), P("gold", rect(-176, -106, 52, 106)), P("gold", rect(124, -106, 52, 106)), P("cloth", circle(0, -544, 24)),
    ];
    case "pot": return [
      P("brick", "M-60,-190 L60,-190 L50,-160 C130,-140 130,-20 56,-4 L-56,-4 C-130,-20 -130,-140 -50,-160 Z"), P("gold", rect(-70, -204, 140, 20)), P("gold", "M-100,-96 C-40,-70 40,-70 100,-96", 13),
      ...(full ? [P("leaf", "M-40,-204 C-110,-250 -96,-282 -80,-286 C-60,-252 -40,-232 -10,-206 Z"), P("leaf", "M40,-204 C110,-250 96,-282 80,-286 C60,-252 40,-232 10,-206 Z"), P("wood", circle(0, -240, 40))] : []),
    ];
    case "bowl": return [
      ...(full ? [P("gold", ell(0, -96, 96, 46))] : []),
      P("brick", "M-124,-96 L124,-96 C112,-24 60,0 0,0 C-60,0 -112,-24 -124,-96 Z"), P("gold", "M-92,-62 L92,-62", 11),
    ];
    case "scroll": return [
      P("white", rect(-140, -90, 280, 180)), P("wood", rect(-166, -112, 36, 224)), P("wood", rect(130, -112, 36, 224)),
      ...[-52, -18, 16, 50].map((y) => P("ink", `M-96,${y} C-50,${y - 10} -20,${y + 10} 20,${y} C50,${y - 8} 70,${y + 6} 96,${y}`, 7)),
    ];
    case "lotus": return [
      ...[-64, -32, 32, 64].map((a) => P("cloth", `M0,50 C${a * 1.1 - 46},10 ${a * 2 - 20},-50 ${a * 2.2},${Math.abs(a) - 96} C${a * 1.4 + 30},-30 ${a * 0.8 + 40},10 0,50 Z`)),
      P("cloth", "M0,52 C-56,6 -40,-60 0,-104 C40,-60 56,6 0,52 Z"), P("leaf", "M-150,46 C-80,20 80,20 150,46 C80,86 -80,86 -150,46 Z"),
    ];
    case "sun": return [...rays(16, 104, 152, "gold", t * 0.3), P("gold", circle(0, 0, 108)), P("fire2", circle(0, 0, 78))];
    case "moon": return [P("white", "M30,-104 C-56,-102 -112,-30 -88,40 C-64,106 22,128 86,84 C14,92 -36,44 -34,-6 C-32,-56 -6,-88 30,-104 Z")];
    case "rock": return [P("stone2", "M-170,0 L-130,-90 L-60,-110 L-20,0 Z"), P("stone", "M-90,0 L-36,-150 L60,-176 L140,-100 L166,0 Z"), P("stone2", "M-36,-150 L20,-90 L60,-176", 7)];
    case "mountain": return [P("stone2", "M-420,0 L-170,-380 L60,0 Z"), P("stone", "M-210,0 L90,-520 L420,0 Z"), P("white", "M90,-520 L20,-398 L64,-420 L96,-384 L134,-422 L168,-396 Z")];
    case "bow": return [P("wood", "M-40,-230 C40,-180 62,-80 0,0 C62,80 40,180 -40,230", 19), P("string", "M-38,-226 L-38,226", 4), P("gold", rect(-16, -34, 30, 68))];
    case "arrow": return [P("wood2", "M-170,0 L140,0", 11), P("stone", "M130,-26 L196,0 L130,26 Z"), P("cloth", "M-170,0 L-212,-30 L-156,-22 L-132,0 Z"), P("cloth", "M-170,0 L-212,30 L-156,22 L-132,0 Z")];
    case "sword": return [P("stone", "M-18,70 L-14,-190 L0,-240 L18,-188 L18,70 Z"), P("gold", "M-60,78 L60,78", 22), P("wood2", "M0,90 L0,168", 24), P("gold", circle(0, 184, 18))];
    case "mace": return [P("wood2", "M0,200 L0,-60", 30), P("gold", circle(0, -120, 100)), P("gold", "M-24,-214 L0,-266 L24,-214 Z"), P("cloth", circle(0, -120, 34))];
    case "chakra": return [...rays(14, 92, 134, "gold", t * 5), P("gold", circle(0, 0, 96)), P("cloth", circle(0, 0, 64)), P("gold", circle(0, 0, 24))];
    case "conch": return [P("white", "M-130,40 C-90,-40 -30,-100 46,-92 C120,-80 130,10 88,52 C40,100 -60,92 -130,40 Z"), P("gold", "M60,-40 C90,0 60,50 14,40 C-22,28 -16,-18 20,-20", 11), P("brick", "M-130,40 L-176,30 L-140,62 Z")];
    case "coins": return [[-80, 40], [20, 52], [96, 24], [-36, -18], [52, -30], [4, -78]].flatMap(([x, y]) => [P("gold", ell(x, y, 62, 40)), P("furGold2", ell(x, y, 30, 18))]);
    case "crown": return [P("gold", "M-110,60 L-120,-50 L-60,0 L-30,-84 L0,-20 L30,-84 L60,0 L120,-50 L110,60 Z"), P("cloth", circle(0, 28, 20)), P("gold", rect(-114, 54, 228, 30))];
    case "scales": {
      const a = tilt * 0.22, lx = -190 * Math.cos(a), ly = -330 - 190 * Math.sin(a), rx = 190 * Math.cos(a), ry = -330 + 190 * Math.sin(a);
      const pan = (x: number, y: number): Part[] => [P("string", `M${x},${y} L${x - 78},${y + 150} M${x},${y} L${x + 78},${y + 150}`, 5), P("gold", `M${x - 94},${y + 150} L${x + 94},${y + 150} C${x + 70},${y + 196} ${x - 70},${y + 196} ${x - 94},${y + 150} Z`)];
      return [P("wood2", "M0,-8 L0,-330", 22), P("wood", rect(-90, -26, 180, 26)), P("wood", `M${lx},${ly} L${rx},${ry}`, 18), ...pan(lx, ly), ...pan(rx, ry), P("gold", circle(0, -330, 22))];
    }
    case "dice": return [-76, 76].flatMap((x, i) => [P("white", rect(x - 56, -56 + i * 22, 112, 112)), ...[[-24, -24], [24, 24], [0, 0]].map(([dx, dy]) => P("ink", circle(x + dx, i * 22 + dy, 11)))]);
    case "drum": return [P("brick", "M-96,-170 L96,-170 C128,-120 128,-60 96,-10 L-96,-10 C-128,-60 -128,-120 -96,-170 Z"), P("white", ell(0, -170, 96, 30)), P("gold", "M-96,-150 L-40,-30 L0,-150 L40,-30 L96,-150", 8)];
    default: return [];
  }
};

export const Prop: React.FC<PropProps> = ({ kind, color, tilt = 0, full = false, ...place }) => {
  const look = useLook(), { t } = useScene();
  const paints = color ? { cloth: look.cloth[color] } : undefined;
  if (kind === "fire" || kind === "altar") {
    const flick = 1 + 0.07 * Math.sin(t * 21 + place.x) + 0.04 * Math.sin(t * 37);
    const lift = kind === "altar" ? 0 : 184; // a bare fire sits on the ground
    return (
      <Sprite {...place}>
        <g transform={`translate(0,${lift - 184}) scale(1,${flick}) translate(0,184)`}><Paint paints={paints} parts={flame} flat /></g>
        {kind === "altar" ? <Paint paints={paints} parts={altar} /> : <Paint parts={[P("wood2", "M-100,-6 L96,-34 M100,-6 L-96,-34", 26)]} />}
      </Sprite>
    );
  }
  return <Sprite {...place}><Paint paints={paints} parts={parts(kind, t, tilt, full)} eyeAt={[0, 0]} /></Sprite>;
};

/** War chariot, anchored on the ground under its wheel. `rider` stands in it. About 760 px wide at size 1. */
export const Chariot: React.FC<Place & { rider?: Omit<CharacterProps, "x" | "y" | "size">; horse?: boolean; rolling?: boolean }> = ({ x, y, size = 1, flip, at, out, rider, rolling }) => {
  const { t } = useScene();
  const place = { x, y, size, flip, at, out };
  const dir = flip ? -1 : 1;
  const shift = "translate(-420,-1283)";
  return (
    <>
      <Sprite {...place}><g transform={shift}><Paint parts={chariot.back} /></g></Sprite>
      {rider && <Character {...rider} x={x + dir * 10 * size} y={y - 212 * size} size={size * 1.02} flip={flip} at={at} out={out} />}
      <Sprite {...place}>
        <g transform={shift}>
          <Paint parts={chariot.body} />
          <g transform={`rotate(${rolling ? t * 220 : t * 14} 420 1155)`}><Paint parts={wheel(420, 1155, 128)} flat /></g>
        </g>
      </Sprite>
    </>
  );
};

/** An arrow (or a chakra, or a snake arrow) flying from one point to another, starting at `at`. */
export const Fly: React.FC<{ from: [number, number]; to: [number, number]; at: number; dur?: number; size?: number; kind?: "arrow" | "chakra" | "snake-arrow"; arc?: number; stay?: boolean }> = ({
  from, to, at, dur = 0.5, size = 1, kind = "arrow", arc = 0, stay = true,
}) => {
  const { t } = useScene(), look = useLook(), shown = usePop(at);
  if (t < at || (!stay && t > at + dur)) return null;
  const q = easeOut(progress(t, at, dur));
  const pos = (k: number): [number, number] => [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k - Math.sin(Math.PI * k) * arc];
  const [x, y] = pos(q), [px, py] = pos(Math.max(0, q - 0.04));
  const ang = q > 0 ? (Math.atan2(y - py, x - px) * 180) / Math.PI : (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: Math.min(1, shown) }}>
      {q < 0.98 && <line x1={pos(Math.max(0, q - 0.3))[0]} y1={pos(Math.max(0, q - 0.3))[1]} x2={x} y2={y} stroke={look.accent} strokeWidth={14 * size} strokeLinecap="round" opacity={0.55} />}
      <g transform={`translate(${x},${y}) rotate(${kind === "chakra" ? 0 : ang}) scale(${size})`}>
        {kind === "chakra" ? <Paint parts={parts("chakra", t, 0, false)} flat /> : <Paint parts={parts("arrow", t, 0, false)} flat />}
        {kind === "snake-arrow" && <Paint paints={{ cloth: look.cloth.green }} flat parts={[
          P("cloth", "M130,-30 C170,-56 214,-40 232,-14 L150,-4 Z"), P("cloth", "M130,30 C170,56 214,40 232,14 L150,4 Z"), P("eyeWhite", circle(176, -28, 9)), P("iris", circle(178, -28, 5)), P("lip", "M168,0 L238,0 L256,-14 M238,0 L256,14", 6),
        ]} />}
      </g>
    </svg>
  );
};

/** A short on-screen label in the look's own style (1-4 words). x/y = centre. */
export const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; tone?: "main" | "alt" | "danger"; at?: number; out?: number }> = ({ x, y, children, size = 66, tone = "main", at, out }) => {
  const look = useLook(), s = usePop(at, out), c = look.label[tone];
  if (s <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x - 480, top: y - size, width: 960, height: size * 2, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s})` }}>
      <div style={{ fontFamily: look.font, fontWeight: 700, fontSize: size, lineHeight: 1.1, whiteSpace: "nowrap", padding: `${size * 0.14}px ${size * 0.46}px`, borderRadius: 16, background: c.bg, color: c.color, border: c.border, boxShadow: "0 8px 0 rgba(0,0,0,0.22)" }}>{children}</div>
    </div>
  );
};
