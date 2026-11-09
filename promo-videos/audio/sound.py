#!/usr/bin/env python3
"""Музыка + SFX синтезі (numpy) және VO-мен араластыру. python3 sound.py <vid>"""
import json, os, sys, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000; DUR = 35.0; N = int(SR * DUR)
HERE = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(7)

def T(d): return np.arange(int(d * SR)) / SR
def env(n, a=.005, r=.2, curve=4):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(r, 1e-4) * 1.0)
    return e
def lp(x, f, o=2): return sosfilt(butter(o, min(f, SR / 2 - 100) / (SR / 2), 'low', output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f / (SR / 2), 'high', output='sos'), x)
def bp(x, f1, f2, o=2): return sosfilt(butter(o, [f1 / (SR / 2), min(f2, SR / 2 - 100) / (SR / 2)], 'band', output='sos'), x)
def noise(d): return rng.standard_normal(int(d * SR))
def nfreq(m): return 440 * 2 ** ((m - 69) / 12)

class Bus:
    def __init__(s): s.L = np.zeros(N + SR * 4); s.R = np.zeros(N + SR * 4)
    def add(s, x, t, g=1.0, pan=0.0):
        i = int(t * SR); x = np.asarray(x, dtype=float)
        if i < 0: x = x[-i:]; i = 0
        n = min(len(x), len(s.L) - i)
        if n <= 0: return
        s.L[i:i + n] += x[:n] * g * np.sqrt((1 - pan) / 2); s.R[i:i + n] += x[:n] * g * np.sqrt((1 + pan) / 2)
    def st(s): return np.stack([s.L[:N], s.R[:N]], 1)

# ---------------- барабандар ----------------
def kick(g=1):
    t = T(.45); f = 50 + 120 * np.exp(-t * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 7) + .3 * np.sin(ph * 2) * np.exp(-t * 30)) * g
def snare():
    t = T(.3); n = hp(noise(.3), 1500) * np.exp(-t * 16); tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25)
    return n * .7 + tone * .5
def clap():
    n = bp(noise(.25), 900, 5000); t = T(.25); e = np.exp(-t * 20)
    for d in (.01, .02): k = int(d * SR); e[k:] += np.exp(-T(.25 - d) * 22)[:len(e) - k] * .7
    return n * e * .6
def hat(open_=False):
    d = .25 if open_ else .06; t = T(d); return hp(noise(d), 7000) * np.exp(-t * (12 if open_ else 70)) * .45
# ---------------- тонал ----------------
def saw(f, d):
    t = T(d); ph = (f * t) % 1; return 2 * ph - 1
def supersaw(f, d, det=.012, n=5):
    return sum(saw(f * (1 + det * (i - n // 2) / (n // 2)), d) for i in range(n)) / n
def pad(notes, d, cut=1800):
    x = sum(supersaw(nfreq(m), d) for m in notes) / len(notes)
    x = lp(x, cut); n = len(x); a = int(.25 * SR); r = int(.4 * SR)
    e = np.ones(n); e[:a] = np.linspace(0, 1, a); e[-r:] = np.linspace(1, 0, r); return x * e
def bass(m, d):
    t = T(d); x = saw(nfreq(m), d) * .6 + np.sin(2 * np.pi * nfreq(m) * t) * .6
    x = lp(x, 900) * (.55 + .45 * np.exp(-t * 10)) + lp(x, 300) * .5; e = np.minimum(1, t / .005) * np.exp(-t * 1.5); r = min(len(x), int(.04 * SR)); e[-r:] *= np.linspace(1, 0, r); return x * e
def pluck(m, d=.5, bright=.5):
    """Karplus–Strong — домбыраға ұқсас шертпе"""
    f = nfreq(m); L = int(SR / f); n = int(d * SR)
    buf = rng.uniform(-1, 1, L); buf = lp(buf, 3000 + 6000 * bright, 1) if L > 20 else buf
    out = np.zeros(n); i = 0
    while i < n:
        k = min(L, n - i); out[i:i + k] = buf[:k]
        nb = .5 * (buf + np.roll(buf, -1)) * .996; buf = nb; i += k
    return out * np.exp(-np.arange(n) / SR * 2.2)
def bell(m, d=1.0):
    t = T(d); f = nfreq(m); return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 4) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 8)) * np.exp(-t * 3)
# ---------------- SFX ----------------
def thunder(d=4.0):
    t = T(d); crack = hp(noise(d), 1200) * np.exp(-t * 18) * 1.2
    rum = lp(noise(d), 160, 4) * (np.exp(-t * .9)) * 7
    rum *= 1 + .5 * np.sin(2 * np.pi * 3 * t) * np.exp(-t)
    return np.tanh((crack + rum) * 1.2)
def rainloop(d, g=1.0):
    x = bp(noise(d), 600, 9000) * .25 + hp(noise(d), 5000) * .12
    drops = np.zeros(int(d * SR)); idx = rng.integers(0, len(drops) - 2000, int(d * 120))
    for i in idx: drops[i:i + 400] += np.exp(-np.arange(400) / 60) * rng.uniform(.1, .5)
    return (x + hp(drops, 2000) * .5) * g
def whoosh(d=.45, up=True):
    n = noise(d); t = T(d); out = np.zeros_like(n)
    segs = 24
    for k in range(segs):
        a, b = int(k * len(n) / segs), int((k + 1) * len(n) / segs); fr = k / segs if up else 1 - k / segs
        out[a:b] = bp(n, 300 + 4000 * fr, 800 + 7000 * fr)[a:b]
    e = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5; return out * e * .9
def impact(g=1):
    t = T(1.4); f = 40 + 90 * np.exp(-t * 12); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 3) * 1.2 + lp(noise(1.4), 900) * np.exp(-t * 9) * .8) * g
