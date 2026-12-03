// Every story item is a full-canvas SVG placed by its anchor point (x, y), popping in at `at`.
import React from "react";
import { usePop } from "../lib/kit";

export type Place = {
  /** anchor on the 1080x1920 canvas: for characters, animals and standing props this is the ground point under the middle */
  x: number;
  y: number;
  size?: number;
  flip?: boolean;
  rot?: number;
  at?: number;
  out?: number;
};

export const Sprite: React.FC<Place & { children: React.ReactNode; base?: number }> = ({ x, y, size = 1, flip, rot = 0, at, out, base = 1, children }) => {
  const pop = usePop(at, out);
  if (pop <= 0.001) return null;
  const k = size * base * pop;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -k : k},${k})`}>{children}</g>
    </svg>
  );
};
