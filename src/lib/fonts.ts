import { continueRender, delayRender, staticFile } from "remotion";

// Fredoka (SIL Open Font License) from public/fonts, so renders never depend on the network.
const handle = delayRender("Loading Fredoka");
Promise.all(
  [500, 600, 700].map((w) =>
    new FontFace("Fredoka", `url(${staticFile(`fonts/fredoka-latin-${w}-normal.woff2`)}) format("woff2")`, { weight: String(w) })
      .load()
      .then((f) => (document.fonts as unknown as { add: (f: FontFace) => void }).add(f)),
  ),
)
  .then(() => continueRender(handle))
  .catch((e) => { console.error("font load failed", e); continueRender(handle); });
