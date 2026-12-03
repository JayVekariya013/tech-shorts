// e13 "Did Arjun really win the Pashupatastra by tapasya alone?"
// Hero props: Arjun (blue, gold crown, bow) and the Kirata shikari (brown, green headband + feather, bow)
// face to face in the jungle. The shikari turns out to be Shiv (blue, jata, chandrama, trishul).
// Friends: the suar (boar), flying teer, mukke, the mitti ka Shiv linga, the genda mala, the Mahabharat
// granth and the glowing Pashupatastra.
import React from "react";
import { Arrow, Box, Bubble, Burst, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e13.json";

const WOOD = "#8B5A2B";
const LEAF = "#2E8B5E";
const GOLD = "#E8B33A";
const CLAY = "#B5713F";
const HUNTER = "#7A5230";
const SHIVA = "#5B8FD6";
const BOAR = "#5A4A42";
const MARIGOLD = "#F29B1D";
type Mood = "happy" | "sad" | "shock" | "neutral";

// Rotates its children by `deg` around canvas point (x, y), between at and at+dur.
const Turn: React.FC<{ x: number; y: number; deg: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, deg, at = -1, dur = 0.35, children }) => {
  const { t } = useScene(), a = tween(t, at, dur, 0, deg);
  return <div style={{ position: "absolute", inset: 0, transform: `rotate(${a}deg)`, transformOrigin: `${x}px ${y}px` }}>{children}</div>;
};

