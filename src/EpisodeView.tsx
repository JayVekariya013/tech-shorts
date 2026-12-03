// Plays one episode: background, one scene per line, captions, voice + music, optional flags,
// and (review=true, used by scripts/sheet.mjs) a debug overlay showing line number, time and the art limit.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { episodes } from "./ep";
import { appear, easeOut, progress } from "./lib/anim";
import { makeAt, SceneCtx } from "./lib/scene";
import { ART_BOTTOM, boxStyle, FONT, ThemeProvider, useColor, useTheme } from "./lib/theme";
import type { EpisodeDef, Line } from "./lib/types";
import { LookCtx, LookDefs, LOOKS, type Look } from "./story/looks";
import { LookFrame } from "./story/settings";

export const FPS = 60;
export const MUSIC_VOLUME = 0.12;
/** scenes start slightly before their line is spoken so the picture leads the voice */
const LEAD = 0.06;

export const sceneStarts = (def: EpisodeDef) => def.timing.lines.map((l, i) => (i === 0 ? 0 : Math.max(0, l.s - LEAD)));

const Stage: React.FC = () => {
  const th = useTheme();
  return (
    <AbsoluteFill style={{ background: th.bg }}>
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${th.dots} 4px, transparent 4.5px)`, backgroundSize: "54px 54px", backgroundPosition: "27px 27px" }} />
      {th.neon && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, transparent 40%, rgba(0,0,0,0.55) 100%)" }} />}
    </AbsoluteFill>
  );
};

const Captions: React.FC<{ line: Line; time: number }> = ({ line, time }) => {
  const th = useTheme(), col = useColor();
  let active = -1;
  line.words.forEach((w, k) => { if (w.s <= time + 0.02) active = k; });
  const size = line.words.length > 13 ? 60 : 68;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: ART_BOTTOM + 50, height: 400, display: "flex", flexWrap: "wrap", justifyContent: "center", alignContent: "flex-start", gap: "4px 14px" }}>
      {line.words.map((w, k) => {
        const on = k === active;
        return (
          <span key={k} style={{ fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.18, padding: "0 12px", borderRadius: 16,
            color: on ? (th.neon ? "#0A0E1F" : th.ink) : th.text, opacity: k <= active ? 1 : 0.5,
            background: on ? col(th.neon ? "teal" : "yellow") : "transparent", transform: on ? "scale(1.06)" : undefined,
            boxShadow: on && !th.neon ? `5px 6px 0 ${th.ink}` : on ? `0 0 18px ${col("teal")}` : undefined }}>{w.shown}</span>
        );
      })}
    </div>
  );
};

const ProgressBar: React.FC<{ p: number; color: string }> = ({ p, color }) => {
  const col = useColor(), th = useTheme();
  return (
    <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 16, background: th.neon ? "#1B2347" : "#E2D8C6" }}>
      <div style={{ width: `${p * 100}%`, height: "100%", background: col(color), boxShadow: th.neon ? `0 0 12px ${col(color)}` : undefined }} />
    </div>
  );
};

const ChapterChip: React.FC<{ title: string; since: number; color: string }> = ({ title, since, color }) => {
  const th = useTheme(), col = useColor(), s = appear(since, 0, 0.35);
  return (
    <div style={{ position: "absolute", left: 50, top: 70, transformOrigin: "left center", transform: `scale(${s})`, padding: "10px 30px", borderRadius: 40,
      fontFamily: FONT, fontWeight: 700, fontSize: 44, color: th.neon ? col(color) : th.ink, ...boxStyle(th, th.neon ? col(color) : col(color), 6) }}>{title}</div>
  );
};

// ---------------- captions, progress bar and chapter chip for the story looks
const LookCaptions: React.FC<{ line: Line; time: number; look: Look }> = ({ line, time, look }) => {
  let active = -1;
  line.words.forEach((w, k) => { if (w.s <= time + 0.02) active = k; });
  const size = line.words.length > 13 ? 56 : 66, side = look.id === "pattachitra" ? 90 : 50;
  return (
    <div style={{ position: "absolute", left: side, right: side, top: ART_BOTTOM + 50, height: 400, display: "flex", flexWrap: "wrap", justifyContent: "center", alignContent: "flex-start", gap: "6px 12px" }}>
      {line.words.map((w, k) => {
        const on = k === active;
        return (
          <span key={k} style={{ fontFamily: look.font, fontWeight: 700, fontSize: size, lineHeight: 1.2, padding: "0 12px", borderRadius: 14,
            color: on ? look.caption.hiText : look.caption.color, background: on ? look.caption.hi : "transparent",
            opacity: k <= active ? 1 : 0.5, transform: on ? "scale(1.06)" : undefined, textShadow: on ? undefined : look.caption.shadow }}>{w.shown}</span>
        );
      })}
    </div>
  );
};

const LookProgress: React.FC<{ p: number; look: Look }> = ({ p, look }) => {
  const inset = look.id === "pattachitra" ? 68 : 0;
  return (
    <div style={{ position: "absolute", left: inset, right: inset, top: inset, height: 14, background: "rgba(0,0,0,0.28)" }}>
      <div style={{ width: `${p * 100}%`, height: "100%", background: look.id === "pattachitra" ? "#150a06" : look.accent }} />
    </div>
  );
};

const LookChip: React.FC<{ title: string; since: number; look: Look }> = ({ title, since, look }) => {
  const s = appear(since, 0, 0.35), top = look.id === "papercut" ? 70 : look.id === "puppet" ? 120 : 100;
  return (
    <div style={{ position: "absolute", left: look.id === "pattachitra" ? 92 : 50, top, transformOrigin: "left center", transform: `scale(${s})`, padding: "8px 30px", borderRadius: 18,
      fontFamily: look.font, fontWeight: 700, fontSize: 42, background: look.chip.bg, color: look.chip.color, border: look.chip.border, boxShadow: "0 6px 0 rgba(0,0,0,0.22)" }}>{title}</div>
  );
};

const Review: React.FC<{ line: Line; time: number }> = ({ line, time }) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: 0, right: 0, top: ART_BOTTOM, borderTop: "6px dashed #FF2D55" }} />
    <div style={{ position: "absolute", right: 24, top: 24, padding: "8px 22px", background: "#FF2D55", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 76, borderRadius: 18 }}>
      L{line.i} · {time.toFixed(1)}s
    </div>
  </AbsoluteFill>
);

export const EpisodeView: React.FC<{ id: string; review?: boolean }> = ({ id, review = false }) => {
  const frame = useCurrentFrame(), { fps, durationInFrames } = useVideoConfig();
  const def = episodes.find((e) => e.id === id);
  if (!def) throw new Error(`episode ${id} is not registered in src/ep/index.ts`);
  const { timing, scenes, flags = {} } = def, lines = timing.lines;
  if (scenes.length !== lines.length) throw new Error(`${id} has ${scenes.length} scenes but ${lines.length} script lines. Write exactly one scene per line.`);
  const starts = sceneStarts(def), time = frame / fps;
  let cur = 0;
  starts.forEach((s, i) => { if (time >= s) cur = i; });
  const accent = def.accent ?? "blue";
  const look = def.look ? LOOKS[def.look] : null;
  if (def.look && !look) throw new Error(`${id}: unknown look "${def.look}" (use ${Object.keys(LOOKS).join(", ")})`);
  const chapter = flags.chapters && def.chapters?.length ? [...def.chapters].reverse().find((c) => c.line <= cur) : undefined;

  return (
    <ThemeProvider neon={flags.neon}>
    <LookCtx.Provider value={look ?? LOOKS.papercut}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {look ? <><AbsoluteFill style={{ background: "#2a1a2e" }} /><LookDefs look={look} /></> : <Stage />}
        {scenes.map((SceneComp, i) => {
          const from = Math.round(starts[i] * fps), to = i + 1 < starts.length ? Math.round(starts[i + 1] * fps) : durationInFrames;
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)} name={`L${i} ${lines[i].shown.slice(0, 30)}`}>
              <SceneHost def={def} i={i} start={starts[i]} dur={(to - from) / fps}>{SceneComp}</SceneHost>
            </Sequence>
          );
        })}
        {look && <LookFrame look={look} />}
        {look ? <LookCaptions line={lines[cur]} time={time} look={look} /> : <Captions line={lines[cur]} time={time} />}
        {flags.progress && (look ? <LookProgress p={frame / Math.max(1, durationInFrames - 1)} look={look} /> : <ProgressBar p={frame / Math.max(1, durationInFrames - 1)} color={accent} />)}
        {chapter && (look ? <LookChip title={chapter.title} since={time - starts[chapter.line]} look={look} /> : <ChapterChip title={chapter.title} since={time - starts[chapter.line]} color={accent} />)}
        <Audio src={staticFile(`voice/${id}.wav`)} />
        <Audio src={staticFile(`music/${id}.wav`)} volume={MUSIC_VOLUME} />
        {review && <Review line={lines[cur]} time={time} />}
      </AbsoluteFill>
    </LookCtx.Provider>
    </ThemeProvider>
  );
};

const SceneHost: React.FC<{ def: EpisodeDef; i: number; start: number; dur: number; children: EpisodeDef["scenes"][number] }> = ({ def, i, start, dur, children: SceneComp }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), t = frame / fps;
  const line = def.timing.lines[i];
  const info = { t, dur, i, line, flags: def.flags ?? {}, at: makeAt(line, start) };
  const punch = 1 + 0.04 * (1 - easeOut(progress(t, 0, 0.22))); // small zoom-in on every cut
  return (
    <SceneCtx.Provider value={info}>
      <AbsoluteFill style={{ transform: `scale(${punch})`, transformOrigin: "50% 35%" }}>
        <SceneComp {...info} />
      </AbsoluteFill>
    </SceneCtx.Provider>
  );
};
