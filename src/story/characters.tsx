// One jointed character in profile (faces right; flip to face left). About 800 px tall at size 1.
// Kind picks the costume, pose picks the arms and legs, mood picks the face.
import React from "react";
import { useScene } from "../lib/scene";
import { circle } from "./geometry";
import { Paint, useLook, type ClothName, type Part, type SkinName } from "./looks";
import { Sprite, type Place } from "./sprite";

export type Kind = "warrior" | "king" | "man" | "sage" | "woman" | "queen" | "child" | "deity" | "demon";
export type Pose = "stand" | "bless" | "namaste" | "point" | "aim" | "raise" | "hold" | "sit";
export type Mood = "calm" | "happy" | "sad" | "angry" | "shock" | "closed";
export type Weapon = "none" | "bow" | "sword" | "mace" | "chakra" | "staff" | "trishul";

export type CharacterProps = Place & {
  kind?: Kind;
  pose?: Pose;
  mood?: Mood;
  weapon?: Weapon;
  skin?: SkinName;
  /** lower garment / sari */
  cloth?: ClothName;
  /** sash / pallu / blouse */
  cloth2?: ClothName;
  /** number of heads (Ravan = 10) */
  heads?: number;
  halo?: boolean;
  /** peacock feather in the crown (Krishna) */
  feather?: boolean;
  /** grey/white hair and beard */
  old?: boolean;
};

const P = (role: Part["role"], d: string, line?: number, color?: string): Part => ({ role, d, line, color });
const E = (role: Part["role"], d: string, line?: number): Part => ({ role, d, line, eye: true });
type Pt = [number, number];

const DEFAULTS: Record<Kind, { cloth: ClothName; cloth2: ClothName; skin: SkinName }> = {
  warrior: { cloth: "red", cloth2: "green", skin: "wheat" },
  king: { cloth: "yellow", cloth2: "purple", skin: "wheat" },
  man: { cloth: "white", cloth2: "brown", skin: "dusky" },
  sage: { cloth: "saffron", cloth2: "saffron", skin: "wheat" },
  woman: { cloth: "pink", cloth2: "yellow", skin: "wheat" },
  queen: { cloth: "red", cloth2: "yellow", skin: "fair" },
  child: { cloth: "yellow", cloth2: "red", skin: "fair" },
  deity: { cloth: "yellow", cloth2: "pink", skin: "fair" },
  demon: { cloth: "black", cloth2: "red", skin: "green" },
};

const BACK_SH: Pt = [-44, -515], FRONT_SH: Pt = [40, -515];
const ARMS: Record<Pose, { back: [Pt, Pt]; front: [Pt, Pt] }> = {
  stand: { back: [[-84, -442], [-80, -368]], front: [[80, -440], [82, -366]] },
  sit: { back: [[-92, -430], [-40, -362]], front: [[96, -430], [74, -358]] },
  bless: { back: [[-84, -442], [-80, -368]], front: [[108, -446], [130, -540]] },
  namaste: { back: [[-40, -420], [60, -468]], front: [[104, -426], [68, -472]] },
  point: { back: [[-84, -442], [-80, -368]], front: [[140, -520], [236, -540]] },
  aim: { back: [[-170, -505], [-2, -522]], front: [[140, -512], [252, -509]] },
  raise: { back: [[-122, -566], [-128, -680]], front: [[122, -566], [136, -684]] },
  hold: { back: [[-84, -442], [-80, -368]], front: [[98, -430], [166, -470]] },
};

