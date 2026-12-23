# Respiratory-cycle research protocol (pre-clinical)

## Objective
Develop and validate methods to detect respiratory-cycle boundaries and, only where supported by reference labels, distinguish inspiration and expiration from respiratory audio. This is a research protocol, not a diagnostic or treatment tool.

## Why the current energy detector is insufficient
The current 50 ms RMS envelope marks elevated acoustic activity. It cannot determine whether a segment is breathing, identify inspiration versus expiration, or distinguish wheeze from speech, cough, movement, ambient noise, or microphone handling. Quiet breathing may fall below its adaptive threshold. A wheeze may occur during either respiratory phase and may be absent in severe obstruction. Therefore the current detector must not be relabeled as a breath detector.

## Required synchronized reference signals
For development data, collect (with ethics approval and informed consent):
- Respiratory audio from a documented microphone and fixed placement.
- A reference respiratory phase signal where feasible (e.g. respiratory inductance plethysmography or pneumotachography under an approved protocol).
- Timestamped expert annotations for breath onset, inspiration/expiration boundaries, pauses, cough, speech, wheeze candidates and artifact.
- Context labels: posture, activity/rest, environment, device, microphone distance, medication timing and symptom observations where appropriate.

Avoid collecting unnecessary identifiers. Separate identity/contact data from pseudonymized research records. Define retention, access, withdrawal and deletion procedures before enrolling participants.

## Annotation schema
Each event should contain:
- subject_id (pseudonymous), recording_id, annotator_id and annotation version
- event_type: inspiration, expiration, pause, cough, speech, wheeze_candidate, other_artifact, uncertain
- start_time_s, end_time_s, confidence and optional notes
- reference_source and synchronization uncertainty

Allow overlapping events: wheeze can overlap inspiration or expiration; cough can interrupt a cycle. Do not force all sound into mutually exclusive breath labels.

## Evaluation design
- Split by participant, never random audio windows, to prevent identity leakage.
- Keep at least one device and one environment as external/generalization tests when dataset size permits.
- Report phase-boundary absolute error, event sensitivity, positive predictive value, F1, false positives per minute, missed events, coverage and calibration.
- Report confidence intervals and stratify by age band, device, environment, recording quality and symptom context where sample sizes permit.
- Compare to simple baselines and an abstention-capable model. An uncertain output is preferable to a confident incorrect phase label.
- Freeze the protocol and thresholds before final held-out evaluation.

## Proposed staged development
1. Build a consented, de-identified, expert-annotated pilot dataset with synchronized reference.
2. Establish inter-annotator agreement and adjudicate disagreements.
3. Evaluate signal quality and artifact detection independently from respiratory event detection.
4. Benchmark envelope, spectral flux, band-limited energy and time-frequency features.
5. Develop temporal models only after a reproducible subject-disjoint baseline exists.
6. Perform prospective validation and clinical review before any patient-facing risk messaging.

## Safety and product boundary
No audio-only model should claim to rule out asthma, predict a severe attack, recommend medication changes, or reassure users that breathing is safe. A lack of detected sound is not evidence of normal breathing. Emergency symptoms require urgent medical care regardless of app output.
