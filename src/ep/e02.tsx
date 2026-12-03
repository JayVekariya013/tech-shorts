// e02 "How does a pop-up phone camera know to retract mid-fall?"
// Hero prop: the pop-up camera phone (camera module rising out of the top edge), plus the same phone
// cut open: rail, worm-gear screw, tiny motor and the camera module threaded onto the screw.
import React from "react";
import { Arrow, Bar, Box, Burst, Counter, defineEpisode, Float, Icon, Mark, Move, Phone, Sfx, Shake, Text, progress, tween, useColor, usePop, useScene, useTheme } from "../lib/define";
import { boxStyle } from "../lib/theme";
import timing from "../timing/e02.json";

// An opaque backing so the neon (see-through) boxes don't show what is behind them.
const Solid: React.FC<{ x: number; y: number; w: number; h: number; r?: number; at?: number }> = ({ x, y, w, h, r = 28, at = 0.05 }) => {
  const th = useTheme(), s = usePop(at);
  if (s <= 0.001) return null;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: r, background: th.bg, transform: `scale(${s})` }} />;
};

// The camera module: a purple block with a lens.
const Module: React.FC<{ x: number; y: number; w: number; h: number; at?: number }> = ({ x, y, w, h, at = 0.05 }) => (
  <>
    <Solid x={x} y={y} w={w} h={h} r={w * 0.16} at={at} />
    <Box x={x} y={y} w={w} h={h} r={w * 0.16} color="purple" at={at} depth={6}>
      <Box x={w / 2} y={h / 2} w={h * 0.56} h={h * 0.56} r={h} color="black" at={at} depth={0}>
        <Box x={h * 0.2} y={h * 0.2} w={h * 0.14} h={h * 0.14} r={h} color="teal" at={at} depth={0} />
      </Box>
    </Box>
  </>
);

// The hero: a phone whose camera pops out of the top edge. up = 0 (hidden) .. 1 (fully out). rot tilts the whole thing.
const PopPhone: React.FC<{ x: number; y: number; w?: number; h?: number; up?: number; rot?: number; at?: number }> = ({ x, y, w = 380, h = 760, up = 1, rot = 0, at = 0.05 }) => {
  const top = y - h / 2, mw = w * 0.42, mh = w * 0.34;
  const my = tween(up, 0, 1, top + mh / 2 + 10, top - mh / 2 + 22);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `rotate(${rot}deg)`, transformOrigin: `${x}px ${y}px` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: top + 8, overflow: "hidden" }}>
        <Module x={x} y={my} w={mw} h={mh} at={at} />
      </div>
      <Solid x={x} y={y} w={w} h={h} r={64} at={at} />
      <Phone x={x} y={y} w={w} h={h} at={at} />
    </div>
  );
};

// The worm-gear screw: a striped rod. phase (px) scrolls the thread so it looks like it is turning.
const Screw: React.FC<{ x: number; y: number; w: number; h: number; phase: number; at?: number }> = ({ x, y, w, h, phase, at = 0.05 }) => {
  const th = useTheme(), col = useColor(), s = usePop(at), c = col("gray");
  if (s <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: w / 2, transform: `scale(${s})`, ...boxStyle(th, c, 4),
      backgroundImage: `repeating-linear-gradient(160deg, ${c} 0px, ${c} 12px, ${th.bg} 12px, ${th.bg} 22px)`, backgroundPositionY: phase }} />
  );
};

// A little chip with legs (the accelerometer).
const Chip: React.FC<{ x: number; y: number; s?: number; label?: string; at?: number }> = ({ x, y, s = 1, label = "g", at = 0.05 }) => (
  <>
    {[-1, 0, 1].map((k) => (
      <React.Fragment key={k}>
        <Box x={x - 76 * s} y={y + k * 30 * s} w={34 * s} h={16 * s} r={4} color="gray" at={at} depth={0} />
        <Box x={x + 76 * s} y={y + k * 30 * s} w={34 * s} h={16 * s} r={4} color="gray" at={at} depth={0} />
      </React.Fragment>
    ))}
    <Solid x={x} y={y} w={130 * s} h={116 * s} r={16 * s} at={at} />
    <Box x={x} y={y} w={130 * s} h={116 * s} r={16 * s} color="green" at={at} depth={6} label={label} labelSize={70 * s} />
  </>
);

