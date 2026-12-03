// e00 "Why does your charger get warm?" — the REFERENCE episode. Copy its patterns:
// one scene per line, main prop visible from t=0.05, extra props timed to words with at("word"),
// a recurring hero prop (the charger) so the video feels like one story, art kept above y=1380.
import React from "react";
import { Arrow, Box, defineEpisode, Icon, Mark, Move, Person, Phone, Sfx, Shake, Text, Float, Burst, useScene, wobble } from "../lib/define";
import timing from "../timing/e00.json";

// A local prop built from kit pieces: the wall charger (a white brick with two prongs).
const Charger: React.FC<{ x: number; y: number; s?: number; color?: string; label?: string; at?: number }> = ({ x, y, s = 1.35, color = "white", label, at = 0.05 }) => (
  <>
    <Box x={x - 45 * s} y={y - 190 * s} w={34 * s} h={90 * s} r={8} color="gray" at={at} depth={6} />
    <Box x={x + 45 * s} y={y - 190 * s} w={34 * s} h={90 * s} r={8} color="gray" at={at} depth={6} />
    <Box x={x} y={y} w={300 * s} h={300 * s} r={48 * s} color={color} at={at} label={label} labelSize={64 * s} />
  </>
);

// Heat waves that keep rising while visible.
const Heat: React.FC<{ x: number; y: number; at: number; size?: number }> = ({ x, y, at, size = 170 }) => {
  const { t } = useScene();
  return <Icon name="heat" color="red" x={x} y={y + wobble(t, 10, 1.2)} size={size} at={at} />;
};

export default defineEpisode({
  id: "e00",
  timing,
  accent: "orange",
  chapters: [{ line: 0, title: "The mystery" }, { line: 1, title: "Inside the brick" }, { line: 5, title: "Should you worry?" }],
  scenes: [
    // 0: Your phone charger gets warm, and it's not broken.
    ({ at }) => (
      <>
        <Float><Charger x={540} y={760} /></Float>
        <Heat x={540} y={360} at={at("warm")} size={200} />
        <Mark kind="check" x={790} y={1000} size={170} at={at("not")} />
        <Sfx name="pop" at={at("not")} />
      </>
    ),
    // 1: The wall socket gives it a high voltage, but your phone only wants about 5V.
    ({ at }) => (
      <>
        <Icon name="socket" color="white" x={250} y={560} size={320} />
        <Text x={250} y={820} size={80} bg="red" at={at("high")}>HIGH</Text>
        <Arrow from={[430, 600]} to={[640, 720]} bend={-60} at={at("but")} color="red" />
        <Phone x={830} y={780} w={340} h={680} at={at("phone")}>
          <Text x={148} y={310} size={130} at={at("5V")}>5V</Text>
        </Phone>
        <Sfx name="ding" at={at("5V")} />
      </>
    ),
    // 2: So the charger chops that power up thousands of times every second, and squeezes it down.
    ({ at, t }) => (
      <>
        <Charger x={540} y={600} s={1} />
        <Box x={160} y={700} w={150} h={420} color="red" at={0.05} label="IN" labelSize={60} />
        {Array.from({ length: 6 }, (_, k) => (
          <Box key={k} x={330 + k * 84} y={1000} w={56} h={100 + 60 * Math.abs(Math.sin(t * 9 + k))} r={12} color="yellow" at={at("chops") + k * 0.05} depth={6} />
        ))}
        <Text x={540} y={1210} size={72} bg="yellow" at={at("thousands")}>1000s / second</Text>
        <Box x={910} y={800} w={150} h={150} color="green" at={at("squeezes")} label="5V" labelSize={60} />
        <Sfx name="whoosh" at={at("squeezes")} />
      </>
    ),
    // 3: No converter is perfect. A little energy slips out as heat.
    ({ at }) => (
      <>
        <Charger x={360} y={740} s={1.1} />
        <Mark kind="cross" x={520} y={540} size={120} at={at("perfect")} />
        <Arrow from={[520, 760]} to={[820, 760]} at={at("energy")} color="green" />
        <Icon name="bolt" x={900} y={760} size={150} at={at("energy")} />
        <Heat x={360} y={330} at={at("slips")} size={170} />
        <Text x={360} y={1150} size={64} bg="card" at={at("heat")}>lost as heat</Text>
      </>
    ),
    // 4: Fast chargers push more power, so more of it leaks out as warmth.
    ({ at }) => (
      <Shake at={at("leaks")} amp={10}>
        <Charger x={540} y={800} s={1.35} color="orange" label="FAST" />
        {[-1, 0, 1].map((k) => <Icon key={k} name="bolt" x={540 + k * 220} y={1180} size={150} at={at("power") + 0.08 * (k + 1)} />)}
        {[-1, 0, 1].map((k) => <Heat key={k} x={540 + k * 210} y={330} at={at("leaks") + 0.1 * (k + 1)} size={150} />)}
        <Burst x={540} y={780} at={at("leaks")} color="red" r={260} />
      </Shake>
    ),
    // 5: Warm is normal. Too hot to hold? Unplug it.
    ({ at }) => (
      <>
        <Heat x={270} y={500} at={0.05} size={200} />
        <Mark kind="check" x={270} y={780} size={180} at={at("normal")} />
        <Person x={780} y={720} size={1.3} mood="shock" color="purple" at={at("Too")} />
        <Icon name="warning" x={780} y={330} size={170} at={at("hot")} />
        <Move at={at("Unplug")} dur={0.35} dy={-120}>
          <Icon name="plug" x={540} y={1170} size={170} color="white" at={at("Unplug")} />
        </Move>
        <Sfx name="click" at={at("Unplug") + 0.2} />
      </>
    ),
    // 6: And that's exactly why   (loops into line 0: "...your phone charger gets warm")
    ({ at }) => (
      <>
        <Float><Charger x={540} y={760} /></Float>
        <Icon name="question" x={850} y={420} size={200} at={at("why")} />
      </>
    ),
  ],
});
