# OpenBioAcoustics Medical Research and Product Derivation Roadmap

**Version:** 1.0.0  
**Date:** 2026-12-23  
**Status:** Active plan; phase gates are evidence-based, not calendar promises.

## Objective

Build an internationally grounded, first-principles research program for respiratory health, with asthma as the initial use case. Translate validated knowledge into a safe, reproducible app + web research system. Do not build features merely because a sensor or AI model makes them technically possible.

## Workstream A — Foundational respiratory medicine

### A1. Anatomy and respiratory biophysics
- Map upper/lower airway anatomy, conducting vs respiratory zones, small airways, alveoli, pulmonary circulation, pleura, chest wall and respiratory muscles.
- Derive pressure-flow, resistance, compliance, elastic recoil, turbulent flow, airway closure and ventilation/perfusion relationships.
- Deliver: annotated concept map, glossary, equations with assumptions, source ledger and open questions.

### A2. Respiratory physiology
- Study neural/chemical control, respiratory drive, work of breathing, respiratory cycle, gas exchange, oxygen/CO2 transport, sleep, exercise and autonomic effects.
- Deliver: causal diagrams and a table connecting physiological constructs to valid measurement methods.

### A3. Asthma mechanisms and heterogeneity
- Study airway epithelium, inflammation, Type 2 and non-Type 2 mechanisms, eosinophils, mast cells, IgE, cytokine pathways, bronchoconstriction, mucus, airway remodeling, small-airway dysfunction, viral triggers and comorbidities.
- Separate diagnosis, symptom control, lung function, inflammatory activity and future exacerbation risk.
- Deliver: phenotype/endotype evidence map; no single "asthma score" assumption.

### A4. Differential and comorbid conditions
- Study conditions that can mimic, coexist with or modify respiratory signals: upper-airway disorders/inducible laryngeal obstruction, rhinitis/rhinosinusitis, reflux, sleep-disordered breathing, obesity/deconditioning, COPD, bronchiectasis, infection and cardiac causes.
- Deliver: differential-context map for research interpretation, not an automated diagnosis engine.

## Workstream B — Acoustic and multimodal measurement science

### B1. Respiratory acoustics
- Study normal breath sounds, tracheal/bronchial/vesicular sound transmission, wheeze, crackles, stridor, cough phases and respiratory timing.
- Derive how flow, airway geometry, wall vibration, tissue transmission, sensor placement and environment affect observed signals.
- Deliver: event taxonomy, annotation manual, recording protocol and inter-rater reliability plan.

### B2. Signal acquisition and quality
- Characterize phone and external microphone frequency response, sampling, gain control, automatic processing, clipping, noise floor, channel routing, placement and device-specific behavior.
- Distinguish true silence, low-level breathing, microphone muting, Android audio-policy silencing and capture failure.
- Deliver: device characterization matrix, calibrated/synthetic fixtures, quality flags and repeatability report.

### B3. Clinical measurement modalities
- Review spirometry, PEF, oscillometry/forced oscillation, FeNO, pulse oximetry, respiratory inductance plethysmography and other feasible reference signals.
- For each: measurand, protocol, calibration, quality criteria, repeatability, contraindications/limitations, age applicability and clinical reference standard.
- Deliver: modality-to-question matrix; no sensor is treated as interchangeable with another.

### B4. Synchronization and multimodal fusion
- Define event-time vs entry-time, clock drift, synchronization uncertainty, missingness and cross-device provenance.
- Deliver: versioned event schema and uncertainty-aware synchronization tests.

## Workstream C — Global evidence and data assets

### C1. Guideline and standards surveillance
- Maintain a dated registry of GINA, ATS, ERS, NHLBI and other relevant national/international guidance and technical standards.
- Record versions, target populations, publication dates and superseded status.
- Never copy or redistribute copyrighted guideline PDFs/text without permission.

