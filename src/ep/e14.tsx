// e14 "Who could stop the weapon meant for Arjun?"
// Hero props: Arjun (blue, gold crown, bow) in his chariot, and old King Bhagadatta (white beard) on his
// giant war elephant, with the glowing Vaishnavastra between them.
// Friends: Krishna (pitambar, blue sash, peacock feather), the Vaijayanti garland, the Drona Parva granth,
// Naraka (red, horns), Bhagadatta's drooping eyelids and the cloth strip that holds them up.
import React from "react";
import { Arrow, Box, Bubble, Burst, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e14.json";

const WOOD = "#8B5A2B";
const GOLD = "#E8B33A";
const ELE = "#8E949C";
const ELE_DARK = "#6F757D";
const KING = "#C0602A";
const PITAMBAR = "#F2B705";
const SHYAM = "#2D4FA0";
const DUSTY = "#C9A46A";
type Mood = "happy" | "sad" | "shock" | "neutral";

// Rotates its children by `deg` around canvas point (x, y), between at and at+dur.
const Turn: React.FC<{ x: number; y: number; deg: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, deg, at = -1, dur = 0.35, children }) => {
  const { t } = useScene(), a = tween(t, at, dur, 0, deg);
  return <div style={{ position: "absolute", inset: 0, transform: `rotate(${a}deg)`, transformOrigin: `${x}px ${y}px` }}>{children}</div>;
};

// A bow standing next to a Person.
const Bow: React.FC<{ x: number; y: number; h: number; at?: number; out?: number }> = ({ x, y, h, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), w = h * 0.3;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <line x1={8} y1={6} x2={8} y2={h - 6} stroke={th.ink} strokeWidth={4} />
      <path d={`M8 6 Q${w * 1.6} ${h / 2} 8 ${h - 6}`} fill="none" stroke={WOOD} strokeWidth={h * 0.05} strokeLinecap="round" />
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

// The Vaishnavastra: a glowing golden spear, pointing right at rot=0. (x, y) is its centre.
const Astra: React.FC<{ x: number; y: number; len?: number; rot?: number; at?: number; out?: number }> = ({ x, y, len = 260, rot = 0, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene(), h = 90, m = h / 2;
  if (sc <= 0.001) return null;
  const glow = 1 + 0.12 * Math.sin(t * 9);
  return (
    <svg width={len} height={h} style={{ position: "absolute", left: x - len / 2, top: y - m, overflow: "visible", transform: `rotate(${rot}deg) scale(${sc})` }}>
      <circle cx={len - 40} cy={m} r={52 * glow} fill="#FFE27A" opacity={0.55} />
      <line x1={6} y1={m} x2={len - 60} y2={m} stroke={th.ink} strokeWidth={18} strokeLinecap="round" />
      <line x1={6} y1={m} x2={len - 60} y2={m} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
      <path d={`M${len - 80} ${m} Q${len - 50} ${m - 30} ${len} ${m} Q${len - 50} ${m + 30} ${len - 80} ${m} Z`} fill="#FFF3B0" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <rect x={len - 92} y={m - 16} width={16} height={32} rx={4} fill="#E5484D" stroke={th.ink} strokeWidth={4} />
    </svg>
  );
};

// The Vaijayanti garland, hanging as a U. (x, y) is the top of the U.
const Garland: React.FC<{ x: number; y: number; rx: number; ry: number; at?: number; bead?: number }> = ({ x, y, rx, ry, at = 0.05, bead = 14 }) => {
  const th = useTheme(), sc = usePop(at), n = 13, cols = ["#E5484D", "#F29B1D", "#FFFFFF", "#2E8B5E", "#8E3B8E"];
  if (sc <= 0.001) return null;
  return (
    <svg width={rx * 2} height={ry * 2} style={{ position: "absolute", left: x - rx, top: y - ry, overflow: "visible", transform: `scale(${sc})` }}>
      {Array.from({ length: n }, (_, k) => {
        const a = (k / (n - 1)) * Math.PI;
        return <circle key={k} cx={rx + Math.cos(a) * rx} cy={ry + Math.sin(a) * ry} r={bead} fill={cols[k % cols.length]} stroke={th.ink} strokeWidth={4} />;
      })}
    </svg>
  );
};

// Arjun: blue clothes, a gold crown and his bow.
const Arjun: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; bow?: boolean }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, bow = true }) => (
  <>
    {bow && <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} />}
    <Person x={x} y={y} size={s} color="blue" mood={mood} at={at} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} />
  </>
);

