# tech-shorts

The video engine behind [BitsLogicReelAutomation](../BitsLogicReelAutomation). It turns a script into a
1080×1920, 60 fps YouTube Short drawn entirely in code. Current episodes are Indian story videos in one of three looks (papercut, puppet, pattachitra); the older "box world" style is still supported.

- **Voice:** [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) text-to-speech. It runs locally on CPU, is free, and needs no API key.
- **Timing:** per-word timing estimated from the audio, so scenes can react to the word being spoken: `at("word")`.
- **Music and sound effects:** synthesised from a seed. No samples, no licences.
- **Scenes:** [Remotion](https://www.remotion.dev) + two React kits: the story kit (`src/story`: characters, animals, props, settings) and the box kit (`src/lib/kit.tsx`).
- **Captions:** word-highlight captions drawn automatically under the art.

Read **HOW-THE-VIDEOS-ARE-MADE.txt**: it's both the human guide and the instructions the pipeline's Claude follows. For the story looks also read **STORY-LOOKS.txt**.

## Setup

```bash
ONNXRUNTIME_NODE_INSTALL_CUDA=skip npm install
```

(`ONNXRUNTIME_NODE_INSTALL_CUDA=skip` stops onnxruntime from trying to download GPU binaries. Kokoro runs on CPU.)
Non-English voices (e.g. Hindi `hm_omega`) also need a Python 3.12 environment in `.venv-tts` (Linux/macOS):

```bash
python3 -m venv .venv-tts
.venv-tts/bin/pip install torch --index-url https://download.pytorch.org/whl/cpu
.venv-tts/bin/pip install kokoro soundfile
```

The first voice run downloads the Kokoro model (~90 MB). The first render downloads Remotion's headless Chrome.

## Make an episode by hand

```bash
node scripts/phonemes.mjs eNN           # check odd words (English voices only)
VOICE=hm_omega node scripts/make-voice.mjs eNN   # public/voice + src/timing; Hindi voices need "voice" lines in scripts.json
node scripts/make-audio.mjs             # music for episodes in MOODS (+ sound effects)
# write src/ep/eNN.tsx and register it in src/ep/index.ts
npx tsc --noEmit
node scripts/sheet.mjs eNN 36           # contact sheet: out/review/eNN.jpg
node scripts/render.mjs eNN             # final video: out/eNN-<slug>.mp4
npm run studio                          # live preview in the browser
```

`e26` is a recent story-look example. `e00`-`e03` are from an earlier tech niche (marked `"retired"` in `src/scripts.json`); `e00` remains the box-world reference.

License note: Fredoka font is SIL OFL; Kokoro-82M is Apache-2.0. Remotion has its own license. It's free for
individuals and small companies; check remotion.dev/license if you're a company with more than 3 people.