### C2. Research literature
- Search PubMed/MEDLINE, Europe PMC, Crossref, Cochrane, clinical trial registries, IEEE and relevant society journals.
- Prioritize systematic reviews for mapping, then inspect the primary studies underlying important claims.
- Record negative, null and conflicting findings.
- Deliver: evidence ledger with DOI/PMID, population, design, device, reference standard, outcome, limitations and evidence grade.

### C3. Open datasets
- Inventory respiratory sound, cough, lung-function, wearable and multimodal datasets.
- Initial candidate catalog: `docs/respiratory-dataset-catalog.md`. SMART-Ped is a high-priority pediatric smartphone-acoustic candidate, pending version/license/participant-split/label audit.
- Audit licenses, consent/provenance, age and disease composition, recording protocol, label source, device, missingness, duplicate participants and patient leakage.
- Deliver: dataset cards and a go/no-go decision per dataset.

## Workstream D — Pediatric and family-centered research

- Treat children as a distinct population with age/development-aware physiology, reference values, device fit and validation.
- Establish separate pediatric/adult analysis plans; never transfer adult thresholds or models by default.
- Family motivation does not authorize data collection. Any child study requires applicable ethics review, guardian permission and child assent.
- Build family controls around data ownership, guardian role, child privacy, age-appropriate transparency, withdrawal and access logs.
- Deliver: pediatric safety and measurement requirements before any child-facing feature or model.

## Workstream E — Longitudinal science

- Separate within-person change from between-person differences.
- Establish baseline duration, data completeness, day-to-day variability, seasonality, device changes and contextual confounders before defining anomaly thresholds.
- Link symptom events, medication-use records, PEF/spirometry, audio, sleep and environmental exposures with explicit timestamps and provenance.
- Distinguish retrospective association, contemporaneous state estimation and prospective prediction.
- Deliver: preregistered hypotheses, analysis plans and external validation design.

## Workstream F — App + web product derivation

The software should be derived from validated scientific requirements:
1. Consent and participant-controlled local data.
2. High-quality, explicit, local-first capture.
3. Structured symptom/measurement/environment timeline.
4. Data-quality and device-quality reporting.
5. Research annotation and adjudication.
6. Transparent personal longitudinal visualization.
7. Clinician-reviewed exports and research workflows.
8. Only later, validated alerts or decision support with defined claim boundaries.

No feature may imply a diagnosis, rule out an exacerbation or replace a clinician-authored asthma action plan.

## Phase gates

### Gate 0 — Knowledge foundation
- Research charter accepted.
- Evidence grading and source registry implemented.
- Anatomy/physiology/pathophysiology knowledge map reviewed.
- Core questions and uncertainties documented.

### Gate 1 — Measurement validity
- Recording protocol and device matrix reproducible.
- Synthetic and bench tests pass.
- Audio quality, silencing, clipping, noise and placement failure modes measured.
- Reference modalities and limitations documented.

### Gate 2 — Research data integrity
- Consent-scoped, pseudonymous, append-only event model.
- Encryption, recovery, export/deletion and audit behavior tested.
- No real patient data used in destructive instrumentation tests.
- Dataset provenance and label audits completed.

### Gate 3 — Analytical validity
- Preregistered feature definitions.
- Patient-disjoint, device/site-held-out validation.
- Confidence intervals, calibration, subgroup and false-alert analyses.
- Independent replication where feasible.

### Gate 4 — Clinical validity and utility
- Prospective external validation in the intended population and workflow.
- Pediatric evidence separate from adult evidence.
- Clinician review, safety case, human-factors and regulatory review.
- Only then consider clinical claims or decision-support deployment.

## Immediate next actions

1. Establish the literature/source registry and evidence schema.
2. Build the anatomy → physiology → pathophysiology → observable signal concept map.
3. Review the current 2026 GINA strategy and summary guide, extracting concepts in original words and linking to the official documents.
4. Review ERS oscillometry standards, respiratory sound terminology/measurement standards, ATS FeNO guidance and ERS cough guidance.
5. Map each existing app feature to the research charter; mark unsupported or premature features as experimental, revise or defer.
6. Produce the first evidence report on asthma mechanisms and what home acoustic monitoring can and cannot measure.