const arm = (sh: Pt, [elbow, hand]: [Pt, Pt], skinColor: string): Part[] => {
  const mid: Pt = [(sh[0] + elbow[0]) / 2, (sh[1] + elbow[1]) / 2];
  const wrist: Pt = [elbow[0] + (hand[0] - elbow[0]) * 0.8, elbow[1] + (hand[1] - elbow[1]) * 0.8];
  return [
    P("skin", `M${sh} L${elbow} L${hand}`, 27, skinColor),
    P("gold", circle(mid[0], mid[1], 15)),
    P("gold", circle(wrist[0], wrist[1], 14)),
    P("skin", circle(hand[0], hand[1], 20), undefined, skinColor),
  ];
};
const palm = ([, [x, y]]: [Pt, Pt]): Part[] => [
  P("skin", `M${x - 8},${y - 4} C${x - 16},${y - 34} ${x - 12},${y - 56} ${x - 2},${y - 58} L${x + 2},${y - 28} L${x + 8},${y - 62} L${x + 18},${y - 58} L${x + 16},${y - 28} L${x + 26},${y - 50} L${x + 34},${y - 42} L${x + 22},${y - 12} C${x + 24},${y} ${x + 12},${y + 8} ${x},${y + 6} Z`),
];

// ---------------- lower body
const wideLegs: Part[] = [
  P("skin", "M-96,-195 C-112,-132 -132,-80 -152,-28 L-118,-22 C-95,-75 -68,-125 -52,-182 Z"),
  P("skin", "M-152,-32 C-168,-20 -170,-4 -160,0 L-90,0 C-90,-15 -104,-25 -120,-24 Z"),
  P("skin", "M58,-196 C84,-140 104,-90 110,-28 L146,-32 C146,-95 130,-152 108,-206 Z"),
  P("skin", "M107,-34 C112,-14 112,-6 110,0 L192,0 C190,-18 166,-22 146,-34 Z"),
];
const straightLegs: Part[] = [
  P("skin", "M-52,-200 L-50,-26 L-14,-24 L-8,-200 Z"), P("skin", "M-52,-30 L-54,0 L14,0 C12,-18 -4,-24 -14,-26 Z"),
  P("skin", "M24,-200 L34,-26 L70,-26 L72,-200 Z"), P("skin", "M32,-30 L32,0 L100,0 C98,-18 82,-24 70,-28 Z"),
];
const dhoti: Part[] = [
  P("cloth", "M-60,-372 L62,-372 C98,-312 124,-250 122,-188 C96,-176 70,-178 48,-190 C34,-230 16,-255 0,-278 C-16,-240 -40,-194 -56,-168 C-76,-170 -94,-176 -106,-190 C-102,-262 -86,-322 -60,-372 Z"),
  P("cloth2", "M-10,-370 L24,-370 C34,-300 20,-220 6,-140 L-24,-182 C-14,-250 -16,-310 -10,-370 Z"),
];
const sari: Part[] = [
  P("skin", "M-40,-24 L-40,0 L22,0 C20,-16 6,-24 -8,-24 Z"), P("skin", "M30,-24 L30,0 L96,0 C94,-16 78,-24 62,-24 Z"),
  P("cloth", "M-56,-380 L58,-380 C84,-270 96,-140 118,-22 C60,-4 -50,-4 -108,-22 C-90,-140 -80,-270 -56,-380 Z"),
  P("gold", "M-104,-52 C-45,-36 55,-36 114,-52 L118,-28 C58,-10 -50,-10 -108,-28 Z"),
  P("cloth2", "M6,-372 L30,-372 C40,-260 46,-150 56,-34 L22,-30 C22,-150 14,-270 6,-372 Z"),
];
const seated: Part[] = [
  P("cloth", "M-62,-200 L64,-200 C100,-150 190,-130 196,-66 C200,-20 130,-4 0,-4 C-130,-4 -200,-20 -196,-66 C-190,-130 -100,-150 -62,-200 Z"),
  P("skin", "M-150,-44 C-90,-70 -10,-56 40,-30 L30,-6 C-40,-14 -110,-14 -158,-18 Z"),
  P("skin", "M150,-44 C90,-70 20,-52 -30,-28 L-18,-8 C46,-16 112,-14 158,-18 Z"),
  P("cloth2", "M-14,-196 L22,-196 C34,-150 26,-90 16,-60 L-18,-66 C-10,-110 -10,-160 -14,-196 Z"),
];
const belt: Part[] = [P("gold", "M-64,-392 L64,-392 L67,-358 L-63,-358 Z"), P("cloth", circle(2, -375, 11))];