def pop(m=84): t = T(.12); f = nfreq(m) * (1 + 1.5 * np.exp(-t * 60)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35) * .6
def tap(): t = T(.05); return (hp(noise(.05), 2500) * np.exp(-t * 120) * .5 + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 90) * .3)
def ding(m=88): return (bell(m, .9) * .6 + bell(m + 7, .9) * .35)
def coin(): return np.concatenate([bell(95, .08) * .5, bell(100, .6) * .6])
def chime_up(): out = np.zeros(int(1.0 * SR)); [out.__setitem__(slice(int(i * .07 * SR), int(i * .07 * SR) + int(.6 * SR)), out[int(i * .07 * SR):int(i * .07 * SR) + int(.6 * SR)] + bell(m, .6) * .4) for i, m in enumerate([76, 79, 83, 88])]; return out
def sputter():
    out = np.zeros(int(1.2 * SR))
    for i, tt in enumerate([0, .22, .5, .78]):
        t = T(.2); f = 70 - i * 8; x = lp(saw(f, .2) + noise(.2) * .4, 900) * np.exp(-t * 12)
        a = int(tt * SR); out[a:a + len(x)] += x * (1 - i * .15)
    return out * .9
def engine_hum(d, f0=55, g=.5):
    t = T(d); x = saw(f0, d) * .5 + saw(f0 * 1.5, d) * .2 + noise(d) * .15; return lp(x, 400) * g
def winch(d=1.3): t = T(d); return lp(saw(110 + 30 * np.sin(2 * np.pi * 7 * t), d) * .4 + noise(d) * .1, 1200) * np.minimum(1, t * 10) * np.minimum(1, (d - t) * 10) * .5
def splash():
    t = T(1.0); x = bp(noise(1.0), 300, 6000) * np.exp(-t * 6) * 1.2
    for k in range(10): a = int(rng.uniform(.03, .5) * SR); b = bell(rng.integers(84, 100), .15) * .15; x[a:a + len(b)] += b
    return x
def suck(d=4.0): t = T(d); n = noise(d); x = bp(n, 200, 2500) * (.6 + .4 * np.sin(2 * np.pi * 1.6 * t)); return lp(x, 2500) * np.minimum(1, t * 3) * np.minimum(1, (d - t) * 2) * .7 + lp(saw(48, d), 200) * .25
def stamp(): return impact(.5)[:int(.5 * SR)]
def riser(d=1.5):
    t = T(d); n = noise(d); out = np.zeros_like(n); segs = 30
    for k in range(segs): a, b = int(k * len(n) / segs), int((k + 1) * len(n) / segs); out[a:b] = bp(n, 400 + 6000 * (k / segs) ** 2, 900 + 9000 * (k / segs) ** 2)[a:b]
    tone = np.sin(2 * np.pi * np.cumsum(200 + 900 * (t / d) ** 2) / SR) * .2
    return (out * .5 + tone) * (t / d) ** 2

