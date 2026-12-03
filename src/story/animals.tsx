// Animals, anchored at the ground point under the middle, facing right. About 300-450 px tall at size 1.
import React, { useId } from "react";
import { useScene } from "../lib/scene";
import { circle, mongooseBrown, mongooseFace, mongooseGold } from "./geometry";
import { Paint, useLook, type ClothName, type Part } from "./looks";
import { Sprite, type Place } from "./sprite";

export type AnimalKind = "mongoose" | "snake" | "horse" | "elephant" | "deer" | "cow" | "bird" | "fish";
export type AnimalProps = Place & {
  kind: AnimalKind;
  /** mongoose only: how much of it, from the head side, is gold (0..1) */
  gold?: number;
  /** body colour override */
  color?: ClothName;
  /** bird only: wings flap and it bobs */
  flying?: boolean;
};

const P = (role: Part["role"], d: string, line?: number): Part => ({ role, d, line });
const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0 Z`;
const eye = (x: number, y: number, r = 9): Part[] => [P("eyeWhite", circle(x, y, r)), P("iris", circle(x + r * 0.2, y, r * 0.55))];

const horse: Part[] = [
  P("hair", "M-150,-232 C-226,-228 -236,-150 -214,-70 C-196,-130 -176,-170 -134,-196 Z"),
  P("fur2", "M-110,-170 L-128,-84 L-112,0", 30), P("fur2", "M96,-170 L132,-92 L112,0", 30),
  P("fur", ell(-12, -206, 158, 82)),
  P("fur", "M66,-252 C90,-312 106,-360 142,-392 L196,-352 C170,-300 160,-232 128,-186 Z"),
  P("fur", "M132,-396 C150,-420 188,-418 204,-396 L262,-318 C264,-296 236,-286 218,-298 L174,-338 C146,-340 126,-370 132,-396 Z"),
  P("fur", "M146,-410 L150,-456 L176,-414 Z"),
  P("hair", "M140,-406 C104,-390 76,-322 54,-262 C84,-282 88,-270 96,-262 C102,-312 126,-360 162,-386 Z"),
  P("fur", "M-86,-166 L-60,-86 L-76,0", 32), P("fur", "M70,-166 L70,-84 L62,0", 32),
  ...[-112, -76, 62, 112].map((x) => P("ink", `M${x - 18},0 L${x - 12},-22 L${x + 14},-22 L${x + 20},0 Z`)),
  P("cloth", "M-74,-282 C-30,-296 20,-296 50,-280 L40,-196 C0,-182 -40,-182 -66,-196 Z"), P("gold", "M-66,-208 C-30,-196 10,-196 42,-208", 12),
  ...eye(190, -376, 10),
];
const elephant: Part[] = [
  P("stone2", "M-190,-250 C-222,-220 -228,-170 -214,-130", 14),
  P("stone2", "M-130,-130 L-134,-8", 64), P("stone2", "M66,-130 L70,-8", 64),
  P("stone", ell(-30, -228, 176, 132)),
  P("stone", "M-82,-140 L-84,-8", 70), P("stone", "M112,-140 L116,-8", 70),
  P("stone", ell(138, -294, 96, 98)),
  P("stone", "M196,-308 C250,-272 244,-180 252,-120 C258,-88 286,-82 306,-104 L316,-86 C296,-48 230,-54 220,-100 C206,-170 200,-230 164,-246 Z"),
  P("white", "M196,-246 C226,-200 266,-190 294,-212 C262,-168 206,-176 180,-232 Z"),
  P("stone2", "M96,-362 C30,-372 8,-300 34,-232 C50,-196 96,-190 118,-220 C132,-262 128,-330 96,-362 Z"),
  P("cloth", "M-130,-342 C-80,-372 10,-368 44,-340 L36,-170 C-20,-150 -90,-152 -130,-176 Z"), P("gold", "M-128,-196 C-80,-172 -10,-170 34,-190", 15), P("gold", circle(-46, -266, 26)),
  P("gold", "M110,-384 C140,-396 176,-388 196,-366", 12),
  ...eye(170, -312, 11),
];
const deer: Part[] = [
  P("fur2", "M-96,-150 L-108,-76 L-96,0", 17), P("fur2", "M70,-150 L92,-80 L80,0", 17),
  P("fur", ell(-18, -176, 122, 58)),
  P("fur", "M54,-206 C70,-250 78,-292 98,-318 L140,-292 C126,-250 118,-196 88,-164 Z"),
  P("fur", "M90,-322 C104,-350 142,-346 154,-322 L196,-282 C194,-262 172,-258 156,-270 C122,-268 88,-290 90,-322 Z"),
  P("wood2", "M112,-338 C104,-388 80,-396 62,-420 M100,-378 C112,-398 112,-416 106,-438 M130,-340 C146,-384 168,-394 186,-416 M150,-380 C140,-402 142,-420 150,-440", 11),
  P("fur", "M96,-330 L60,-350 L92,-308 Z"),
  P("fur", "M-72,-146 L-58,-76 L-68,0", 18), P("fur", "M52,-146 L52,-76 L46,0", 18),
  P("white", "M-132,-200 C-168,-206 -172,-170 -138,-164 Z"), ...[[-60, -196], [-20, -184], [-42, -156], [12, -202]].map(([x, y]) => P("white", circle(x, y, 7))),
  ...eye(130, -312, 9),
];
const cow: Part[] = [
  P("fur2", "M-176,-214 C-212,-180 -214,-120 -204,-76", 11), P("hair", ell(-204, -62, 13, 24)),
  P("fur2", "M-110,-130 L-116,-6", 34), P("fur2", "M78,-130 L82,-6", 34),
  P("white", "M-176,-214 C-170,-268 -90,-280 -20,-270 C20,-322 76,-318 94,-264 C128,-246 128,-186 112,-150 C60,-108 -100,-104 -158,-134 Z"),
  P("white", "M74,-262 C108,-292 132,-312 160,-318 L204,-290 C176,-256 152,-196 108,-170 Z"),
  P("white", "M144,-326 C170,-346 210,-336 220,-310 L258,-246 C258,-218 218,-214 202,-236 L160,-278 C138,-286 130,-312 144,-326 Z"),
  P("gold", "M158,-334 C134,-368 140,-396 164,-412 C160,-386 170,-362 186,-342 M196,-332 C214,-362 238,-370 260,-366 C238,-352 226,-334 218,-312", 12),
  P("fur", "M150,-322 L102,-312 L142,-292 Z"), P("lip", ell(240, -234, 24, 17)),
  P("white", "M-72,-128 L-70,-6", 36), P("white", "M50,-128 L50,-6", 36),
  P("fur", "M-120,-250 C-80,-262 -56,-230 -76,-208 C-104,-190 -144,-208 -120,-250 Z"),
  P("cloth", "M96,-262 C120,-232 130,-200 116,-168", 16), P("gold", circle(122, -164, 16)),
  ...eye(188, -306, 10),
];
const fish = (flick: number): Part[] => [
  P("cloth", `M-110,-110 L-196,${-176 + flick} L-170,-110 L-196,${-44 - flick} Z`),
  P("cloth", "M-120,-110 C-60,-214 80,-214 168,-116 C80,-6 -60,-6 -120,-110 Z"),
  P("gold", "M60,-168 C36,-134 36,-90 60,-56", 11), ...[[-40, -134], [-4, -96], [-40, -80], [-2, -146]].map(([x, y]) => P("gold", `M${x},${y - 18} Q${x + 24},${y} ${x},${y + 18}`, 7)),
  ...eye(108, -128, 16), P("ink", "M168,-116 L140,-102", 6),
];

export const Animal: React.FC<AnimalProps> = ({ kind, gold = 0, color, flying, ...place }) => {
  const look = useLook(), { t } = useScene(), id = "an" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const paints = color ? { fur: look.cloth[color], cloth: look.cloth[color], white: look.cloth[color] } : { cloth: look.cloth[kind === "fish" ? "saffron" : "red"] };

  let body: React.ReactNode = null;
  if (kind === "mongoose") {
    body = (
      <g transform="translate(-290,-310) scale(1.95)">
        <clipPath id={id}><rect x={300 - 300 * gold} y={-20} width={340} height={220} /></clipPath>
        <Paint paints={paints} parts={mongooseBrown} />
        {gold > 0 && <g clipPath={`url(#${id})`}><Paint paints={paints} parts={mongooseGold} flat /></g>}
        <Paint parts={mongooseFace} flat />
      </g>
    );
  } else if (kind === "snake") {
    const sway = Math.sin(t * 3) * 14, c = look.cloth[color ?? "green"];
    body = (
      <>
        <Paint flat parts={[{ role: "cloth", d: `M-170,-24 C-60,12 120,10 140,-40 C150,-76 60,-90 -20,-78 C-90,-66 -96,-130 -20,-150 C40,-170 ${40 + sway},-230 ${16 + sway},-300`, line: 52, color: c }]} />
        <g transform={`translate(${sway},0)`}>
          <Paint paints={{ cloth: c }} parts={[
            P("cloth", "M14,-286 C-80,-300 -92,-400 -24,-446 C10,-466 52,-462 76,-430 C106,-382 76,-296 14,-286 Z"),
            P("gold", "M10,-310 C-40,-330 -44,-390 -6,-420 C30,-418 48,-366 10,-310 Z"),
            P("cloth", "M10,-420 C30,-456 84,-450 118,-420 C130,-404 120,-390 100,-390 L40,-380 Z"),
            ...eye(76, -420, 12),
            P("lip", `M118,-406 L154,-402 L178,${-420 + sway * 0.4} M154,-402 L180,${-386 + sway * 0.4}`, 7),
          ]} />
        </g>
      </>
    );
  } else if (kind === "bird") {
    const flap = flying ? Math.sin(t * 13) * 46 : 6, bob = flying ? Math.sin(t * 4) * 14 : 0;
    body = (
      <g transform={`translate(0,${bob})`}>
        <Paint paints={{ cloth: look.cloth[color ?? "blue"], cloth2: look.cloth.yellow }} parts={[
          P("cloth2", "M-76,-96 L-168,-70 L-150,-110 L-176,-136 L-70,-130 Z"),
          ...(flying ? [] : [P("wood2", "M-14,-58 L-18,0 M26,-58 L30,0", 9)]),
          P("cloth", ell(0, -108, 92, 58)), P("cloth", circle(76, -168, 46)),
          P("gold", "M114,-182 L170,-164 L114,-146 Z"),
          P("cloth2", `M-30,-124 C0,${-150 - flap} 46,${-150 - flap} 52,${-118 - flap * 0.3} C30,-86 -20,-78 -66,-96 Z`),
          ...eye(88, -176, 11),
        ]} />
      </g>
    );
  } else {
    const flick = Math.sin(t * 9) * 16;
    body = <Paint paints={paints} parts={kind === "horse" ? horse : kind === "elephant" ? elephant : kind === "deer" ? deer : kind === "cow" ? cow : fish(flick)} />;
  }
  return <Sprite {...place}>{body}</Sprite>;
};
