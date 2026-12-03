// One sample Short frame: a scene (shared staging) painted in one look, with chapter chip and Hinglish captions.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { altar, archer, chariot, flame, king, mongooseBrown, mongooseFace, mongooseGold, wheel } from "../story/geometry";
import { LOOKS, Paint, type Look, type SceneId, type StyleId } from "./styles";
import { WarliScene } from "./Warli";

const COPY: Record<SceneId, { chip: string; words: string[]; active: number }> = {
  arjun: { chip: "Kurukshetra", words: ["Tabhi", "Arjun", "ne", "Gandiv", "uthaya", "aur", "nishana", "saadha."], active: 3 },
  yagya: { chip: "Ashwamedh Yagya", words: ["Tabhi", "ek", "aadha", "sone", "ka", "nevla", "yagya", "mein", "aaya."], active: 5 },
};

const Layer: React.FC<{ look: Look; children: React.ReactNode }> = ({ look, children }) => <g style={{ filter: look.groupFilter }}>{children}</g>;

const Arjun: React.FC<{ look: Look; t: number }> = ({ look, t }) => {
  const breathe = Math.sin(t * 2.4) * 4;
  return (
    <>
      <Layer look={look}><Paint parts={chariot.back} look={look} /></Layer>
      <Layer look={look}>
        <g transform={`translate(430,${1072 + breathe}) scale(1.04)`}>
          <Paint parts={archer.back} look={look} /><Paint parts={archer.body} look={look} /><Paint parts={archer.front} look={look} />
        </g>
      </Layer>
      <Layer look={look}><Paint parts={chariot.body} look={look} /></Layer>
      <Layer look={look}><g transform={`rotate(${t * 14} 420 1155)`}><Paint parts={wheel(420, 1155, 128)} look={look} /></g></Layer>
    </>
  );
};

const Yagya: React.FC<{ look: Look; t: number }> = ({ look, t }) => {
  const flick = 1 + 0.07 * Math.sin(t * 21) + 0.04 * Math.sin(t * 37);
  const hop = Math.abs(Math.sin(t * 3)) * 12;
  return (
    <>
      <Layer look={look}>
        <g transform="translate(320,1190) scale(1.02)">
          <Paint parts={king.back} look={look} /><Paint parts={king.body} look={look} /><Paint parts={king.front} look={look} />
        </g>
      </Layer>
      <Layer look={look}>
        <g transform="translate(730,1075)">
          <g transform={`translate(0,-184) scale(1,${flick}) translate(0,184)`}><Paint parts={flame} look={look} /></g>
          <Paint parts={altar} look={look} />
        </g>
      </Layer>
      <Layer look={look}>
        <g transform={`translate(450,${940 - hop}) scale(1.75)`}>
          <clipPath id="mg-head"><rect x={150} y={0} width={180} height={200} /></clipPath>
          <Paint parts={mongooseBrown} look={look} />
          <g clipPath="url(#mg-head)"><Paint parts={mongooseGold} look={look} /></g>
          <Paint parts={mongooseFace} look={look} />
        </g>
      </Layer>
    </>
  );
};

export const StyleScene: React.FC<{ style: StyleId; scene: SceneId }> = ({ style, scene }) => {
  const look = LOOKS[style], frame = useCurrentFrame(), { fps, durationInFrames } = useVideoConfig(), t = frame / fps;
  const copy = COPY[scene], zoom = 1 + 0.05 * (frame / durationInFrames);
  const { Background, Foreground } = look;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Background scene={scene} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", transform: `scale(${zoom})`, transformOrigin: "50% 45%" }}>
        <defs>{look.defs}</defs>
        {style === "warli" ? <WarliScene scene={scene} t={t} /> : scene === "arjun" ? <Arjun look={look} t={t} /> : <Yagya look={look} t={t} />}
      </svg>
      {Foreground && <Foreground scene={scene} />}
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: look.font, fontWeight: 700, fontSize: 54, padding: "10px 42px", borderRadius: 14, letterSpacing: 1, background: look.chip.bg, color: look.chip.color, border: look.chip.border }}>{copy.chip}</div>
      </div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 1440, display: "flex", flexWrap: "wrap", justifyContent: "center", alignContent: "flex-start", gap: "10px 18px" }}>
        {copy.words.map((w, k) => (
          <span key={k} style={{ fontFamily: look.font, fontWeight: 700, fontSize: 66, lineHeight: 1.22, padding: "0 10px", borderRadius: 12, textShadow: look.caption.shadow,
            color: k === copy.active ? look.caption.hiText : look.caption.color, background: k === copy.active ? look.caption.hi : "transparent", opacity: k <= copy.active ? 1 : 0.6 }}>{w}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
