#!/usr/bin/env python3
"""Procedural, very quiet environment SFX bed (no samples needed).
Reads build/plan.json, writes build/sfx.wav (mono, 44.1 kHz)."""
import json, math, random, sys
import numpy as np
import wave

SR = 44100
plan = json.load(open("build/plan.json"))
total = plan["total"] / plan["fps"]
N = int(total * SR) + SR
out = np.zeros(N, dtype=np.float64)
rnd = random.Random(18)
nrng = np.random.default_rng(18)


def add(t, sig, gain=1.0):
    i = int(t * SR)
    if i < 0 or i >= N:
        return
    j = min(N, i + len(sig))
    out[i:j] += sig[: j - i] * gain


def env(n, a=0.005, r=0.08):
    e = np.ones(n)
    na = max(1, int(a * SR))
    e[:na] = np.linspace(0, 1, na)
    nr = max(1, int(r * SR))
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


def lowpass(x, k):
    kern = np.ones(k) / k
    return np.convolve(x, kern, mode="same")


def noise(n):
    return nrng.standard_normal(n)


def pink(n):
    w = noise(n)
    f = np.fft.rfft(w)
    f /= np.sqrt(np.maximum(np.arange(len(f)), 1))
    p = np.fft.irfft(f, n)
    return p / (np.abs(p).max() + 1e-9)


def band(x, lo, hi):
    f = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    f[(fr < lo) | (fr > hi)] = 0
    return np.fft.irfft(f, len(x))


def step():
    n = int(0.11 * SR)
    s = lowpass(noise(n), 40) * np.exp(-np.arange(n) / (0.022 * SR))
    th = np.sin(2 * np.pi * (95 + rnd.random() * 25) * np.arange(n) / SR) * np.exp(-np.arange(n) / (0.03 * SR))
    return (s * 2.2 + th * 0.6) * env(n, 0.001, 0.03)


def cluck():
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    f0 = 520 + rnd.random() * 160
    ph = 2 * np.pi * (f0 * t + 90 * np.sin(2 * np.pi * 22 * t) / (2 * np.pi * 22))
    s = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)) * np.exp(-t / 0.06)
    return s * env(n, 0.004, 0.05)


def chirp():
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    f = 2600 + rnd.random() * 1600
    sw = f * (1 + 0.25 * np.sin(2 * np.pi * (8 + rnd.random() * 10) * t))
    s = np.sin(2 * np.pi * np.cumsum(sw) / SR)
    return s * env(n, 0.01, 0.06)


def bed(kind, t0, t1):
    n = int((t1 - t0) * SR)
    if n <= 0:
        return
    seg = np.zeros(n)
    tt = np.arange(n) / SR
    if kind in ("yard", "school"):
        seg += band(pink(n), 120, 1800) * 0.020
        for _ in range(int((t1 - t0) / 2.4)):
            add(t0 + rnd.random() * (t1 - t0 - 0.4), chirp() * 0.040 * (1 + rnd.random()), 1)
        if kind == "yard":
            for _ in range(int((t1 - t0) / 9)):
                st = t0 + rnd.random() * (t1 - t0 - 1.2)
                for k in range(rnd.randint(2, 4)):
                    add(st + k * 0.19, cluck() * 0.040, 1)
        if kind == "school":
            seg += band(pink(n), 500, 3000) * 0.012 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.31 * tt))
    elif kind == "wedding":
        seg += band(pink(n), 150, 1500) * 0.034 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.17 * tt))
        for _ in range(int((t1 - t0) / 3.5)):
            add(t0 + rnd.random() * (t1 - t0 - 0.4), chirp() * 0.030, 1)
    elif kind == "ward":
        hum = np.sin(2 * np.pi * 50 * tt) * 0.010 + band(pink(n), 200, 1200) * 0.020 * (0.75 + 0.25 * np.sin(2 * np.pi * 1.9 * tt))
        seg += hum + band(pink(n), 200, 1400) * 0.010
    elif kind == "shop":
        seg += band(pink(n), 120, 2000) * 0.024 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.21 * tt))
    elif kind == "room":
        # night: crickets + faint fan
        for k in range(1, 3):
            seg += np.sin(2 * np.pi * (4300 + k * 60) * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * (28 + k) * tt)) ** 4 * (0.5 + 0.5 * np.sin(2 * np.pi * 1.1 * tt)) * 0.0055
        seg += band(pink(n), 80, 900) * 0.012 * (0.8 + 0.2 * np.sin(2 * np.pi * 2.3 * tt))
    elif kind == "print":
        seg += band(pink(n), 100, 1600) * 0.020 + np.sin(2 * np.pi * 120 * tt) * 0.0035
        for k in range(int((t1 - t0) / 0.5)):
            add(t0 + k * 0.5 + 0.8, step() * 0.05, 1)
    # soft edges so scene changes cross-fade
    f = int(min(0.5, (t1 - t0) / 3) * SR)
    seg[:f] *= np.linspace(0, 1, f)
    seg[-f:] *= np.linspace(1, 0, f)
    add(t0, seg, 1.0)


