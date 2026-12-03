// e18 "Aadhe sone ke nevle ne Yudhishthir ke Ashwamedh yagya ko chhota kyun bataya?"
// Hero prop: the half-golden mongoose (brown, with its head side turned gold). Friends: Yudhishthir (purple, gold
// crown) at his yagya altar with gifts, the poor Brahmin family (Brahmin, wife, son, daughter-in-law), their clay
// bowl of sattu, the hungry guest who turns out to be Dharma, and a balance scale for the lesson.
import React, { useId } from "react";
import { Arrow, Bar, Box, Bubble, Burst, defineEpisode, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, progress, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e18.json";

const BROWN = "#9C6B3F";
const BROWN_D = "#6E4626";
const GOLD = "#F2C230";
const GOLD_D = "#D9A21B";
const BRICK = "#B5523B";
const CLAY = "#B5703A";
const SATTU = "#E8D3A2";
const DUSTY = "#C9A46A";
const WOOD = "#8B5A2B";
const SNAKE = "#4CAF50";
const ROYAL = "#6A3FB5";
const DIL = "#C2185B";
type Mood = "happy" | "sad" | "shock" | "neutral";

// The mongoose, facing right (flip = faces left). gold = how much of it (from the head side) is gold, 0..1.
const Mongoose: React.FC<{ x: number; y: number; size?: number; gold?: number; at?: number; out?: number; flip?: boolean; rot?: number }> = ({ x, y, size = 480, gold = 0.5, at = 0.05, out, flip, rot = 0 }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene(), id = "mg" + useId().replace(/[^a-zA-Z0-9]/g, "");
  if (sc <= 0.001) return null;
  const h = size * 0.6;
  const parts = (c: string, d: string) => (
    <g stroke={th.ink} strokeWidth={6} strokeLinejoin="round">
      <path d="M92 108 C56 122 26 104 10 72 C6 60 20 54 28 64 C44 86 70 94 98 88 Z" fill={d} />
      <rect x={96} y={118} width={24} height={44} rx={11} fill={d} />
      <rect x={186} y={118} width={24} height={44} rx={11} fill={d} />
      <ellipse cx={150} cy={104} rx={72} ry={38} fill={c} />
      <rect x={118} y={120} width={24} height={42} rx={11} fill={c} />
      <rect x={168} y={120} width={24} height={42} rx={11} fill={c} />
      <circle cx={222} cy={54} r={12} fill={d} />
      <ellipse cx={232} cy={80} rx={40} ry={30} fill={c} />
      <path d="M258 66 L296 88 L260 100 Z" fill={c} />
    </g>
  );
  const sparkle = gold > 0.05 ? [[210, 70], [170, 92], [250, 96]] : [];
  return (
    <svg viewBox="0 0 300 180" width={size} height={h} style={{ position: "absolute", left: x - size / 2, top: y - h / 2, overflow: "visible", transform: `scale(${flip ? -sc : sc}, ${sc}) rotate(${rot}deg)` }}>
      <defs>
        <clipPath id={id}><rect x={300 - 300 * gold} y={-20} width={340} height={220} /></clipPath>
      </defs>
      {parts(BROWN, BROWN_D)}
      {gold > 0 && <g clipPath={`url(#${id})`}>{parts(GOLD, GOLD_D)}</g>}
      <circle cx={244} cy={74} r={7} fill={th.ink} />
      <circle cx={246} cy={72} r={2.4} fill="#fff" />
      <circle cx={294} cy={88} r={5} fill={th.ink} />
      <path d="M262 92 L286 104 M258 96 L278 112" stroke={th.ink} strokeWidth={3} strokeLinecap="round" />
      {sparkle.map(([sx, sy], k) => {
        const s = 0.6 + 0.5 * Math.abs(Math.sin(t * 4 + k * 2));
        return <path key={k} transform={`translate(${sx} ${sy}) scale(${s})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#fff" stroke={th.ink} strokeWidth={1.5} />;
      })}
    </svg>
  );
};

// A gold crown. (x, y) is its centre.
const Crown: React.FC<{ x: number; y: number; w?: number; at?: number; out?: number }> = ({ x, y, w = 110, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), h = w * 0.6;
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 100 60" width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <path d="M6 56 L6 14 L28 34 L50 4 L72 34 L94 14 L94 56 Z" fill={GOLD} stroke={th.ink} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={50} cy={40} r={7} fill="#E5484D" stroke={th.ink} strokeWidth={3} />
    </svg>
  );
};

// A clay bowl. full = when the sattu mound shows; empty = when it is gone again.
const Bowl: React.FC<{ x: number; y: number; w?: number; at?: number; out?: number; full?: number; empty?: number }> = ({ x, y, w = 220, at = 0.05, out, full, empty }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene(), h = w * 0.5;
  if (sc <= 0.001) return null;
  const m = full === undefined ? 0 : progress(t, full, 0.3) * (empty === undefined ? 1 : 1 - progress(t, empty, 0.3));
  return (
    <svg viewBox="0 0 200 100" width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      {m > 0 && <ellipse cx={100} cy={42} rx={78 * m} ry={34 * m} fill={SATTU} stroke={th.ink} strokeWidth={5} />}
      <path d="M4 40 H196 Q188 98 100 98 Q12 98 4 40 Z" fill={CLAY} stroke={th.ink} strokeWidth={6} strokeLinejoin="round" />
      <path d="M30 58 H170" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
};

// A flickering flame. (x, y) is its centre.
const Fire: React.FC<{ x: number; y: number; size?: number; at?: number; out?: number }> = ({ x, y, size = 200, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene();
  if (sc <= 0.001) return null;
  const fl = 1 + 0.08 * Math.sin(t * 22 + x);
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} style={{ position: "absolute", left: x - size / 2, top: y - size * 0.6, overflow: "visible", transform: `scale(${sc}) scaleY(${fl})`, transformOrigin: "50% 100%" }}>
      <path d="M50 2 C66 30 96 46 88 82 C84 106 66 118 50 118 C34 118 14 106 12 82 C6 54 30 46 34 20 C42 34 46 40 50 2 Z" fill="#F57C1F" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M50 44 C60 62 74 72 70 92 C68 106 58 112 50 112 C42 112 32 106 30 92 C28 76 42 66 50 44 Z" fill="#FFD23F" />
    </svg>
  );
};

// The yagya altar (havan kund): two brick steps with the sacred fire on top. (x, y) is the top step's centre.
const Altar: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Fire x={x} y={y - 120 * s} size={170 * s} at={at} />
    <Box x={x} y={y + 70 * s} w={340 * s} h={80 * s} r={10 * s} color={BRICK} depth={8} at={at} />
    <Box x={x} y={y} w={260 * s} h={80 * s} r={10 * s} color={BRICK} depth={8} at={at}>
      <Box x={130 * s} y={14 * s} w={240 * s} h={10 * s} r={5 * s} color={GOLD} depth={0} at={at} />
    </Box>
  </>
);

// A wrapped gift box.
const Gift: React.FC<{ x: number; y: number; w?: number; color?: string; at?: number; out?: number }> = ({ x, y, w = 130, color = "red", at = 0.05, out }) => (
  <Box x={x} y={y} w={w} h={w * 0.85} r={12} color={color} depth={6} at={at} out={out}>
    <Box x={w / 2} y={w * 0.425} w={w * 0.18} h={w * 0.85} r={0} color="yellow" depth={0} at={at} />
    <Box x={w / 2} y={w * 0.425} w={w} h={w * 0.16} r={0} color="yellow" depth={0} at={at} />
  </Box>
);

// A coiled snake (for the opening "fights snakes"). Faces right; flip = faces left.
const Snake: React.FC<{ x: number; y: number; size?: number; at?: number; out?: number; flip?: boolean }> = ({ x, y, size = 260, at = 0.05, out, flip }) => {
  const th = useTheme(), sc = usePop(at, out);
  if (sc <= 0.001) return null;
  const body = "M40 175 C100 195 170 185 165 145 C160 110 60 125 55 90 C50 60 90 50 120 52";
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible", transform: `scale(${flip ? -sc : sc}, ${sc})` }}>
      <path d={body} fill="none" stroke={th.ink} strokeWidth={40} strokeLinecap="round" />
      <path d={body} fill="none" stroke={SNAKE} strokeWidth={28} strokeLinecap="round" />
      <path d="M168 52 L186 56 M186 56 L194 49 M186 56 L194 63" stroke="#E5484D" strokeWidth={4} strokeLinecap="round" fill="none" />
      <ellipse cx={142} cy={48} rx={31} ry={21} fill={SNAKE} stroke={th.ink} strokeWidth={5} />
      <circle cx={153} cy={40} r={7} fill="#FFD23F" stroke={th.ink} strokeWidth={3} />
      <circle cx={154} cy={40} r={3.2} fill={th.ink} />
    </svg>
  );
};

// The rewind sign for "Flashback".
const Rewind: React.FC<{ x: number; y: number; size?: number; at?: number; out?: number }> = ({ x, y, size = 300, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out);
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 200 120" width={size} height={size * 0.6} style={{ position: "absolute", left: x - size / 2, top: y - size * 0.3, overflow: "visible", transform: `scale(${sc})` }}>
      <polygon points="96,8 96,112 8,60" fill="#5B8DEF" stroke={th.ink} strokeWidth={7} strokeLinejoin="round" />
      <polygon points="192,8 192,112 104,60" fill="#5B8DEF" stroke={th.ink} strokeWidth={7} strokeLinejoin="round" />
    </svg>
  );
};

// People. s = size; (x, y) is the Person centre.
const Yudhishthir: React.FC<{ x: number; y: number; s?: number; at?: number; mood?: Mood }> = ({ x, y, s = 1, at = 0.05, mood = "happy" }) => (
  <>
    <Person x={x} y={y} size={s} color={ROYAL} mood={mood} at={at} />
    <Crown x={x} y={y - 200 * s} w={120 * s} at={at} />
  </>
);
const Brahmin: React.FC<{ x: number; y: number; s?: number; at?: number; mood?: Mood }> = ({ x, y, s = 1, at = 0.05, mood = "sad" }) => (
  <>
    <Person x={x} y={y} size={s} color="orange" mood={mood} at={at} />
    <Box x={x} y={y - 36 * s} w={90 * s} h={50 * s} r={22 * s} color="white" depth={3} at={at} />
  </>
);
const Guest: React.FC<{ x: number; y: number; s?: number; at?: number; mood?: Mood; color?: string }> = ({ x, y, s = 1, at = 0.05, mood = "sad", color = "gray" }) => (
  <>
    <Box x={x + 135 * s} y={y + 10 * s} w={18 * s} h={360 * s} r={9 * s} color={WOOD} depth={3} at={at} />
    <Person x={x} y={y} size={s} color={color} mood={mood} at={at} />
  </>
);
const FAMILY = [
  { who: "brahmin", color: "orange" },
  { who: "wife", color: "pink" },
  { who: "son", color: "teal" },
  { who: "dil", color: DIL },
];
const Member: React.FC<{ k: number; x: number; y: number; s?: number; at?: number; mood?: Mood }> = ({ k, x, y, s = 1, at = 0.05, mood = "sad" }) =>
  k === 0 ? <Brahmin x={x} y={y} s={s} at={at} mood={mood} /> : <Person x={x} y={y} size={s} color={FAMILY[k].color} mood={mood} at={at} />;

const Ground: React.FC<{ y?: number; color?: string }> = ({ y = 1180, color = DUSTY }) => <Box x={540} y={y} w={1000} h={50} r={25} color={color} depth={6} />;

// The opening (and closing) picture: the half-golden mongoose, big, in the middle.
const Opening: React.FC = () => (
  <>
    <Ground />
    <Float amp={8}>
      <Mongoose x={500} y={1010} size={600} />
    </Float>
  </>
);

export default defineEpisode({
  id: "e18",
  timing,
  accent: "yellow",
  flags: { progress: true, chapters: true },
  chapters: [{ line: 0, title: "The judge" }, { line: 3, title: "The poor family" }, { line: 9, title: "Half gold" }, { line: 11, title: "The lesson" }],
  scenes: [
    // 0: You think a mongoose just fights snakes? This one judged an emperor. How?
    ({ at }) => (
      <>
        <Opening />
        <Snake x={920} y={1050} size={220} flip at={at("snakes")} out={at("judged")} />
        <Crown x={500} y={620} w={220} at={at("emperor")} />
        <Text x={540} y={210} size={96} bg="card" out={at("judged")}>A MONGOOSE?</Text>
        <Text x={540} y={210} size={84} bg={GOLD} at={at("judged") + 0.22} out={at("how")}>JUDGED AN EMPEROR</Text>
        <Text x={540} y={210} size={120} bg="yellow" at={at("how") + 0.22}>HOW?</Text>
        <Float amp={10}>
          <Icon name="question" x={880} y={560} size={150} color="purple" at={at("how")} />
        </Float>
        <Sfx name="tick" at={at("how")} volume={0.4} />
      </>
    ),
    // 1: Picture Yudhishthir's giant Ashwamedh yagya. Gifts everywhere. Then a half-golden mongoose appears.
    ({ at, t }) => (
      <>
        <Ground />
        <Altar x={540} y={1020} />
        <Yudhishthir x={180} y={900} s={0.8} at={at("yudhishthir's")} />
        {([[170, 520], [380, 420], [700, 420], [910, 520]] as const).map(([px, py], k) => (
          <Icon key={k} name="coin" x={px} y={py} size={120} color={GOLD} at={at("gifts") + k * 0.08} />
        ))}
        <Gift x={880} y={1070} w={150} color="red" at={at("everywhere")} />
        <Gift x={900} y={930} w={110} color="green" at={at("everywhere") + 0.1} />
        <Mongoose x={tween(t, at("half-golden"), 0.7, 1300, 560)} y={1255} size={340} at={at("half-golden")} />
        <Text x={540} y={210} size={96} bg={ROYAL} color="white" at={0.05} out={at("ashwamedh")}>YUDHISHTHIR</Text>
        <Text x={540} y={210} size={84} bg="card" at={at("ashwamedh") + 0.22} out={at("half-golden")}>ASHWAMEDH YAGYA</Text>
        <Text x={540} y={210} size={80} bg={GOLD} at={at("half-golden") + 0.22}>HALF-GOLDEN MONGOOSE</Text>
        <Sfx name="ding" at={at("appears")} volume={0.4} />
      </>
    ),
    // 2: He thunders, "Yeh yagya thode sattu-daan jitna nahi!"
    ({ at }) => (
      <Shake at={at("nahi")} amp={16}>
        <Ground />
        <Altar x={830} y={1030} s={0.8} />
        <Shake at={at("thunders")} amp={12} dur={0.5}>
          <Mongoose x={330} y={1010} size={460} />
        </Shake>
        <Bubble x={540} y={600} w={760} h={200} size={66} at={at("yeh")} out={at("thode")}>THIS YAGYA...</Bubble>
        <Bubble x={540} y={600} w={860} h={230} size={60} at={at("thode") + 0.22}>NOT EVEN A LITTLE<br />SATTU-DAAN!</Bubble>
        <Text x={540} y={210} size={96} bg="card" out={at("nahi")}>HE THUNDERS</Text>
        <Text x={540} y={210} size={120} bg="red" color="white" at={at("nahi") + 0.22}>NAHI!</Text>
        <Burst x={330} y={950} at={at("nahi")} color="red" r={220} />
        <Sfx name="buzz" at={at("nahi")} volume={0.4} />
      </Shake>
    ),
    // 3: Flashback. Famine. A poor Brahmin, his wife, son and daughter-in-law are starving.
    ({ at }) => (
      <>
        <Box x={540} y={1180} w={1000} h={50} r={25} color="#B98B4E" depth={6} />
        {[200, 470, 760].map((px) => <Box key={px} x={px} y={1180} w={10} h={46} r={4} color="ink" depth={0} rot={25} at={at("famine")} />)}
        <Rewind x={540} y={640} size={380} out={at("famine")} />
        <Box x={880} y={440} w={200} h={200} r={100} color="orange" depth={6} at={at("famine")} />
        <Icon name="heat" x={880} y={620} size={120} color="orange" at={at("famine") + 0.1} />
        {[[160, "brahmin"], [390, "wife"], [620, "son"], [850, "daughter-in-law"]].map(([px, w], k) => (
          <Member key={k} k={k} x={px as number} y={980} s={0.75} at={at(w as string)} />
        ))}
        <Text x={540} y={210} size={110} bg="card" out={at("famine")}>FLASHBACK</Text>
        <Text x={540} y={210} size={110} bg="orange" color="white" at={at("famine") + 0.22} out={at("starving")}>FAMINE</Text>
        <Text x={540} y={210} size={110} bg="red" color="white" at={at("starving") + 0.22}>STARVING</Text>
        <Sfx name="whoosh" at={at("flashback")} volume={0.4} />
      </>
    ),
    // 4: They finally get some barley, make sattu, and split it four ways.
    ({ at, t }) => (
      <>
        <Ground />
        <Bowl x={540} y={820} w={440} full={at("sattu")} out={at("split") + 0.1} />
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const a0 = at("barley") + k * 0.08;
          return <Box key={k} x={400 + k * 56} y={tween(t, a0, 0.4, 480, 760)} w={44} h={64} r={22} color={GOLD} depth={4} at={a0} out={at("sattu")} />;
        })}
        {[180, 420, 660, 900].map((px, k) => (
          <Bowl key={px} x={px} y={1100} w={200} full={at("split") + k * 0.1} at={at("split") + k * 0.1} />
        ))}
        <Text x={540} y={210} size={110} bg={GOLD} at={at("barley")} out={at("sattu")}>BARLEY</Text>
        <Text x={540} y={210} size={110} bg="card" at={at("sattu") + 0.22} out={at("four")}>SATTU</Text>
        <Text x={540} y={210} size={110} bg="yellow" at={at("four") + 0.22}>4 WAYS</Text>
        <Text x={540} y={500} size={72} bg="card" at={0.05} out={at("barley")}>FINALLY!</Text>
        <Sfx name="pop" at={at("split")} volume={0.4} />
      </>
    ),
    // 5: Knock, knock. A hungry guest.
    ({ at }) => (
      <>
        <Ground />
        <Shake at={at("knock", 1)} amp={10} dur={0.25}>
          <Shake at={at("knock")} amp={10} dur={0.25}>
            <Box x={340} y={870} w={340} h={560} r={20} color={WOOD} depth={10}>
              <Box x={170} y={150} w={240} h={180} r={12} color="#A46B36" depth={0} />
              <Box x={170} y={400} w={240} h={180} r={12} color="#A46B36" depth={0} />
              <Box x={290} y={290} w={36} h={36} r={18} color={GOLD} depth={3} />
            </Box>
          </Shake>
        </Shake>
        <Guest x={790} y={950} s={0.85} at={at("hungry")} />
        <Text x={360} y={300} size={96} bg="card" rot={-8} at={at("knock")}>KNOCK</Text>
        <Text x={740} y={420} size={96} bg="card" rot={8} at={at("knock", 1)}>KNOCK!</Text>
        <Text x={540} y={1290} size={76} bg="yellow" at={at("guest")}>HUNGRY GUEST</Text>
        <Sfx name="clunk" at={at("knock")} volume={0.45} />
        <Sfx name="clunk" at={at("knock", 1)} volume={0.45} />
      </>
    ),
    // 6: The Brahmin gives away his share. The guest is still hungry.
    ({ at, t }) => (
      <>
        <Ground />
        <Brahmin x={220} y={960} s={0.9} />
        <Guest x={820} y={960} s={0.9} />
        <Bowl x={tween(t, at("gives"), 0.7, 330, 700)} y={1100} w={200} full={0.05} empty={at("still")} />
        <Text x={540} y={210} size={96} bg="orange" color="white" out={at("share")}>THE BRAHMIN</Text>
        <Text x={540} y={210} size={96} bg="card" at={at("share") + 0.22} out={at("still")}>HIS SHARE</Text>
        <Text x={540} y={210} size={96} bg="red" color="white" at={at("still") + 0.22}>STILL HUNGRY</Text>
        <Float amp={10}>
          <Icon name="question" x={820} y={560} size={130} color="purple" at={at("hungry")} />
        </Float>
      </>
    ),
    // 7: His wife gives hers. Son too. Daughter-in-law too. Nothing left.
    ({ at, t }) => {
      const words = ["gives", "son", "daughter-in-law"];
      return (
        <>
          <Ground />
          {[1, 2, 3].map((k) => (
            <Member key={k} k={k} x={150 + (k - 1) * 215} y={960} s={0.7} mood={t > at("nothing") ? "sad" : "neutral"} />
          ))}
          <Guest x={880} y={960} s={0.8} />
          {words.map((w, k) => {
            const a0 = at(w);
            return <Bowl key={w} x={tween(t, a0, 0.6, 150 + k * 215, 790)} y={1110} w={150} full={0.05} at={0.05} out={a0 + 0.65} />;
          })}
          <Bowl x={540} y={1260} w={240} at={at("nothing")} />
          <Text x={540} y={210} size={96} bg="pink" at={at("wife")} out={at("son")}>WIFE</Text>
          <Text x={540} y={210} size={96} bg="teal" color="white" at={at("son") + 0.22} out={at("daughter-in-law")}>SON TOO</Text>
          <Text x={540} y={210} size={84} bg={DIL} color="white" at={at("daughter-in-law") + 0.22} out={at("nothing")}>DAUGHTER-IN-LAW</Text>
          <Text x={540} y={210} size={100} bg="red" color="white" at={at("nothing") + 0.22}>NOTHING LEFT</Text>
          <Sfx name="pop" at={at("nothing")} volume={0.35} />
        </>
      );
    },
    // 8: The guest reveals himself: Dharma. And the family earns heaven.
    ({ at, t }) => {
      const shown = t > at("reveals");
      return (
        <>
          <Box x={540} y={600} w={440} h={440} r={220} color={GOLD} depth={0} at={at("reveals")} />
          <Burst x={540} y={600} at={at("reveals")} color="yellow" r={300} />
          <Guest x={540} y={720} s={1} color={shown ? "white" : "gray"} mood={shown ? "happy" : "neutral"} />
          {[[300, 1290], [780, 1290]].map(([px, py], k) => (
            <Icon key={k} name="cloud" x={px} y={py} size={300} color="white" at={at("earns") + k * 0.1} />
          ))}
          <Move at={at("earns")} dur={0.6} dy={-70}>
            {[150, 330, 750, 930].map((px, k) => <Member key={k} k={k} x={px} y={1090} s={0.55} at={at("family") + k * 0.08} mood="happy" />)}
          </Move>
          <Text x={540} y={210} size={96} bg="card" out={at("dharma")}>THE GUEST...</Text>
          <Text x={540} y={210} size={120} bg={GOLD} at={at("dharma") + 0.22} out={at("heaven")}>DHARMA</Text>
          <Text x={540} y={210} size={120} bg="teal" color="white" at={at("heaven") + 0.22}>HEAVEN</Text>
          <Sfx name="success" at={at("dharma")} volume={0.45} />
        </>
      );
    },
    // 9: The mongoose rolls in the leftover traces. Ting! Half his body turns gold.
    ({ at, t }) => {
      const r0 = at("rolls"), r1 = at("ting");
      const roll = tween(t, r0, Math.max(0.3, r1 - r0), 0, 1);
      return (
        <>
          <Ground />
          <Bowl x={150} y={1110} w={180} />
          {[300, 420, 540, 660, 780, 900].map((px, k) => (
            <Box key={px} x={px} y={1140 - (k % 2) * 14} w={30} h={20} r={8} color={SATTU} depth={2} at={at("leftover") + k * 0.05} />
          ))}
          <Mongoose x={340 + 280 * roll} y={980} size={440} rot={roll * 360} gold={tween(t, at("ting"), 0.7, 0, 0.5)} />
          <Burst x={640} y={980} at={at("ting")} color="yellow" r={260} />
          <Text x={540} y={210} size={84} bg="card" out={at("ting")}>ROLLS IN LEFTOVERS</Text>
          <Text x={540} y={210} size={120} bg="yellow" at={at("ting") + 0.22} out={at("half")}>TING!</Text>
          <Text x={540} y={210} size={110} bg={GOLD} at={at("half") + 0.22}>HALF GOLD</Text>
          <Sfx name="ding" at={at("ting")} volume={0.55} />
        </>
      );
    },
    // 10: So why not the other half? He came to this royal yagya hoping. Nope.
    ({ at, t }) => (
      <Shake at={at("nope")} amp={18}>
        <Ground />
        <Altar x={820} y={1030} s={0.85} at={at("royal")} />
        <Move at={at("came")} dur={0.6} dx={-200}>
          <Mongoose x={520} y={1030} size={480} rot={t > at("hoping") ? 360 * progress(t, at("hoping"), 0.5) : 0} />
          <Mark kind="cross" x={420} y={1040} size={130} at={at("nope")} />
        </Move>
        <Arrow from={[220, 640]} to={[400, 980]} at={at("other")} out={at("came")} color="red" />
        <Text x={540} y={210} size={96} bg="card" out={at("came")}>THE OTHER HALF?</Text>
        <Text x={540} y={210} size={96} bg={ROYAL} color="white" at={at("royal") + 0.22} out={at("nope")}>ROYAL YAGYA</Text>
        <Text x={540} y={210} size={130} bg="red" color="white" at={at("nope") + 0.22}>NOPE.</Text>
        <Sfx name="error" at={at("nope")} volume={0.5} />
      </Shake>
    ),
    // 11: But here's the part everybody gets wrong. Bigger daan isn't automatically bigger punya.
    ({ at, t }) => {
      const a = tween(t, at("daan"), 0.5, 0, -12) + tween(t, at("isn't"), 0.6, 0, 24);
      const cx = 540, cy = 600, L = 320, rad = (a * Math.PI) / 180;
      const lx = cx - L * Math.cos(rad), ly = cy - L * Math.sin(rad), rx = cx + L * Math.cos(rad), ry = cy + L * Math.sin(rad);
      const pan = 210;
      return (
        <>
          <Box x={540} y={890} w={40} h={580} r={12} color={WOOD} depth={6} />
          <Box x={540} y={1170} w={320} h={60} r={14} color={WOOD} depth={8} />
          <svg width={1080} height={1380} style={{ position: "absolute", left: 0, top: 0 }}>
            {[[lx, ly], [rx, ry]].map(([ex, ey], k) => (
              <g key={k} stroke="#333" strokeWidth={5}>
                <line x1={ex} y1={ey} x2={ex - 130} y2={ey + pan} />
                <line x1={ex} y1={ey} x2={ex + 130} y2={ey + pan} />
              </g>
            ))}
            <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#222" strokeWidth={30} strokeLinecap="round" />
            <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={GOLD} strokeWidth={18} strokeLinecap="round" />
            <circle cx={cx} cy={cy} r={26} fill={GOLD} stroke="#222" strokeWidth={6} />
          </svg>
          <Box x={lx} y={ly + pan} w={280} h={36} r={18} color={GOLD} depth={6} />
          <Box x={rx} y={ry + pan} w={280} h={36} r={18} color={GOLD} depth={6} />
          <Gift x={lx - 60} y={ly + pan - 70} w={100} color="red" at={at("bigger")} />
          <Gift x={lx + 55} y={ly + pan - 70} w={100} color="green" at={at("bigger") + 0.08} />
          <Gift x={lx} y={ly + pan - 150} w={90} color="blue" at={at("bigger") + 0.16} />
          <Bowl x={rx} y={ry + pan - 46} w={150} full={0.05} />
          <Text x={lx} y={ly + pan + 90} size={56} bg="card" at={at("bigger")}>BIG DAAN</Text>
          <Text x={rx} y={ry + pan + 90} size={56} bg="card">SMALL DAAN</Text>
          <Text x={540} y={210} size={110} bg="card" out={at("everybody")}>BUT...</Text>
          <Text x={540} y={210} size={84} bg="yellow" at={at("everybody") + 0.22} out={at("isn't")}>EVERYBODY GETS WRONG</Text>
          <Text x={540} y={210} size={90} bg={GOLD} at={at("isn't") + 0.22}>MORE PUNYA?</Text>
          <Sfx name="clunk" at={at("isn't") + 0.5} volume={0.4} />
        </>
      );
    },
    // 12: An emperor gave from plenty. That family gave their only food.
    ({ at }) => (
      <>
        <Box x={540} y={820} w={10} h={900} r={5} color="ink" depth={0} />
        <Yudhishthir x={200} y={820} s={0.75} />
        {[[360, 1000], [420, 1000], [390, 940], [330, 940], [450, 940], [390, 880]].map(([px, py], k) => (
          <Icon key={k} name="coin" x={px} y={py} size={80} color={GOLD} at={at("plenty") + k * 0.05} />
        ))}
        <Brahmin x={700} y={820} s={0.75} at={at("that")} mood="happy" />
        <Bowl x={890} y={980} w={170} full={at("that")} at={at("that")} />
        <Text x={280} y={420} size={60} bg={ROYAL} color="white" w={480} at={at("plenty")}>FROM PLENTY</Text>
        <Text x={800} y={420} size={60} bg="orange" color="white" w={480} at={at("only")}>ONLY FOOD</Text>
        <Bar x={280} y={1210} w={420} h={120} value={0.12} color={ROYAL} at={at("gave")} label="A LITTLE" />
        <Bar x={800} y={1210} w={420} h={120} value={1} color="orange" at={at("gave", 1)} label="ALL" />
        <Text x={540} y={210} size={90} bg="card" out={at("that")}>THE EMPEROR</Text>
        <Text x={540} y={210} size={90} bg="card" at={at("that") + 0.22}>THE FAMILY</Text>
        <Sfx name="ding" at={at("only")} volume={0.4} />
      </>
    ),
    // 13: So if your small daan feels worthless, remember, even if
    //     (loops into line 0: "You think a mongoose just fights snakes?...")
    ({ at }) => (
      <>
        <Opening />
        <Bowl x={860} y={1100} w={200} full={at("small")} at={at("small")} out={at("remember")} />
        <Text x={540} y={210} size={96} bg="card" at={at("small")} out={at("worthless")}>SMALL DAAN?</Text>
        <Text x={540} y={210} size={96} bg="gray" color="white" at={at("worthless") + 0.22} out={at("remember")}>WORTHLESS?</Text>
        <Text x={540} y={210} size={96} bg={GOLD} at={at("remember") + 0.22} out={at("even")}>REMEMBER...</Text>
      </>
    ),
  ],
});
