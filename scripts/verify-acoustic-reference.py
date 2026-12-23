#!/usr/bin/env python3
"""Independent, stdlib-only DFT cross-check for the Rust frame analyzer."""
import json
import math
import struct
import subprocess
import sys

RATE = 16000
FRAME_MS = 32
HOP_MS = 16
FRAME = RATE * FRAME_MS // 1000
HOP = RATE * HOP_MS // 1000
DURATION = RATE

# Deterministic multi-tone signal, quantized exactly as float32 PCM input.
samples = []
for i in range(DURATION):
    value = (0.31 * math.sin(2 * math.pi * 440 * i / RATE)
             + 0.17 * math.sin(2 * math.pi * 1700 * i / RATE)
             + 0.08 * math.sin(2 * math.pi * 3200 * i / RATE))
    samples.append(struct.unpack("<f", struct.pack("<f", value))[0])
pcm = b"".join(struct.pack("<f", x) for x in samples)

command = ["cargo", "run", "--quiet", "--bin", "analyze_frames", "--",
           str(RATE), str(FRAME_MS), str(HOP_MS)]
run = subprocess.run(command, input=pcm, stdout=subprocess.PIPE,
                     stderr=subprocess.PIPE, check=True)
actual = json.loads(run.stdout)
assert actual["feature_set"] == "generic_audio_frame_descriptors_v1"
assert actual["frame_count"] == 61

def reference(frame):
    mean = sum(frame) / len(frame)
    centered = [x - mean for x in frame]
    rms = math.sqrt(sum(x*x for x in centered) / len(centered))
    crossings = sum((a < 0 <= b) or (a >= 0 > b)
                    for a, b in zip(centered, centered[1:]))
    zcr = crossings / (len(centered) - 1)
    n = len(frame)
    power = []
    for k in range(n // 2 + 1):
        real = 0.0
        imag = 0.0
        for i, x in enumerate(centered):
            window = 0.5 - 0.5 * math.cos(2 * math.pi * i / (n - 1))
            angle = 2 * math.pi * k * i / n
            real += x * window * math.cos(angle)
            imag -= x * window * math.sin(angle)
        power.append(real*real + imag*imag)
    total = sum(power[1:])
    centroid = sum(p * k * RATE / n for k, p in enumerate(power) if k) / total
    positive = [p for p in power[1:] if p > 0]
    flatness = math.exp(sum(math.log(p) for p in positive) / len(positive)) / (sum(positive) / len(positive))
    edges = [(80, 500), (500, 1500), (1500, 4000), (4000, RATE/2)]
    bands = []
    for low, high in edges:
        bands.append(sum(power[k] for k in range(1, len(power))
                         if low <= k * RATE / n < high) / total)
    return rms, zcr, centroid, flatness, bands

for index in (0, 7, 23, 45, 59):
    start = index * HOP
    expected = reference(samples[start:start + FRAME])
    observed = actual["frames"][index]
    pairs = [
        ("rms", expected[0], observed["rms"], 2e-6),
        ("zero_crossing_rate", expected[1], observed["zero_crossing_rate"], 1e-12),
        ("spectral_centroid_hz", expected[2], observed["spectral_centroid_hz"], 0.02),
        ("spectral_flatness", expected[3], observed["spectral_flatness"], 2e-5),
    ]
    for name, want, got, tolerance in pairs:
        if abs(want - got) > tolerance:
            raise SystemExit(f"{name} mismatch at frame {index}: reference={want}, rust={got}")
    for band, (want, got) in enumerate(zip(expected[4], observed["band_energy_fraction"])):
        if abs(want - got) > 2e-6:
            raise SystemExit(f"band {band} mismatch at frame {index}: reference={want}, rust={got}")

print("INDEPENDENT_DFT_REFERENCE_PASS frames=5 method=stdlib-direct-dft")