for s in plan["shots"]:
    t0 = s["a"] / plan["fps"]
    t1 = s["b"] / plan["fps"]
    kind = s["amb"]
    if kind == "room" and not s["night"]:
        kind = "shop"
    bed(kind, t0 - 0.3, t1 + 0.3)

for c in plan["cues"]:
    t, k = c["t"], c["kind"]
    if k == "step":
        add(t, step() * 0.07 * c.get("v", 1) * (0.8 + 0.4 * rnd.random()))
    elif k == "door":
        n = int(0.55 * SR)
        tt = np.arange(n) / SR
        creak = np.sin(2 * np.pi * np.cumsum(180 + 160 * tt / 0.5 + 12 * np.sin(2 * np.pi * 31 * tt)) / SR)
        creak += 0.4 * np.sin(2 * np.pi * np.cumsum(360 + 300 * tt / 0.5) / SR)
        add(t, creak * np.sin(np.pi * np.minimum(tt / 0.5, 1)) * 0.025 * env(n, 0.05, 0.1))
        add(t + 0.5, step() * 0.09)
    elif k == "shutter":
        for dt, g in ((0.0, 1.0), (0.055, 0.7)):
            n = int(0.012 * SR)
            add(t + dt, band(noise(n), 1500, 6000) * np.exp(-np.arange(n) / (0.003 * SR)) * 0.16 * g)
        n = int(0.09 * SR)
        tt = np.arange(n) / SR
        add(t + 0.0, np.sin(2 * np.pi * 1850 * tt) * np.exp(-tt / 0.03) * 0.03)
    elif k == "pen":
        d = max(0.5, c.get("d", 2))
        n = int(d * SR)
        tt = np.arange(n) / SR
        sc = band(noise(n), 2500, 7000) * (0.5 + 0.5 * np.sin(2 * np.pi * 6.5 * tt + 1.7 * np.sin(2 * np.pi * 1.3 * tt))) ** 2
        add(t, sc * env(n, 0.1, 0.2) * 0.055)
    elif k == "paper":
        n = int(0.35 * SR)
        tt = np.arange(n) / SR
        add(t, band(noise(n), 1800, 7500) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 14 * tt))) * env(n, 0.03, 0.2) * 0.05)
    elif k == "hook":
        n = int(0.05 * SR)
        tt = np.arange(n) / SR
        add(t, np.sin(2 * np.pi * 1100 * tt) * np.exp(-tt / 0.012) * 0.05)
        add(t + 0.14, step() * 0.06)

peak = np.abs(out).max()
if peak > 0.9:
    out *= 0.9 / peak
pcm = (out * 32767).astype("<i2")
with wave.open("build/sfx.wav", "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print(f"sfx.wav: {total:.1f}s, cues={len(plan['cues'])}, peak={peak:.3f}")