// ---------------- torso
const bareChest: Part[] = [P("skin", "M-52,-385 C-60,-440 -80,-480 -72,-525 C-40,-550 32,-552 64,-528 C70,-480 50,-440 52,-385 Z")];
const sash: Part[] = [P("cloth2", "M-68,-522 C-30,-502 22,-442 53,-398 L30,-384 C0,-430 -46,-480 -74,-500 Z")];
const necklace: Part[] = [P("gold", "M-32,-538 C-12,-486 38,-486 56,-534 L45,-538 C28,-508 -4,-508 -20,-542 Z"), P("gold", circle(14, -490, 12))];
const blouse: Part[] = [
  P("cloth2", "M-68,-527 C-34,-550 34,-552 62,-528 C70,-496 62,-466 52,-448 L-56,-446 C-68,-470 -76,-500 -68,-527 Z"),
  P("cloth", "M-70,-524 C-24,-512 30,-440 56,-386 L18,-382 C-4,-430 -44,-482 -74,-496 Z"),
];

// ---------------- head
const neck: Part = P("skin", "M-8,-578 L30,-578 L36,-532 L-14,-532 Z");
const faceShape: Part = P("skin", "M-30,-640 C-28,-676 10,-690 40,-672 C58,-660 62,-642 60,-628 L77,-600 C80,-593 71,-591 63,-592 C66,-586 63,-582 58,-580 C65,-574 61,-569 55,-568 C58,-555 48,-547 31,-551 C10,-555 -6,-564 -16,-578 C-31,-596 -35,-616 -30,-640 Z");
const shortHair = (c?: string): Part => P("hair", "M-26,-668 C-66,-652 -74,-588 -66,-532 C-58,-514 -30,-520 -16,-542 C-30,-575 -16,-600 -2,-618 C8,-632 10,-650 30,-660 C20,-684 -10,-686 -26,-668 Z", undefined, c);
const longHair: Part = P("hair", "M-20,-676 C-76,-668 -92,-600 -84,-540 C-78,-470 -118,-440 -112,-372 C-70,-396 -42,-450 -34,-520 C-26,-560 -22,-596 -2,-620 C10,-636 14,-654 38,-664 C24,-682 0,-684 -20,-676 Z");

const face = (mood: Mood): Part[] => {
  const brow = mood === "angry" ? "M18,-656 C34,-652 52,-642 68,-632" : mood === "sad" ? "M16,-638 C32,-646 52,-654 68,-654" : mood === "shock" ? "M16,-656 C32,-674 54,-672 68,-658" : "M16,-645 C32,-659 54,-656 68,-643";
  const mouth =
    mood === "happy" ? [P("lip", "M40,-576 Q50,-564 61,-580", 5)]
    : mood === "sad" || mood === "angry" ? [P("lip", "M42,-568 Q52,-578 60,-570", 5)]
    : mood === "shock" ? [P("lip", circle(53, -570, 9))]
    : [P("lip", "M43,-573 Q52,-569 59,-576", 5)];
  const eyes = mood === "closed"
    ? [E("ink", "M24,-628 Q44,-618 62,-628", 5)]
    : [E("eyeWhite", mood === "angry" ? "M20,-624 C32,-634 52,-638 66,-632 C52,-618 34,-616 20,-624 Z" : "M20,-626 C32,-642 52,-642 66,-628 C52,-617 34,-616 20,-626 Z"), E("iris", circle(46, -628, 6.5))];
  return [...eyes, E("ink", brow, mood === "angry" ? 7 : 5), ...mouth, ...(mood === "sad" ? [P("water", "M40,-612 C34,-600 34,-592 40,-590 C46,-592 46,-600 40,-612 Z")] : [])];
};

