// e15 "Ram ne Lakshman ko kyun chhoda?"
// Hero props: Ram (shyam blue, gold crown, bow) and Lakshman (saffron, gold crown, talwar), with the heart
// between the two brothers. Friends: the band kamra door, Kaal (dark, with a clock on his chest), angry
// Durvasa (white beard, jata, danda), the vachan scroll, the Uttara Kanda granth, Ayodhya and the Sarayu.
import React from "react";
import { Bubble, Burst, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme, Box } from "../lib/define";
import timing from "../timing/e15.json";

const WOOD = "#8B5A2B";
const WOOD_DARK = "#5C3A1C";
const GOLD = "#E8B33A";
const SHYAM = "#2D4FA0";
const SAFFRON = "#F29B1D";
const KAAL = "#2B2340";
const SAGE = "#C0602A";
const BEARD = "#E8E8E8";
const PARCH = "#F3E2B3";
const LIGHT = "#FFE9A8";
type Mood = "happy" | "sad" | "shock" | "neutral";

// A bow standing next to a Person.
const Bow: React.FC<{ x: number; y: number; h: number; at?: number }> = ({ x, y, h, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at), w = h * 0.3;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <line x1={8} y1={6} x2={8} y2={h - 6} stroke={th.ink} strokeWidth={4} />
      <path d={`M8 6 Q${w * 1.6} ${h / 2} 8 ${h - 6}`} fill="none" stroke={WOOD} strokeWidth={h * 0.05} strokeLinecap="round" />
    </svg>
  );
};

// A talwar, blade pointing up. (x, y) is its centre.
const Talwar: React.FC<{ x: number; y: number; len: number; rot?: number; at?: number; out?: number }> = ({ x, y, len, rot = 0, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), w = len * 0.22, m = w / 2;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={len} style={{ position: "absolute", left: x - m, top: y - len / 2, overflow: "visible", transform: `rotate(${rot}deg) scale(${sc})` }}>
      <path d={`M${m} 0 Q${m + w * 0.32} ${len * 0.35} ${m + w * 0.16} ${len * 0.72} L${m - w * 0.16} ${len * 0.72} Q${m - w * 0.12} ${len * 0.3} ${m} 0 Z`} fill="#D5DAE1" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <rect x={0} y={len * 0.72} width={w} height={len * 0.06} rx={4} fill={GOLD} stroke={th.ink} strokeWidth={5} />
      <rect x={m - w * 0.12} y={len * 0.78} width={w * 0.24} height={len * 0.18} rx={4} fill={WOOD} stroke={th.ink} strokeWidth={5} />
      <circle cx={m} cy={len * 0.97} r={w * 0.14} fill={GOLD} stroke={th.ink} strokeWidth={4} />
    </svg>
  );
};

// The heart between the brothers. It cracks in two at `breakAt`.
const HALF_L = "M50 22 C46 12 40 6 30 6 C18 6 6 16 6 32 C6 50 22 68 50 90 L42 70 L56 54 L42 40 Z";
const HEART = "M50 22 C46 12 40 6 30 6 C18 6 6 16 6 32 C6 50 22 68 50 90 C78 68 94 50 94 32 C94 16 82 6 70 6 C60 6 54 12 50 22 Z";
const HALF_R ="M50 22 C54 12 60 6 70 6 C82 6 94 16 94 32 C94 50 78 68 50 90 L42 70 L56 54 L42 40 Z";
const Heart: React.FC<{ x: number; y: number; size?: number; at?: number; breakAt?: number }> = ({ x, y, size = 200, at = 0.05, breakAt }) => {
  const th = useTheme(), sc = usePop(at), { t } = useScene();
  if (sc <= 0.001) return null;
  const k = breakAt === undefined ? 0 : tween(t, breakAt, 0.4, 0, 1), beat = 1 + (k > 0 ? 0 : 0.05 * Math.max(0, Math.sin(t * 7)));
  if (k <= 0) return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible", transform: `scale(${sc * beat})` }}>
      <path d={HEART} fill="#E5484D" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
  return (
    <>
      {[HALF_L, HALF_R].map((d, s) => {
        const dir = s === 0 ? -1 : 1;
        return (
          <svg key={s} viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible",
            transform: `translate(${dir * k * size * 0.22}px, ${k * size * 0.12}px) rotate(${dir * k * 14}deg) scale(${sc * beat})` }}>
            <path d={d} fill="#E5484D" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
          </svg>
        );
      })}
    </>
  );
};