## Decision rule

Scientific validity outranks feature count, demo polish, model novelty and shipping speed. When evidence is weak, the product should display uncertainty or omit the inference—not invent confidence.

## Research sprint 1 — causal map and measurement contracts (added 2026-12-23)

### Deliverables
- `docs/respiratory-causal-map-and-observable-signals.md`: anatomy/biophysics → physiology → pathology → observable signals; modality-to-question matrix; sound event ontology; falsifiable hypotheses.
- `docs/measurement-modality-specifications.md`: explicit measurands, mandatory metadata, quality checks and claim boundaries for audio, spirometry, PEF, oscillometry, FeNO, pulse oximetry and self-report/context.
- GINA 2026 preschool diagnostic framework must be represented as a clinician-led, longitudinal clinical assessment; no audio-only pediatric asthma diagnosis.
- Pediatric reference values must be age/height/population-aware and independently validated. Do not silently inherit adult thresholds.

### Exit criteria
1. Each existing data field maps to a defined construct or is marked engineering-only.
2. Audio features are never labelled as airflow, airway caliber, inflammation or oxygenation.
3. Event annotations are distinct from disease labels and clinical diagnoses.
4. Missingness, poor signal and capture-policy silence are explicit quality states.
5. Every proposed derived metric has a falsifiable hypothesis, reference method and uncertainty statement.
## Research sprint 2 — early-signal evidence and prospective validation (added 2026-12-23)

- Synthesize small-airway dysfunction, respiratory acoustics, voice biomarkers, diary variability and digital markers in `docs/exacerbation-early-signal-research.md`.
- Separate current-state estimation, personal change detection, prognostic prediction and clinical utility; evidence at one layer does not prove the next.
- Prioritize within-person repeatability, device/task effects, data completeness and baseline stability before classifier development.
- Any prognostic work requires a pre-specified clinical endpoint and horizon, independent adjudication, patient-disjoint and temporal validation, external device/site validation, calibration and false-alert burden reporting.
- Adult and pediatric cohorts must be developed and validated separately.
### Research sprint 3 — repeatability before prediction
- Draft protocol: `docs/home-respiratory-observation-protocol-draft.md` separates quiet breathing, prompted cough, voice, symptom, PEF and context observations.
- First validate technical and within-person repeatability, device/room/task effects and natural day-to-day variability.
- Baselines are modality/task-specific and provisional until sufficient valid observations and confounder handling are demonstrated.
- No pediatric data collection or live alert without applicable ethics, guardian permission/child assent, clinician oversight and safety governance.

### Research sprint 4 — isolated personal reference engine
- Implemented `src/baseline/within-person-reference.cjs` and contract in `docs/within-person-reference-engine.md`.
- Strictly isolate each reference set by pseudonymous participant, feature, unit, modality, protocol, device signature and reference context.
- Require baseline observations to precede the current event; exclude rejected/missing values; report insufficient data explicitly.
- Use median/MAD/IQR and an exploratory Theil–Sen slope; when MAD is zero, return no standardized deviation score.
- The caller must explicitly provide minimum observation count and time span; no universal clinical threshold is hard-coded.
- Synthetic tests cover participant isolation, device mismatch, time ordering, quality rejection, duplicate IDs, zero MAD and order invariance.
- This component is descriptive only and is not connected to the user-facing timeline or any alert/clinical decision path.
 
### Research sprint 5 — schema-grounded pulmonary measurement adapter
- Added an explicit adapter from longitudinal v1.1.0 records to numeric research features.
- Supports raw spirometry FEV1/FVC/ratio, FeNO ppb and frequency-specific oscillometry resistance/reactance.
- Preserves device, protocol, reference equation, bronchodilator context, participant pseudonym, unit and measurement quality.
- Unacceptable/questionable quality remains review-only; missing values are never imputed as zero.
- Duplicate oscillometry frequency bins are rejected rather than averaged without a preregistered replicate protocol.
- Pulse oximetry, symptom reports and acoustic labels are not silently collapsed into the same numeric asthma feature space.
- Adapter is research-only and not connected to UI alerts or clinical decision pathways.