// A bow standing next to a Person. flip = it bulges to the left.
const Bow: React.FC<{ x: number; y: number; h: number; at?: number; out?: number; color?: string; flip?: boolean }> = ({ x, y, h, at = 0.05, out, color = WOOD, flip }) => {
  const th = useTheme(), sc = usePop(at, out), w = h * 0.3;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${flip ? -sc : sc}, ${sc})` }}>
      <line x1={8} y1={6} x2={8} y2={h - 6} stroke={th.ink} strokeWidth={4} />
      <path d={`M8 6 Q${w * 1.6} ${h / 2} 8 ${h - 6}`} fill="none" stroke={color} strokeWidth={h * 0.05} strokeLinecap="round" />
    </svg>
  );
};

// A teer (arrow) pointing right at rot=0. (x, y) is its centre.
const Teer: React.FC<{ x: number; y: number; len?: number; rot?: number; at?: number; out?: number }> = ({ x, y, len = 200, rot = 0, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), h = 44, m = h / 2;
  if (sc <= 0.001) return null;
  return (
    <svg width={len} height={h} style={{ position: "absolute", left: x - len / 2, top: y - m, overflow: "visible", transform: `rotate(${rot}deg) scale(${sc})` }}>
      <line x1={14} y1={m} x2={len - 30} y2={m} stroke={th.ink} strokeWidth={14} strokeLinecap="round" />
      <line x1={14} y1={m} x2={len - 30} y2={m} stroke={WOOD} strokeWidth={7} strokeLinecap="round" />
      <polygon points={`0,${m - 18} 36,${m} 0,${m + 18}`} fill="#E5484D" stroke={th.ink} strokeWidth={4} strokeLinejoin="round" />
      <polygon points={`${len},${m} ${len - 40},${m - 17} ${len - 40},${m + 17}`} fill="#C9CED6" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
};

// A trishul. (x, y) is its centre.
const Trishul: React.FC<{ x: number; y: number; h: number; at?: number; out?: number; color?: string }> = ({ x, y, h, at = 0.05, out, color = "#C9CED6" }) => {
  const th = useTheme(), sc = usePop(at, out), w = h * 0.4, sw = h * 0.035;
  if (sc <= 0.001) return null;
  const prongs = `M${w * 0.08} ${h * 0.04} Q${w * 0.08} ${h * 0.27} ${w / 2} ${h * 0.27} Q${w * 0.92} ${h * 0.27} ${w * 0.92} ${h * 0.04} M${w / 2} 0 L${w / 2} ${h}`;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <path d={prongs} fill="none" stroke={th.ink} strokeWidth={sw + 10} strokeLinecap="round" strokeLinejoin="round" />
      <path d={prongs} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={w / 2 - w * 0.16} y={h * 0.32} width={w * 0.32} height={h * 0.07} rx={8} fill="#E5484D" stroke={th.ink} strokeWidth={5} />
    </svg>
  );
};

// The Pashupatastra: a golden trishul on a glowing halo.
const Astra: React.FC<{ x: number; y: number; h?: number; at?: number }> = ({ x, y, h = 480, at = 0.05 }) => (
  <Float amp={8}>
    <Box x={x} y={y - h * 0.22} w={h * 0.62} h={h * 0.62} r={h} color="yellow" depth={0} at={at} />
    <Trishul x={x} y={y} h={h} at={at + 0.08} color={GOLD} />
  </Float>
);

// A chandrama (crescent moon).
const Crescent: React.FC<{ x: number; y: number; r: number; at?: number }> = ({ x, y, r, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  if (sc <= 0.001) return null;
  return (
    <svg width={r * 2} height={r * 2} style={{ position: "absolute", left: x - r, top: y - r, overflow: "visible", transform: `scale(${sc}) rotate(-30deg)` }}>
      <path d={`M${r} 0 A${r} ${r} 0 1 0 ${r} ${r * 2} A${r * 0.7} ${r} 0 1 1 ${r} 0 Z`} fill="white" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
};

// A genda mala: beads on an ellipse. full = a ring (worn on the head), else it hangs as a U.
const Mala: React.FC<{ x: number; y: number; rx: number; ry: number; at?: number; out?: number; full?: boolean; bead?: number }> = ({ x, y, rx, ry, at = 0.05, out, full, bead = 16 }) => {
  const th = useTheme(), sc = usePop(at, out), n = full ? 18 : 11;
  if (sc <= 0.001) return null;
  return (
    <svg width={rx * 2} height={ry * 2} style={{ position: "absolute", left: x - rx, top: y - ry, overflow: "visible", transform: `scale(${sc})` }}>
      {Array.from({ length: n }, (_, k) => {
        const a = full ? (k / n) * Math.PI * 2 : (k / (n - 1)) * Math.PI;
        return <circle key={k} cx={rx + Math.cos(a) * rx} cy={ry + Math.sin(a) * ry} r={bead} fill={k % 3 === 2 ? "#E5484D" : MARIGOLD} stroke={th.ink} strokeWidth={4} />;
      })}
    </svg>
  );
};

// Arjun: blue clothes, a gold crown and his bow (Gandiv).
const Arjun: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number; bow?: boolean }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out, bow = true }) => (
  <>
    {bow && <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} out={out} />}
    <Person x={x} y={y} size={s} color="blue" mood={mood} at={at} out={out} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} out={out} />
  </>
);

// Shiv: blue, a dark jata with the chandrama, a third eye and (optionally) the trishul.
const ShivForm: React.FC<{ x: number; y: number; s?: number; at?: number; trishul?: boolean; moon?: boolean; mood?: Mood }> = ({ x, y, s = 1, at = 0.05, trishul = true, moon = true, mood = "happy" }) => (
  <>
    {trishul && <Trishul x={x - 160 * s} y={y - 20 * s} h={400 * s} at={at} />}
    <Box x={x} y={y - 205 * s} w={90 * s} h={80 * s} r={34 * s} color="#2A1F1A" depth={4} at={at} />
    <Person x={x} y={y} size={s} color={SHIVA} mood={mood} at={at} />
    <Box x={x} y={y - 150 * s} w={12 * s} h={30 * s} r={6 * s} color="red" depth={0} at={at} />
    {moon && <Crescent x={x + 52 * s} y={y - 222 * s} r={30 * s} at={at} />}
  </>
);

// The Kirata shikari: brown clothes, a green headband with a feather and a bow. `shivAt` reveals Shiv.
const Shikari: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; bow?: boolean; malaAt?: number; shivAt?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, bow = true, malaAt, shivAt }) => (
  <>
    {bow && <Bow x={x - 135 * s} y={y + 40 * s} h={260 * s} at={at} out={shivAt} flip />}
    <Box x={x - 62 * s} y={y - 205 * s} w={26 * s} h={90 * s} r={13 * s} color={LEAF} depth={3} rot={-22} at={at} out={shivAt} />
    <Person x={x} y={y} size={s} color={HUNTER} mood={mood} at={at} out={shivAt} />
    <Box x={x} y={y - 168 * s} w={158 * s} h={24 * s} r={8 * s} color={LEAF} depth={3} at={at} out={shivAt} />
    {shivAt !== undefined && <ShivForm x={x} y={y} s={s} at={shivAt} moon={false} />}
    {malaAt !== undefined && <Mala x={x} y={y - 182 * s} rx={88 * s} ry={24 * s} bead={13 * s} full at={malaAt} />}
    {shivAt !== undefined && <Crescent x={x + 40 * s} y={y - 238 * s} r={32 * s} at={shivAt} />}
  </>
);

// The suar (boar), facing right (dir = 1) or left (dir = -1). (x, y) is the centre of its body.
const Suar: React.FC<{ x: number; y: number; s?: number; dir?: number; at?: number }> = ({ x, y, s = 1, dir = 1, at = 0.05 }) => (
  <>
    {[-100, -50, 50, 100].map((lx) => <Box key={lx} x={x + lx * s} y={y + 100 * s} w={36 * s} h={80 * s} r={12 * s} color={BOAR} depth={4} at={at} />)}
    <Box x={x - 20 * dir * s} y={y - 82 * s} w={200 * s} h={40 * s} r={20 * s} color="#3A2E28" depth={0} at={at} />
    <Box x={x} y={y} w={300 * s} h={170 * s} r={80 * s} color={BOAR} depth={8} at={at} />
    <Box x={x + dir * 110 * s} y={y - 78 * s} w={40 * s} h={52 * s} r={10 * s} color={BOAR} depth={3} rot={dir * 20} at={at} />
    <Box x={x + dir * 150 * s} y={y - 10 * s} w={140 * s} h={120 * s} r={40 * s} color={BOAR} depth={6} at={at} />
    <Box x={x + dir * 228 * s} y={y + 8 * s} w={50 * s} h={62 * s} r={18 * s} color="#D99A8A" depth={4} at={at} />
    <Box x={x + dir * 190 * s} y={y + 52 * s} w={16 * s} h={50 * s} r={8 * s} color="white" depth={3} rot={-dir * 30} at={at} />
    <Box x={x + dir * 165 * s} y={y - 35 * s} w={18 * s} h={18 * s} r={9 * s} color="ink" depth={0} at={at} />
  </>
);

// A jungle tree. (x, y) is the bottom of the trunk.
const Tree: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x} y={y - 150 * s} w={60 * s} h={300 * s} r={14 * s} color={WOOD} depth={6} at={at} />
    <Box x={x} y={y - 330 * s} w={230 * s} h={230 * s} r={100 * s} color={LEAF} depth={8} at={at} />
  </>
);

// The mitti ka Shiv linga. (x, y) is the centre of its base. `malaAt` drapes a mala on it.
const Linga: React.FC<{ x: number; y: number; s?: number; at?: number; malaAt?: number }> = ({ x, y, s = 1, at = 0.05, malaAt }) => (
  <>
    <Box x={x} y={y - 110 * s} w={130 * s} h={230 * s} r={65 * s} color={CLAY} depth={6} at={at}>
      {[0, 1, 2].map((k) => <Box key={k} x={65 * s} y={(60 + k * 22) * s} w={80 * s} h={9 * s} r={4 * s} color="white" depth={0} at={at} />)}
    </Box>
    <Box x={x + 195 * s} y={y} w={90 * s} h={44 * s} r={12 * s} color="#A0602F" depth={4} at={at} />
    <Box x={x} y={y} w={340 * s} h={72 * s} r={30 * s} color="#A0602F" depth={6} at={at} />
    {malaAt !== undefined && <Mala x={x} y={y - 160 * s} rx={78 * s} ry={70 * s} bead={14 * s} at={malaAt} />}
  </>
);

// A fist (mukka).
const Fist: React.FC<{ x: number; y: number; s?: number; at?: number; out?: number; color?: string }> = ({ x, y, s = 1, at = 0.05, out, color = "yellow" }) => (
  <Box x={x} y={y} w={130 * s} h={110 * s} r={34 * s} color={color} depth={6} at={at} out={out}>
    {[30, 55, 80].map((ly) => <Box key={ly} x={70 * s} y={ly * s} w={90 * s} h={8 * s} r={4 * s} color="#B97A4E" depth={0} at={at} out={out} />)}
  </Box>
);

// A granth standing up, with a spine.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number; out?: number }> = ({ x, y, w = 360, h = 480, color, label, size = 60, at = 0.05, out }) => (
  <Box x={x} y={y} w={w} h={h} r={24} color={color} label={label} labelSize={size} labelColor="white" at={at} out={out}>
    <Box x={w * 0.08} y={h / 2} w={w * 0.08} h={h} r={0} color="black" depth={0} at={at} out={out} />
  </Box>
);

// An open granth: two pages with lines. `markAt` highlights one line in yellow.
const OpenBook: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number; markAt?: number }> = ({ x, y, w = 760, h = 460, at = 0.05, markAt }) => (
  <>
    <Box x={x} y={y + 16} w={w + 40} h={h + 30} r={24} color="orange" depth={10} at={at} />
    {[-1, 1].map((side) => (
      <Box key={side} x={x + (side * w) / 4} y={y} w={w / 2} h={h} r={14} color="card" depth={0} at={at}>
        {[0, 1, 2, 3, 4].map((k) => (
          <Box key={k} x={w / 4} y={70 + k * ((h - 120) / 4)} w={w / 2 - 80} h={16} r={8} color="gray" depth={0} at={at} />
        ))}
      </Box>
    ))}
    {markAt !== undefined && <Box x={x + w / 4} y={y - h / 2 + 70 + 2 * ((h - 120) / 4)} w={w / 2 - 50} h={44} r={12} color="yellow" depth={0} at={markAt} />}
  </>
);

const Ground: React.FC = () => <Box x={540} y={1160} w={1000} h={60} r={30} color="#6FAE4F" depth={6} />;

// The opening (and closing) picture: Arjun and the shikari face to face in the jungle.
const Opening: React.FC<{ fallAt?: number }> = ({ fallAt }) => (
  <>
    <Tree x={150} y={900} s={0.9} />
    <Tree x={930} y={900} s={0.9} />
    <Ground />
    <Float amp={8}>
      <Turn x={270} y={1128} deg={-14} at={fallAt ?? 999}>
        <Arjun x={270} y={900} s={1.2} />
      </Turn>
      <Shikari x={810} y={900} s={1.2} />
    </Float>
  </>
);

export default defineEpisode({
  id: "e13",
  timing,
  flags: { progress: true, chapters: true },
  accent: "orange",
  chapters: [{ line: 0, title: "Kaun tha woh?" }, { line: 2, title: "Jungle ki ladai" }, { line: 8, title: "Pehchaan" }, { line: 12, title: "Asli text" }],
  scenes: [
    // 0: Arjun ke saare baan ek shikari par bekaar ho gaye, aur phir Arjun behosh ho gaya. Kaun tha woh?
    ({ at }) => (
      <>
        <Opening fallAt={at("behosh")} />
        {[0, 1, 2].map((k) => (
          <Move key={k} at={at("baan") + k * 0.25} dur={0.35} dx={150}>
            <Move at={at("bekaar")} dur={0.4} dy={240}>
              <Teer x={500} y={810 + k * 70} len={160} at={at("baan") + k * 0.25} out={at("bekaar") + 0.6} />
            </Move>
          </Move>
        ))}
        <Text x={540} y={240} size={80} bg="yellow" at={at("saare")} out={at("kaun")}>SAARE BAAN</Text>
        <Text x={540} y={1290} size={80} bg="red" color="white" at={at("bekaar")} out={at("behosh")}>BEKAAR!</Text>
        <Text x={540} y={1290} size={80} bg="card" at={at("behosh")}>BEHOSH</Text>
        <Icon name="question" x={810} y={470} size={150} color="orange" at={at("kaun")} />
        <Text x={540} y={240} size={80} bg="yellow" at={at("kaun")}>KAUN THA WOH?</Text>
        <Sfx name="clunk" at={at("bekaar")} volume={0.4} />
        <Sfx name="tick" at={at("kaun")} volume={0.4} />
      </>
    ),
    // 1: Aap kehte ho, sirf tapasya se mila astra. Pehle Shiv ne pariksha li.
    ({ at }) => (
      <>
        <Arjun x={290} y={950} s={1.15} bow={false} />
        <Text x={540} y={240} size={80} bg="yellow" out={at("sirf")}>AAP KEHTE HO...</Text>
        <Icon name="question" x={780} y={760} size={170} color="orange" out={at("mila")} />
        <Bubble x={400} y={330} w={640} h={150} size={72} tail="left" at={at("sirf")}>SIRF TAPASYA?</Bubble>
        <Arrow from={[460, 900]} to={[630, 840]} at={at("mila")} color="ink" width={12} dur={0.3} />
        <Astra x={810} y={860} h={500} at={at("astra")} />
        <Burst x={810} y={760} at={at("astra")} color="yellow" r={280} />
        <Mark kind="cross" x={720} y={290} size={130} at={at("pehle")} />
        <Text x={540} y={1290} size={80} bg="red" color="white" at={at("pariksha")}>PEHLE PARIKSHA</Text>
        <Sfx name="error" at={at("pehle")} volume={0.4} />
      </>
    ),
    // 2: Jungle mein ek suar Arjun par daudta hai.
    ({ at }) => (
      <>
        <Tree x={140} y={1150} s={1.0} />
        <Tree x={540} y={1150} s={1.25} />
        <Tree x={940} y={1150} s={1.0} />
        <Ground />
        <Text x={540} y={240} size={84} bg="green" color="white">JUNGLE</Text>
        <Arjun x={830} y={940} s={1.05} mood="shock" at={at("arjun")} />
        <Move at={at("daudta")} dur={0.6} dx={190}>
          {[0, 1, 2].map((k) => <Box key={k} x={90} y={960 + k * 50} w={90} h={14} r={7} color="gray" depth={0} at={at("daudta") + k * 0.05} />)}
          <Suar x={300} y={1020} s={0.95} at={at("suar")} />
        </Move>
        <Text x={300} y={760} size={64} bg="card" at={at("suar")}>SUAR!</Text>
      </>
    ),
    // 3: Do teer ek saath lagte hain. Suar gir jaata hai.
    ({ at }) => (
      <>
        <Turn x={520} y={960} deg={180} at={at("gir")} dur={0.4}>
          <Suar x={500} y={960} s={1.3} />
          <Move at={at("teer")} dur={at("lagte") - at("teer")} dx={240}>
            <Teer x={150} y={930} len={200} at={at("teer")} />
          </Move>
          <Move at={at("teer")} dur={at("lagte") - at("teer")} dx={-230}>
            <Teer x={930} y={890} len={200} rot={180} at={at("teer")} />
          </Move>
        </Turn>
        <Text x={190} y={720} size={56} bg="blue" color="white" at={at("do")} out={at("gir")}>ARJUN</Text>
        <Text x={870} y={720} size={56} bg="orange" at={at("do")} out={at("gir")}>SHIKARI</Text>
        <Text x={540} y={240} size={80} bg="yellow" at={at("saath")}>DO TEER, EK SAATH</Text>
        <Burst x={540} y={910} at={at("lagte")} color="red" r={260} />
        <Text x={540} y={1290} size={80} bg="card" at={at("gir")}>SUAR GIRA</Text>
        <Sfx name="whoosh" at={at("teer")} volume={0.35} />
        <Sfx name="clunk" at={at("gir")} volume={0.45} />
      </>
    ),
    // 4: Shikari bolta hai, yeh shikar mera tha.
    ({ at }) => (
      <>
        <Ground />
        <Turn x={540} y={1150} deg={180}>
          <Suar x={540} y={1150} s={0.6} />
        </Turn>
        <Arjun x={250} y={900} s={1.0} mood="shock" />
        <Shake at={at("mera")} amp={10}>
          <Shikari x={820} y={900} s={1.15} mood="sad" />
        </Shake>
        <Bubble x={620} y={390} w={620} h={160} size={76} tail="right" at={at("bolta")}>MERA SHIKAR!</Bubble>
        <Burst x={820} y={680} at={at("mera")} color="orange" r={220} />
        <Arrow from={[690, 1060]} to={[640, 1130]} at={at("shikar")} color="red" width={10} dur={0.25} />
      </>
    ),
    // 5: Arjun baan barsata hai. Twang, twang. Nope. Shikari ko kuch nahi hota.
    ({ at }) => (
      <>
        <Ground />
        <Arjun x={230} y={900} s={1.0} />
        {[0, 1, 2, 3].map((k) => {
          const go = at("twang", k < 2 ? 0 : 1) + (k % 2) * 0.15;
          return (
            <Move key={k} at={go} dur={0.3} dx={300}>
              <Move at={go + 0.4} dur={0.35} dy={260}>
                <Teer x={400} y={790 + k * 70} len={160} at={go} out={go + 0.75} />
              </Move>
            </Move>
          );
        })}
        <Shake at={at("nope")} amp={14}>
          <Shikari x={850} y={900} s={1.15} mood="happy" />
        </Shake>
        <Text x={300} y={250} size={80} bg="yellow" at={at("twang")}>TWANG!</Text>
        <Text x={740} y={250} size={80} bg="yellow" at={at("twang", 1)}>TWANG!</Text>
        <Text x={540} y={470} size={120} bg="red" color="white" at={at("nope")}>NOPE.</Text>
        <Text x={540} y={1290} size={76} bg="card" at={at("kuch")}>KUCH NAHI HOTA</Text>
        <Sfx name="whoosh" at={at("twang")} volume={0.35} />
        <Sfx name="error" at={at("nope")} volume={0.45} />
      </>
    ),
    // 6: Phir dhanush chheen liya jaata hai. Snatch.
    ({ at }) => (
      <>
        <Ground />
        <Arjun x={300} y={900} s={1.1} mood="shock" bow={false} />
        <Shikari x={790} y={900} s={1.1} bow={false} />
        <Move at={at("snatch")} dur={0.25} dx={190}>
          <Shake at={at("chheen")} amp={12} dur={0.8}>
            <Bow x={450} y={944} h={290} />
          </Shake>
        </Move>
        <Text x={540} y={240} size={80} bg="card" at={at("dhanush")}>DHANUSH</Text>
        <Burst x={640} y={944} at={at("snatch")} color="red" r={240} />
        <Text x={540} y={460} size={120} bg="red" color="white" at={at("snatch")}>SNATCH!</Text>
        <Text x={540} y={1290} size={76} bg="yellow" at={at("chheen")}>CHHEEN LIYA</Text>
        <Sfx name="whoosh" at={at("snatch")} volume={0.45} />
      </>
    ),
    // 7: Ab sirf mukke aur kushti bachi. Shikari use dabata hai. Thud. Arjun behosh.
    ({ at }) => (
      <Shake at={at("thud")} amp={16}>
        <Ground />
        <Move at={at("thud")} dur={0.35} dx={-230}>
          <Turn x={330} y={1090} deg={90} at={at("thud")}>
            <Arjun x={330} y={900} s={1.0} mood="shock" bow={false} />
          </Turn>
        </Move>
        <Move at={at("dabata")} dur={0.4} dx={-100}>
          <Shikari x={760} y={900} s={1.1} bow={false} />
        </Move>
        <Fist x={480} y={760} at={at("mukke")} out={at("shikari")} />
        <Fist x={610} y={730} color={HUNTER} at={at("mukke") + 0.1} out={at("shikari")} />
        <Burst x={545} y={745} at={at("mukke")} color="yellow" r={170} />
        <Text x={290} y={240} size={76} bg="yellow" at={at("mukke")} out={at("thud")}>MUKKE</Text>
        <Text x={790} y={240} size={76} bg="orange" at={at("kushti")} out={at("thud")}>KUSHTI</Text>
        <Text x={540} y={420} size={120} bg="red" color="white" at={at("thud")}>THUD!</Text>
        <Burst x={300} y={1090} at={at("thud") + 0.3} color="orange" r={220} />
        <Text x={540} y={1290} size={80} bg="card" at={at("behosh")}>BEHOSH</Text>
        <Sfx name="clunk" at={at("thud")} volume={0.55} />
      </Shake>
    ),
    // 8: Par yahan sabse badi baat log galat samajhte hain.
    ({ at }) => (
      <Shake at={at("galat")} amp={16}>
        <Arjun x={290} y={950} s={1.15} bow={false} />
        <Astra x={810} y={860} h={500} />
        <Arrow from={[440, 880]} to={[640, 880]} at={at("log")} color="ink" width={12} dashed />
        <Text x={540} y={240} size={80} bg="yellow" at={at("sabse")}>SABSE BADI BAAT</Text>
        <Mark kind="cross" x={540} y={760} size={260} at={at("galat")} />
        <Text x={540} y={1290} size={100} bg="red" color="white" at={at("galat")}>GALAT!</Text>
        <Sfx name="error" at={at("galat")} volume={0.45} />
      </Shake>
    ),
    // 9: Hosh aane par Arjun mitti ka Shiv linga banata hai, mala chadhata hai.
    ({ at }) => (
      <>
        <Ground />
        <Arjun x={260} y={920} s={1.1} mood="happy" bow={false} />
        <Text x={540} y={240} size={80} bg="yellow">HOSH AAYA</Text>
        <Linga x={740} y={1100} s={1.2} at={at("mitti")} />
        <Text x={740} y={660} size={64} bg={CLAY} color="white" at={at("mitti")} out={at("mala")}>MITTI</Text>
        <Text x={740} y={1260} size={64} bg="card" at={at("linga")}>SHIV LINGA</Text>
        <Move at={at("mala")} dur={0.5} dy={300}>
          <Mala x={740} y={608} rx={94} ry={84} bead={17} at={at("mala")} />
        </Move>
        <Text x={740} y={480} size={64} bg="orange" at={at("chadhata")}>MALA</Text>
        <Sfx name="pop" at={at("mala")} volume={0.35} />
      </>
    ),
    // 10: Phir dekhta hai, wahi mala shikari ke sir par hai.
    ({ at }) => (
      <>
        <Ground />
        <Linga x={240} y={1110} s={0.9} malaAt={0.05} />
        <Shikari x={770} y={900} s={1.15} malaAt={at("sir")} />
        <Icon name="eye" x={480} y={520} size={140} at={at("dekhta")} />
        <Text x={540} y={240} size={84} bg="orange" at={at("wahi")}>WAHI MALA!</Text>
        <Arrow from={[330, 920]} to={[660, 650]} bend={80} at={at("mala")} color="orange" width={14} dur={0.4} />
        <Burst x={770} y={690} at={at("sir")} color="orange" r={220} />
        <Sfx name="ding" at={at("sir")} volume={0.4} />
      </>
    ),
    // 11: Tab pehchanta hai, woh shikari Shiv the.
    ({ at }) => (
      <>
        <Shikari x={540} y={920} s={1.35} malaAt={0.05} bow={false} shivAt={at("shiv")} />
        <Text x={540} y={240} size={80} bg="card" at={at("pehchanta")}>PEHCHAANA</Text>
        <Burst x={540} y={720} at={at("shiv")} color="yellow" r={420} />
        <Text x={540} y={1290} size={110} bg={SHIVA} color="white" at={at("shiv")}>SHIV!</Text>
        <Sfx name="success" at={at("shiv")} volume={0.45} />
      </>
    ),
    // 12: Mahabharat, Vana Parva, Kirata Parva, original text mein yahi likha hai.
    ({ at }) => (
      <>
        <Book x={540} y={680} w={440} h={540} color="orange" label={<>MAHA<br />BHARAT</>} size={80} out={at("original")} />
        <OpenBook x={540} y={650} w={840} h={480} at={at("original") + 0.1} markAt={at("likha")} />
        <Burst x={540} y={650} at={at("original") + 0.1} color="yellow" r={360} />
        <Mark kind="check" x={900} y={420} size={130} at={at("likha")} />
        <Text x={540} y={240} size={80} bg="yellow" at={at("original")}>ORIGINAL TEXT</Text>
        <Text x={540} y={1110} size={72} bg="green" color="white" at={at("vana")}>VANA PARVA</Text>
        <Text x={540} y={1260} size={72} bg="card" at={at("kirata")}>KIRATA PARVA</Text>
        <Sfx name="whoosh" at={at("original")} volume={0.3} />
      </>
    ),
    // 13: Pehle haar, phir pehchaan, phir Pashupatastra.
    ({ at }) => (
      <>
        <Arjun x={190} y={720} s={0.95} mood="sad" bow={false} />
        <Text x={190} y={1050} size={64} bg="red" color="white" at={at("haar")}>HAAR</Text>
        <Arrow from={[310, 740]} to={[410, 740]} at={at("phir")} color="ink" width={12} dur={0.25} />
        <ShivForm x={540} y={720} s={0.95} trishul={false} at={at("pehchaan")} />
        <Text x={540} y={1050} size={64} bg={SHIVA} color="white" at={at("pehchaan")}>PEHCHAAN</Text>
        <Arrow from={[670, 740]} to={[770, 740]} at={at("phir", 1)} color="ink" width={12} dur={0.25} />
        <Astra x={900} y={780} h={420} at={at("pashupatastra")} />
        <Burst x={900} y={700} at={at("pashupatastra")} color="yellow" r={240} />
        <Text x={540} y={1250} size={84} bg="yellow" at={at("pashupatastra")}>PASHUPATASTRA</Text>
        <Sfx name="success" at={at("pashupatastra")} volume={0.45} />
      </>
    ),
    // 14: Kyunki us din jungle mein sach yeh tha ki
    //     (loops into line 0: "Arjun ke saare baan ek shikari par bekaar ho gaye...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn at={at("us")} out={at("ki")}>
          <Text x={540} y={240} size={76} bg="yellow">US DIN JUNGLE MEIN</Text>
        </FadeIn>
        <FadeIn at={at("sach")} out={at("ki") + 0.15}>
          <Text x={540} y={1290} size={96} bg="card">SACH?</Text>
        </FadeIn>
      </>
    ),
  ],
});
