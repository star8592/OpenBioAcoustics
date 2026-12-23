# Respiratory Audio Acquisition and Annotation Protocol

**Version:** 0.1.0  
**Date:** 2026-12-23  
**Status:** Research draft. Requires respiratory clinician, pediatric, ethics, privacy and human-factors review before participant deployment.

## 1. Purpose and boundaries

This protocol aims to make repeated audio observations technically comparable and annotatable. It does not define a diagnostic recording, a clinical auscultation substitute, an asthma classifier or an exacerbation alarm.

Never ask a participant to provoke cough, wheeze, breathlessness or another symptom. Never ask a participant to stop medication, delay care or continue recording during distress. Follow the participant's clinician-provided action plan and seek urgent/emergency care when appropriate.

## 2. Separate acquisition tasks

Do not pool different tasks into one reference distribution or model input:
- quiet tidal breathing;
- standardized short speech/phonation;
- naturally occurring cough event (recorded only if it occurs; no repeated induced coughing);
- clinician-supervised auscultation, if included in a separate clinical protocol;
- ambient/context recording is not a default task and should be avoided.

Store task identifier and protocol version with every recording. A cough clip is not interchangeable with a breathing clip; speech is not lung auscultation.

## 3. Device and signal metadata

Capture what the platform can reliably report:
- device manufacturer/model class and OS version;
- microphone route (built-in, wired headset, Bluetooth, external microphone);
- actual sample rate, channel count and encoding/codec;
- PCM bit depth if known;
- automatic gain control, noise suppression, echo cancellation and voice-processing state when known;
- app and acquisition implementation versions;
- recording start/end timestamps with UTC offset and IANA timezone;
- participant posture and microphone placement only if specified by the protocol;
- task completion, interruption and participant/caregiver assistance;
- quality flags: clipping, silence, low level, handling noise, wind, speech overlap, channel dropout and truncated capture.

Unknown metadata must be marked unknown, not guessed. Device signature changes require a separate reference context or a bridging study.

## 4. Engineering reference capture settings

For research interoperability, preserve original audio when consent and governance permit. If a derived analysis copy is created:
- mono PCM is the current analyzer input contract;
- use a documented, lossless conversion pipeline;
- do not silently resample or normalize;
- record original and derived sample rates, bit depth, channel mapping, processing steps and checksums;
- do not assume 48 kHz is intrinsically more clinically valid than 16 kHz;
- validate the effective bandwidth of each microphone and operating-system audio path.

A nominal target sample rate may be selected per study after device feasibility testing. All participants in a comparison must follow a compatible acquisition protocol or be analyzed in explicitly stratified device/protocol groups.

## 5. Quality control

A recording should be classified as accepted, needs_review or rejected using preregistered technical criteria. At minimum inspect:
- clipping/saturation fraction;
- silence and near-silence;
- signal level and signal-to-noise limitations;
- sample-rate and channel consistency;
- duration and truncation;
- non-respiratory contamination;
- device/audio processing changes.

Do not interpret low amplitude as weak breathing or high amplitude as severe disease: microphone distance, gain control, placement and environment alter amplitude. A rejected recording is missing/invalid evidence, not a normal result.

## 6. Annotation ontology and adjudication

Use event-level labels with start/end times and uncertainty:
- inspiration;
- expiration;
- pause;
- cough;
- speech;
- wheeze candidate;
- crackle candidate;
- rhonchus candidate;
- other artifact;
- uncertain.

A candidate acoustic event is not a diagnosis. Record annotator role, annotation tool/version, confidence, adjudication state and disagreement. For reliability studies, use blinded independent annotators and report event-level agreement (e.g., precision/recall/F1 against adjudicated reference, temporal intersection-over-union, and inter-rater agreement with confidence intervals). Do not report one accuracy number without prevalence and class-specific performance.

## 7. Frame-level descriptors

The Rust module `src/acoustics.rs` computes generic frame descriptors:
- RMS after frame mean removal;
- zero-crossing rate;
- spectral centroid;
- spectral flatness;
- relative energy in documented broad frequency bands;
- frame start/end timestamps.

The current API requires explicit frame and hop durations. These descriptors are engineering measurements only. They do not detect or identify wheeze, crackles, airway obstruction, inflammation or asthma. Frame duration and frequency bands must be preregistered and justified for each study. Do not treat overlapping frames as independent participants or independent clinical events.

## 8. Validation sequence

1. Unit-test known synthetic tones, silence, mixtures, clipping, noise and invalid inputs.
2. Compare output against an independent reference implementation (Python/R/NumPy/SciPy) on fixed test vectors.
3. Test device and OS microphone paths using calibrated acoustic fixtures.
4. Quantify repeatability within session, between sessions, devices and rooms.
5. Validate annotation ontology and blinded inter-rater reliability.
6. Only then assess association with independently measured respiratory physiology.
7. Prognostic evaluation requires prospective cohorts, adjudicated endpoints, temporal and external validation, calibration and false-alert burden.

## 9. Privacy and pediatric safeguards

No background microphone access. Recording must be explicit, visible and user-initiated. Avoid bystanders and unrelated speech; do not collect raw GPS or contacts. Store raw audio only when necessary, consented and access-controlled; define retention/deletion and withdrawal handling.

Pediatric recording requires applicable ethics review, guardian permission and age-appropriate child assent. Do not infer diagnosis or disease severity from a child's voice or cough. Adult models, thresholds and reference ranges must not be applied to children without independent pediatric validation.

## 10. Local frame-analysis CLI

The research CLI accepts mono normalized float32 little-endian PCM from stdin and writes a JSON object:
```sh
cat normalized-mono-f32le.pcm | cargo run --release --bin analyze_frames -- 16000 32 16
cargo run --release --bin analyze_frames -- --self-test
```
Arguments are sample rate (Hz), frame length (ms) and hop length (ms). The output feature-set identifier is `generic_audio_frame_descriptors_v1`. The self-test emits synthetic data only. This CLI currently accepts already-decoded PCM; it is not an audio-file decoder and must not silently resample or normalize input.

## 11. Independent numerical reference check

`scripts/verify-acoustic-reference.py` is a standard-library-only direct-DFT reference implementation. It generates deterministic float32 multi-tone PCM, runs the Rust CLI, and compares selected frames for RMS, zero-crossing rate, spectral centroid, spectral flatness and broad-band energy fractions. It is an implementation-consistency check on synthetic signals, not a physiological or clinical validation. It runs in Research CI.

## 12. Event-time uncertainty contract

Longitudinal event schema v1.2.0 adds optional top-level `time_uncertainty_ms`, a non-negative bound around `observed_at`. `recorded_at` remains the data-entry timestamp and must not be substituted for event occurrence time. Temporal association requires explicit uncertainty for both the event clock and recording clock. If uncertainty is unknown, leave it unknown and do not run a forced alignment. Schema v1.1.0 remains available and unchanged.
