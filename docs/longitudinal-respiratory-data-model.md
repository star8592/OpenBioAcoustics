# Longitudinal respiratory data model v1.0.0

## Purpose

Represent each timestamped observation as an independent, immutable event linked by a study-scoped pseudonymous subject identifier. This supports a chronological record across symptom reports, home measurements, audio recordings, environment and clinician review without pretending that every event is a diagnosis or a complete clinical encounter.

## Event envelope

Use `schemas/longitudinal-observation.schema.json`. Every event has:
- random event ID, study-scoped subject pseudonym and opaque consent-register reference;
- event type and observed/recorded timestamps, both with explicit UTC offsets;
- IANA timezone name;
- source/provenance (participant, caregiver, home meter, connected device, clinician or research staff);
- event-specific payload and optional quality metadata.

Keep the original observation time distinct from entry time. Late-entered diary entries must not be silently backdated as if they were captured live. Corrections should create a superseding event with provenance rather than rewriting source evidence without an audit trail.

## Supported event types

1. Symptom check-in: self-reported cough, wheeze, breathlessness, chest tightness, a simple 0–3 self-report severity, night awakenings and activity limitation.
2. Peak expiratory flow: numeric L/min value, meter type, measurement context, attempt number, best-of-session marker, medication timing context and whether technique was supervised.
3. Medication event: participant-reported taken/missed/delayed/use-for-symptoms event and broad category. This is a record, never a recommendation or instruction to change a regimen.
4. Environmental exposure: reported pollen, dust, mold, pets, smoke, pollution, cold air, humidity, strong odors and infection contact.
5. Sleep observation: subjective sleep quality and reported snoring/night cough.
6. Audio recording reference: opaque recording/storage identifiers, not a public URL or embedded audio.
7. Clinical review: reviewer pseudonym and review summary; clinical decisions remain the clinician's responsibility.
8. Care encounter: broad care setting and reason category, with an opaque protected-document reference if needed.
9. Other: explicitly categorized note.

## Time-series rules

- Store original units and measurement context. Do not convert a peak-flow value into a severity zone unless a separate, clinician-approved personal action-plan configuration explicitly supplies the patient's own thresholds and the feature has been validated.
- Do not apply one universal PEF baseline or threshold to all participants. Personal reference values must be clinician-confirmed, versioned, dated and linked to the participant's approved action plan.
- A missing measurement is not zero. Preserve missingness and reasons where known.
- Keep device identity pseudonymous but stable within the study; record meter/device changes so longitudinal shifts are not mistaken for physiology.
- Do not infer medication efficacy, exacerbation, asthma control or emergency safety from one isolated measurement or acoustic feature.
- Preserve raw values and source provenance. Derived features must include algorithm/version, input event IDs, computation time and uncertainty.
- For children, account for growth and clinician review when interpreting longitudinal peak-flow trends; never reuse adult thresholds.

## Consent and minors

Every event references a protected consent register and is accepted only for approved purposes. Audio, diary, model-training, research sharing and longitudinal follow-up scopes remain distinct. For minors, use the applicable guardian permission and age-appropriate assent process. A family member's consent does not automatically authorize another family member's data.

## Safety boundary

This model is for research and personal recordkeeping, not an asthma diagnosis, attack prediction, triage system or medication decision engine. The app must never tell a user to delay urgent care, stop or alter prescribed treatment, or treat a missing symptom/audio signal as proof of safety. Emergency warning symptoms must be handled with conservative, clinician-reviewed safety content, independent of model scores.

## Implementation sequence

1. Validate the schema with synthetic fixtures.
2. Store encrypted events locally using an append-only event log and exportable, versioned backup.
3. Add event history/timeline with explicit source and data-quality labels.
4. Add consent-aware synchronization only after server-side identity separation, access control, audit logs, key management, deletion/withdrawal workflows and conflict resolution are designed and tested.
5. Add derived longitudinal summaries only after reference baselines, missing-data handling and prospective validation are specified.

No patient data should be committed to Git or included in CI artifacts. CI fixtures must be synthetic.

## Schema evolution: v1.1.0

The original `schemas/longitudinal-observation.schema.json` remains the v1.0.0 contract for existing records. New modality support is introduced additively in `schemas/longitudinal-observation-v1.1.0.schema.json`; do not reinterpret old records or silently rewrite their version.

New event types:
- `spirometry_measurement`: FEV1, FVC, FEV1/FVC, maneuver quality and reference-equation provenance.
- `oscillometry_measurement`: frequency-indexed resistance/reactance, replicate count, device and quality status.
- `feno_measurement`: ppb value, maneuver quality and device.
- `pulse_oximetry_measurement`: SpO2 estimate, signal quality and optional pulse/device context.
- `respiratory_audio_annotation`: time-bounded acoustic events with ontology version, annotator role and adjudication status.

These are observations, not disease diagnoses. A pulse-oximeter reading is not an airflow measure; FeNO is not a universal asthma severity score; respiratory audio annotations are not asthma labels. Derived clinical interpretation remains outside the schema.

The v1.1.0 schema contract test is `web/tests/longitudinal-schema-v1_1.test.cjs`. It checks structural contracts using synthetic schema data only. Full JSON Schema validation against a standards-compliant validator remains a separate CI requirement before production ingestion.