const mukut: Part[] = [
  P("gold", "M-38,-660 C-10,-682 30,-682 54,-662 L48,-690 C20,-704 -12,-704 -36,-688 Z"),
  P("gold", "M-32,-690 C-36,-722 -22,-736 -9,-739 C-13,-756 -1,-776 10,-794 C21,-776 33,-756 29,-739 C43,-734 52,-718 45,-690 C20,-703 -8,-703 -32,-690 Z"),
  P("cloth", circle(9, -716, 11)), P("gold", circle(10, -801, 9)),
];
const tiara: Part[] = [P("gold", "M-30,-664 C-6,-684 28,-684 52,-662 L46,-684 L30,-678 L28,-706 L14,-686 L4,-720 L-6,-686 L-22,-704 L-20,-680 Z"), P("cloth", circle(4, -680, 7))];

const headParts = (kind: Kind, mood: Mood, old?: boolean): { behind: Part[]; head: Part[] } => {
  const grey = old ? "#e9e3d8" : undefined;
  const earring = P("gold", circle(-6, -596, kind === "woman" || kind === "queen" ? 15 : 13));
  const base = [neck, faceShape, ...face(mood), earring];
  switch (kind) {
    case "sage":
      return {
        behind: [longHair].map((p) => ({ ...p, color: grey })),
        head: [...base, shortHair(grey), P("hair", circle(-2, -694, 34), undefined, grey), P("hair", circle(4, -732, 20), undefined, grey), P("wood2", "M-32,-682 C-8,-668 20,-668 32,-684", 9),
          P("hair", "M6,-590 C26,-566 52,-566 62,-584 C68,-540 56,-486 30,-462 C6,-492 -6,-540 6,-590 Z", undefined, grey), P("lip", "M38,-570 Q50,-566 60,-572", 5), P("ink", "M44,-662 L40,-648", 5)],
      };
    case "woman":
    case "queen":
      return { behind: [longHair], head: [...base, shortHair(), P("hair", circle(-62, -646, 34)), P("cloth", circle(46, -656, 6)), P("gold", "M-10,-680 Q26,-682 46,-664", 5), ...(kind === "queen" ? tiara : [P("white", circle(-52, -672, 8)), P("white", circle(-74, -668, 8))])] };
    case "child":
      return { behind: [], head: [...base, shortHair(), P("hair", circle(8, -692, 24)), P("gold", "M-34,-662 C-8,-682 30,-682 54,-660", 9)] };
    case "man":
      return { behind: [], head: [...base, shortHair(grey), P("cloth2", "M-40,-654 C-46,-716 54,-724 60,-658 C28,-680 -8,-678 -40,-654 Z"), P("cloth2", circle(-36, -664, 17)), ...(old ? [P("hair", "M8,-586 C30,-566 52,-570 60,-584 C60,-552 46,-526 28,-518 C12,-536 2,-560 8,-586 Z", undefined, grey)] : [])] };
    case "demon":
      return {
        behind: [longHair],
        head: [...base, shortHair(), P("hair", "M30,-582 C46,-592 66,-590 90,-610 C86,-580 68,-568 52,-574 C40,-566 18,-562 6,-572 C14,-582 22,-584 30,-582 Z"), P("white", "M50,-566 L58,-544 L64,-568 Z"), ...mukut,
          P("white", "M-30,-690 C-70,-700 -84,-732 -76,-764 C-68,-738 -50,-722 -24,-718 Z"), P("white", "M42,-690 C82,-700 96,-732 88,-764 C80,-738 62,-722 36,-718 Z")],
      };
    default: // warrior, king, deity
      return { behind: [longHair], head: [...base, shortHair(), ...(old ? [P("hair", "M8,-586 C30,-566 52,-570 60,-584 C62,-546 48,-508 28,-496 C10,-520 0,-556 8,-586 Z", undefined, grey)] : []), ...mukut] };
  }
};