// The phone cut open: rail on the left, screw in the middle, motor at the bottom, module riding the screw.
// lift = 0 (inside) .. 1 (sticking out of the top). chipAt shows the accelerometer next to it.
const Mechanism: React.FC<{ x: number; y: number; s?: number; lift?: number; phase?: number; chipAt?: number; at?: number }> = ({ x, y, s = 1, lift = 0, phase = 0, chipAt, at = 0.05 }) => (
  <>
    <Box x={x} y={y} w={520 * s} h={700 * s} r={60 * s} color="blue" at={at}>
      <Box x={260 * s} y={350 * s} w={440 * s} h={620 * s} r={40 * s} color="card" at={at} depth={0} />
    </Box>
    <Box x={x - 150 * s} y={y - 60 * s} w={28 * s} h={520 * s} r={10} color="gray" at={at} depth={4} />
    <Screw x={x} y={y - 65 * s} w={46 * s} h={470 * s} phase={phase} at={at} />
    <Solid x={x} y={y + 240 * s} w={170 * s} h={130 * s} r={24 * s} at={at} />
    <Box x={x} y={y + 240 * s} w={170 * s} h={130 * s} r={24 * s} color="orange" at={at} depth={6} label="M" labelSize={70 * s} />
    <Module x={x} y={y + tween(lift, 0, 1, -200, -390) * s} w={230 * s} h={180 * s} at={at} />
    {chipAt !== undefined && <Chip x={x + 175 * s} y={y + 240 * s} s={0.55 * s} at={chipAt} />}
  </>
);

// How far the screw has turned: spins from `from` at `speed` px/s (negative = the other way).
const turned = (t: number, from: number, speed = 260) => Math.max(0, t - from) * speed;

// A hand, palm seen from the front, fingers pointing down.
const Hand: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 0 }) => (
  <>
    {[-1.5, -0.5, 0.5, 1.5].map((k) => <Box key={k} x={x + k * 54} y={y + 80 + open * 30} w={42} h={120} r={21} color="yellow" depth={4} rot={k * open * 14} />)}
    <Box x={x} y={y} w={250} h={130} r={56} color="yellow" depth={6} />
  </>
);

// Motion bars: how hard the chip feels the phone moving. level 1 = normal, 0 = flat (free-fall).
const Wave: React.FC<{ x: number; y: number; level?: number; gap?: number; bw?: number; at?: number }> = ({ x, y, level = 1, gap = 76, bw = 50, at = 0.05 }) => {
  const { t } = useScene();
  return (
    <>
      {Array.from({ length: 9 }, (_, k) => (
        <Box key={k} x={x - 4 * gap + k * gap} y={y} w={bw} h={16 + level * (60 + 90 * Math.abs(Math.sin(t * 8 + k * 0.9)))} r={12} color="teal" at={at + k * 0.04} depth={4} />
      ))}
    </>
  );
};

