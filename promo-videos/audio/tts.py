#!/usr/bin/env python3
"""Қазақша ер дауыс (kk-KZ-DauletNeural) → әр жол үшін аудио + сөз уақыттары → vN.vo.json, vN.vo.wav"""
import asyncio, json, os, subprocess, sys, re
import edge_tts
import numpy as np
from scipy.io import wavfile

HERE = os.path.dirname(os.path.abspath(__file__))
VOICE = "kk-KZ-DauletNeural"
SR = 48000
PROXY = os.environ.get("HTTPS_PROXY")


async def synth(text, rate):
    com = edge_tts.Communicate(text, VOICE, rate=rate, proxy=PROXY, boundary="WordBoundary")
    audio = bytearray(); words = []
    async for ch in com.stream():
        if ch["type"] == "audio":
            audio += ch["data"]
        elif ch["type"] == "WordBoundary":
            words.append((ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7, ch["text"]))
    return bytes(audio), words


def decode(mp3_bytes, path):
    tmp = path + ".mp3"
    open(tmp, "wb").write(mp3_bytes)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ar", str(SR), "-ac", "1", "-sample_fmt", "s16", path], check=True)
    os.remove(tmp)
    sr, data = wavfile.read(path)
    return data.astype(np.float32) / 32768.0


def trim_sil(x, thr=0.012):
    idx = np.where(np.abs(x) > thr)[0]
    if len(idx) == 0:
        return x, 0
    return x[idx[0]:idx[-1] + 1], idx[0]


def map_words(show_tokens, bounds, lead, dur):
    """show_tokens әрқайсысына басталу уақыты (сөйлеу басынан) — таңбалар үлесі бойынша."""
    if bounds and len(bounds) == len(show_tokens):
        return [(b[0] - lead, b[1] - lead) for b in bounds]
    if not bounds:
        n = len(show_tokens); return [(i * dur / n, (i + 1) * dur / n) for i in range(n)]
    bl = [max(1, len(b[2])) for b in bounds]; btot = sum(bl)
    bcum = np.cumsum([0] + bl)
    sl = [max(1, len(s)) for s in show_tokens]; stot = sum(sl); scum = np.cumsum([0] + sl)
    res = []
    for i in range(len(show_tokens)):
        f0 = scum[i] / stot; f1 = scum[i + 1] / stot
        def at(f):
            pos = f * btot
            k = min(len(bounds) - 1, int(np.searchsorted(bcum, pos, side="right") - 1))
            frac = (pos - bcum[k]) / bl[k]
            b0, b1 = bounds[k][0], bounds[k][1]
            return b0 + (b1 - b0) * min(1.0, max(0.0, frac))
        res.append((at(f0) - lead, at(f1) - lead))
    return res


async def build(vid, spec):
    total = 35.0
    track = np.zeros(int(total * SR) + SR, dtype=np.float32)
    out_lines = []
    for li, ln in enumerate(spec["lines"]):
        avail = ln["end"] - ln["t"]
        rate_pct = 0
        for attempt in range(8):
            rate = f"{rate_pct:+d}%"
            mp3, words = await synth(ln["say"], rate)
            wav = os.path.join(HERE, f"v{vid}_l{li}.wav")
            x = decode(mp3, wav)
            x, lead_samples = trim_sil(x)
            dur = len(x) / SR
            if dur <= avail or rate_pct >= 32:
                break
            rate_pct = int(np.ceil((dur / avail - 1) * 100 * 1.05)) + rate_pct + 1
        lead = lead_samples / SR
        # соңына қысқа fade
        fade = int(.02 * SR); x[:fade] *= np.linspace(0, 1, fade); x[-fade:] *= np.linspace(1, 0, fade)
        s0 = int(ln["t"] * SR); track[s0:s0 + len(x)] += x
        show = [w for w in re.split(r"\s+", ln["show"].strip()) if re.search(r"\w", w)]
        say_tokens = show
        times = map_words(show, words, lead, dur)
        out_lines.append({
            "t0": ln["t"], "t1": ln["t"] + dur, "rate": rate, "dur": round(dur, 3), "avail": round(avail, 3),
            "words": [{"w": w, "t0": round(ln["t"] + a, 3), "t1": round(ln["t"] + b, 3)} for w, (a, b) in zip(show, times)],
        })
        print(f"v{vid} line{li}: dur={dur:.2f}s avail={avail:.2f}s rate={rate} {'OK' if dur <= avail + .05 else 'LONG!'}")
        os.remove(wav)
    peak = np.max(np.abs(track))
    track = track / peak * 0.92 if peak > 0 else track
    wavfile.write(os.path.join(HERE, f"v{vid}.vo.wav"), SR, (track[:int(total * SR)] * 32767).astype(np.int16))
    json.dump({"lines": out_lines}, open(os.path.join(HERE, f"v{vid}.vo.json"), "w"), ensure_ascii=False, indent=1)


async def main():
    scripts = json.load(open(os.path.join(HERE, "scripts.json")))
    which = sys.argv[1:] or list(scripts.keys())
    for v in which:
        await build(v, scripts[v])

asyncio.run(main())
