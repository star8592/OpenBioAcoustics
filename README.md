# OpenBioAcoustics
Open science for human respiratory, voice and oral/ENT acoustics.
Research software, not a medical device or diagnostic tool.
## Mission
Connect anatomy, physiology, pathology, acoustics and reproducible computation.
Start with respiratory acoustics and asthma-related research questions, then expand to voice and oral/ENT.
## Status
Experimental Rust DSP library: RMS, clipping, FFT peak and spectral centroid. No validated disease model.
## Contribute
Researchers, clinicians, engineers and patient advocates are welcome. See docs/research-charter.md and CONTRIBUTING.md.
## 中文
开放人体生物声学研究：以解剖、生理、病理和物理声学为基础，研究呼吸、发声及口腔耳鼻喉信号。
目前仅提供实验性声学计算，不用于诊断、排除疾病或指导治疗。
代码采用 Apache-2.0。禁止在公开 issue 或仓库上传个人健康录音及可识别信息。

## Native Android

- `android/`: independent native Android app prototype for explicit, local-only PCM capture with per-chunk AES-GCM encryption using Android Keystore. See `android/README.md` for platform constraints and test gates.

## Research web tools (experimental)

The local-first research UI currently includes:
- `web/registry.html`: consent-scope-gated pseudonymized recording manifest builder (metadata only; no audio upload).
- `web/timeline.html`: read-only longitudinal view of the existing encrypted local symptom/peak-flow diary.
- `schemas/longitudinal-observation.schema.json` and `docs/longitudinal-respiratory-data-model.md`: versioned event model for future longitudinal ingestion.
- `web/manifest.webmanifest` and `web/sw.js`: installable PWA shell with a strict static-page cache allowlist; no recordings, diary records or arbitrary URLs are cached.
- `web/annotator.html`: local audio waveform and event annotation.
- `web/reviewer.html`: pairwise annotation comparison and human adjudication.
- `docs/respiratory-recording-collection-protocol.md`: standardized collection and privacy protocol.
- `schemas/respiratory-recording-manifest.schema.json`: recording metadata contract.

These pages are research prototypes, not clinical software. The manifest builder records an opaque consent-register reference and reviewer verification assertion; it does not store consent documents or verify legal consent by itself. Never commit identifiable health data or raw recordings to this repository.