def type_clicks(d, rate=11):
    out = np.zeros(int(d * SR))
    for i in range(int(d * rate)): a = int((i / rate + rng.uniform(0, .03)) * SR); x = tap() * rng.uniform(.5, 1); out[a:a + len(x)] += x[:len(out) - a]
    return out
def load(name):
    sr, x = wavfile.read(name); x = x.astype(float) / 32768
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = np.interp(np.arange(int(len(x) * SR / sr)) / SR, np.arange(len(x)) / sr, x)
    return x
NEW_ORDER = load(os.path.join(HERE, '..', 'assets', 'sounds', 'new_order.wav'))

# ---------------- музыка құралы ----------------
def groove(bus, t0, t1, bpm, prog, style='pop', g=1.0, kick_on=True, arp=None, dombra=False):
    """prog: әр тактіге аккорд (MIDI ноталар тізімі), бір такт = 4 үлес"""
    b = 60 / bpm; bar = 4 * b; t = t0; k = 0
    while t < t1 - 1e-6:
        ch = prog[k % len(prog)]; root = ch[0] - 24
        bl = min(bar, t1 - t)
        bus.add(pad([n for n in ch], bl + .3, 2200 if style != 'dark' else 900), t, .22 * g)
        for q in range(8):
            tq = t + q * b / 2
            if tq >= t1: break
            if kick_on and q % 2 == 0 and (style != 'half' or q in (0, 5)): bus.add(kick(), tq, .9 * g)
            if kick_on and q in (2, 6): bus.add(clap(), tq, .55 * g); bus.add(snare(), tq, .28 * g)
            if kick_on: bus.add(hat(q % 2 == 1), tq, .35 * g, pan=.3)
            bus.add(bass(root + (12 if q in (3, 7) else 0), b / 2 * .95), tq, .5 * g)
            if arp:
                m = ch[(q * 2 + k) % len(ch)] + 12; bus.add(pluck(m, .35, .6), tq, .22 * g, pan=-.3 if q % 2 else .3)
        if dombra:
            for q, d in enumerate([0, 1, 1.5, 2, 3, 3.5]):
                bus.add(pluck(ch[q % len(ch)] + 12 - (0 if q % 2 else 5), .45, .8), t + d * b, .3 * g, pan=-.2)
        t += bar; k += 1

def ducking(vo, depth=.55):
    e = np.abs(vo); win = int(.12 * SR); k = np.ones(win) / win
    e = np.convolve(e, k, 'same'); e = np.clip(e / (e.max() + 1e-9) * 4, 0, 1)
    att = np.convolve(e, np.ones(int(.25 * SR)) / int(.25 * SR), 'same')
    return 1 - depth * np.clip(att * 1.5, 0, 1)

def words(vid):
    return json.load(open(os.path.join(HERE, f'v{vid}.vo.json')))['lines']
def W(L, li, wi): return L[li]['words'][wi]['t0']

# ---------------- әр видеоның дыбыс сценарийі ----------------
Am, F, C_, G, Dm, E7 = [57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62], [50, 53, 57], [52, 56, 59]
def end_card(mus, sfx, t0=30.0):
    sfx.add(whoosh(.5), t0 - .3, .6); sfx.add(impact(), t0 + .15, .7); sfx.add(chime_up(), t0 + .25, .5)
    groove(mus, t0, 35, 120, [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], g=.9, arp=True)
    sfx.add(pop(88), t0 + 1.3, .5); sfx.add(pop(91), t0 + 1.55, .5); sfx.add(ding(96), t0 + 2.0, .35)