// Arjun standing in his chariot, with the monkey-flag pole behind him.
const Chariot: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05 }) => (
  <>
    <Box x={x - 150 * s} y={y - 40 * s} w={14 * s} h={300 * s} r={7 * s} color="ink" depth={0} at={at} />
    <Box x={x - 105 * s} y={y - 160 * s} w={80 * s} h={56 * s} r={8 * s} color="orange" depth={4} at={at} />
    <Arjun x={x} y={y} s={s} mood={mood} at={at} />
    <Box x={x + 10 * s} y={y + 120 * s} w={300 * s} h={150 * s} r={22 * s} color="#C98B4E" depth={8} at={at}>
      <Box x={150 * s} y={40 * s} w={260 * s} h={20 * s} r={10 * s} color={GOLD} depth={0} at={at} />
    </Box>
    <Box x={x - 30 * s} y={y + 210 * s} w={150 * s} h={150 * s} r={75 * s} color={WOOD} depth={6} at={at}>
      <Box x={75 * s} y={75 * s} w={18 * s} h={130 * s} r={9 * s} color="#5C3A1C" depth={0} at={at} />
      <Box x={75 * s} y={75 * s} w={130 * s} h={18 * s} r={9 * s} color="#5C3A1C" depth={0} at={at} />
      <Box x={75 * s} y={75 * s} w={44 * s} h={44 * s} r={22 * s} color={GOLD} depth={0} at={at} />
    </Box>
  </>
);

// Old King Bhagadatta: saffron clothes, gold crown, white hair and beard.
// lidsAt..lidsOut: his eyelids droop over his eyes. stripAt..stripOut: the cloth strip on his forehead.
const King: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; lidsAt?: number; lidsOut?: number; stripAt?: number; stripOut?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, lidsAt, lidsOut, stripAt, stripOut }) => (
  <>
    <Box x={x} y={y - 150 * s} w={186 * s} h={90 * s} r={36 * s} color="#E8E8E8" depth={3} at={at} />
    <Person x={x} y={y} size={s} color={KING} mood={mood} at={at} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} />
    <Box x={x} y={y - 62 * s} w={110 * s} h={62 * s} r={28 * s} color="#E8E8E8" depth={3} at={at} />
    {lidsAt !== undefined && [-1, 1].map((d) => (
      <Box key={d} x={x + d * 22.5 * s} y={y - 131 * s} w={36 * s} h={20 * s} r={8 * s} color="yellow" depth={0} at={lidsAt} out={lidsOut} />
    ))}
    {stripAt !== undefined && <Box x={x} y={y - 165 * s} w={166 * s} h={24 * s} r={6 * s} color="white" depth={3} at={stripAt} out={stripOut} />}
  </>
);

