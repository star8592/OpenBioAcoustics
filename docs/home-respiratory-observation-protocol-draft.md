# Home Respiratory Observation Protocol — Research Draft

**Version:** 0.1.0  
**Date:** 2026-12-23  
**Status:** Draft for clinician, ethics and human-factors review. Not an instruction to patients and not a clinical monitoring plan.

## 1. Purpose and non-purpose

Purpose: determine whether low-burden, repeatable home observations can characterize within-person respiratory variability and whether acoustic/voice features add information to symptom reports and standard measurements.

Not intended to diagnose asthma, detect emergencies, predict attacks for care decisions, change medication, replace an asthma action plan or encourage recording during distress.

## 2. Protocol arms

Keep the following capture tasks distinct. Do not mix them into a single training label or baseline without a pre-specified analysis.

| Arm | Capture | Primary research question | Major confounders |
|---|---|---|---|
| Quiet breathing audio | Short standardized quiet-breathing sample | Are breath-sound features repeatable? | Placement, clothing, room, posture, breathing effort |
| Prompted cough audio | Only if approved and participant is comfortable; never induce repeated coughing | Are cough event/acoustic features repeatable? | Cough effort, throat clearing, infection, speech |
| Voice sample | Fixed short phonation or standardized reading/speech task | Are voice features repeatable and state-associated? | Language, content, emotion, hydration, vocal effort, microphone |
| Symptom check-in | Participant/caregiver report | What symptoms and impact were experienced? | Recall, interpretation, reporter changes |
| PEF | Only when already part of a clinician-agreed home plan or approved study protocol | How do home expiratory-flow observations vary? | Technique, meter, effort, medication timing |
| Context | Optional sleep/activity/environment/medication event | What contextual events co-occur with changes? | Recall, incomplete reporting, confounding |

No research protocol should ask a participant to provoke symptoms, stop treatment, delay care or perform a forced maneuver outside clinician-approved instructions.

## 3. Session metadata

At minimum capture:
- participant pseudonym and study consent reference;
- local event timestamp, UTC offset and IANA timezone;
- capture task and protocol version;
- phone model class, OS version, microphone route, actual sample rate, channel count, codec/bit depth where available;
- app version and capture implementation version;
- posture and recording location if protocol requires;
- distance/orientation/body site only for tasks where relevant;
- environmental noise/handling/speech contamination flags;
- audio policy state, interruptions, silence, clipping, dropout and recording failure;
- whether capture was participant-initiated, caregiver-assisted or staff-assisted.

Do not collect raw GPS, contacts, unrelated ambient conversation or persistent device identifiers. Do not record bystanders. Prefer close-mic task framing and explicit start/stop control.

## 4. Repeatability before prediction

First establish:
1. same-session technical repeatability under unchanged conditions;
2. between-session within-person repeatability;
3. between-device and between-microphone-route variability;
4. between-room/environment variability;
5. day-to-day natural variation in clinically stable periods;
6. change associated with infection, medication context, activity or other documented events.

Estimate the within-person standard deviation, intraclass correlation where appropriate, coefficient of variation where meaningful, limits of agreement and minimal detectable change. Do not choose a personal alert threshold from a small number of recordings.

## 5. Personal baseline eligibility

A baseline must be considered provisional until:
- a minimum number and duration of valid observations has been prospectively justified;
- the capture protocol and device route are sufficiently stable;
- quality acceptance criteria are met;
- missingness and adherence are reported;
- obvious confounders and device changes are represented;
- baseline model version and training window are stored.

The baseline should be task-specific and modality-specific. A quiet-breathing baseline cannot be reused as a speech baseline. A new device or microphone route requires bridging/recalibration research.

## 6. Data quality and invalid sessions

A session can be accepted, needs_review or rejected for technical reasons. Reasons include:
- clipping or saturation;
- very low signal or digital silence;
- wrong route/sample rate/channel count;
- audio-policy silencing;
- handling noise, clothing friction or wind;
- unrelated speech or overlapping voices;
- incomplete duration or file corruption;
- task/protocol mismatch.

Never convert poor-quality data into a "normal" result. Preserve failed-session metadata without pretending it is a physiological observation.

## 7. Pediatric safeguards

- Adult protocol and thresholds must not be assumed to apply to children.
- Any pediatric research collection requires an appropriate ethics determination, guardian permission and age-appropriate child assent, as applicable.
- Do not make children repeat cough or forced-breathing tasks for data completeness.
- Keep child speech/audio collection minimal and purpose-limited; no background recording.
- Do not create an asthma diagnosis or exacerbation label from caregiver audio or automated sound classification.
- Pediatric baseline and model evaluation must be age-aware and independently validated.

## 8. Outcomes and prediction study gate

Before any prediction study:
- define a clinically meaningful endpoint with clinician adjudication independent of model output;
- define prediction horizon and index time;
- pre-register primary/secondary outcomes and analysis;
- specify the comparator using established clinical information;
- specify acceptable false-alert burden and intended recipient/action;
- obtain required ethics/regulatory review and clinical safety governance.

Report discrimination and calibration, sensitivity/specificity, PPV/NPV, false alerts per person-time, missed events, lead time, missing-data performance, subgroup/device/site performance and incremental net benefit.

No live user-facing warning should be enabled by this research protocol.

## 9. Stop and escalation rule

If a participant reports severe or rapidly worsening breathing difficulty, the research app must stop optional recording tasks and direct the person to follow their clinician-provided asthma action plan and seek urgent/emergency medical care as appropriate. The app must not attempt to diagnose the episode or use a model score to downgrade urgency.

## 10. Approval checklist

- [ ] Respiratory clinician review
- [ ] Pediatric clinician review for child protocol
- [ ] Research ethics/IRB determination
- [ ] Guardian permission and child assent materials where applicable
- [ ] Privacy impact assessment and retention schedule
- [ ] Data security and access-control review
- [ ] Human-factors review and participant burden assessment
- [ ] Pre-registration and statistical analysis plan
- [ ] Device/acquisition validation plan
- [ ] Clinical safety and incident-response plan
