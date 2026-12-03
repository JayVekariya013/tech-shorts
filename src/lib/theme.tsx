import React, { createContext, useContext } from "react";

export const FONT = "Fredoka, 'Arial Rounded MT Bold', sans-serif";
export const W = 1080, H = 1920;
/** Art must stay above this y. Captions live below it. */
export const ART_BOTTOM = 1380;

const lightPalette = {
  blue: "#4C7DFF", yellow: "#FFC83D", red: "#FF5A5F", green: "#2BC48A", purple: "#9B6BFF",
  orange: "#FF8A3D", pink: "#FF7EB6", teal: "#22B8CF", gray: "#B9B2A6", white: "#FFFFFF", black: "#1E1B2E",
};
const neonPalette = {
  blue: "#5B8CFF", yellow: "#FFD84D", red: "#FF4D6D", green: "#2EF2A0", purple: "#B388FF",
  orange: "#FF9F43", pink: "#FF6FD8", teal: "#2DE2E6", gray: "#7A86B6", white: "#F4F6FF", black: "#0A0E1F",
};
export type PaletteName = keyof typeof lightPalette;

export type Theme = {
  neon: boolean;
  bg: string;
  dots: string;
  ink: string;
  /** surface colour for cards and screens */
  card: string;
  /** caption text colour */
  text: string;
  palette: Record<PaletteName, string>;
  stroke: number;
};

export const light: Theme = { neon: false, bg: "#F5F0E6", dots: "#E2D8C6", ink: "#1E1B2E", card: "#FFFFFF", text: "#1E1B2E", palette: lightPalette, stroke: 8 };
export const neon: Theme = { neon: true, bg: "#0A0E1F", dots: "#1B2347", ink: "#E8ECFF", card: "#141A33", text: "#F4F6FF", palette: neonPalette, stroke: 6 };

const ThemeCtx = createContext<Theme>(light);
export const ThemeProvider: React.FC<{ neon?: boolean; children: React.ReactNode }> = ({ neon: n, children }) => (
  <ThemeCtx.Provider value={n ? neon : light}>{children}</ThemeCtx.Provider>
);
export const useTheme = () => useContext(ThemeCtx);

/** Palette name ("blue"), "ink", "card", "bg" or any CSS colour -> CSS colour for the current theme. */
export const useColor = () => {
  const th = useTheme();
  return (c: string | undefined, fallback = "ink"): string => {
    const k = c ?? fallback;
    if (k === "ink") return th.ink;
    if (k === "card") return th.card;
    if (k === "bg") return th.bg;
    return (th.palette as Record<string, string>)[k] ?? k;
  };
};

/** The "box" look: thick outline + hard offset shadow (light) or glowing outline (neon). */
export const boxStyle = (th: Theme, color: string, depth = 12): React.CSSProperties =>
  th.neon
    ? { background: `${color}26`, border: `${th.stroke}px solid ${color}`, boxShadow: `0 0 28px ${color}AA, inset 0 0 18px ${color}55` }
    : { background: color, border: `${th.stroke}px solid ${th.ink}`, boxShadow: `${depth * 0.8}px ${depth}px 0 ${th.ink}` };
