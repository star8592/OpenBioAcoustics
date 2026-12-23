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
## Medical research foundation

The product roadmap is derived from respiratory medicine and measurement science, not from feature-first app planning. See:
- `docs/research-charter.md`: governing scientific, safety, pediatric, privacy and validation principles.
- `docs/medical-research-roadmap.md`: first-principles research workstreams and evidence-based phase gates.
- `docs/evidence-registry-and-review-standard.md`: source registry, evidence grading and review rules.
- `docs/asthma-first-principles-baseline.md`: initial evidence-grounded synthesis connecting asthma mechanisms, observables, measurement limits and research questions.
- `docs/respiratory-dataset-catalog.md`: dataset intake rules and candidate audit, including the 2026 SMART-Ped pediatric smartphone dataset.
- `docs/respiratory-causal-map-and-observable-signals.md`: causal chain from biology to measurable signals, event ontology and falsifiable research hypotheses.
- `docs/measurement-modality-specifications.md`: measurands, required metadata, quality gates and limits for audio, spirometry, PEF, oscillometry, FeNO, SpO2 and symptom/context data.
- `schemas/longitudinal-observation-v1.1.0.schema.json`: additive event schema for spirometry, oscillometry, FeNO, pulse oximetry and adjudicated respiratory-sound annotations; v1.0.0 remains intact.
- `docs/exacerbation-early-signal-research.md`: evidence synthesis and falsifiable research plan for small-airway, acoustic, voice and longitudinal early-signal candidates.
- `docs/home-respiratory-observation-protocol-draft.md`: task-specific home capture protocol, repeatability gates, baseline eligibility and pediatric safeguards (draft; requires clinical/ethics review).
- `src/baseline/within-person-reference.cjs` and `docs/within-person-reference-engine.md`: research-only robust within-person reference comparison with explicit unit/device/protocol/context gates.
- `src/baseline/observation-adapter.cjs`: explicit v1.1.0 spirometry/FeNO/oscillometry feature adapter with quality and modality boundaries.
- `src/acoustics.rs`: frame-level generic audio descriptors (RMS, zero-crossing rate, spectral centroid/flatness and broad-band energy fractions); explicitly non-diagnostic.
- `src/bin/analyze_frames.rs`: stdin mono normalized float32 PCM to versioned JSON frame-feature output; supports `--self-test`.
- `docs/respiratory-audio-acquisition-protocol.md`: task-separated acquisition, device metadata, quality control, annotation and pediatric/privacy safeguards.
- `docs/respiratory-digital-biomarker-evidence-ledger-2026.md`: dated evidence review with design implications and explicit evidence gaps.

The initial scientific focus is anatomy → biophysics → physiology → pathophysiology → observable signals → measurement validity → longitudinal research. Clinical claims remain out of scope until independently validated.

- `src/timeline/temporal-alignment.cjs`: uncertainty-interval association of timestamped observations with recordings; no forced alignment at ambiguous clock boundaries.
- `docs/respiratory-digital-biomarker-evidence-ledger-2026.md`: expanded with 2026 pediatric wearable, TACTICAS voice, AWARE smartphone and pediatric telemedicine evidence.

- `schemas/longitudinal-observation-v1.2.0.schema.json`: additive event-time uncertainty contract for safe multimodal temporal association.
- `src/timeline/temporal-alignment.cjs`: consumes explicit event and recording clock uncertainty; missing uncertainty is rejected.

- `docs/asthma-trigger-susceptibility-time-framework-v1.0.md`: first-principles framework for personal trigger discovery, susceptibility, exposure interactions, lagged outcomes, night-time patterns, and safety boundaries.

- `schemas/asthma-context-event-v1.0.0.schema.json`: versioned infection, pollen, weather, exertion, sleep, adherence and environmental-context event contract.
- `src/triggers/lag-window.cjs`: uncertainty-aware descriptive overlap of exposure and outcome timing; does not infer causation or clinical risk.

- `web/triggers.html`: local encrypted multi-profile trigger, symptom, sleep, activity, medication-context and clinician-outcome timeline; separate ciphertext store, reuses the local vault key, no upload or location collection.
- `src/triggers/n-of-1-matched-windows.cjs`: minimum-sample-gated, same-person matched exposed/unexposed window description; prohibits cross-person pooling and overlapping/reused windows.