export default defineEpisode({
  id: "e02",
  timing,
  flags: { neon: true },
  accent: "purple",
  scenes: [
    // 0: Some pop-up camera phones try to retract mid-fall. How do they know?
    ({ at, t }) => (
      <>
        <Float><PopPhone x={500} y={760} up={1 - progress(t, at("retract"), 0.4)} rot={tween(t, at("mid-fall"), 0.6, 0, -8)} /></Float>
        <Arrow from={[880, 380]} to={[880, 900]} at={at("mid-fall")} dur={0.5} color="red" width={16} />
        <Icon name="question" x={860} y={1170} size={190} at={at("how")} />
        <Sfx name="whoosh" at={at("retract")} volume={0.4} />
      </>
    ),
    // 1: Drop it from your hand, and you get about 0.45 seconds before impact.
    ({ at, t }) => {
      const go = at("drop") + 0.15, hit = at("impact") + 0.2;
      return (
        <>
          <Hand x={330} y={190} open={progress(t, go, 0.2)} />
          <PopPhone x={330} y={tween(t, go, hit - go, 520, 1010)} w={220} h={440} up={0} rot={tween(t, go, hit - go, 0, 12)} />
          <Box x={540} y={1280} w={940} h={36} r={18} color="gray" depth={6} />
          <Counter x={790} y={560} size={100} bg="yellow" from={0} to={0.45} dur={hit - go} at={go} format={(n) => `${n.toFixed(2)} s`} />
          <Text x={790} y={780} size={64} at={at("seconds")}>until impact</Text>
          <Burst x={360} y={1240} at={hit} color="red" r={200} />
        </>
      );
    },
    // 2: Now picture a camera sticking out of the top, like a tiny thumb just begging to snap off.
    ({ at, t }) => (
      <Shake at={at("snap")} amp={14}>
        <Float><PopPhone x={540} y={860} up={progress(t, at("camera"), 0.5)} /></Float>
        <Arrow from={[230, 280]} to={[430, 460]} bend={-40} at={at("sticking")} color="yellow" />
        <Text x={260} y={210} size={64} bg="yellow" at={at("thumb")}>tiny thumb</Text>
        <Icon name="warning" x={850} y={520} size={170} at={at("begging")} />
        <Text x={850} y={300} size={88} bg="red" rot={8} at={at("snap")}>SNAP!</Text>
        <Burst x={540} y={480} at={at("snap")} color="red" r={200} />
      </Shake>
    ),
    // 3: Cut the phone open, and the camera sits on a little metal rail.
    ({ at }) => (
      <>
        <Mechanism x={540} y={760} />
        <Arrow from={[160, 400]} to={[920, 400]} at={at("cut")} dur={0.5} color="red" dashed head={false} />
        <Burst x={540} y={400} at={at("open")} color="red" r={180} />
        <Arrow from={[200, 1230]} to={[370, 960]} bend={30} at={at("camera")} color="yellow" />
        <Text x={240} y={1290} size={64} bg="yellow" at={at("sits")}>metal rail</Text>
        <Sfx name="whoosh" at={at("open")} volume={0.4} />
      </>
    ),
    // 4: Beside it is a motor smaller than your fingernail.
    ({ at }) => (
      <>
        <Float amp={6}>
          <Solid x={330} y={820} w={190} h={150} r={28} />
          <Box x={330} y={820} w={190} h={150} r={28} color="orange" depth={6} label="M" labelSize={80} />
          <Box x={330} y={720} w={28} h={60} r={8} color="gray" depth={0} />
        </Float>
        <Text x={330} y={1010} size={64} bg="orange" at={at("motor")}>motor</Text>
        <Move at={at("fingernail")} dur={0.4} dy={-80}>
          <Box x={760} y={880} w={300} h={700} r={150} color="yellow">
            <Box x={150} y={150} w={190} h={220} r={90} color="pink" depth={0} />
          </Box>
        </Move>
        <Text x={760} y={240} size={72} bg="pink" at={at("smaller")}>fingernail</Text>
      </>
    ),
    // 5: That motor spins a thin screw, a worm gear. Whirr.
    ({ at, t }) => (
      <Shake at={at("whirr")} dur={0.8} amp={5}>
        <Mechanism x={460} y={760} phase={turned(t, at("spins"))} />
        <Arrow from={[860, 520]} to={[520, 620]} bend={-50} at={at("screw")} color="yellow" />
        <Text x={830} y={430} size={72} bg="yellow" at={at("worm")}>worm gear</Text>
        <Text x={460} y={1240} size={96} at={at("whirr")}>whirrr</Text>
        <Sfx name="buzz" at={at("whirr")} volume={0.35} />
      </Shake>
    ),
    // 6: The module is threaded onto that screw. Spin it one way, and the camera climbs.
    ({ at, t }) => (
      <>
        <Mechanism x={460} y={800} lift={progress(t, at("spin"), at("climbs") - at("spin") + 0.4)} phase={turned(t, at("spin"))} />
        <Text x={460} y={210} size={72} bg="purple" at={at("module")}>module</Text>
        <Arrow from={[880, 900]} to={[880, 440]} at={at("climbs")} color="green" width={16} />
        <Text x={880} y={1010} size={64} bg="green" at={at("one")}>spin</Text>
      </>
    ),
    // 7: Spin it the other way, and it sinks back inside. Clunk. Flush.
    ({ at, t }) => (
      <>
        <Mechanism x={460} y={800} lift={1 - progress(t, at("spin"), at("clunk") - at("spin"))} phase={-turned(t, at("spin"))} />
        <Arrow from={[880, 440]} to={[880, 900]} at={at("other")} color="red" width={16} />
        <Burst x={460} y={600} at={at("clunk")} color="yellow" r={200} />
        <Text x={460} y={260} size={96} bg="green" at={at("flush")}>FLUSH</Text>
        <Mark kind="check" x={720} y={240} size={120} at={at("flush")} />
        <Sfx name="clunk" at={at("clunk")} />
      </>
    ),
    // 8: Next to it, a chip called an accelerometer checks your phone's motion many times every second.
    ({ at }) => (
      <>
        <Mechanism x={540} y={620} s={0.7} chipAt={0.05} />
        <Chip x={540} y={1030} s={1.4} at={at("chip")} />
        <Arrow from={[700, 1000]} to={[690, 830]} bend={40} at={at("chip")} color="yellow" />
        <Text x={540} y={1230} size={72} bg="green" at={at("accelerometer")}>accelerometer</Text>
        <Wave x={540} y={200} at={at("checks")} />
        <Sfx name="tick" at={at("checks")} volume={0.4} />
      </>
    ),
    // 9: But here's the part everybody gets wrong. It's not a spring-loaded toaster.
    ({ at, t }) => (
      <Shake at={at("wrong")} amp={14}>
        <Text x={540} y={260} size={110} bg="red" color="white" at={at("wrong")}>WRONG</Text>
        <Box x={430} y={tween(t, at("spring-loaded"), 0.25, 760, 600)} w={190} h={230} r={40} color="orange" />
        <Box x={650} y={tween(t, at("spring-loaded") + 0.06, 0.25, 760, 600)} w={190} h={230} r={40} color="orange" />
        <Solid x={540} y={900} w={580} h={340} r={70} />
        <Box x={540} y={900} w={580} h={340} r={70} color="gray" />
        <Box x={870} y={880} w={60} h={110} r={20} color="red" depth={4} />
        <Mark kind="cross" x={540} y={900} size={200} at={at("toaster")} />
        <Sfx name="error" at={at("wrong")} volume={0.4} />
      </Shake>
    ),
    // 10: When you drop the phone, the accelerometer feels free-fall. Everything suddenly reads close to zero.
    ({ at, t }) => (
      <>
        <PopPhone x={260} y={tween(t, at("drop"), 1.6, 560, 860)} w={240} h={480} up={1} rot={tween(t, at("drop"), 1.6, 0, -14)} />
        <Chip x={780} y={420} s={1.4} />
        <Wave x={780} y={680} gap={50} bw={34} level={1 - progress(t, at("reads"), 0.6)} />
        <Counter x={780} y={900} size={100} bg="card" from={1} to={0} dur={0.6} at={at("reads")} format={(n) => `${n.toFixed(1)} g`} />
        <Text x={540} y={1240} size={96} bg="red" color="white" at={at("free-fall")}>FREE-FALL</Text>
      </>
    ),
    // 11: Nope. The software reverses the motor, pulling the camera down in a fraction of a second.
    ({ at, t }) => (
      <>
        <Mechanism x={440} y={800} lift={1 - progress(t, at("pulling"), 0.3)} phase={-turned(t, at("reverses"), 700)} />
        <Mark kind="cross" x={440} y={210} size={140} at={at("nope")} />
        <Arrow from={[860, 440]} to={[860, 900]} at={at("pulling")} dur={0.3} color="red" width={16} />
        <Text x={860} y={1030} size={80} bg="yellow" at={at("fraction")}>{"< 1 s"}</Text>
        <Text x={440} y={1260} size={72} bg="purple" at={at("reverses")}>reverse!</Text>
        <Sfx name="error" at={at("nope")} volume={0.35} />
        <Sfx name="whoosh" at={at("pulling")} volume={0.4} />
      </>
    ),
    // 12: Phone makers say this protects the camera, because the part that sticks out is the part that breaks.
    ({ at }) => (
      <Shake at={at("breaks")} amp={12}>
        <Float><PopPhone x={500} y={820} up={1} /></Float>
        <Mark kind="check" x={840} y={720} size={150} at={at("protects")} />
        <Arrow from={[860, 300]} to={[600, 420]} bend={40} at={at("sticks")} color="yellow" />
        <Text x={830} y={220} size={64} bg="yellow" at={at("sticks")}>sticks out</Text>
        <Icon name="warning" x={200} y={420} size={170} at={at("breaks")} />
        <Burst x={500} y={420} at={at("breaks")} color="red" r={180} />
      </Shake>
    ),
    // 13: Not always. A short fall can be over before the camera is fully back in. Gravity doesn't wait.
    ({ at, t }) => {
      const go = at("short"), hit = at("over") + 0.1;
      return (
        <>
          <Mark kind="cross" x={820} y={260} size={140} />
          <PopPhone x={360} y={tween(t, go, hit - go, 520, 1000)} w={240} h={480} up={1 - 0.6 * progress(t, go, hit - go)} rot={tween(t, go, hit - go, 0, -10)} />
          <Box x={540} y={1300} w={940} h={36} r={18} color="gray" depth={6} />
          <Burst x={360} y={1270} at={hit} color="red" r={200} />
          <Bar x={780} y={560} w={420} h={120} value={0.6} dur={hit - go} at={go} color="purple" />
          <Text x={780} y={430} size={60} at={go}>back in</Text>
          <Text x={780} y={700} size={64} at={at("fully")}>not fully!</Text>
          <Arrow from={[800, 820]} to={[800, 1150]} at={at("gravity")} color="red" width={16} />
          <Text x={800} y={1220} size={72} bg="red" color="white" at={at("gravity")}>gravity</Text>
          <Sfx name="clunk" at={hit} volume={0.5} />
        </>
      );
    },
    // 14: And the second you let go, your phone   (loops into line 0: "Some pop-up camera phones try to retract mid-fall...")
    ({ at }) => (
      <>
        <Float><PopPhone x={500} y={760} up={1} /></Float>
        <Arrow from={[880, 380]} to={[880, 900]} at={at("go")} dur={0.5} color="red" width={16} />
      </>
    ),
  ],
});