### Research sprint 6 — frame-level acoustic descriptors and acquisition reproducibility
- Added `src/acoustics.rs` with configurable frame/hop analysis and timestamped generic descriptors: RMS, zero-crossing rate, spectral centroid, spectral flatness and broad-band relative energy.
- These are signal descriptors, not wheeze/crackle detectors or asthma biomarkers. No clinical labels or alert thresholds are emitted.
- Added `docs/respiratory-audio-acquisition-protocol.md` to separate breathing, speech and naturally occurring cough tasks; record device/microphone/audio-processing metadata; and define quality, annotation, privacy and pediatric safeguards.
- Next gates: compare fixed test vectors with an independent Python/R implementation, calibrate device paths, establish test-retest reliability, and quantify inter-rater annotation agreement before any physiological association study.
### Research sprint 7 — independent numerical verification
- Added a pure-Python direct-DFT reference implementation with no third-party Python dependencies.
- Cross-checks Rust frame outputs on deterministic float32 multi-tone signals: RMS, zero-crossing rate, spectral centroid, spectral flatness and band-energy fractions.
- Five time-separated frames are compared with explicit numeric tolerances.
- Added this reference check as a required Research CI step; passing establishes numerical implementation agreement on the selected synthetic fixtures only, not clinical validity.

### Research sprint 8 — 2026 evidence review and prospective prediction safeguards
- Added `docs/respiratory-digital-biomarker-evidence-ledger-2026.md` covering GINA 2026, a 90-day adult smartphone vocal-biomarker cohort, the asthma acoustic-biomarker systematic review and a 2026 on-device cough paper.
- Key methodological warning: one prospective vocal-biomarker study normalized participant scores using all normal sessions across the study period. This retrospective reference cannot be copied into a live alert pipeline because future observations would leak into past predictions.
- New rule: every prospective index-time baseline may use only data available before that index time; document baseline freeze time, prediction horizon and label ascertainment.
- Keep sustained phonation, cough, respiratory audio, PEF, spirometry and FeNO as separate modalities with separate measurement validity.
- No pediatric extrapolation from adult cohorts. No clinical prediction claims from generic signal descriptors.
 
### Research sprint 9 — multimodal temporal integrity and updated pediatric evidence
- Added `src/timeline/temporal-alignment.cjs` to associate timestamped clinical/participant observations with recording intervals using event-clock and recording-clock uncertainty.
- Outputs definitely-inside, definitely-outside or boundary/clock-uncertainty states; never forces an exact match when uncertainty intervals overlap boundaries.
- Added tests for timezone normalization, uncertain boundaries, disjoint intervals, missing uncertainty, invalid timestamps and immutability.
- Expanded the evidence ledger with pediatric impedance-plus-lung-sound monitoring, TACTICAS voice, AWARE smartphone acoustic study, pediatric telemedicine recommendations and a 2026 multimodal wearable scoping review.
- Architecture decision: voice, cough, auscultation, chest movement/impedance, PEF, spirometry, FeNO and medication events remain distinct modalities. Temporal alignment precedes correlation; no causal or predictive claim is inferred from co-occurrence.
- Pediatric near-term product value: structured symptom tracking, adherence/context records, pre-visit summaries and clinician-reviewed exports. Pediatric predictive alerts remain unvalidated.
- Added schema v1.2.0 with optional `time_uncertainty_ms` bound on `observed_at`; keeps event occurrence time separate from record-entry time and never assumes unknown clock uncertainty is zero.
- Temporal alignment implementation requires explicit event and recording uncertainty bounds and emits conservative three-state association rather than false precision.
- v1.1.0 remains immutable; v1.2.0 is additive and versioned. Existing adapter remains explicitly pinned to v1.1.0 until a separate migration/test is approved.
 
