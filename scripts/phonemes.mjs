// node scripts/phonemes.mjs e01          -> phonemes for the unusual words of an episode
// node scripts/phonemes.mjs "Reed-Solomon" "QR"  -> phonemes for any words
// Use it to spot words the voice will say wrong (acronyms, brand names, made-up words).
// Fix them in src/pronounce.json (a respelling for the voice only), never by changing the script.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { phonemize } from "phonemizer";
import { parseLine } from "./lib/text.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const scripts = JSON.parse(readFileSync(join(ROOT, "src/scripts.json"), "utf8"));
const pron = JSON.parse(readFileSync(join(ROOT, "src/pronounce.json"), "utf8"));
const args = process.argv.slice(2);
let words = args;
if (args.length === 1 && scripts[args[0]]) {
  // "odd" = has a capital after the first letter, digits, a hyphen, or is capitalised mid-sentence
  const odd = new Set();
  for (const line of scripts[args[0]].lines) {
    let start = true;
    for (const raw of parseLine(line).flatMap((u) => u.spoken.split(/\s+/))) {
      const w = raw.replace(/^[^\w]+|[^\w]+$/g, "");
      if (w && (/[A-Z].*[A-Z]|\d|-/.test(w) || (!start && /^[A-Z]/.test(w) && !/^I('|$)/.test(w)))) odd.add(w);
      start = /[.!?…]["')]?$/.test(raw);
    }
  }
  words = [...odd];
  console.log(`odd-looking words in ${args[0]}: ${words.length ? "" : "(none)"}`);
}
if (!words.length && !args.length) { console.error("usage: node scripts/phonemes.mjs <episode | word...>"); process.exit(1); }
for (const w of words) {
  const said = pron[w] ?? w;
  console.log(`  ${w.padEnd(18)} ${(await phonemize(said, "en-us")).join(" ")}${pron[w] ? `   (respelled as "${said}")` : ""}`);
}