const weaponParts = (w: Weapon, [hx, hy]: Pt, spin: number): Part[] => {
  switch (w) {
    case "sword":
      return [P("wood2", `M${hx},${hy + 34} L${hx},${hy - 6}`, 18), P("gold", `M${hx - 30},${hy - 14} L${hx + 30},${hy - 14}`, 15), P("stone", `M${hx - 13},${hy - 20} L${hx - 9},${hy - 226} L${hx + 2},${hy - 266} L${hx + 15},${hy - 224} L${hx + 13},${hy - 20} Z`)];
    case "mace":
      return [P("wood2", `M${hx},${hy + 60} L${hx},${hy - 130}`, 20), P("gold", circle(hx, hy - 188, 68)), P("gold", `M${hx - 16},${hy - 252} L${hx},${hy - 290} L${hx + 16},${hy - 252} Z`), P("cloth", circle(hx, hy - 188, 22))];
    case "staff":
      return [P("wood2", `M${hx},${-12} L${hx},${hy - 200}`, 19), P("gold", circle(hx, hy - 214, 20))];
    case "trishul":
      return [P("wood2", `M${hx},${-12} L${hx},${hy - 220}`, 17), P("gold", `M${hx - 56},${hy - 300} C${hx - 62},${hy - 230} ${hx - 30},${hy - 214} ${hx},${hy - 214} C${hx + 30},${hy - 214} ${hx + 62},${hy - 230} ${hx + 56},${hy - 300}`, 18), P("gold", `M${hx},${hy - 214} L${hx},${hy - 312}`, 18)];
    case "chakra": {
      const cx = hx + 6, cy = hy - 92;
      return [
        ...Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + spin; return P("gold", `M${cx + Math.cos(a - 0.16) * 64},${cy + Math.sin(a - 0.16) * 64} L${cx + Math.cos(a) * 92},${cy + Math.sin(a) * 92} L${cx + Math.cos(a + 0.16) * 64},${cy + Math.sin(a + 0.16) * 64} Z`); }),
        P("gold", circle(cx, cy, 66)), P("cloth", circle(cx, cy, 44)), P("gold", circle(cx, cy, 18)),
      ];
    }
    default:
      return [];
  }
};

const bowAim: Part[] = [
  P("wood", "M196,-770 C262,-724 306,-612 252,-510 C306,-408 262,-296 196,-250", 18),
  P("string", "M198,-766 L-4,-520 L198,-254", 3.5),
  P("wood2", "M-6,-521 L352,-506", 8),
  P("ink", "M346,-525 L400,-504 L344,-487 Z"),
  P("feather", "M-4,-521 L-42,-546 L8,-538 L28,-520 Z"), P("feather", "M-4,-521 L-44,-500 L8,-503 L28,-520 Z"),
];
const bowHeld = ([hx, hy]: Pt): Part[] => [
  P("wood", `M${hx - 22},${hy - 236} C${hx + 50},${hy - 190} ${hx + 70},${hy - 80} ${hx},${hy} C${hx + 70},${hy + 80} ${hx + 50},${hy + 180} ${hx - 22},${hy + 226}`, 17),
  P("string", `M${hx - 20},${hy - 232} L${hx - 20},${hy + 222}`, 3.5),
];
const quiver: Part[] = [
  P("feather", "M-120,-600 L-96,-628 L-90,-584 Z"), P("feather", "M-100,-608 L-70,-632 L-72,-588 Z"),
  P("wood2", "M-112,-590 L-68,-600 L-34,-440 L-70,-428 Z"), P("gold", "M-108,-566 L-62,-577 L-57,-555 L-103,-544 Z"),
];

