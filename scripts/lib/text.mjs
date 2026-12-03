// Turns a script line into word units. "[spoken|shown]" means: the voice says "spoken",
// the captions show "shown" (e.g. "[thirty percent|30%]"). Punctuation stays attached.
// Leading punctuation (e.g. an opening quote: "[Das|10]) stays attached to both forms.
const TOKEN = /([^\s\[\]]*)\[([^|\]]+)\|([^\]]+)\]([^\s\[]*)|(\S+)/g;

export const keyOf = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9%'$.-]/g, "").replace(/^[.'-]+|[.'-]+$/g, "");

export function parseLine(line) {
  const units = [];
  for (const m of line.matchAll(TOKEN)) {
    if (m[5] !== undefined) units.push({ spoken: m[5], shown: m[5] });
    else units.push({ spoken: m[1] + m[2] + m[4], shown: m[1] + m[3] + m[4] });
  }
  return units.map((u) => ({ ...u, key: keyOf(u.shown), spokenKey: keyOf(u.spoken) }));
}

export const spokenText = (line) => parseLine(line).map((u) => u.spoken).join(" ");
export const shownText = (line) => parseLine(line).map((u) => u.shown).join(" ");

// How long a pause the punctuation at the end of a unit usually gets (0 = none).
export function pauseAfter(unit) {
  const w = unit.spoken;
  if (/\.\.\.$|…$/.test(w)) return 3;
  if (/[.!?]["')]?$/.test(w)) return 2;
  if (/[,;:—–]["')]?$/.test(w)) return 1;
  return 0;
}
