// e04 "Hazaar sir wale Ravan ko kisne maara?"
// Hero prop: Sahasramukh Ravan, a purple body under a pyramid of crowned heads (or a single row of ten).
// Friends: Sita (pink, crowned), her fierce Kali-like form (blue, wild hair, rolling eyes, khadag),
// Ram (blue, crowned, with a bow), the Ayodhya darbar, two granth books, an army and their homes.
import React from "react";
import { Arrow, Box, Burst, Counter, defineEpisode, FadeIn, Float, Icon, Mark, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e04.json";

const SKIN = "#E9A86B"; // Ravan's faces
const KALI = "#3F51C9"; // the fierce form's skin
const BLADE = "#D9DEE6";
const WOOD = "#8B5A2B";

// Rotates its children around (x, y).
const Tilt: React.FC<{ x: number; y: number; deg: number; children: React.ReactNode }> = ({ x, y, deg, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `rotate(${deg}deg)`, transformOrigin: `${x}px ${y}px` }}>{children}</div>
);

// One of Ravan's heads: angry brows, a grin (or a big laugh), optional crown.
const Head: React.FC<{ x: number; y: number; size: number; mood?: "grin" | "laugh"; crown?: boolean; at?: number; out?: number }> = ({ x, y, size, mood = "grin", crown, at = 0.05, out }) => {
  const th = useTheme();
  return (
    <>
      {crown && <Box x={x} y={y - size * 0.55} w={size * 0.62} h={size * 0.36} r={size * 0.08} color="yellow" depth={4} at={at} out={out} />}
      <Box x={x} y={y} w={size} h={size} r={size * 0.3} color={SKIN} depth={5} at={at} out={out}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path d="M18 28 L42 40 M82 28 L58 40" stroke={th.ink} strokeWidth={8} strokeLinecap="round" />
          <circle cx={34} cy={50} r={7} fill={th.ink} />
          <circle cx={66} cy={50} r={7} fill={th.ink} />
          {mood === "laugh"
            ? <path d="M26 60 Q50 100 74 60 Z" fill={th.ink} />
            : <path d="M28 68 Q50 82 72 68" fill="none" stroke={th.ink} strokeWidth={8} strokeLinecap="round" />}
        </svg>
      </Box>
    </>
  );
};

// The hero: Ravan. y is the centre of the body. many = a pyramid of heads (Sahasramukh), else one row of ten.
const Ravan: React.FC<{ x: number; y: number; s?: number; many?: boolean; mood?: "grin" | "laugh"; at?: number; out?: number }> = ({ x, y, s = 1, many = true, mood = "grin", at = 0.05, out }) => {
  const hs = 72 * s, g = 6 * s, bw = 300 * s, bh = 360 * s, top = y - bh / 2;
  const rows = many ? [10, 8, 6, 4, 2] : [10];
  const heads: React.ReactNode[] = [];
  for (let k = rows.length - 1; k >= 0; k--) {
    const n = rows[k];
    for (let j = 0; j < n; j++) {
      heads.push(<Head key={`${k}-${j}`} x={x + (j - (n - 1) / 2) * (hs + g)} y={top - hs * 0.3 - k * hs * 0.78} size={hs} mood={mood}
        crown={k === rows.length - 1} at={at + k * 0.05 + j * 0.01} out={out} />);
    }
  }
  return (
    <>
      <Box x={x - bw / 2 - 10 * s} y={y + 20 * s} w={70 * s} h={250 * s} r={35 * s} color="purple" rot={14} at={at} out={out} />
      <Box x={x + bw / 2 + 10 * s} y={y + 20 * s} w={70 * s} h={250 * s} r={35 * s} color="purple" rot={-14} at={at} out={out} />
      <Box x={x} y={y} w={bw} h={bh} r={70 * s} color="purple" at={at} out={out}>
        <Box x={bw / 2} y={bh * 0.62} w={bw + 20} h={40 * s} r={0} color="yellow" depth={0} at={at} out={out} />
      </Box>
      {heads}
    </>
  );
};

// A small crown on a Person's head (Person head top is at y - 190*size).
const Crown: React.FC<{ x: number; y: number; s: number; at?: number; out?: number }> = ({ x, y, s, at = 0.05, out }) => (
  <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color="yellow" depth={4} at={at} out={out} />
);