// Ram: shyam-blue clothes, a gold crown and his bow. `seated` puts him on a throne.
const Ram: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; seated?: boolean }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, seated = false }) => (
  <>
    {seated && <Box x={x} y={y - 40 * s} w={300 * s} h={380 * s} r={60 * s} color="red" depth={6} at={at}>
      <Box x={150 * s} y={30 * s} w={300 * s} h={26 * s} r={0} color={GOLD} depth={0} at={at} />
    </Box>}
    {!seated && <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} />}
    <Person x={x} y={y} size={s} color={SHYAM} mood={mood} at={at} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} />
    {seated && <Box x={x} y={y + 130 * s} w={330 * s} h={90 * s} r={18 * s} color={GOLD} depth={6} at={at} />}
  </>
);

// Lakshman: saffron clothes, a gold crown and his talwar.
const Lakshman: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out }) => (
  <>
    <Talwar x={x + 125 * s} y={y - 30 * s} len={250 * s} rot={12} at={at} out={out} />
    <Person x={x} y={y} size={s} color={SAFFRON} mood={mood} at={at} out={out} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} out={out} />
  </>
);

// A clock face whose hands race round.
const Clock: React.FC<{ x: number; y: number; size: number; at?: number }> = ({ x, y, size, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at), { t } = useScene();
  if (sc <= 0.001) return null;
  const a = t * 240;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <circle cx={50} cy={50} r={46} fill="#FFFFFF" stroke={th.ink} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, k) => <line key={k} x1={50} y1={10} x2={50} y2={18} stroke={th.ink} strokeWidth={4} transform={`rotate(${k * 30} 50 50)`} />)}
      <line x1={50} y1={50} x2={50} y2={22} stroke={th.ink} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
      <line x1={50} y1={50} x2={50} y2={32} stroke="#E5484D" strokeWidth={7} strokeLinecap="round" transform={`rotate(${a / 12} 50 50)`} />
      <circle cx={50} cy={50} r={5} fill={th.ink} />
    </svg>
  );
};

// Kaal: a dark hooded guest. `clockAt` shows the clock on his chest (he is Time).
const Kaal: React.FC<{ x: number; y: number; s?: number; at?: number; clockAt?: number }> = ({ x, y, s = 1, at = 0.05, clockAt }) => (
  <>
    <Box x={x} y={y - 120 * s} w={200 * s} h={190 * s} r={80 * s} color={KAAL} depth={4} at={at} />
    <Person x={x} y={y} size={s} color={KAAL} mood="neutral" at={at} />
    {clockAt !== undefined && <Clock x={x} y={y + 80 * s} size={130 * s} at={clockAt} />}
  </>
);

// Durvasa: an angry old rishi with a white beard, jata and a danda.
const Durvasa: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x + 135 * s} y={y - 10 * s} w={20 * s} h={400 * s} r={10 * s} color={WOOD} depth={3} at={at} />
    <Box x={x} y={y - 215 * s} w={70 * s} h={60 * s} r={30 * s} color={WOOD_DARK} depth={3} at={at} />
    <Person x={x} y={y} size={s} color={SAGE} mood="neutral" at={at} />
    <Box x={x} y={y - 58 * s} w={110 * s} h={70 * s} r={30 * s} color={BEARD} depth={3} at={at} />
    {[-1, 1].map((d) => <Box key={d} x={x + d * 22 * s} y={y - 150 * s} w={38 * s} h={9 * s} r={4 * s} color="ink" depth={0} rot={d * -22} at={at} />)}
  </>
);

