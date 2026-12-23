# Roadmap
P0: reproducible acoustic measurements, signal quality, STFT, respiratory event annotations.
P0: anatomy/physiology/pathology/acoustics evidence registry with DOI, provenance, study design, limitations and licensing.
P1: smartphone capture calibration, longitudinal baselines, cough and voice features.
P2: clinician-led validation and independent evaluation; no clinical claims before evidence.
P3: oral/ENT and multimodal research.
Open code and methods; controlled access to sensitive data. Commercial services may be separate.

## Current implementation sequence (research prototype)

P0:
- Versioned respiratory recording manifest and consent-scoped collection protocol.
- Local encrypted diary vault and read-only longitudinal symptom/PEF timeline.
- Pseudonymized longitudinal event schema covering symptoms, peak flow, medication events, environment, sleep, audio references, clinician review and care encounters.
- Installable PWA static shell with an explicit offline cache allowlist.
- Human annotation, inter-annotator review and adjudication tools.

P1:
- Migrate diary entries to a versioned append-only event model without losing existing encrypted records.
- Add structured symptom, night-awakening, activity-limitation and measurement-context capture.
- Add explicit personal profile setup, guardian/assent workflow where applicable, consent register separation and per-scope revocation.
- Add export/import integrity checks, backup/restore and device migration before cloud sync.
- Implement Android-native capture only after device-specific background recording, microphone permission, battery and interruption tests.

P2:
- Design consent-aware synchronization: server-side identity separation, per-subject authorization, encryption/key lifecycle, audit trail, deletion/withdrawal, conflict handling and data residency.
- Establish clinically reviewed personal action-plan data model; never invent universal PEF zones.
- Prospective validation, external device validation and clinician-led safety review before any risk alert.

No model output is a diagnosis, emergency triage, reassurance of safety or medication instruction. The research UI remains non-clinical until evidence and applicable regulatory review support a narrower claim.
