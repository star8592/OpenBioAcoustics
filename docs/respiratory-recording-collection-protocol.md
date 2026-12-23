# Respiratory recording collection protocol v1.0.0

**Status:** research protocol draft; not a clinical protocol and not approval to recruit participants.

## 1. Purpose and scope

Create reproducible, consent-scoped respiratory audio recordings with sufficient metadata to evaluate signal quality, respiratory-cycle annotation, device effects and longitudinal change. The first pilot is observational: ordinary breathing and naturally occurring symptoms only. Never ask a participant to exercise, withhold medication, change medication, deliberately provoke cough/wheeze or delay care to obtain a recording.

## 2. Participant and consent gate

Before any participant recording:
- Obtain the applicable ethics/IRB determination and institutional approval for the exact protocol, sites, data flows and intended reuse.
- Obtain informed consent from the participant or legally authorized representative as applicable. For minors, obtain parent/guardian permission and age-appropriate child assent where required by law and ethics review. Do not enroll a child merely because a family member has asthma.
- Consent scopes are separate: audio collection, health diary, research analysis, model training, controlled research sharing and longitudinal follow-up. A refusal or withdrawal from optional model-training or sharing scope must not be silently treated as consent.
- Store legal identity, contact details, consent documents and signatures in a separate protected consent register. Research manifests contain only an opaque consent_reference and pseudonymous identifiers.
- Document withdrawal, deletion, retention, access, backup and incident-response procedures before enrollment. Define what can be deleted from active systems and what must be retained under approved research-record obligations.

No recording may enter the research dataset until its consent reference and every requested use scope are checked against the protected register by an authorized reviewer. The manifest must record consent_verification.status=verified, a reviewer pseudonym and UTC verification time. This is an audit assertion, not a substitute for the protected consent register.

## 3. Standard recording procedure

1. Assign a random, non-semantic subject pseudonym, recording ID and device pseudonym. Do not encode name, date of birth, phone, initials, address or medical-record number.
2. Record the device class/model (not serial number, IMEI, MAC or account ID), microphone position, approximate distance, orientation, sample rate, channel count, encoding and bit depth when known.
3. Record UTC capture time, duration, posture, activity and environment. Optional symptom context is self-reported, not an inferred diagnosis. Medication timing is optional and should be limited to an interval unless an approved protocol requires more.
4. Prefer a quiet environment and a consistent, documented microphone position. Do not obstruct the airway or press a device against the neck/chest unless a separately approved device protocol specifies safe placement.
5. Capture a short ambient/noise reference only when approved and useful. Keep speech and background conversations out of respiratory samples where possible.
6. Do not instruct participants to breathe deeply, hold their breath, cough, wheeze or reproduce symptoms. Natural breathing at rest is sufficient for the initial pilot.
7. Preserve original audio bytes. Derivatives, resampled versions, denoised files and annotations must be separate, versioned objects with provenance; never overwrite the source.

## 4. Reference signals and synchronization

Where ethically and practically feasible, collect a synchronized reference such as respiratory inductance plethysmography or pneumotachography under an approved protocol. Store reference type, opaque reference ID, synchronization method and uncertainty. Do not claim ground truth from microphone audio alone. Manual post-hoc alignment must be labeled as such.

## 5. Quality control and acceptance

Review each recording for:
- file readability, duration, sample rate, channel count and encoding;
- clipping/saturation, excessive silence/low level, handling noise, speech contamination and environmental noise;
- correct pseudonymous IDs and metadata completeness;
- valid consent reference and scope.

Quality states are pending, accepted, rejected or needs_review. A quality rejection is a data usability decision, not a judgement about a participant's health. Keep the reason and reviewer pseudonym. Never discard the original source when rejecting a derivative.

## 6. Data model and privacy

Use schemas/respiratory-recording-manifest.schema.json. The manifest is metadata, not the consent record and not the audio itself. Store audio only in access-controlled encrypted storage. Separate identity/consent mapping from research data. Apply least privilege, access logging, encryption in transit and at rest, tested backup/restore, retention limits and deletion workflows.

Do not upload raw recordings, voice samples, consent forms, direct identifiers or unredacted clinical documents to public GitHub, issues, CI artifacts or public datasets. Do not put private object URLs in manifests committed to source control. Public examples must be synthetic and clearly labeled.

## 7. Longitudinal data safeguards

Use a stable pseudonym only within the approved study. Record capture conditions and device changes so that apparent signal changes are not mistaken for physiology. Repeated measurements should be interpreted alongside quality, posture, activity, device, environment and participant-reported context. Do not infer exacerbation or medication response from an isolated acoustic change.

## 8. Clinical safety boundary

This project is research software. It is not validated to diagnose asthma, rule out an attack, predict a life-threatening event or recommend medication changes. Absence of wheeze or an apparently normal recording does not establish safety. Participants must follow their clinician-provided asthma action plan. Severe breathing difficulty, blue/grey lips, inability to speak normally, collapse or other emergency warning signs require urgent emergency care; never delay care to record audio.

## 9. Dataset splitting and reporting

Split training/validation/test sets by participant, not by random audio segments. Report device- and environment-stratified results, uncertainty, missingness, rejected recordings, false positives per minute, sensitivity, PPV, event-boundary error and abstention coverage. Keep a locked, participant-disjoint test set. Do not report a single aggregate accuracy as proof of clinical utility.

## 10. Pilot exit criteria

A pilot is ready for model-development consideration only after:
- ethics/consent and data-flow approvals are documented;
- the schema and collection protocol are versioned;
- sample provenance and consent scopes can be audited;
- recording quality and missingness are summarized;
- independent annotation and adjudication are completed;
- participant-disjoint evaluation can be performed without leakage.

No clinical deployment or patient-facing warning is authorized by completion of these criteria alone.