def v1(mus, sfx, L):
    stopA, stopB = W(L, 0, 7) - .55, W(L, 0, 7) + .4
    sfx.add(thunder(5), 0.0, 1.0); sfx.add(rainloop(6.3), 0, .55); sfx.add(engine_hum(stopA, 48, .35), 0, 1)
    sfx.add(sputter(), stopA, .9); sfx.add(thunder(3.5), stopB - .15, .8)
    for k in range(4): sfx.add(tap() * 2, stopB + .2 + k * .385, .4)  # апат шамы
    mus.add(pad([45, 52, 57], 6.0, 600), 0, .35)
    sfx.add(riser(1.0), 5.0, .5); sfx.add(whoosh(.5), 5.5, .6); sfx.add(impact(.7), 6.05, .8)
    groove(mus, 6.0, 22.0, 120, [Am, F, C_, G], arp=True, dombra=True)
    for li, wi in [(1, 2), (1, 5), (1, 7), (1, 9)]: sfx.add(pop(84 + wi), W(L, li, wi), .5)
    sfx.add(tap(), 11.15, .8); sfx.add(whoosh(.35), 11.35, .55)
    for k in range(6): sfx.add(tap(), 12.2 + k * .2, .45)
    for k in range(3): sfx.add(ding(86 + k * 3), W(L, 2, 3) - .15 + k * .22, .35)
    sfx.add(tap(), W(L, 2, 7) + .55, .8); sfx.add(chime_up(), W(L, 2, 7) + .6, .4)
    sfx.add(impact(.4), 17.5, .5); sfx.add(ding(91), W(L, 3, 6) - .15, .45)
    sfx.add(whoosh(.4), 21.85, .6); sfx.add(engine_hum(1.4, 62, .6), 22.0, 1); sfx.add(rainloop(1.3), 22.0, .35)
    groove(mus, 22.0, 23.3, 120, [Am], style='half', g=.8); sfx.add(riser(1.2), 22.1, .45)
    sfx.add(impact(.6), 23.3, .7); groove(mus, 23.3, 27.0, 120, [F, G, Am, Am], g=.9, arp=True)
    sfx.add(winch(1.4), 23.85, .8); sfx.add(tap() * 3, 25.1, .6)
    sfx.add(whoosh(.4), W(L, 4, 2) - .3, .5)
    for k in range(5): sfx.add(pop(84 + k * 2), W(L, 4, 3) + .55 + k * .12, .45)
    sfx.add(whoosh(.5), 26.8, .6); groove(mus, 27.0, 30.0, 120, [F, G, C_], g=1.0, arp=True)
    for k, wi in enumerate([4, 5, 7]): sfx.add(impact(.35), W(L, 4, wi), .35)
    end_card(mus, sfx)

def v2(mus, sfx, L):
    # хук: дірілдеген телефон + нақты «жаңа заказ» дыбысы
    for k in range(3): sfx.add(lp(saw(140, .18), 400) * .8, k * .3, .5)
    sfx.add(NEW_ORDER, 0.05, 1.0); sfx.add(NEW_ORDER, 0.85, .8); sfx.add(coin(), .3, .5); sfx.add(riser(1.0), 1.0, .5); sfx.add(impact(.8), 2.0, .8)
    mus.add(pad([45, 52, 57], 2.0, 900), 0, .25)
    groove(mus, 2.0, 6.0, 110, [F, C_], style='half', g=.7, arp=True)
    for k in range(3): sfx.add(whoosh(.35), 2.35 + k * .55, .4); sfx.add(stamp(), 2.95 + k * .55, .5)
    sfx.add(impact(1.0), W(L, 1, 0) - .05, .8); sfx.add(stamp(), W(L, 1, 0), .9); sfx.add(chime_up(), W(L, 1, 0) + .1, .5)
    groove(mus, 6.0, 22.3, 120, [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], g=1.0, arp=True, dombra=True)
    sfx.add(engine_hum(1.5, 70, .4), 6.9, 1); sfx.add(impact(.5), W(L, 1, 5) - .1, .6)
    sfx.add(whoosh(.35), 11.45, .5); sfx.add(tap(), W(L, 2, 1), .9); sfx.add(pop(88), W(L, 2, 1) + .05, .5)
    sfx.add(NEW_ORDER, W(L, 2, 3), .9); sfx.add(coin(), W(L, 2, 3) + .1, .4)
    sfx.add(tap(), W(L, 2, 7), .9); sfx.add(chime_up(), W(L, 2, 7) + .1, .4)
    sfx.add(whoosh(.45), 16.6, .55); sfx.add(engine_hum(2.6, 65, .5), 16.8, 1)
    sfx.add(sputter()[:int(.3 * SR)] * .3, 19.4, .4); sfx.add(ding(91), 20.0, .4)
    for k in range(5): sfx.add(pop(84 + k * 2), W(L, 3, 4) + .05 + k * .12, .45)
    sfx.add(riser(.8), 21.6, .4); sfx.add(impact(.6), 22.3, .6)
    groove(mus, 22.3, 27.0, 120, [[53, 57, 60], [55, 59, 62], [57, 60, 64], [57, 60, 64]], g=.95, arp=True)
    for k in range(8): sfx.add(coin(), 22.6 + k * .14, .25)
    sfx.add(chime_up(), W(L, 4, 5), .6); sfx.add(coin(), W(L, 4, 5) + .05, .5)
    sfx.add(whoosh(.5), 26.8, .6); groove(mus, 27.0, 30.0, 124, [[53, 57, 60], [55, 59, 62], [60, 64, 67]], g=1.0, arp=True, dombra=True)
    for wi in (0, 2, 3): sfx.add(impact(.3), W(L, 5, wi), .35)
    end_card(mus, sfx)
