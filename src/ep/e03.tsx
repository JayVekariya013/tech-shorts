// e03 "Why is liquid metal safe inside a PS5 but can wreck your laptop?"
// Hero prop: a drop of liquid metal (a shiny silver blob). Friends: a box-world PS5, an open laptop,
// a CPU seen from above (with its metal layer), aluminium (foil, heatsink) and the foam "wall" ring.
import React from "react";
import { Arrow, Bar, Box, Burst, Counter, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, progress, tween, usePop, useScene, useTheme } from "../lib/define";
import { boxStyle } from "../lib/theme";
import timing from "../timing/e03.json";

const METAL = "#A9B8CC"; // liquid metal (bluish silver)
const FOIL = "#E3E6EB"; // aluminium

// The hero: a drop of liquid metal. s = width in px. squash 0..1 flattens it into a puddle.
const Drop: React.FC<{ x: number; y: number; s?: number; squash?: number; at?: number; out?: number }> = ({ x, y, s = 200, squash = 0, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out);
  if (sc <= 0.001) return null;
  const w = s * (1 + squash * 0.3), h = s * 0.78 * (1 - squash * 0.3);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${sc})`, borderRadius: "50% 50% 46% 46% / 62% 62% 38% 38%", ...boxStyle(th, METAL, Math.max(4, s * 0.04)) }}>
      <div style={{ position: "absolute", left: w * 0.18, top: h * 0.16, width: w * 0.26, height: h * 0.2, borderRadius: "50%", background: "#fff", transform: "rotate(-18deg)" }} />
      <div style={{ position: "absolute", left: w * 0.5, top: h * 0.18, width: w * 0.08, height: h * 0.1, borderRadius: "50%", background: "#fff" }} />
    </div>
  );
};

// A flat layer of liquid metal (on a chip die).
const Slab: React.FC<{ x: number; y: number; w: number; at?: number }> = ({ x, y, w, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={w} r={w * 0.22} color={METAL} at={at} depth={0}>
    <div style={{ position: "absolute", left: w * 0.14, top: w * 0.12, width: w * 0.3, height: w * 0.14, borderRadius: "50%", background: "#fff", transform: "rotate(-20deg)" }} />
  </Box>
);

// The PS5 standing up: black core between two white wings, blue light strip.
const PS5: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x} y={y} w={120 * s} h={600 * s} r={30 * s} color="black" at={at} depth={8} />
    <Box x={x - 95 * s} y={y} w={110 * s} h={660 * s} r={50 * s} color="white" at={at} />
    <Box x={x + 95 * s} y={y} w={110 * s} h={660 * s} r={50 * s} color="white" at={at} />
    <Box x={x} y={y - 200 * s} w={16 * s} h={110 * s} r={8} color="blue" at={at} depth={0} />
  </>
);

// An open laptop seen from the front. y is the centre of the base.
const Laptop: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x} y={y - 165 * s} w={440 * s} h={300 * s} r={24 * s} color="black" at={at}>
      <Box x={220 * s - 8} y={150 * s - 8} w={380 * s} h={240 * s} r={12 * s} color="blue" at={at} depth={0} />
    </Box>
    <Box x={x} y={y} w={540 * s} h={50 * s} r={25 * s} color="gray" at={at} depth={8} />
  </>
);

// A CPU from above: teal substrate, gray die, optional liquid-metal layer on the die.
const CPU: React.FC<{ x: number; y: number; s?: number; metal?: boolean; at?: number }> = ({ x, y, s = 1, metal = true, at = 0.05 }) => (
  <>
    <Box x={x} y={y} w={300 * s} h={300 * s} r={22 * s} color="teal" at={at} depth={8} />
    <Box x={x} y={y} w={180 * s} h={180 * s} r={14 * s} color="gray" at={at} depth={0} />
    {metal && <Slab x={x} y={y} w={140 * s} at={at} />}
  </>
);

// A motherboard: green board, copper traces, RAM sticks, a few capacitors and the CPU.
const Board: React.FC<{ x: number; y: number; w: number; h: number; at?: number; metal?: boolean }> = ({ x, y, w, h, at = 0.05, metal = true }) => (
  <>
    <Box x={x} y={y} w={w} h={h} r={30} color="green" at={at}>
      {[0.22, 0.8].map((f) => <Box key={f} x={w / 2} y={h * f} w={w - 60} h={12} r={6} color="orange" at={at} depth={0} />)}
      {[0.12, 0.88].map((f) => <Box key={f} x={w * f} y={h / 2} w={12} h={h - 60} r={6} color="orange" at={at} depth={0} />)}
    </Box>
    {[0, 1].map((k) => <Box key={k} x={x + w * 0.3 + k * 70} y={y - h * 0.02} w={46} h={h * 0.5} r={8} color="black" at={at} depth={6} />)}
    {[0, 1, 2].map((k) => <Box key={k} x={x - w * 0.34 + k * 70} y={y + h * 0.3} w={48} h={48} r={24} color="yellow" at={at} depth={4} />)}
    <CPU x={x - w * 0.08} y={y - h * 0.05} s={h / 900} metal={metal} at={at} />
  </>
);

// An aluminium heatsink: fins on a base. y is the centre of the base.
const Heatsink: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => (
  <>
    {Array.from({ length: 8 }, (_, k) => <Box key={k} x={x - 280 + k * 80} y={y - 150} w={44} h={300} r={10} color={FOIL} at={at + k * 0.03} depth={6} />)}
    <Box x={x} y={y} w={680} h={90} r={20} color={FOIL} at={at} />
  </>
);

// An outlined ring (the foam gasket / sealed wall).
const Ring: React.FC<{ x: number; y: number; w: number; h: number; r?: number; color?: string; thick?: number; at?: number; out?: number }> = ({ x, y, w, h, r = 40, color = "orange", thick = 30, at = 0.05, out }) => {
  const th = useTheme(), s = usePop(at, out);
  if (s <= 0.001) return null;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: r, transform: `scale(${s})`, border: `${thick}px solid ${color}`, boxShadow: `0 0 0 ${th.stroke}px ${th.ink}, inset 0 0 0 ${th.stroke}px ${th.ink}` }} />;
};

// Rotates its children around (x, y).
const Tilt: React.FC<{ x: number; y: number; deg: number; children: React.ReactNode }> = ({ x, y, deg, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `rotate(${deg}deg)`, transformOrigin: `${x}px ${y}px` }}>{children}</div>
);

// Aluminium grains under a microscope. seep 0..1 = gallium flowing into the gaps, crack 0..1 = grains falling apart.
const rnd = (k: number) => { const v = Math.sin(k * 91.7 + 3.1) * 43758.5; return (v - Math.floor(v)) * 2 - 1; };
const Grains: React.FC<{ x: number; y: number; seep: number; crack: number }> = ({ x, y, seep, crack }) => {
  const cols = 6, rows = 4, c = 128, g = 20, W = cols * c + (cols - 1) * g, H = rows * c + (rows - 1) * g;
  return (
    <>
      <div style={{ position: "absolute", left: x - W / 2, top: y - H / 2, width: W * seep, height: H, background: METAL, borderRadius: 16 }} />
      {Array.from({ length: cols * rows }, (_, k) => {
        const cc = k % cols, rr = Math.floor(k / cols);
        return <Box key={k} x={x - W / 2 + c / 2 + cc * (c + g) + rnd(k) * crack * 30} y={y - H / 2 + c / 2 + rr * (c + g) + rnd(k + 50) * crack * 30 + crack * crack * rr * 20}
          w={c} h={c} r={18} color={FOIL} rot={rnd(k + 99) * crack * 16} depth={6} />;
      })}
    </>
  );
};

export default defineEpisode({
  id: "e03",
  timing,
  flags: { progress: true, chapters: true },
  accent: "teal",
  chapters: [{ line: 0, title: "The mystery" }, { line: 3, title: "Two dangers" }, { line: 9, title: "The PS5 trick" }],
  scenes: [
    // 0: Sony put liquid metal in every PS5, so why do laptop techs say NEVER use it?
    ({ at }) => (
      <>
        <Float amp={8}><Drop x={540} y={330} s={220} /></Float>
        <PS5 x={270} y={840} />
        <Laptop x={790} y={1000} />
        <Text x={270} y={1260} size={64} bg="blue" color="white" at={at("PS5")}>PS5</Text>
        <Mark kind="check" x={420} y={530} size={120} at={at("PS5")} />
        <Text x={790} y={1260} size={64} bg="card" at={at("laptop")}>laptop</Text>
        <Text x={790} y={570} size={96} bg="red" color="white" rot={-6} at={at("never")}>NEVER</Text>
        <Mark kind="cross" x={790} y={830} size={150} at={at("never")} />
        <Sfx name="error" at={at("never")} volume={0.4} />
      </>
    ),
    // 1: Picture a silver drop that rolls around like water, except it's solid metal melted down.
    ({ at, t }) => (
      <>
        <Drop x={540 + 200 * Math.sin(t * 2.2)} y={600} s={340} squash={0.25 + 0.25 * Math.cos(t * 4.4)} />
        <Text x={540} y={280} size={72} bg="teal" at={at("water")}>like water</Text>
        <Box x={540} y={1100} w={400} h={160} r={24} color={METAL} label="METAL" labelSize={72} at={at("solid")} />
        <Icon name="heat" color="red" x={250} y={1100} size={160} at={at("melted")} />
        <Icon name="heat" color="red" x={830} y={1100} size={160} at={at("melted") + 0.1} />
        <Arrow from={[540, 1000]} to={[540, 790]} at={at("melted")} color="red" width={14} />
      </>
    ),
    // 2: Now picture that drop rolling across your laptop's motherboard.
    ({ at, t }) => (
      <>
        <Board x={540} y={720} w={900} h={680} />
        <Drop x={tween(t, at("rolling"), 2, 160, 900)} y={1000} s={150} squash={0.2 + 0.2 * Math.sin(t * 9)} />
        <Text x={540} y={1240} size={72} bg="green" at={at("motherboard")}>motherboard</Text>
        <Icon name="warning" x={880} y={250} size={140} at={at("motherboard")} />
      </>
    ),
    // 3: Liquid metal is mostly gallium, which melts near [thirty|30] degrees Celsius.
    ({ at, t }) => (
      <>
        <Float amp={8}><Drop x={540} y={470} s={300} squash={0.8 * progress(t, at("melts"), 0.8)} /></Float>
        <Box x={290} y={960} w={300} h={300} r={30} color="teal" label="Ga" labelSize={150} at={at("gallium")} />
        <Text x={290} y={1200} size={60} at={at("gallium")}>gallium</Text>
        <Counter x={780} y={930} size={120} bg="yellow" from={0} to={30} dur={0.6} at={at("30")} format={(n) => `${Math.round(n)}°C`} />
        <Icon name="heat" color="red" x={780} y={1140} size={150} at={at("melts")} />
      </>
    ),
    // 4: Put one drop on aluminum foil and walk away.
    ({ at, t }) => {
      const land = at("drop") + 0.35;
      return (
        <>
          <Box x={540} y={1010} w={820} h={320} r={20} color={FOIL}>
            {[0.2, 0.45, 0.7].map((f) => <Box key={f} x={820 * f} y={160} w={10} h={260} r={5} color="gray" rot={25} at={0.05} depth={0} />)}
          </Box>
          <Drop x={540} y={tween(t, at("drop"), 0.35, 280, 800)} s={180} squash={0.4 * progress(t, land, 0.25)} />
          <Burst x={540} y={830} at={land} color="teal" r={160} />
          <Text x={540} y={1260} size={64} bg="card" at={at("aluminum")}>aluminum foil</Text>
          <Move at={at("walk")} dur={0.8} dx={420}>
            <Person x={860} y={460} size={0.8} color="purple" mood="neutral" />
          </Move>
        </>
      );
    },
    // 5: The gallium creeps between the metal's grains, and the foil turns brittle and crumbly. Crunch.
    ({ at, t }) => (
      <Shake at={at("crunch")} amp={16}>
        <Grains x={540} y={720} seep={progress(t, at("creeps"), 1.6)} crack={0.5 * progress(t, at("brittle"), 0.8) + 0.5 * progress(t, at("crunch"), 0.3)} />
        <Drop x={190} y={320} s={150} out={at("turns")} />
        <Text x={700} y={300} size={64} bg="card" at={at("grains")} out={at("crunch")}>grains</Text>
        <Text x={540} y={1180} size={88} bg="orange" at={at("brittle")}>BRITTLE</Text>
        <Text x={540} y={290} size={110} bg="red" color="white" at={at("crunch")}>CRUNCH!</Text>
        <Burst x={540} y={720} at={at("crunch")} color="red" r={260} />
        <Sfx name="clunk" at={at("crunch")} volume={0.6} />
      </Shake>
    ),
    // 6: Some laptop heatsinks are aluminum, so researchers and repair techs treat that as the main danger.
    ({ at }) => (
      <>
        <Heatsink x={540} y={640} />
        <Text x={540} y={800} size={64} bg="card" at={at("aluminum")}>aluminum</Text>
        <Person x={240} y={1100} size={0.8} color="purple" mood="neutral" at={at("researchers")} />
        <Person x={840} y={1100} size={0.8} color="orange" mood="neutral" at={at("techs")} />
        <Icon name="warning" x={540} y={1090} size={200} at={at("danger")} />
        <Text x={540} y={250} size={80} bg="red" color="white" at={at("main")}>MAIN DANGER</Text>
      </>
    ),
    // 7: Second problem: it conducts electricity. One runny drop bridging two chip contacts, and zzzt. Short circuit.
    ({ at, t }) => (
      <Shake at={at("zzzt")} dur={0.6} amp={14}>
        <Text x={540} y={250} size={72} bg="yellow">PROBLEM 2</Text>
        {[-2, -1, 0, 1, 2].map((k) => (
          <React.Fragment key={k}>
            <Box x={540 + k * 90} y={430} w={44} h={90} r={8} color="gray" depth={4} />
            <Box x={540 + k * 90} y={810} w={44} h={90} r={8} color="gray" depth={4} />
          </React.Fragment>
        ))}
        <Box x={540} y={620} w={480} h={320} r={24} color="black" />
        <Icon name="bolt" x={890} y={560} size={160} at={at("electricity")} />
        <Drop x={tween(t, at("runny"), at("bridging") - at("runny") + 0.3, 960, 585)} y={850} s={130} at={at("runny")} />
        <Burst x={585} y={850} at={at("zzzt")} color="yellow" r={200} />
        <Icon name="bolt" x={585} y={1010} size={170} at={at("zzzt")} />
        <Text x={540} y={1210} size={88} bg="red" color="white" at={at("short")}>SHORT CIRCUIT</Text>
        <Sfx name="buzz" at={at("zzzt")} volume={0.5} />
      </Shake>
    ),
    // 8: Normal paste just sits there. Liquid metal slides.
    ({ at, t }) => {
      const deg = tween(t, 0.05, 0.6, 0, 22);
      return (
        <>
          <Tilt x={290} y={760} deg={deg}>
            <Box x={290} y={760} w={380} h={60} r={14} color="teal" />
            <Box x={290} y={705} w={170} h={60} r={30} color="gray" depth={4} />
          </Tilt>
          <Tilt x={790} y={760} deg={deg}>
            <Box x={790} y={760} w={380} h={60} r={14} color="teal" />
            <Drop x={790 + tween(t, at("slides"), 0.6, 0, 300)} y={680} s={130} />
          </Tilt>
          <Text x={290} y={1040} size={64} bg="card" at={at("paste")}>paste</Text>
          <Mark kind="check" x={290} y={1210} size={120} at={at("sits")} />
          <Text x={790} y={1040} size={64} bg="card" at={at("liquid")}>liquid metal</Text>
          <Mark kind="cross" x={790} y={1210} size={120} at={at("slides")} />
          <Sfx name="whoosh" at={at("slides")} volume={0.4} />
        </>
      );
    },
    // 9: But here's the part everybody gets wrong.
    ({ at, t }) => (
      <Shake at={at("wrong")} amp={14}>
        <Float><Drop x={540} y={520} s={260} /></Float>
        <Person x={200} y={760} size={1.25} color="blue" mood={t > at("wrong") ? "shock" : "neutral"} />
        <Person x={880} y={760} size={1.25} color="green" mood={t > at("wrong") ? "shock" : "neutral"} />
        <Text x={540} y={1120} size={120} bg="red" color="white" at={at("wrong")}>WRONG</Text>
        <Sfx name="error" at={at("wrong")} volume={0.4} />
      </Shake>
    ),
    // 10: Liquid metal isn't just better thermal paste. It's a conductive metal that eats aluminum and can leak onto the board.
    ({ at, t }) => (
      <>
        <Float amp={8}><Drop x={540} y={540} s={260} /></Float>
        <Text x={470} y={260} size={72} bg="card" at={at("better")}>better paste?</Text>
        <Mark kind="cross" x={880} y={260} size={110} at={at("paste")} />
        <Box x={200} y={960} w={280} h={280} r={30} color="card" at={at("conductive")} />
        <Icon name="bolt" x={200} y={960} size={190} at={at("conductive") + 0.1} />
        <Text x={200} y={1180} size={56} at={at("conductive")}>conducts</Text>
        <Box x={540} y={960} w={280} h={280} r={30} color="card" at={at("eats")} />
        <Box x={540} y={960} w={180} h={180} r={20} color={FOIL} label="Al" labelSize={90} at={at("eats") + 0.1} depth={6} />
        <Mark kind="cross" x={630} y={870} size={90} at={at("aluminum")} />
        <Text x={540} y={1180} size={56} at={at("eats")}>eats Al</Text>
        <Box x={880} y={960} w={280} h={280} r={30} color="card" at={at("leak")} />
        <Box x={880} y={1010} w={200} h={120} r={16} color="green" at={at("leak")} depth={6} />
        <Drop x={880} y={tween(t, at("leak"), 0.5, 880, 940)} s={90} squash={0.5 * progress(t, at("leak") + 0.4, 0.3)} at={at("leak")} />
        <Text x={880} y={1180} size={56} at={at("leak")}>leaks</Text>
      </>
    ),
    // 11: So Sony built a fence. A foam ring squeezes around the chip, and a sealed barrier traps the metal in place.
    ({ at, t }) => {
      const ring = tween(t, at("squeezes"), 0.5, 520, 400);
      return (
        <>
          <CPU x={540} y={720} s={2} />
          <Ring x={540} y={720} w={ring} h={ring} color="#FF8A3D" thick={34} at={at("foam")} />
          <Ring x={540} y={720} w={570} h={570} r={50} color="#4C7BFF" thick={22} at={at("sealed")} />
          <Text x={540} y={250} size={88} bg="yellow" at={at("fence")}>FENCE</Text>
          <Text x={290} y={1210} size={64} bg="orange" at={at("foam")}>foam ring</Text>
          <Text x={800} y={1210} size={64} bg="blue" color="white" at={at("sealed")}>sealed</Text>
          <Icon name="lock" x={560} y={1210} size={110} at={at("traps")} />
          <Burst x={540} y={720} at={at("traps")} color="green" r={320} />
          <Sfx name="click" at={at("traps")} />
        </>
      );
    },
    // 12: It touches nickel-plated copper, which gallium attacks less than aluminum.
    ({ at }) => (
      <>
        <Box x={540} y={520} w={720} h={150} r={20} color="orange" label="copper" labelSize={64} />
        <Box x={540} y={425} w={720} h={40} r={12} color={FOIL} at={at("nickel-plated")} depth={4} />
        <Drop x={540} y={318} s={210} />
        <Text x={860} y={300} size={64} bg="card" at={at("nickel-plated")}>nickel</Text>
        <Text x={540} y={690} size={60} at={at("gallium")}>gallium attack</Text>
        <Text x={150} y={830} size={72} at={at("attacks")}>Ni</Text>
        <Bar x={600} y={830} w={640} h={100} value={0.25} color="green" at={at("attacks")} />
        <Mark kind="check" x={985} y={830} size={100} at={at("less")} />
        <Text x={150} y={1030} size={72} at={at("aluminum")}>Al</Text>
        <Bar x={600} y={1030} w={640} h={100} value={0.95} color="red" at={at("aluminum")} />
      </>
    ),
    // 13: Take away that barrier, put it in a laptop, tilt it, and clunk. Your board could be toast.
    ({ at, t }) => {
      const go = at("tilt") + 0.2, hit = at("clunk");
      return (
        <Shake at={hit} amp={16}>
          <Text x={540} y={250} size={72} bg="card" at={at("laptop")}>in a laptop</Text>
          <Tilt x={540} y={760} deg={tween(t, at("tilt"), 0.4, 0, -12)}>
            <Box x={540} y={760} w={900} h={600} r={40} color="gray" />
            <Board x={540} y={760} w={820} h={520} metal={false} />
            <Ring x={470} y={735} w={250} h={250} color="#4C7BFF" thick={20} out={at("away")} />
            <Drop x={tween(t, go, hit - go, 470, 220)} y={tween(t, go, hit - go, 735, 900)} s={120} squash={0.4 * progress(t, hit, 0.2)} />
          </Tilt>
          <Burst x={220} y={950} at={hit} color="red" r={200} />
          <Icon name="heat" color="red" x={260} y={790} size={150} at={at("toast")} />
          <Text x={560} y={1250} size={110} bg="red" color="white" at={at("toast")}>TOAST</Text>
          <Sfx name="whoosh" at={at("away")} volume={0.4} />
          <Sfx name="clunk" at={hit} volume={0.6} />
        </Shake>
      );
    },
    // 14: Same metal, totally different design. The real secret isn't the metal, it's the wall around it, which is why
    //     (loops into line 0: "Sony put liquid metal in every PS5...")
    ({ at }) => (
      <>
        <Float amp={8}><Drop x={540} y={330} s={220} /></Float>
        <PS5 x={270} y={840} />
        <Laptop x={790} y={1000} />
        <FadeIn out={at("why")}>
          <Arrow from={[440, 400]} to={[330, 500]} at={at("same")} color="teal" />
          <Arrow from={[640, 400]} to={[760, 640]} at={at("same")} color="teal" />
          <Mark kind="check" x={420} y={530} size={120} at={at("design")} />
          <Mark kind="cross" x={790} y={830} size={150} at={at("design")} />
          <Ring x={540} y={330} w={330} h={270} r={120} color="#22B8CF" thick={26} at={at("wall")} />
          <Burst x={540} y={330} at={at("wall")} color="teal" r={240} />
        </FadeIn>
        <Sfx name="ding" at={at("wall")} volume={0.5} />
      </>
    ),
  ],
});
