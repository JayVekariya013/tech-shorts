# Python Kokoro bridge for make-voice.mjs (voices kokoro-js lacks, e.g. Hindi hm_omega / hf_alpha).
# Reads JSON on stdin: {"voice": "hm_omega", "speed": 1.0, "outDir": "...", "lines": [["शब्द", ...], ...]}
# Writes outDir/NN.f32 (raw float32 mono) per line and prints JSON:
#   {"rate": 24000, "lines": [{"file": "...", "weights": [phonemes per word, ...]}]}
# Runs in tech-shorts/.venv-tts (Python 3.12, `kokoro` + CPU torch).
import json, os, sys, warnings

warnings.filterwarnings("ignore")
import numpy as np
from kokoro import KPipeline

req = json.loads(sys.stdin.buffer.read().decode("utf-8"))
voice, speed, out_dir = req["voice"], float(req.get("speed", 1.0)), req["outDir"]
os.makedirs(out_dir, exist_ok=True)
pipe = KPipeline(lang_code=voice[0], repo_id="hexgrad/Kokoro-82M")

def clean(s):
    return s.replace("।", ".").replace("॥", ".")

def phoneme_len(word):
    w = clean(word).strip(" .,!?;:\"'()-…")
    if not w:
        return 2
    ph, _ = pipe.g2p(w)
    return max(2, len("".join(ph.split())))

res = []
for i, words in enumerate(req["lines"]):
    text = clean(" ".join(words))
    parts = [r.audio.numpy() for r in pipe(text, voice=voice, speed=speed) if r.audio is not None]
    if not parts:
        sys.exit(f"kokoro produced no audio for line {i}: {text}")
    audio = np.concatenate(parts).astype(np.float32)
    path = os.path.join(out_dir, f"{i:02d}.f32")
    audio.tofile(path)
    res.append({"file": path, "weights": [phoneme_len(w) for w in words]})
    print(f"  py {i:02d} {len(audio) / 24000:.2f}s", file=sys.stderr, flush=True)

sys.stdout.write(json.dumps({"rate": 24000, "lines": res}))