// A bow standing next to Ram.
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

// Ram: blue, crowned, with a bow.
const Ram: React.FC<{ x: number; y: number; s?: number; mood?: "happy" | "sad" | "shock" | "neutral"; bow?: boolean; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", bow = true, at = 0.05, out }) => (
  <>
    {bow && <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} out={out} />}
    <Person x={x} y={y} size={s} color="blue" mood={mood} at={at} out={out} />
    <Crown x={x} y={y} s={s} at={at} out={out} />
  </>
);

// Sita: pink, crowned.
const Sita: React.FC<{ x: number; y: number; s?: number; mood?: "happy" | "sad" | "shock" | "neutral"; at?: number; out?: number }> = ({ x, y, s = 1, mood = "happy", at = 0.05, out }) => (
  <>
    <Person x={x} y={y} size={s} color="pink" mood={mood} at={at} out={out} />
    <Crown x={x} y={y} s={s} at={at} out={out} />
  </>
);

// Spiky hair outline (centre 190,210 in a 380x420 box).
const SPIKES = Array.from({ length: 28 }, (_, k) => {
  const a = (k / 28) * Math.PI * 2, r = k % 2 ? 150 : 205;
  return `${190 + Math.cos(a) * r * 0.95},${210 + Math.sin(a) * r}`;
}).join(" ");

// Sita's fierce form: blue skin, wild hair, burning eyes, a khadag (sword) in her right hand.
// y is the centre of the head-and-body figure. swing rotates the sword around the hand.
const Kali: React.FC<{ x: number; y: number; s?: number; at?: number; out?: number; hairAt?: number; eyesAt?: number; swordAt?: number; swing?: number }> = ({
  x, y, s = 1, at = 0.05, out, hairAt, eyesAt, swordAt, swing = 0,
}) => {
  const th = useTheme(), { t } = useScene(), hp = usePop(hairAt ?? at, out);
  const glow = eyesAt !== undefined && t >= eyesAt, hx = x + 170 * s, hy = y + 50 * s;
  return (
    <>
      {hp > 0.001 && (
        <svg viewBox="0 0 380 420" style={{ position: "absolute", left: x - 190 * s, top: y - 330 * s, width: 380 * s, height: 420 * s, overflow: "visible", transform: `scale(${hp})` }}>
          <polygon points={SPIKES} fill={th.ink} />
        </svg>
      )}
      <Box x={x - 165 * s} y={y + 100 * s} w={56 * s} h={210 * s} r={28 * s} color={KALI} rot={16} at={at} out={out} />
      <Box x={x} y={y + 130 * s} w={280 * s} h={320 * s} r={80 * s} color={KALI} at={at} out={out}>
        <Box x={140 * s} y={230 * s} w={300 * s} h={44 * s} r={0} color="red" depth={0} at={at} out={out} />
      </Box>
      {swordAt !== undefined && (
        <Tilt x={hx} y={hy} deg={swing}>
          <Box x={hx} y={hy - 190 * s} w={46 * s} h={320 * s} r={20 * s} color={BLADE} depth={6} at={swordAt} out={out} />
          <Box x={hx} y={hy - 20 * s} w={110 * s} h={30 * s} r={10 * s} color="yellow" depth={4} at={swordAt} out={out} />
        </Tilt>
      )}
      <Box x={hx} y={hy + 60 * s} w={56 * s} h={170 * s} r={28 * s} color={KALI} at={at} out={out} />
      <Box x={x} y={y - 130 * s} w={180 * s} h={180 * s} r={60 * s} color={KALI} at={at} out={out}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path d="M16 28 L42 40 M84 28 L58 40" stroke={th.ink} strokeWidth={8} strokeLinecap="round" />
          {glow ? (
            <>
              <circle cx={32} cy={50} r={14} fill="#FFD43B" /><circle cx={68} cy={50} r={14} fill="#FFD43B" />
              <circle cx={32} cy={50} r={8} fill="#FF3B3B" /><circle cx={68} cy={50} r={8} fill="#FF3B3B" />
            </>
          ) : (
            <><circle cx={32} cy={50} r={7} fill="#fff" /><circle cx={68} cy={50} r={7} fill="#fff" /></>
          )}
          <path d="M32 68 Q50 86 68 68 Z" fill={th.ink} />
          <path d="M44 74 Q50 96 56 74 Z" fill="#FF3B3B" />
        </svg>
      </Box>
      <Box x={x} y={y - 240 * s} w={110 * s} h={44 * s} r={8 * s} color="yellow" depth={4} at={at} out={out} />
    </>
  );
};