// A white-bearded vidwan.
const Vidwan: React.FC<{ x: number; y: number; s?: number; at?: number; color?: string }> = ({ x, y, s = 1, at = 0.05, color = "teal" }) => (
  <>
    <Person x={x} y={y} size={s} color={color} mood="neutral" at={at} />
    <Box x={x} y={y - 58 * s} w={110 * s} h={70 * s} r={30 * s} color={BEARD} depth={3} at={at} />
  </>
);

// The vachan: a rolled-out scroll.
const Scroll: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number }> = ({ x, y, w = 300, h = 200, at = 0.05 }) => (
  <>
    <Box x={x} y={y} w={w} h={h} r={10} color={PARCH} depth={6} at={at}>
      {[0.3, 0.5, 0.7].map((f) => <Box key={f} x={w / 2} y={h * f} w={w * 0.65} h={10} r={5} color={WOOD} depth={0} at={at} />)}
    </Box>
    {[-1, 1].map((d) => <Box key={d} x={x} y={y + d * (h / 2 + 6)} w={w + 40} h={34} r={17} color={WOOD} depth={4} at={at} />)}
  </>
);

// The door of the band kamra. It swings open from `openAt`, showing the lit room inside.
const Door: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number; openAt?: number }> = ({ x, y, w = 300, h = 560, at = 0.05, openAt }) => {
  const { t } = useScene(), k = openAt === undefined ? 0 : tween(t, openAt, 0.45, 0, 1), iw = w - 44, ih = h - 34, pw = iw * (1 - 0.82 * k);
  return (
    <Box x={x} y={y} w={w} h={h} r={18} color={WOOD_DARK} depth={10} at={at}>
      <Box x={w / 2} y={h / 2 + 6} w={iw} h={ih} r={8} color={LIGHT} depth={0} at={at} />
      <Box x={22 + pw / 2} y={h / 2 + 6} w={pw} h={ih} r={8} color={WOOD} depth={0} at={at}>
        {[0.33, 0.66].map((f) => <Box key={f} x={pw * f} y={ih / 2} w={8} h={ih} r={0} color={WOOD_DARK} depth={0} at={at} />)}
        <Box x={pw - 34} y={ih / 2} w={30} h={30} r={15} color={GOLD} depth={0} at={at} />
      </Box>
    </Box>
  );
};

// A granth standing up, with a spine.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number; out?: number }> = ({ x, y, w = 360, h = 480, color, label, size = 60, at = 0.05, out }) => (
  <Box x={x} y={y} w={w} h={h} r={24} color={color} label={<div style={{ paddingLeft: w * 0.12 }}>{label}</div>} labelSize={size} labelColor="white" at={at} out={out}>
    <Box x={w * 0.08} y={h / 2} w={w * 0.08} h={h} r={0} color="black" depth={0} at={at} />
  </Box>
);

// Ayodhya: a palace with three gold domes and a flag. (x, y) is the centre of its base.
const Ayodhya: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x - 6 * s} y={y - 480 * s} w={10 * s} h={110 * s} r={5 * s} color="ink" depth={0} at={at} />
    <Box x={x + 34 * s} y={y - 505 * s} w={70 * s} h={50 * s} r={6 * s} color={SAFFRON} depth={3} at={at} />
    {[-1, 1].map((d) => (
      <React.Fragment key={d}>
        <Box x={x + d * 220 * s} y={y - 300 * s} w={120 * s} h={90 * s} r={60 * s} color={GOLD} depth={4} at={at} />
        <Box x={x + d * 220 * s} y={y - 170 * s} w={120 * s} h={190 * s} r={10 * s} color="#F4E6C3" depth={6} at={at} />
      </React.Fragment>
    ))}
    <Box x={x} y={y - 370 * s} w={180 * s} h={120 * s} r={70 * s} color={GOLD} depth={5} at={at} />
    <Box x={x} y={y - 200 * s} w={190 * s} h={240 * s} r={10 * s} color="#F4E6C3" depth={6} at={at} />
    <Box x={x} y={y} w={620 * s} h={200 * s} r={14 * s} color="#F4E6C3" depth={8} at={at}>
      <Box x={310 * s} y={130 * s} w={96 * s} h={140 * s} r={48 * s} color={WOOD} depth={0} at={at} />
      {[-1, 1].map((d) => <Box key={d} x={310 * s + d * 190 * s} y={80 * s} w={70 * s} h={70 * s} r={35 * s} color={SHYAM} depth={0} at={at} />)}
    </Box>
  </>
);