### Research sprint 10 — first-principles trigger, susceptibility and time framework
- Added `docs/asthma-trigger-susceptibility-time-framework-v1.0.md` based on GINA 2026 and peer-reviewed evidence.
- Reframed the research target from sensor anomaly detection to personalized trigger discovery: stable phenotype → dynamic susceptibility → timestamped exposure → interacting factors → early changes → separately adjudicated outcomes.
- Added infection, pollen/sensitization, weather/temperature-change, exertion, night/circadian patterns, medication adherence, pollutants, indoor exposures, comorbidities and life-routine context.
- Explicitly separates external trigger from susceptibility, early signal, outcome and confounder. Night-time symptoms are treated as a time-of-day/control marker, not simplistically as an external trigger.
- Added N-of-1/time-stratified within-person analysis requirements, lag windows, comparison periods, confounder handling, minimum sample gates and uncertainty reporting.
- Added three distinct prediction/safety tasks: environmental heads-up, personalized risk-state research, and immediate emergency safety routing.
- Corrected public example: available reporting attributes Barbie Hsu's death to influenza-associated pneumonia; it does not establish asthma as the cause.
- Next engineering gate: versioned trigger/exposure schemas, unified timeline, episode adjudication and descriptive within-person lag analysis before any predictive model.
- Added `schemas/asthma-context-event-v1.0.0.schema.json` to capture infection, sensitization-related exposure, pollen, mold, weather, exertion, sleep/night symptoms, adherence, pollution and routine context with provenance and certainty.
- Added `src/triggers/lag-window.cjs` for uncertainty-aware descriptive exposure-to-outcome lag overlap. It reports temporal compatibility only, not causal attribution, probability or a warning.
- Added schema and lag-window contract tests. Next step is to connect these events to a reviewed episode timeline and build minimum-sample-gated within-person comparisons.
 
### Research sprint 11 — usable trigger diary and within-person comparison primitive
- Added `web/triggers.html`, linked from the research diary. It records infection, pollen, weather, exercise, sleep/night symptoms, adherence/medication events, symptoms, PEF/lung-function measurements and clinician-recorded outcomes.
- Context events are encrypted locally in a separate `oba-context-v1` ciphertext store using the existing local vault password-derived key. Existing diary ciphertext and rows are not rewritten. The page does not upload data, request location, or export without explicit user action.
- Each event preserves occurrence time, entry time, time-zone, clock uncertainty, source, certainty and optional duration. Approximate date/time precision is explicit rather than silently treated as exact.
- Added clinical outcome and recovery event types to context schema v1.0.0.
- Added `src/triggers/n-of-1-matched-windows.cjs`: compares matched exposed/unexposed windows for one participant only, requires equal duration and context stratum, accepted data quality, disjoint windows, and explicit sample gates. It reports descriptive proportions and discordant pairs only.
- The default minimum of five pairs and three discordant pairs is an engineering guard against ultra-sparse output, not a clinically or statistically validated sufficiency threshold. Results remain exploratory and must not be described as causation or individual attack probability.
- Added browser page and matched-window test coverage. Next: clinician-reviewed episode phase annotation, import/validation against the JSON schema, then a retrospective data review workflow.
- Trigger timeline supports separate pseudonymous profile IDs and filters events per profile to avoid mixing household members; real names are not requested.

 
### Research sprint 12 — retrospective episode context review
- Added a shared episode review function that anchors on clinician-adjudicated exacerbation or separately labeled participant/caregiver-reported symptom worsening.
- Each anchor is reviewed against the prior 14 days and following 7 days, with the event's own clock uncertainty preserved. Events whose uncertainty intervals overlap are explicitly separated rather than forced into before/after order.
- The patient-facing trigger diary now displays the review per pseudonymous household profile. It does not assign trigger causality or compute risk.
- Acute care, oral corticosteroid and hospitalization events remain distinct event types and are not silently treated as equivalent exacerbation diagnoses.
- Next: episode adjudication workflow and a provenance-aware import/validation path; environmental feeds must carry location precision, source, timestamp and missingness metadata before being used.
