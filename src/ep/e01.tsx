// e01 "How does your charger know how much power a USB-C cable can take?"
// Hero prop: the USB-C cable (plug up, cord hanging down), plus the e-marker chip found inside its plug.
import React from "react";
import { Arrow, Bar, Box, Bubble, Burst, Counter, defineEpisode, Float, Icon, Mark, Move, Person, Phone, Sfx, Shake, Text, useScene, wobble } from "../lib/define";
import timing from "../timing/e01.json";

// The hero: a USB-C plug seen from the side. y is the centre of the plug housing; the cord hangs below it.
const Cable: React.FC<{ x: number; y: number; s?: number; color?: string; cord?: number; thin?: boolean; at?: number }> = ({ x, y, s = 1, color = "white", cord = 500, thin, at = 0.05 }) => (
  <>
    <Box x={x} y={y + 96 * s + cord / 2} w={(thin ? 22 : 48) * s} h={cord} r={12} color={color} at={at} depth={6} />
    <Box x={x} y={y - 136 * s} w={124 * s} h={72 * s} r={30 * s} color="gray" at={at} depth={6} />
    <Box x={x} y={y} w={190 * s} h={210 * s} r={40 * s} color={color} at={at} />
  </>
);

// The e-marker: a little black chip with legs.
const Chip: React.FC<{ x: number; y: number; s?: number; color?: string; at?: number }> = ({ x, y, s = 1, color = "black", at = 0.05 }) => (
  <>
    {[-1, 0, 1].map((k) => (
      <React.Fragment key={k}>
        <Box x={x - 76 * s} y={y + k * 30 * s} w={34 * s} h={16 * s} r={4} color="gray" at={at} depth={0} />
        <Box x={x + 76 * s} y={y + k * 30 * s} w={34 * s} h={16 * s} r={4} color="gray" at={at} depth={0} />
      </React.Fragment>
    ))}
    <Box x={x} y={y} w={130 * s} h={116 * s} r={16 * s} color={color} at={at} depth={6} label="e" labelColor="white" labelSize={70 * s} />
  </>
);

// The plug cut open: metal tip on top, the shell with its wires showing, the cord below.
const WIRES = ["red", "green", "blue", "yellow"];
const OpenPlug: React.FC<{ x: number; y: number; s?: number; color?: string; at?: number }> = ({ x, y, s = 1, color = "white", at = 0.05 }) => (
  <>
    <Box x={x} y={y + 230 * s + 110} w={64 * s} h={220} r={12} color={color} at={at} depth={6} />
    <Box x={x} y={y - 290 * s} w={220 * s} h={110 * s} r={36 * s} color="gray" at={at} depth={6} />
    <Box x={x} y={y} w={380 * s} h={470 * s} r={48 * s} color={color} at={at}>
      <Box x={190 * s} y={235 * s} w={300 * s} h={390 * s} r={30 * s} color="card" at={at} depth={0}>
        {WIRES.map((c, k) => <Box key={c} x={60 * s + k * 60 * s} y={195 * s} w={26 * s} h={390 * s} r={8} color={c} at={at} depth={0} />)}
      </Box>
    </Box>
  </>
);

// The wall charger from e00 (a brick with two prongs), smaller.
const Charger: React.FC<{ x: number; y: number; s?: number; color?: string; label?: string; at?: number }> = ({ x, y, s = 1, color = "white", label, at = 0.05 }) => (
  <>
    <Box x={x - 45 * s} y={y - 190 * s} w={34 * s} h={90 * s} r={8} color="gray" at={at} depth={6} />
    <Box x={x + 45 * s} y={y - 190 * s} w={34 * s} h={90 * s} r={8} color="gray" at={at} depth={6} />
    <Box x={x} y={y} w={300 * s} h={300 * s} r={48 * s} color={color} at={at} label={label} labelSize={64 * s} />
  </>
);

// Heat waves that keep rising while visible.
const Heat: React.FC<{ x: number; y: number; at: number; size?: number }> = ({ x, y, at, size = 160 }) => {
  const { t } = useScene();
  return <Icon name="heat" color="red" x={x} y={y + wobble(t, 10, 1.2)} size={size} at={at} />;
};