// The Sarayu: a blue river band across the bottom of the art, with moving waves.
const Sarayu: React.FC<{ y: number; at?: number }> = ({ y, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at), { t } = useScene(), h = 150;
  if (sc <= 0.001) return null;
  const shift = (t * 60) % 120;
  return (
    <svg width={1000} height={h} style={{ position: "absolute", left: 40, top: y - h / 2, overflow: "hidden", transform: `scaleY(${sc})`, borderRadius: 30 }}>
      <rect x={0} y={0} width={1000} height={h} rx={30} fill="#4FA3E0" stroke={th.ink} strokeWidth={8} />
      {[0.35, 0.7].map((f, r) => (
        <path key={f} d={Array.from({ length: 11 }, (_, k) => `${k === 0 ? "M" : "L"}${-120 + k * 120 + (r ? -shift : shift)} ${h * f} q30 -16 60 0 q30 16 60 0`).join(" ")}
          fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
      ))}
    </svg>
  );
};

const Ground: React.FC = () => <Box x={540} y={1150} w={1000} h={44} r={22} color="#C9A46A" depth={6} />;

// The opening (and closing) picture: Ram and Lakshman side by side, the heart between them.
const Opening: React.FC<{ breakAt?: number }> = ({ breakAt }) => (
  <>
    <Ground />
    <Float amp={8}>
      <Ram x={290} y={880} s={1.2} />
      <Lakshman x={760} y={880} s={1.2} />
      <Heart x={525} y={520} size={200} breakAt={breakAt} />
    </Float>
    <Text x={290} y={1250} size={60} bg={SHYAM} color="white">RAM</Text>
    <Text x={760} y={1250} size={60} bg={SAFFRON}>LAKSHMAN</Text>
  </>
);