// A granth (book) standing up, with a spine.
const Book: React.FC<{ x: number; y: number; color: string; label: React.ReactNode; at?: number }> = ({ x, y, color, label, at = 0.05 }) => (
  <Box x={x} y={y} w={380} h={520} r={24} color={color} label={label} labelSize={64} at={at}>
    <Box x={30} y={260} w={30} h={520} r={0} color="black" depth={0} at={at} />
  </Box>
);

// A little house with a red roof.
const House: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  return (
    <>
      {sc > 0.001 && (
        <svg width={140} height={70} style={{ position: "absolute", left: x - 70, top: y - 112, overflow: "visible", transform: `scale(${sc})` }}>
          <polygon points="4,68 70,4 136,68" fill="#FF5A5F" stroke={th.ink} strokeWidth={6} strokeLinejoin="round" />
        </svg>
      )}
      <Box x={x} y={y} w={110} h={90} r={10} color="orange" depth={6} at={at} />
    </>
  );
};

// The opening (and closing) picture: Sahasramukh Ravan in the middle, Sita small at the side.
const Opening: React.FC<{ sitaAt?: number }> = ({ sitaAt = 0.05 }) => (
  <>
    <Float amp={8}><Ravan x={540} y={820} s={1.05} /></Float>
    <Sita x={880} y={1170} s={0.75} at={sitaAt} />
  </>
);