def v3(mus, sfx, L):
    sfx.add(thunder(4), 0.0, 1.0); sfx.add(thunder(3), 2.25, .8); sfx.add(rainloop(3.6), 0, .6)
    mus.add(pad([45, 52, 57], 3.6, 700), 0, .35); sfx.add(riser(.8), 2.8, .3)
    doorT, splT, wideT = W(L, 0, 6), W(L, 0, 7) + .1, W(L, 0, 8)
    sfx.add(lp(saw(80 + 0, .5) * .2 + noise(.5) * .2, 600) * np.linspace(1, 0, int(.5 * SR)), doorT - .2, .6)  # есік сықырлауы
    sfx.add(splash(), splT + .1, 1.0); sfx.add(impact(.6), splT + .1, .6)
    mus.add(pad([50, 53, 57], 3.0, 900), wideT, .3); sfx.add(pop(70), W(L, 0, 12) - .05, .6)
    groove(mus, 7.0, 11.8, 110, [[50, 53, 57], [52, 55, 59]], style='half', g=.75, arp=False)
    for k in range(2): sfx.add(splash()[:int(.6 * SR)] * .5, 7.45 + k * 1.0, .6)
    sfx.add(impact(.7), W(L, 1, 2), .6); sfx.add(lp(saw(110, .45), 900) * .6, W(L, 1, 2), .5)
    sfx.add(ding(91), W(L, 1, 5) - .1, .5); sfx.add(riser(1.0), 10.8, .45); sfx.add(whoosh(.5), 11.3, .6)
    groove(mus, 11.8, 25.6, 120, [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], g=1.0, arp=True, dombra=True)
    sfx.add(pop(88), W(L, 2, 1), .6); sfx.add(tap(), W(L, 2, 3) + .3, .9); sfx.add(whoosh(.35), W(L, 2, 3) + .45, .5)
    for k in range(3): sfx.add(ding(86 + k * 3), W(L, 2, 4) - .25 + k * .22, .35)
    sfx.add(tap(), W(L, 2, 8) + .1, .9); sfx.add(chime_up(), W(L, 2, 8) + .15, .4)
    sfx.add(whoosh(.45), 17.8, .55); sfx.add(engine_hum(1.7, 60, .55), 18.0, 1); sfx.add(sputter()[:int(.25 * SR)] * .3, 19.6, .4)
    sfx.add(winch(.6), 19.7, .5); sfx.add(suck(1.8), 20.2, .9)
    sfx.add(chime_up(), 21.9, .6); sfx.add(impact(.4), 21.9, .5)
    for k in range(6): sfx.add(ding(96 + (k % 3) * 2), 22.2 + k * .35, .2)
    sfx.add(whoosh(.4), 25.4, .5); groove(mus, 25.6, 30.0, 120, [[53, 57, 60], [55, 59, 62], [57, 60, 64], [60, 64, 67]], g=.95, arp=True)
    sfx.add(pop(80), W(L, 4, 1) - .1, .6); sfx.add(pop(76), W(L, 4, 1) + .05, .5)
    sfx.add(impact(.4), W(L, 4, 3), .4); sfx.add(impact(.7), W(L, 4, 6), .7); sfx.add(chime_up(), W(L, 4, 6) + .05, .5)
    end_card(mus, sfx)