export default defineEpisode({
  id: "e15",
  timing,
  accent: "orange",
  scenes: [
    // 0: Ram ne apne sabse pyare bhai ko khud chhod diya. Kyun?
    ({ at }) => (
      <>
        <Opening breakAt={at("chhod")} />
        <Text x={540} y={200} size={76} bg="card" at={at("pyare")} out={at("kyun")}>SABSE PYARA BHAI</Text>
        <Text x={540} y={200} size={120} bg="red" color="white" at={at("kyun")}>KYUN?</Text>
        <Sfx name="error" at={at("chhod")} volume={0.35} />
        <Sfx name="tick" at={at("kyun")} volume={0.4} />
      </>
    ),
    // 1: Band kamre mein Ram baithe hain, ek anjaan mehmaan ke saath.
    ({ at }) => (
      <>
        <Box x={540} y={790} w={980} h={820} r={30} color="#EFE3C8" depth={10}>
          <Box x={490} y={770} w={980} h={100} r={0} color="#C9A46A" depth={0} />
        </Box>
        <Ram x={300} y={830} s={1.0} seated />
        <Kaal x={770} y={880} s={1.0} at={at("anjaan")} />
        <Float amp={10}>
          <Icon name="question" x={770} y={540} size={140} color="purple" at={at("anjaan")} />
        </Float>
        <Text x={500} y={220} size={84} bg="yellow" at={at("band")}>BAND KAMRA</Text>
        <Icon name="lock" x={880} y={220} size={120} at={at("band")} />
        <Text x={540} y={1290} size={72} bg="card" at={at("mehmaan")}>ANJAAN MEHMAAN</Text>
        <Sfx name="click" at={at("band")} volume={0.35} />
      </>
    ),
    // 2: Darwaze par Lakshman pehra de rahe hain, haath mein talwar.
    ({ at }) => (
      <>
        <Ground />
        <Door x={300} y={820} w={330} h={620} />
        <Lakshman x={720} y={900} s={1.15} at={at("lakshman")} />
        <Text x={540} y={210} size={84} bg="card" out={at("pehra")}>DARWAZA</Text>
        <Text x={540} y={210} size={84} bg={SAFFRON} at={at("pehra")}>PEHRA</Text>
        <Burst x={864} y={865} at={at("talwar")} color="yellow" r={170} />
        <Text x={540} y={1260} size={72} bg="card" at={at("talwar")}>TALWAR</Text>
        <Sfx name="pop" at={at("talwar")} volume={0.35} />
      </>
    ),
    // 3: Woh mehmaan Kaal tha, yaani Time khud.
    ({ at }) => (
      <>
        <Float amp={8}>
          <Kaal x={540} y={820} s={1.6} clockAt={at("time")} />
        </Float>
        <Icon name="question" x={820} y={440} size={130} color="purple" out={at("kaal")} />
        <Text x={540} y={200} size={84} bg="card" out={at("kaal")}>WOH MEHMAAN...</Text>
        <Text x={540} y={200} size={110} bg="purple" color="white" at={at("kaal")}>KAAL</Text>
        <Burst x={540} y={950} at={at("time")} color="yellow" r={200} />
        <Text x={540} y={1280} size={84} bg="yellow" at={at("time")}>= TIME KHUD</Text>
        <Sfx name="tick" at={at("time")} volume={0.45} />
      </>
    ),
    // 4: Shart yeh thi: jo bhi is baatcheet ke beech aayega, uska vadh kiya jayega.
    ({ at }) => (
      <Shake at={at("vadh")} amp={14}>
        <Ram x={250} y={850} s={0.95} seated />
        <Kaal x={830} y={890} s={0.95} />
        <Bubble x={430} y={470} w={220} h={110} size={64} tail="left" at={at("baatcheet")}>...</Bubble>
        <Bubble x={660} y={540} w={220} h={110} size={64} tail="right" at={at("baatcheet") + 0.2}>...</Bubble>
        <Move at={at("beech")} dur={0.45} dy={-120}>
          <Person x={540} y={1050} size={0.65} color="gray" mood="shock" at={at("beech")} />
        </Move>
        <Mark kind="cross" x={540} y={760} size={150} at={at("vadh")} />
        <Text x={540} y={210} size={96} bg="yellow" at={at("shart")}>SHART</Text>
        <Text x={540} y={1280} size={84} bg="red" color="white" at={at("vadh")}>VADH!</Text>
        <Sfx name="error" at={at("vadh")} volume={0.45} />
      </Shake>
    ),
    // 5: Ram ne vachan de diya.
    ({ at }) => (
      <>
        <Ground />
        <Ram x={330} y={870} s={1.2} />
        <Float amp={10}>
          <Scroll x={760} y={760} w={300} h={260} at={at("vachan")} />
        </Float>
        <Burst x={760} y={760} at={at("vachan")} color="yellow" r={230} />
        <Mark kind="check" x={900} y={560} size={130} at={at("diya")} />
        <Text x={540} y={220} size={110} bg="yellow" at={at("vachan")}>VACHAN</Text>
        <Sfx name="ding" at={at("diya")} volume={0.4} />
      </>
    ),
    // 6: Tabhi Durvasa aaye. Bole, "Abhi milao, warna shraap dunga."
    ({ at }) => (
      <Shake at={at("shraap")} amp={16} dur={0.5}>
        <Ground />
        <Door x={230} y={820} w={300} h={600} />
        <Lakshman x={520} y={900} s={1.0} />
        <Durvasa x={850} y={900} s={1.05} at={at("durvasa")} />
        <Text x={540} y={210} size={84} bg={SAGE} color="white" at={at("durvasa")} out={at("warna")}>DURVASA</Text>
        <Bubble x={700} y={430} w={460} h={140} size={64} tail="right" at={at("milao")}>ABHI MILAO!</Bubble>
        <Burst x={850} y={760} at={at("shraap")} color="red" r={240} />
        <Text x={540} y={210} size={84} bg="red" color="white" at={at("warna")}>WARNA SHRAAP!</Text>
        <Sfx name="whoosh" at={at("durvasa")} volume={0.3} />
        <Sfx name="buzz" at={at("shraap")} volume={0.45} />
      </Shake>
    ),
    // 7: Ek taraf shraap. Doosri taraf Ram ka vachan.
    ({ at }) => (
      <>
        <Lakshman x={540} y={900} s={1.0} />
        <Float amp={10}>
          <Icon name="question" x={540} y={560} size={130} color="orange" />
        </Float>
        <Durvasa x={180} y={880} s={0.8} at={at("ek")} />
        <Shake at={at("shraap")} amp={10}>
          <Icon name="bolt" x={180} y={520} size={170} color="red" at={at("shraap")} />
        </Shake>
        <Text x={180} y={1190} size={60} bg="red" color="white" at={at("shraap")}>SHRAAP</Text>
        <Ram x={880} y={880} s={0.8} at={at("doosri")} />
        <Scroll x={880} y={520} w={170} h={130} at={at("vachan")} />
        <Text x={880} y={1190} size={60} bg="yellow" at={at("vachan")}>VACHAN</Text>
        <Sfx name="buzz" at={at("shraap")} volume={0.35} />
      </>
    ),
    // 8: Clunk. Lakshman ne darwaza khol diya.
    ({ at }) => (
      <>
        <Ground />
        <Door x={400} y={810} w={360} h={640} openAt={at("khol")} />
        <Burst x={400} y={810} at={at("khol")} color="yellow" r={260} />
        <Move at={at("lakshman")} dur={0.5} dx={-70}>
          <Lakshman x={820} y={900} s={1.05} />
        </Move>
        <Text x={540} y={210} size={120} bg="red" color="white" at={at("clunk")}>CLUNK!</Text>
        <Text x={540} y={1260} size={72} bg="card" at={at("khol")}>DARWAZA KHULA</Text>
        <Sfx name="clunk" at={at("clunk")} volume={0.55} />
      </>
    ),
    // 9: Lekin yahan sab galat samajhte hain.
    ({ at }) => (
      <Shake at={at("galat")} amp={16}>
        <Lakshman x={540} y={780} s={1.25} />
        {[130, 300, 780, 950].map((px, k) => (
          <Person key={px} x={px} y={1170} size={0.45} color={["blue", "green", "teal", "purple"][k]} mood="happy" at={at("sab") + k * 0.07} />
        ))}
        <Text x={540} y={210} size={84} bg="card" out={at("galat")}>LEKIN...</Text>
        <Mark kind="cross" x={540} y={760} size={240} at={at("galat")} />
        <Text x={540} y={210} size={110} bg="red" color="white" at={at("galat")}>SAB GALAT!</Text>
        <Sfx name="error" at={at("galat")} volume={0.45} />
      </Shake>
    ),
    // 10: Uttara Kanda ke anusaar, Lakshman ne jaanbujhkar beech mein aakar shart ko laagu kiya, taaki Ayodhya
    //     shraap se bache.
    ({ at }) => (
      <>
        <Book x={260} y={620} w={320} h={430} color="orange" label={<>UTTARA<br />KANDA</>} size={54} out={at("ayodhya")} />
        <Move at={at("aakar")} dur={0.5} dx={-90}>
          <Lakshman x={800} y={860} s={1.1} at={at("lakshman")} out={at("ayodhya")} />
        </Move>
        <Mark kind="check" x={960} y={500} size={120} at={at("jaanbujhkar")} out={at("ayodhya")} />
        <Text x={540} y={200} size={84} bg="yellow" at={at("jaanbujhkar")} out={at("shart")}>JAANBUJHKAR</Text>
        <Text x={540} y={200} size={84} bg={SAFFRON} at={at("shart")} out={at("ayodhya")}>SHART LAAGU</Text>
        <Ayodhya x={540} y={1060} s={1.05} at={at("ayodhya")} />
        <Text x={540} y={200} size={84} bg={GOLD} at={at("ayodhya")} out={at("bache")}>AYODHYA</Text>
        <Icon name="bolt" x={540} y={380} size={140} color="red" at={at("shraap")} />
        <Mark kind="cross" x={640} y={330} size={100} at={at("bache")} />
        <Text x={540} y={200} size={84} bg="green" color="white" at={at("bache")}>AYODHYA BACHI</Text>
        <Sfx name="success" at={at("bache")} volume={0.4} />
      </>
    ),
    // 11: Ram ne vachan nibhane ke liye unhe tyag diya, aur Lakshman Sarayu ke tat par chale gaye.
    ({ at }) => (
      <>
        <Ram x={260} y={820} s={1.1} mood="sad" />
        <Move at={at("chale")} dur={1.0} dx={60} dy={100} scale={0.8}>
          <Lakshman x={780} y={820} s={1.1} mood="sad" />
        </Move>
        <Heart x={520} y={480} size={190} breakAt={at("tyag")} />
        <Text x={540} y={200} size={84} bg="yellow" out={at("tyag")}>VACHAN NIBHANA</Text>
        <Text x={540} y={200} size={110} bg="red" color="white" at={at("tyag")}>TYAG</Text>
        <Sarayu y={1220} at={at("sarayu")} />
        <Text x={540} y={1220} size={64} bg="card" at={at("sarayu")}>SARAYU KA TAT</Text>
        <Sfx name="error" at={at("tyag")} volume={0.35} />
      </>
    ),
    // 12: Yaad rahe, kai vidwan Uttara Kanda ko baad ka hissa maante hain.
    ({ at }) => (
      <>
        <Float amp={8}>
          <Book x={540} y={680} w={380} h={500} color="orange" label={<>UTTARA<br />KANDA</>} size={62} />
        </Float>
        {([[165, 640], [915, 640], [165, 1080], [915, 1080]] as const).map(([px, py], k) => (
          <Vidwan key={k} x={px} y={py} s={0.6} color={["teal", "green", "purple", "blue"][k]} at={at("vidwan") + k * 0.08} />
        ))}
        <Text x={540} y={200} size={84} bg="yellow" out={at("vidwan")}>YAAD RAHE</Text>
        <Text x={540} y={200} size={84} bg="card" at={at("vidwan")}>KAI VIDWAN</Text>
        <Text x={540} y={1060} size={64} bg="pink" at={at("baad")}>BAAD KA HISSA?</Text>
        <Float amp={10}>
          <Icon name="question" x={740} y={420} size={120} color="orange" at={at("maante")} />
        </Float>
        <Sfx name="tick" at={at("baad")} volume={0.4} />
      </>
    ),
    // 13: Aur isiliye Ram ne apne sabse pyare bhai ko...
    //     (loops into line 0: "Ram ne apne sabse pyare bhai ko khud chhod diya...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn at={at("pyare")}>
          <Text x={540} y={200} size={76} bg="card">SABSE PYARA BHAI...</Text>
        </FadeIn>
      </>
    ),
  ],
});