// The giant war elephant facing left, with Bhagadatta riding in the howdah.
const Elephant: React.FC<{ x: number; y: number; s?: number; at?: number; mood?: Mood; lidsAt?: number; lidsOut?: number; stripAt?: number }> = ({ x, y, s = 1, at = 0.05, mood, lidsAt, lidsOut, stripAt }) => (
  <>
    {[-140, -60, 60, 140].map((lx) => <Box key={lx} x={x + lx * s} y={y + 170 * s} w={62 * s} h={120 * s} r={16 * s} color={ELE} depth={5} at={at} />)}
    <Box x={x + 215 * s} y={y - 10 * s} w={16 * s} h={100 * s} r={8 * s} color={ELE_DARK} depth={0} rot={-20} at={at} />
    <Box x={x} y={y} w={420 * s} h={260 * s} r={110 * s} color={ELE} depth={8} at={at} />
    <Box x={x + 30 * s} y={y - 40 * s} w={220 * s} h={150 * s} r={20 * s} color="red" depth={4} at={at}>
      <Box x={110 * s} y={130 * s} w={220 * s} h={20 * s} r={0} color={GOLD} depth={0} at={at} />
    </Box>
    <Box x={x - 220 * s} y={y - 50 * s} w={190 * s} h={190 * s} r={80 * s} color={ELE} depth={6} at={at} />
    <Box x={x - 300 * s} y={y + 80 * s} w={56 * s} h={220 * s} r={28 * s} color={ELE} depth={5} at={at} />
    <Box x={x - 270 * s} y={y + 40 * s} w={20 * s} h={80 * s} r={10 * s} color="white" depth={3} rot={35} at={at} />
    <Box x={x - 160 * s} y={y - 30 * s} w={120 * s} h={170 * s} r={50 * s} color={ELE_DARK} depth={4} at={at} />
    <Box x={x - 260 * s} y={y - 80 * s} w={18 * s} h={18 * s} r={9 * s} color="ink" depth={0} at={at} />
    <Box x={x - 235 * s} y={y - 140 * s} w={80 * s} h={36 * s} r={10 * s} color={GOLD} depth={3} at={at} />
    <King x={x + 30 * s} y={y - 300 * s} s={0.72 * s} mood={mood} at={at} lidsAt={lidsAt} lidsOut={lidsOut} stripAt={stripAt} />
    <Box x={x + 30 * s} y={y - 150 * s} w={220 * s} h={90 * s} r={16 * s} color={GOLD} depth={6} at={at} />
  </>
);

// Krishna: yellow pitambar, a dark blue sash, a gold crown with a peacock feather. `malaAt` adds the garland.
const Krishna: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; malaAt?: number }> = ({ x, y, s = 1, mood = "happy", at = 0.05, malaAt }) => (
  <>
    <Box x={x + 40 * s} y={y - 240 * s} w={34 * s} h={100 * s} r={17 * s} color="teal" depth={3} rot={20} at={at}>
      <Box x={17 * s} y={26 * s} w={18 * s} h={18 * s} r={9 * s} color={SHYAM} depth={0} at={at} />
    </Box>
    <Person x={x} y={y} size={s} color={PITAMBAR} mood={mood} at={at} />
    <Box x={x} y={y + 70 * s} w={40 * s} h={230 * s} r={14 * s} color={SHYAM} depth={3} rot={-28} at={at} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} />
    {malaAt !== undefined && <Garland x={x} y={y - 10 * s} rx={72 * s} ry={110 * s} bead={14 * s} at={malaAt} />}
  </>
);

// Naraka: red, with horns.
const Naraka: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    {[-1, 1].map((d) => <Box key={d} x={x + d * 50 * s} y={y - 200 * s} w={26 * s} h={64 * s} r={13 * s} color="white" depth={3} rot={d * 25} at={at} />)}
    <Person x={x} y={y} size={s} color="red" mood="neutral" at={at} />
  </>
);

// A granth standing up, with a spine.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number }> = ({ x, y, w = 360, h = 480, color, label, size = 60, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={h} r={24} color={color} label={label} labelSize={size} labelColor="white" at={at}>
    <Box x={w * 0.08} y={h / 2} w={w * 0.08} h={h} r={0} color="black" depth={0} at={at} />
  </Box>
);

const Ground: React.FC = () => <Box x={540} y={1180} w={1000} h={50} r={25} color={DUSTY} depth={6} />;