def v4(mus, sfx, L):
    sfx.add(lp(saw(140, .18), 400) * .5, 0, .4); sfx.add(impact(1.0), .75, 1.0); sfx.add(tap() * 3, .75, .8)
    mus.add(pad([45, 48, 52], 5.0, 700), 1.0, .3)
    for i in range(3): sfx.add(lp(noise(.18), 3000) * np.exp(-T(.18) * 20), W(L, 0, 1 + i), .7)  # маркермен сызу
    sfx.add(lp(noise(2.5), 700) * .25, 2.6, .4)  # жел (қаңбақ)
    sfx.add(riser(.8), 5.2, .4); sfx.add(whoosh(.45), 5.75, .6); sfx.add(impact(.6), 6.0, .7)
    groove(mus, 6.0, 13.0, 118, [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], g=.95, arp=True)
    sfx.add(pop(86), W(L, 1, 3), .5); sfx.add(tap(), W(L, 1, 6) - .35, .9); sfx.add(whoosh(.3), W(L, 1, 6) - .15, .5)
    sfx.add(type_clicks(1.4), W(L, 1, 6) + .2, .5); sfx.add(tap(), W(L, 1, 7) + 1.2, .9)
    sfx.add(chime_up(), W(L, 2, 0), .6); sfx.add(impact(.5), W(L, 2, 0), .5)
    groove(mus, 13.0, 15.2, 118, [[53, 57, 60]], style='half', g=.6)
    for k in range(int(2.0 / .25)): sfx.add(tap() * .8, 13.0 + k * .25, .35)  # сағат тықылы
    sfx.add(whoosh(.4), 15.0, .5)
    groove(mus, 15.2, 21.1, 118, [[50, 53, 57], [55, 59, 62], [48, 52, 55], [57, 60, 64]], g=.9, arp=True, dombra=True)
    sfx.add(stamp() * .4, 15.6, .4); sfx.add(pop(84), W(L, 3, 6) - .1, .5); sfx.add(tap(), W(L, 3, 6) + .3, .6); sfx.add(ding(91), W(L, 3, 6) + .7, .4)
    sfx.add(NEW_ORDER, W(L, 3, 9) - .1, .7); sfx.add(whoosh(.3), W(L, 3, 9) - .15, .5)
    sfx.add(impact(.7), 21.1, .6); groove(mus, 21.1, 26.0, 124, [[53, 57, 60], [55, 59, 62], [60, 64, 67], [57, 60, 64]], g=1.0, arp=True, dombra=True)
    for k in range(5): sfx.add(whoosh(.3), 21.7 + [0, .25, .55, .9, 1.1][k], .35); sfx.add(stamp() * .5, 22.2 + [0, .25, .55, .9, 1.1][k], .4)
    sfx.add(engine_hum(2.6, 58, .6), W(L, 4, 3) - .2, 1)
    sfx.add(whoosh(.45), 25.8, .55); groove(mus, 26.0, 30.0, 124, [[53, 57, 60], [55, 59, 62], [57, 60, 64], [60, 64, 67]], g=1.0, arp=True)
    sfx.add(NEW_ORDER, 26.55, .7)
    for k in range(5): sfx.add(pop(84 + k * 2), 26.7 + k * .1, .45)
    for k in range(10): sfx.add(coin(), 26.6 + k * .2, .25)
    for wi in (0, 2, 3): sfx.add(impact(.3), W(L, 5, wi), .35)
    end_card(mus, sfx)

def main(vid):
    L = words(vid); mus, sfx = Bus(), Bus()
    {'1': v1, '2': v2, '3': v3, '4': v4}[vid](mus, sfx, L)
    vo = load(os.path.join(HERE, f'v{vid}.vo.wav')); vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
    duck = ducking(vo)
    m = mus.st(); m /= (np.abs(m).max() + 1e-9); s = sfx.st(); s /= (np.abs(s).max() + 1e-9)
    mix = m * .42 * duck[:, None] + s * .55 + np.stack([vo, vo], 1) * 1.0
    # жұмсақ лимитер
    mix = np.tanh(mix * 1.1) / np.tanh(1.1)
    out = os.path.join(HERE, f'v{vid}.mix.wav'); wavfile.write(out, SR, (mix * 32767 * .95).astype(np.int16))
    # громкость: TikTok үшін ~ -14 LUFS
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', out, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', os.path.join(HERE, f'v{vid}.final.wav')], check=True)
    print('ok', vid)

if __name__ == '__main__':
    for v in sys.argv[1:]: main(v)