export default defineEpisode({
  id: "e04",
  timing,
  accent: "red",
  scenes: [
    // 0: Ek Ravan [hazaar|1000] sir wala? Kya ho agar Ramayan Sita ki shakti se dekho?
    ({ at }) => (
      <>
        <Opening sitaAt={at("sita")} />
        <Counter x={250} y={1180} size={96} bg="yellow" from={10} to={1000} dur={0.8} at={at("hazaar")} format={(n) => `${Math.round(n)} sir`} />
        <Burst x={880} y={1120} at={at("sita")} color="pink" r={220} />
        <Text x={880} y={960} size={64} bg="pink" at={at("shakti")}>SHAKTI</Text>
        <Sfx name="pop" at={at("sita")} volume={0.4} />
      </>
    ),
    // 1: Socho, tum Ayodhya ke darbar mein ho. Lanka jeet li, sab jashn mana rahe hain.
    ({ at, t }) => {
      const j = (k: number) => (t > at("jashn") ? -Math.abs(Math.sin(t * 7 + k)) * 50 : 0);
      return (
        <>
          <Box x={110} y={780} w={80} h={820} r={16} color="orange" />
          <Box x={970} y={780} w={80} h={820} r={16} color="orange" />
          <Box x={540} y={320} w={1000} h={100} r={20} color="red" />
          <Box x={540} y={900} w={460} h={440} r={40} color="yellow" />
          <Ram x={430} y={930} s={0.85} mood="happy" bow={false} />
          <Sita x={650} y={930} s={0.85} />
          <Text x={540} y={460} size={72} bg="yellow" at={at("ayodhya")}>AYODHYA</Text>
          <Text x={490} y={580} size={60} bg="green" at={at("lanka")}>LANKA JEET</Text>
          <Mark kind="check" x={820} y={580} size={100} at={at("jeet")} />
          <Person x={230} y={1180 + j(0)} size={0.6} color="green" at={at("jashn")} />
          <Person x={850} y={1180 + j(2)} size={0.6} color="purple" at={at("jashn")} />
          <Burst x={540} y={700} at={at("jashn")} color="yellow" r={300} />
          <Sfx name="success" at={at("jashn")} volume={0.4} />
        </>
      );
    },
    // 2: Tabhi Sita muskurati hain: "[Das|10] sir wala gira. [Hazaar|1000] sir wala abhi zinda hai."
    ({ at, t }) => (
      <>
        <Sita x={200} y={1120} s={0.85} />
        <Text x={230} y={250} size={72} bg="card" at={at("10")}>10 sir</Text>
        <Tilt x={230} y={581} deg={tween(t, at("gira"), 0.4, 0, 80)}>
          <Ravan x={230} y={500} s={0.45} many={false} />
        </Tilt>
        <Mark kind="cross" x={410} y={250} size={100} at={at("gira")} />
        <Text x={760} y={250} size={72} bg="yellow" at={at("1000")}>1000 sir</Text>
        <Ravan x={760} y={780} s={0.7} at={at("1000")} />
        <Text x={760} y={1170} size={96} bg="red" color="white" at={at("zinda")}>ZINDA!</Text>
        <Sfx name="clunk" at={at("gira") + 0.3} volume={0.4} />
      </>
    ),
    // 3: Yeh katha Adbhut Ramayan ki hai, ek alag Sanskrit granth. Valmiki Ramayan ke mool paath mein yeh nahi.
    ({ at }) => (
      <>
        <Float amp={8}><Book x={290} y={720} color="orange" label={<>Adbhut<br />Ramayan</>} /></Float>
        <Mark kind="check" x={290} y={1080} size={110} at={at("adbhut")} />
        <Text x={290} y={340} size={64} bg="yellow" at={at("sanskrit")}>SANSKRIT</Text>
        <Book x={790} y={720} color="teal" label={<>Valmiki<br />Ramayan</>} at={at("valmiki")} />
        <Text x={790} y={340} size={64} bg="card" at={at("mool")}>mool paath</Text>
        <Mark kind="cross" x={790} y={1080} size={110} at={at("nahi")} />
        <Sfx name="error" at={at("nahi")} volume={0.4} />
      </>
    ),
    // 4: Ram sena lekar Pushkar dweep pahunchte hain. Dhum. Dhum. Saamne Sahasramukh Ravan.
    ({ at, t }) => {
      const dx = tween(t, 0.05, Math.max(0.5, at("pahunchte")), -60, 0);
      return (
        <Shake at={at("dhum")} amp={14}>
          <Shake at={at("dhum", 1)} amp={14}>
            <Box x={540} y={1250} w={960} h={140} r={70} color="green" label="PUSHKAR DWEEP" labelSize={56} labelColor="white" at={0.05} />
            <Ram x={200 + dx} y={1000} s={0.85} />
            <Person x={400 + dx} y={1065} size={0.55} color="orange" mood="neutral" at={at("sena")} />
            <Person x={480 + dx} y={1065} size={0.55} color="orange" mood="neutral" at={at("sena") + 0.1} />
            <Text x={280} y={320} size={96} bg="orange" at={at("dhum")}>DHUM</Text>
            <Text x={780} y={320} size={96} bg="orange" at={at("dhum", 1)}>DHUM</Text>
            <Ravan x={790} y={900} s={0.6} at={at("saamne")} />
            <Burst x={790} y={760} at={at("sahasramukh")} color="red" r={300} />
            <Sfx name="clunk" at={at("dhum")} volume={0.5} />
            <Sfx name="clunk" at={at("dhum", 1)} volume={0.5} />
          </Shake>
        </Shake>
      );
    },
    // 5: Woh ek divya baan chalata hai. Whoosh! Poori sena udkar apne-apne ghar.
    ({ at, t }) => {
      const w = at("whoosh"), fly = Math.max(0.5, at("ghar") - w);
      const xs = [600, 720, 840, 960];
      return (
        <>
          <Ravan x={270} y={730} s={0.55} />
          <Text x={270} y={1180} size={64} bg="yellow" at={at("divya")}>DIVYA BAAN</Text>
          <Arrow from={[440, 720]} to={[760, 1060]} at={at("baan")} dur={0.4} color="yellow" width={18} out={w + 0.3} />
          {xs.map((x, k) => (
            <Person key={k} x={x} y={1150 - tween(t, w, fly, 0, 800)} rot={tween(t, w, fly, 0, 360)} size={0.5} color="orange"
              mood={t > w ? "shock" : "neutral"} out={at("ghar") + 0.2} />
          ))}
          {xs.map((x, k) => <House key={k} x={x} y={360} at={at("apne-apne") + k * 0.08} />)}
          <Burst x={780} y={1100} at={w} color="yellow" r={260} />
          <Sfx name="whoosh" at={w} volume={0.5} />
        </>
      );
    },
    // 6: Ab maidaan mein Ram datte hain. Baan se baan takrate hain. Khann!
    ({ at }) => (
      <Shake at={at("khann")} amp={14}>
        <Box x={540} y={1260} w={960} h={60} r={30} color="orange" />
        <Ram x={200} y={1050} s={0.9} />
        <Ravan x={800} y={830} s={0.55} />
        <Arrow from={[330, 1000]} to={[525, 800]} at={at("baan")} dur={0.4} color="blue" width={16} />
        <Arrow from={[680, 820]} to={[555, 800]} at={at("baan", 1)} dur={0.4} color="red" width={16} />
        <Burst x={540} y={800} at={at("khann")} color="yellow" r={220} />
        <Text x={540} y={300} size={120} bg="yellow" at={at("khann")}>KHANN!</Text>
        <Sfx name="ding" at={at("khann")} volume={0.6} />
        <Sfx name="clunk" at={at("khann")} volume={0.4} />
      </Shake>
    ),
    // 7: Phir ek ghaatak teer seedha Ram ko lagta hai.
    ({ at, t }) => (
      <Shake at={at("lagta")} amp={18}>
        <Ram x={380} y={1030} s={1} mood={t > at("lagta") ? "shock" : "neutral"} />
        <Ravan x={820} y={540} s={0.45} />
        <Text x={540} y={200} size={72} bg="red" color="white" at={at("ghaatak")}>GHAATAK TEER</Text>
        <Arrow from={[700, 640]} to={[420, 950]} at={at("teer")} dur={Math.max(0.3, at("lagta") - at("teer"))} color="red" width={18} />
        <Burst x={410} y={960} at={at("lagta")} color="red" r={200} />
        <Sfx name="clunk" at={at("lagta")} volume={0.5} />
      </Shake>
    ),
    // 8: Thud. Ram moorchit. Tum dekh rahe ho, aur Ravan hans raha hai.
    ({ at, t }) => (
      <>
        <Tilt x={300} y={1221} deg={tween(t, 0.05, Math.max(0.3, at("thud") + 0.2), 0, 90)}>
          <Ram x={300} y={1050} s={0.9} mood="sad" bow={false} />
        </Tilt>
        <Shake at={at("hans")} dur={1.2} amp={10}>
          <Ravan x={740} y={650} s={0.6} mood={t > at("hans") ? "laugh" : "grin"} />
        </Shake>
        <Text x={440} y={950} size={80} bg="purple" color="white" at={at("moorchit")}>MOORCHIT</Text>
        <Icon name="eye" x={150} y={500} size={160} at={at("dekh")} />
        <Text x={740} y={220} size={96} bg="red" color="white" at={at("hans")}>HA HA HA</Text>
        <Sfx name="clunk" at={at("thud")} volume={0.6} />
      </>
    ),
    // 9: Par yahin sab galat samajhte hain. Sita sirf sehne wali nahi thin.
    ({ at, t }) => (
      <Shake at={at("galat")} amp={14}>
        <Float amp={8}><Sita x={540} y={760} s={1.3} /></Float>
        <Person x={150} y={1150} size={0.7} color="green" mood={t > at("galat") ? "shock" : "neutral"} />
        <Person x={930} y={1150} size={0.7} color="orange" mood={t > at("galat") ? "shock" : "neutral"} />
        <Text x={540} y={250} size={110} bg="red" color="white" at={at("galat")}>GALAT</Text>
        <Burst x={540} y={760} at={at("sita")} color="pink" r={320} />
        <Text x={540} y={1140} size={64} bg="card" at={at("sehne")}>sirf sehna?</Text>
        <Mark kind="cross" x={540} y={1275} size={110} at={at("nahi")} />
        <Sfx name="error" at={at("galat")} volume={0.4} />
      </Shake>
    ),
    // 10: Is granth mein woh Kali jaisa ugra roop leti hain. Dhansi hui, chakra si ghoomti aankhein, haath mein khadag.
    ({ at }) => (
      <>
        <Sita x={540} y={760} s={1.3} out={at("kali")} />
        <Kali x={540} y={740} s={1.15} at={at("kali")} eyesAt={at("ghoomti")} swordAt={at("khadag")} />
        <Burst x={540} y={700} at={at("kali")} color="red" r={360} />
        <Text x={540} y={200} size={88} bg="red" color="white" at={at("ugra")}>UGRA ROOP</Text>
        <Text x={190} y={1150} size={56} bg="card" at={at("aankhein")}>aankhein</Text>
        <Arrow from={[200, 1100]} to={[480, 620]} at={at("ghoomti")} color="red" width={12} />
        <Text x={900} y={1150} size={56} bg="card" at={at("khadag")}>khadag</Text>
        <Burst x={540} y={590} at={at("ghoomti")} color="yellow" r={160} />
        <Sfx name="whoosh" at={at("khadag")} volume={0.4} />
      </>
    ),
    // 11: Khachaak! Hazaar sir wale Ravan ka vadh Ram nahi, Sita karti hain.
    ({ at, t }) => {
      const hit = at("khachaak") + 0.25;
      return (
        <Shake at={hit} amp={18}>
          <Tilt x={760} y={1006} deg={tween(t, at("vadh"), 0.5, 0, 25)}>
            <Ravan x={760} y={820} s={0.62} out={at("vadh") + 0.4} />
          </Tilt>
          <Kali x={300} y={760} s={1} eyesAt={0.05} swordAt={0.05} swing={tween(t, 0.05, Math.max(0.25, hit), -30, 95)} />
          <Burst x={760} y={760} at={hit} color="red" r={320} />
          <Text x={540} y={200} size={110} bg="red" color="white" at={at("khachaak")}>KHACHAAK!</Text>
          <Text x={290} y={1250} size={72} bg="blue" color="white" at={at("ram")}>RAM</Text>
          <Mark kind="cross" x={440} y={1250} size={100} at={at("nahi")} />
          <Text x={720} y={1250} size={72} bg="pink" at={at("sita")}>SITA</Text>
          <Mark kind="check" x={880} y={1250} size={100} at={at("sita")} />
          <Sfx name="clunk" at={hit} volume={0.6} />
          <Sfx name="success" at={at("sita")} volume={0.4} />
        </Shake>
      );
    },
    // 12: Hosh aane par Ram us roop ke aage haath jodte hain, aur [ek hazaar aath|1008] naamon se stuti karte hain.
    ({ at, t }) => (
      <>
        <Tilt x={280} y={1180} deg={tween(t, at("hosh"), 0.6, 90, 0)}>
          <Ram x={280} y={1000} s={0.95} mood="happy" bow={false} />
          <Box x={280} y={1030} w={60} h={100} r={30} color="yellow" depth={4} at={at("haath")} />
        </Tilt>
        <Float amp={8}><Kali x={800} y={720} s={0.9} eyesAt={0.05} swordAt={0.05} /></Float>
        <Burst x={800} y={640} at={at("roop")} color="yellow" r={280} />
        <Counter x={300} y={400} size={120} bg="yellow" from={0} to={1008} dur={1.2} at={at("1008")} />
        <Text x={300} y={560} size={64} bg="card" at={at("naamon")}>NAAM</Text>
        <Text x={300} y={690} size={64} bg="pink" at={at("stuti")}>STUTI</Text>
        <Sfx name="ding" at={at("1008")} volume={0.4} />
      </>
    ),
    // 13: Toh agli baar koi kahe ki Ravan bas ek tha, usse poochna, kya tumne suna hai
    //     (loops into line 0: "Ek Ravan 1000 sir wala?")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn out={at("suna")}>
          <Person x={200} y={1170} size={0.75} color="green" mood="neutral" at={at("koi")} />
          <Text x={540} y={200} size={88} bg="card" at={at("bas")}>BAS EK?</Text>
          <Mark kind="cross" x={800} y={200} size={100} at={at("poochna")} />
          <Icon name="question" x={200} y={930} size={130} at={at("poochna")} />
        </FadeIn>
        <Burst x={540} y={500} at={at("suna")} color="red" r={360} />
      </>
    ),
  ],
});