export default defineEpisode({
  id: "e01",
  timing,
  accent: "blue",
  scenes: [
    // 0: Two USB-C cables look identical, but one can carry 240 watts and one stops at 60. How does your charger know?
    ({ at }) => (
      <>
        <Float><Cable x={300} y={560} s={1.3} cord={620} /></Float>
        <Float amp={8} speed={0.6}><Cable x={780} y={560} s={1.3} cord={620} /></Float>
        <Text x={300} y={230} size={84} bg="green" at={at("240")}>240 W</Text>
        <Text x={780} y={230} size={84} bg="orange" at={at("60")}>60 W</Text>
        <Icon name="question" x={540} y={960} size={200} at={at("how")} />
        <Sfx name="pop" at={at("how")} />
      </>
    ),
    // 1: Picture plugging a fat laptop charger into a skinny little cable.
    ({ at }) => (
      <>
        <Box x={540} y={470} w={600} h={340} r={56} color="purple" label="LAPTOP CHARGER" labelSize={70} labelColor="white" />
        <Move at={at("plugging")} dur={0.5} dy={-150}>
          <Cable x={540} y={930} s={0.9} cord={420} thin at={at("plugging")} />
        </Move>
        <Text x={840} y={1080} size={72} bg="yellow" at={at("skinny")}>skinny</Text>
        <Sfx name="click" at={at("plugging") + 0.5} />
      </>
    ),
    // 2: Thin copper, huge power, and nobody in the middle checking.
    ({ at, t }) => (
      <>
        <Box x={540} y={620} w={940} h={28} r={14} color="orange" depth={6} />
        <Text x={540} y={500} size={64} bg="card" at={0.05}>thin copper</Text>
        {[0, 1, 2].map((k) => (
          <Icon key={k} name="bolt" x={140 + ((t * 320 + k * 300) % 800)} y={760} size={190} at={at("huge") + k * 0.08} />
        ))}
        <Box x={540} y={1100} w={260} h={240} r={36} color="card" label="?" labelSize={130} at={at("nobody")} />
        <Mark kind="cross" x={700} y={990} size={130} at={at("checking")} />
      </>
    ),
    // 3: So we cut a good cable open, right behind the plug.
    ({ at }) => (
      <>
        <Move at={at("open")} dur={0.4} dy={-90}>
          <Cable x={540} y={560} s={1.6} cord={0} />
        </Move>
        <Box x={540} y={1010} w={77} h={480} r={12} color="white" depth={6} />
        <Arrow from={[260, 760]} to={[820, 760]} at={at("cut")} dur={0.5} color="red" dashed head={false} />
        <Burst x={540} y={760} at={at("open")} color="red" r={180} />
        <Text x={540} y={1200} size={72} bg="green" at={at("good")}>good cable</Text>
        <Sfx name="whoosh" at={at("open")} />
      </>
    ),
    // 4: Inside, there's a tiny chip hidden in the plug.
    ({ at }) => (
      <>
        <OpenPlug x={540} y={660} s={1.1} />
        <Chip x={540} y={620} s={1.1} at={at("chip")} />
        <Burst x={540} y={620} at={at("chip")} color="yellow" r={220} />
        <Text x={540} y={1240} size={72} bg="yellow" at={at("tiny")}>tiny chip</Text>
        <Sfx name="ding" at={at("chip")} />
      </>
    ),
    // 5: It's called an e-marker.
    ({ at }) => (
      <>
        <Float><Chip x={540} y={640} s={2.6} /></Float>
        <Text x={540} y={1090} size={120} bg="yellow" at={at("e-marker")}>E-MARKER</Text>
        <Sfx name="pop" at={at("e-marker")} />
      </>
    ),
    // 6: Before any power flows, your charger whispers down one thin wire: who are you?
    ({ at }) => (
      <>
        <Charger x={230} y={720} s={0.85} />
        <Chip x={850} y={720} s={1.4} />
        <Icon name="bolt" x={540} y={1060} size={170} at={0.05} color="gray" />
        <Mark kind="cross" x={640} y={1130} size={110} at={at("flows")} />
        <Arrow from={[380, 720]} to={[720, 720]} at={at("whispers")} dur={0.8} color="blue" width={10} />
        <Text x={550} y={810} size={64} at={at("wire")}>one wire</Text>
        <Bubble x={540} y={380} w={560} h={190} size={80} at={at("who")}>who are you?</Bubble>
      </>
    ),
    // 7: The chip answers: five amps, up to 20 volts. That's 100 watts. A 240 watt cable says 48 volts.
    ({ at }) => (
      <>
        <Chip x={250} y={420} s={2} />
        <Text x={720} y={330} size={96} bg="card" at={at("five")}>5 A</Text>
        <Text x={720} y={500} size={96} bg="card" at={at("20")}>20 V</Text>
        <Text x={540} y={720} size={120} bg="green" at={at("100")}>= 100 W</Text>
        <Text x={540} y={1000} size={80} bg="purple" color="white" at={at("240")}>240 W cable</Text>
        <Text x={540} y={1190} size={120} bg="yellow" at={at("48")}>48 V</Text>
        <Sfx name="ding" at={at("100")} />
        <Sfx name="ding" at={at("48")} />
      </>
    ),
    // 8: Only then does the charger raise the voltage. Click.
    ({ at }) => (
      <>
        <Charger x={540} y={560} s={1.1} />
        <Bar x={540} y={930} w={760} h={110} value={1} from={0.25} dur={1} at={at("raise")} color="yellow" />
        <Counter x={540} y={1120} size={110} from={5} to={20} dur={1} at={at("raise")} format={(n) => `${Math.round(n)} V`} />
        <Mark kind="check" x={800} y={420} size={150} at={at("click")} />
        <Burst x={540} y={560} at={at("click")} color="green" r={260} />
        <Sfx name="click" at={at("click")} />
      </>
    ),
    // 9: But here's the part everybody gets wrong.
    ({ at }) => (
      <Shake at={at("wrong")} amp={14}>
        <Person x={250} y={720} size={1.1} color="blue" mood="neutral" />
        <Person x={540} y={680} size={1.2} color="orange" mood="neutral" />
        <Person x={830} y={720} size={1.1} color="green" mood="neutral" />
        <Text x={540} y={1150} size={120} bg="red" color="white" at={at("wrong")}>WRONG</Text>
        <Sfx name="error" at={at("wrong")} volume={0.4} />
      </Shake>
    ),
    // 10: You think the charger and the phone decide the speed. Nope. The cable gets a vote.
    ({ at }) => (
      <>
        <Charger x={230} y={560} s={0.8} />
        <Phone x={850} y={520} w={260} h={500} at={at("phone")} />
        <Text x={540} y={250} size={80} bg="yellow" at={at("speed")}>SPEED</Text>
        <Mark kind="cross" x={540} y={560} size={170} at={at("nope")} />
        <Cable x={420} y={1000} s={0.9} cord={160} at={at("cable")} />
        <Text x={740} y={1020} size={84} bg="green" at={at("vote")}>+1 vote</Text>
        <Sfx name="error" at={at("nope")} volume={0.4} />
        <Sfx name="pop" at={at("vote")} />
      </>
    ),
    // 11: Now cut open a cheap one. No chip. Just wires. So the charger plays safe and caps it around 60 watts.
    ({ at }) => (
      <>
        <OpenPlug x={300} y={600} s={0.85} color="orange" />
        <Box x={300} y={560} w={150} h={130} r={18} color="card" label="?" labelSize={80} at={at("no")} />
        <Mark kind="cross" x={390} y={470} size={100} at={at("chip")} />
        <Text x={300} y={1220} size={72} bg="orange" at={at("cheap")}>cheap</Text>
        <Charger x={790} y={560} s={0.8} at={at("charger")} />
        <Icon name="lock" x={790} y={880} size={140} at={at("safe")} />
        <Text x={790} y={1090} size={110} bg="orange" at={at("60")}>~60 W</Text>
        <Sfx name="clunk" at={at("caps")} />
      </>
    ),
    // 12: Worse, a fake can carry a chip that lies, claiming power its wires can't take. That can cause overheating.
    ({ at }) => (
      <Shake at={at("overheating")} dur={0.6} amp={14}>
        <OpenPlug x={420} y={680} s={0.95} color="gray" />
        <Chip x={420} y={640} s={1} color="red" at={at("chip")} />
        <Text x={420} y={180} size={80} bg="red" color="white" at={at("fake")}>FAKE</Text>
        <Bubble x={820} y={400} w={360} h={170} size={76} tail="left" at={at("claiming")}>240 W!</Bubble>
        <Heat x={160} y={600} at={at("overheating")} />
        <Heat x={680} y={680} at={at("overheating") + 0.1} />
        <Icon name="warning" x={870} y={900} size={190} at={at("overheating")} />
        <Sfx name="buzz" at={at("overheating")} volume={0.5} />
      </Shake>
    ),
    // 13: So check the label for 100 or 240 watts, and buy from brands that publish real tests.
    ({ at }) => (
      <>
        <Cable x={280} y={500} s={1.2} cord={420} color="white" />
        <Text x={760} y={360} size={88} bg="green" at={at("100")}>100 W</Text>
        <Text x={760} y={540} size={88} bg="green" at={at("240")}>240 W</Text>
        <Box x={620} y={1060} w={480} h={200} r={36} color="teal" label="REAL TESTS" labelSize={72} at={at("publish")} />
        <Mark kind="check" x={880} y={940} size={130} at={at("tests")} />
        <Sfx name="success" at={at("tests")} volume={0.4} />
      </>
    ),
    // 14: Which is exactly why you can never judge a cable by its looks, because   (loops into line 0: "Two USB-C cables look identical...")
    ({ at }) => (
      <>
        <Float><Cable x={300} y={560} s={1.3} cord={620} /></Float>
        <Float amp={8} speed={0.6}><Cable x={780} y={560} s={1.3} cord={620} /></Float>
        <Icon name="eye" x={540} y={960} size={200} at={at("looks")} />
      </>
    ),
  ],
});