// The opening (and closing) picture: Arjun in his chariot faces Bhagadatta on his elephant.
const Opening: React.FC = () => (
  <>
    <Ground />
    <Float amp={8}>
      <Chariot x={230} y={870} s={0.9} />
      <Elephant x={770} y={900} s={0.9} />
    </Float>
  </>
);

export default defineEpisode({
  id: "e14",
  timing,
  accent: "orange",
  scenes: [
    // 0: The aged king Bhagadatta aimed one weapon at you. Who could stop it?
    ({ at }) => (
      <>
        <Opening />
        <Text x={540} y={200} size={80} bg="card" at={at("king")} out={at("who")}>BHAGADATTA</Text>
        <Float amp={10}>
          <Astra x={520} y={630} len={240} rot={180} at={at("weapon")} />
        </Float>
        <Burst x={460} y={630} at={at("weapon")} color="yellow" r={180} />
        <Text x={540} y={200} size={80} bg="yellow" at={at("who")}>WHO COULD STOP IT?</Text>
        <Sfx name="tick" at={at("who")} volume={0.4} />
      </>
    ),
    // 1: You're Arjun, standing in your chariot, dust in your teeth.
    ({ at }) => (
      <>
        <Ground />
        <Shake at={at("dust")} amp={8} dur={0.5}>
          <Chariot x={540} y={800} s={1.3} mood={"neutral"} />
        </Shake>
        <Text x={540} y={200} size={80} bg="blue" color="white" at={at("arjun")}>YOU'RE ARJUN</Text>
        <Text x={540} y={1290} size={72} bg="card" at={at("chariot")} out={at("dust")}>CHARIOT</Text>
        {([[170, 1060], [900, 1080], [190, 560], [880, 520], [960, 820]] as const).map(([px, py], k) => (
          <Float key={k} amp={12} speed={0.8}>
            <Box x={px} y={py} w={110 - k * 8} h={110 - k * 8} r={55} color={DUSTY} depth={0} at={at("dust") + k * 0.06} />
          </Float>
        ))}
        <Text x={540} y={1290} size={68} bg={DUSTY} at={at("dust")}>DUST IN YOUR TEETH</Text>
      </>
    ),
    // 2: Across the field, King Bhagadatta of Pragjyotisha sits on a giant elephant.
    ({ at }) => (
      <>
        <Ground />
        <Elephant x={600} y={880} s={1.15} />
        <Text x={540} y={190} size={76} bg="card" out={at("king")}>ACROSS THE FIELD</Text>
        <Text x={540} y={190} size={76} bg="orange" at={at("king")}>KING BHAGADATTA</Text>
        <Text x={540} y={1290} size={68} bg="yellow" at={at("pragjyotisha")} out={at("giant")}>OF PRAGJYOTISHA</Text>
        <Burst x={600} y={860} at={at("giant")} color="orange" r={380} />
        <Text x={540} y={1290} size={76} bg="card" at={at("giant")}>GIANT ELEPHANT</Text>
        <Sfx name="clunk" at={at("giant")} volume={0.35} />
      </>
    ),
    // 3: He hurls the Vaishnavastra. It screams straight toward your chest.
    ({ at }) => (
      <>
        <Ground />
        <Chariot x={200} y={880} s={0.85} mood="shock" />
        <Elephant x={820} y={980} s={0.75} />
        <Move at={at("screams")} dur={Math.max(0.3, at("chest") - at("screams"))} dx={-300} dy={190}>
          <Astra x={640} y={700} len={240} rot={180} at={at("hurls")} />
        </Move>
        <Text x={540} y={200} size={80} bg="yellow" at={at("vaishnavastra")}>VAISHNAVASTRA</Text>
        <Burst x={300} y={890} at={at("chest")} color="red" r={180} />
        <Text x={540} y={1290} size={64} bg="red" color="white" at={at("straight")}>STRAIGHT AT YOUR CHEST</Text>
        <Sfx name="whoosh" at={at("screams")} volume={0.45} />
      </>
    ),
    // 4: Nope. Nothing you know can stop it.
    ({ at }) => (
      <>
        <Ground />
        <Shake at={at("nope")} amp={12}>
          <Chariot x={260} y={860} s={1.0} mood="shock" />
        </Shake>
        <Float amp={10}>
          <Astra x={810} y={760} len={320} rot={180} />
        </Float>
        {[0, 1, 2].map((k) => (
          <Move key={k} at={at("nothing") + k * 0.15} dur={0.25} dx={220}>
            <Move at={at("nothing") + k * 0.15 + 0.3} dur={0.35} dy={300}>
              <Teer x={460} y={600 + k * 90} len={150} at={at("nothing") + k * 0.15} out={at("nothing") + k * 0.15 + 0.7} />
            </Move>
          </Move>
        ))}
        <Text x={540} y={220} size={120} bg="red" color="white" at={at("nope")}>NOPE.</Text>
        <Mark kind="cross" x={810} y={520} size={130} at={at("stop")} />
        <Text x={540} y={1290} size={72} bg="card" at={at("stop")}>CAN'T STOP IT</Text>
        <Sfx name="error" at={at("nope")} volume={0.45} />
      </>
    ),
    // 5: Then Krishna steps in front of you.
    ({ at }) => (
      <>
        <Ground />
        <Chariot x={210} y={880} s={0.9} mood="shock" />
        <Float amp={10}>
          <Astra x={850} y={470} len={260} rot={180} />
        </Float>
        <Move at={at("steps")} dur={0.5} dx={-250}>
          <Krishna x={830} y={900} s={1.05} mood="neutral" at={at("krishna")} />
        </Move>
        <Text x={540} y={200} size={84} bg={PITAMBAR} at={at("krishna")}>KRISHNA</Text>
        <Text x={540} y={1290} size={72} bg="card" at={at("front")}>IN FRONT OF YOU</Text>
        <Sfx name="whoosh" at={at("steps")} volume={0.3} />
      </>
    ),
    // 6: Thud. He takes it on his own chest.
    ({ at }) => (
      <>
        <Ground />
        <Arjun x={170} y={930} s={0.8} mood="shock" />
        <Shake at={at("thud")} amp={16} dur={0.5}>
          <Krishna x={540} y={860} s={1.3} mood="neutral" />
          <Astra x={720} y={912} len={320} rot={180} />
        </Shake>
        <Burst x={560} y={912} at={at("thud") + 0.05} color="yellow" r={240} />
        <Text x={540} y={300} size={120} bg="red" color="white" at={at("thud")}>THUD!</Text>
        <Arrow from={[880, 1080]} to={[700, 950]} at={at("chest")} color="red" width={12} dur={0.3} />
        <Text x={540} y={1290} size={72} bg="yellow" at={at("chest")}>ON HIS OWN CHEST</Text>
        <Sfx name="clunk" at={at("thud") + 0.02} volume={0.55} />
      </>
    ),
    // 7: The Drona Parva says it became a Vaijayanti garland.
    ({ at }) => (
      <>
        <Book x={260} y={620} w={340} h={440} color="orange" label={<>DRONA<br />PARVA</>} size={68} />
        <Krishna x={770} y={840} s={1.15} malaAt={at("vaijayanti")} />
        <Astra x={900} y={886} len={280} rot={180} out={at("became")} />
        <Burst x={770} y={900} at={at("became")} color="yellow" r={260} />
        <Text x={540} y={200} size={76} bg="card" at={at("says")}>IT BECAME...</Text>
        <Text x={540} y={1290} size={68} bg="pink" at={at("vaijayanti")}>VAIJAYANTI GARLAND</Text>
        <Sfx name="success" at={at("vaijayanti")} volume={0.45} />
      </>
    ),
    // 8: You stare at him. Why would he do that?
    ({ at }) => (
      <>
        <Arjun x={260} y={900} s={1.05} mood="shock" />
        <Krishna x={810} y={900} s={1.05} malaAt={0.05} />
        <Icon name="eye" x={260} y={560} size={130} at={at("stare")} />
        <Arrow from={[340, 560]} to={[700, 640]} at={at("him")} color="ink" width={12} dashed />
        <Bubble x={420} y={330} w={420} h={150} size={96} tail="left" at={at("why")}>WHY?</Bubble>
        <Icon name="question" x={540} y={900} size={150} color="orange" at={at("do")} />
        <Sfx name="tick" at={at("why")} volume={0.4} />
      </>
    ),
    // 9: But here's the part everybody gets wrong.
    ({ at }) => (
      <Shake at={at("wrong")} amp={16}>
        <Krishna x={540} y={800} s={1.2} malaAt={0.05} />
        {[130, 290, 790, 950].map((px, k) => (
          <Person key={px} x={px} y={1120} size={0.5} color={["blue", "green", "teal", "purple"][k]} mood="happy" at={at("everybody") + k * 0.07} />
        ))}
        <Text x={540} y={200} size={80} bg="card" at={at("part")} out={at("wrong")}>EVERYBODY...</Text>
        <Mark kind="cross" x={540} y={820} size={240} at={at("wrong")} />
        <Text x={540} y={200} size={110} bg="red" color="white" at={at("wrong")}>WRONG!</Text>
        <Sfx name="error" at={at("wrong")} volume={0.45} />
      </Shake>
    ),
    // 10: Krishna says he gave it to Naraka. Nobody else could resist it.
    ({ at }) => (
      <>
        <Krishna x={230} y={760} s={0.95} malaAt={0.05} />
        <Bubble x={320} y={370} w={420} h={130} size={60} tail="left" at={at("says")}>I GAVE IT</Bubble>
        <Move at={at("gave")} dur={0.6} dx={340}>
          <Astra x={420} y={520} len={220} at={at("gave")} />
        </Move>
        <Naraka x={830} y={760} s={0.95} at={at("naraka")} />
        <Text x={830} y={990} size={60} bg="red" color="white" at={at("naraka")}>NARAKA</Text>
        {[330, 540, 750].map((px, k) => (
          <React.Fragment key={px}>
            <Person x={px} y={1150} size={0.45} color="gray" mood="shock" at={at("nobody") + k * 0.06} />
            <Mark kind="cross" x={px + 60} y={1080} size={70} at={at("resist") + k * 0.08} />
          </React.Fragment>
        ))}
        <Text x={540} y={200} size={76} bg="yellow" at={at("nobody")}>NOBODY ELSE</Text>
        <Sfx name="error" at={at("resist")} volume={0.35} />
      </>
    ),
    // 11: Not your skill. Only Krishna could take it.
    ({ at }) => (
      <>
        <Arjun x={260} y={780} s={1.0} />
        <Text x={260} y={1060} size={60} bg="blue" color="white" at={at("your")}>YOUR SKILL</Text>
        <Mark kind="cross" x={260} y={560} size={140} at={at("skill") + 0.1} />
        <Krishna x={800} y={780} s={1.0} malaAt={at("only")} at={at("only")} />
        <Mark kind="check" x={800} y={500} size={140} at={at("take")} />
        <Text x={540} y={200} size={84} bg={PITAMBAR} at={at("only")}>ONLY KRISHNA</Text>
        <Text x={540} y={1260} size={72} bg="card" at={at("take")}>COULD TAKE IT</Text>
        <Sfx name="error" at={at("skill") + 0.1} volume={0.35} />
        <Sfx name="ding" at={at("take")} volume={0.4} />
      </>
    ),
    // 12: Now the detail most people miss. Bhagadatta's eyelids drooped with age, so he tied them up with a
    //     cloth strip.
    ({ at }) => (
      <>
        <Float amp={6}>
          <King x={540} y={830} s={2.0} lidsAt={at("drooped")} lidsOut={at("tied")} stripAt={at("tied")} />
        </Float>
        <Text x={540} y={220} size={80} bg="yellow" out={at("bhagadatta's")}>THE DETAIL</Text>
        <Text x={540} y={220} size={80} bg="orange" at={at("bhagadatta's")}>BHAGADATTA</Text>
        <Text x={540} y={1290} size={72} bg="card" at={at("most")} out={at("eyelids")}>MOST PEOPLE MISS</Text>
        <Text x={540} y={1290} size={72} bg="card" at={at("eyelids")} out={at("tied")}>DROOPED WITH AGE</Text>
        <Arrow from={[900, 360]} to={[750, 470]} at={at("cloth")} color="red" width={12} dur={0.3} />
        <Text x={540} y={1290} size={64} bg="yellow" at={at("tied")}>TIED WITH A CLOTH STRIP</Text>
        <Sfx name="pop" at={at("tied")} volume={0.35} />
      </>
    ),
    // 13: Snap. Your arrow cuts that strip.
    ({ at }) => (
      <>
        <King x={640} y={860} s={1.7} stripAt={0.05} stripOut={at("cuts")} lidsAt={at("cuts") + 0.15} />
        <Move at={at("cuts")} dur={0.5} dx={-60} dy={420}>
          <Box x={560} y={580} w={130} h={40} r={6} color="white" depth={3} rot={-20} at={at("cuts")} />
        </Move>
        <Move at={at("cuts")} dur={0.5} dx={80} dy={400}>
          <Box x={720} y={580} w={130} h={40} r={6} color="white" depth={3} rot={25} at={at("cuts")} />
        </Move>
        <Move at={at("arrow")} dur={Math.max(0.25, at("cuts") - at("arrow"))} dx={480}>
          <Teer x={200} y={580} len={240} at={at("arrow")} out={at("cuts") + 0.5} />
        </Move>
        <Burst x={640} y={580} at={at("cuts")} color="red" r={220} />
        <Text x={540} y={220} size={120} bg="red" color="white" at={at("snap")}>SNAP!</Text>
        <Text x={540} y={1290} size={76} bg="yellow" at={at("cuts")}>STRIP CUT</Text>
        <Sfx name="click" at={at("snap")} volume={0.5} />
        <Sfx name="whoosh" at={at("arrow")} volume={0.35} />
      </>
    ),
    // 14: Half-blinded, he can't see. You kill his elephant, then him.
    ({ at }) => (
      <Shake at={at("kill")} amp={14}>
        <Ground />
        <Turn x={640} y={1130} deg={-10} at={at("elephant")} dur={0.4}>
          <Elephant x={640} y={910} s={0.95} mood="sad" lidsAt={0.05} />
        </Turn>
        {[0, 1].map((k) => (
          <Move key={k} at={at("kill") + k * 0.12} dur={0.25} dx={200}>
            <Teer x={140} y={860 + k * 90} len={180} at={at("kill") + k * 0.12} />
          </Move>
        ))}
        <Text x={540} y={200} size={80} bg="card" out={at("kill")}>HALF-BLINDED</Text>
        <Bubble x={860} y={350} w={360} h={120} size={56} tail="down" at={at("see")} out={at("kill")}>CAN'T SEE!</Bubble>
        <Mark kind="cross" x={430} y={760} size={130} at={at("elephant")} />
        <Mark kind="cross" x={820} y={450} size={130} at={at("him")} />
        <Text x={540} y={200} size={80} bg="red" color="white" at={at("kill")}>ELEPHANT, THEN HIM</Text>
        <Sfx name="clunk" at={at("elephant")} volume={0.5} />
      </Shake>
    ),
    // 15: And that is the story of
    //     (loops into line 0: "The aged king Bhagadatta aimed one weapon at you...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn at={at("story")}>
          <Text x={540} y={200} size={84} bg="yellow">THE STORY OF...</Text>
        </FadeIn>
      </>
    ),
  ],
});