export const Character: React.FC<CharacterProps> = ({ kind = "man", pose = "stand", mood = "calm", weapon = "none", skin, cloth, cloth2, heads = 1, halo, feather, old, ...place }) => {
  const look = useLook(), { t } = useScene(), d = DEFAULTS[kind];
  const skinColor = look.skin[skin ?? d.skin];
  const paints = { skin: skinColor, cloth: look.cloth[cloth ?? d.cloth], cloth2: look.cloth[cloth2 ?? d.cloth2] };
  // a standing character holds a weapon out in front, so it never covers the face
  const arms = pose === "stand" && weapon !== "none" ? ARMS.hold : ARMS[pose], female = kind === "woman" || kind === "queen", sit = pose === "sit";
  const breathe = Math.sin(t * 2.4 + place.x * 0.01) * 4;
  const drop = sit ? 178 : 0; // a seated body sits lower
  const { behind, head } = headParts(kind, mood, old);
  const hand = arms.front[1];
  const lower = sit ? seated : female ? sari : [...(pose === "aim" || pose === "point" ? wideLegs : straightLegs), ...dhoti];
  const cape: Part[] = kind === "king" || kind === "deity" || kind === "demon" ? [P("cloth2", "M-60,-520 C-120,-430 -130,-260 -150,-90 L-96,-110 C-84,-260 -60,-380 -20,-460 Z")] : [];
  const torso = female ? [...bareChest, ...blouse, ...necklace] : [...bareChest, ...sash, ...(kind === "sage" ? [P("white", "M-50,-530 C0,-490 30,-440 34,-390", 5), P("wood2", "M-16,-534 C0,-486 30,-486 46,-532", 8)] : kind === "man" ? [] : necklace)];
  const childScale = kind === "child" ? 0.62 : 1;
  const extra = Math.max(0, Math.min(9, heads - 1));

  return (
    <Sprite {...place} base={childScale}>
      {halo && <g transform={`translate(8,${-650 + drop})`}>{Array.from({ length: 20 }, (_, i) => <path key={i} d="M-12,-142 L0,-190 L12,-142 Z" fill={look.accent} opacity={0.85} transform={`rotate(${i * 18 + t * 8})`} />)}<circle r={138} fill={look.accent} opacity={0.45} /><circle r={138} fill="none" stroke={look.accent} strokeWidth={10} /></g>}
      <g transform={`translate(0,${drop})`}>
        <g transform={`translate(0,${sit ? 0 : breathe * 0.4})`}>
          <Paint paints={paints} parts={[...cape.map((p) => p), ...behind]} />
          {/* extra heads fan out behind the main one */}
          {Array.from({ length: extra }, (_, i) => {
            const side = i % 2 ? -1 : 1, n = Math.floor(i / 2) + 1;
            return <g key={i} transform={`translate(${side * (30 + n * 44)},${n * 7}) translate(10,-600) scale(0.6) translate(-10,600)`}><Paint paints={paints} flat parts={head.filter((p) => p !== neck)} /></g>;
          }).reverse()}
          {weapon === "bow" && <Paint paints={paints} parts={quiver} />}
        </g>
      </g>
      <Paint paints={paints} parts={lower} />
      <g transform={`translate(0,${drop + (sit ? 0 : breathe * 0.4)})`}>
        <Paint paints={paints} parts={arm(BACK_SH, arms.back, skinColor)} />
        <Paint paints={paints} parts={[...(sit ? [] : female ? [P("gold", "M-58,-390 L60,-390 L61,-370 L-57,-370 Z")] : belt), ...torso, ...head]} />
        {feather && <Paint paints={paints} flat parts={[P("leaf", "M14,-760 C-30,-820 -40,-880 -6,-900 C34,-878 44,-820 14,-760 Z"), P("water", circle(2, -866, 17)), P("gold", circle(2, -866, 7))]} />}
        {weapon === "bow" && pose === "aim" && <Paint paints={paints} parts={bowAim} />}
        <Paint paints={paints} parts={weaponParts(weapon, hand, t * 5)} />
        {weapon === "bow" && pose !== "aim" && <Paint paints={paints} parts={bowHeld(hand)} />}
        <Paint paints={paints} parts={[...arm(FRONT_SH, arms.front, skinColor), ...(pose === "bless" ? palm(arms.front) : [])]} />
        {pose === "aim" && <Paint paints={paints} parts={arm(BACK_SH, arms.back, skinColor)} />}
      </g>
    </Sprite>
  );
};
