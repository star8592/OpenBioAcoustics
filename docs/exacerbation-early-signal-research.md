# Exacerbation Research: Small Airways, Acoustic Biomarkers and Individual Baselines

**Version:** 0.1.0  
**Review date:** 2026-12-23  
**Status:** Evidence synthesis and research plan; not a clinical prediction model or care guideline.

## 1. Research question

Can repeated, low-burden observations detect meaningful physiological change before a patient or caregiver recognizes a deterioration, and do those observations add information beyond standard symptom reports, PEF and clinician-assessed risk factors?

This question must be separated into:
1. state estimation: what is happening now?
2. change detection: has this person's measured state shifted from their own expected range?
3. prognostic prediction: what is the probability of a defined future clinical event within a specified horizon?
4. clinical utility: does acting on the information improve outcomes without unacceptable false alarms or harms?

Evidence for one does not establish the next.

## 2. Established clinical risk is not the same as a digital biomarker

GINA 2026 separates current symptom control from future exacerbation risk. Independent risk factors can remain present even when symptoms are few. These include prior exacerbation, low lung function, poor adherence or inhaler technique, smoking, chronic rhinosinusitis and raised FeNO or blood eosinophils; environmental exposures and viral infections also contribute. Children have additional considerations including previous exacerbations, comorbid allergic disease and social determinants.

**Product implication:** maintain two distinct longitudinal views:
- current symptoms/measurements;
- known risk factors and clinician-reviewed context.

Do not collapse them into one opaque risk score. A low symptom burden or quiet recording must never be interpreted as proof of safety.

Source: GINA 2026 Strategy Report, risk factors for exacerbations: https://ginasthma.org/2026-gina-strategy-report/

## 3. Small-airway dysfunction (SAD)

### Evidence
A 2025 systematic review of small-airway tests during asthma exacerbations included seven adult studies (six observational and one randomized trial). Measures including FEF25–75, other forced expiratory flows and multiple-breath washout worsened during exacerbations and improved during recovery. However, none of the studies specifically established that adding small-airway tests improved exacerbation diagnosis or monitoring. The evidence was heterogeneous.

A 2026 review, "Can we predict or diagnose asthma exacerbations earlier using tests of small airways?", similarly concludes that SAD may accompany exacerbations, identify impairment not captured by conventional spirometry and change during recovery, but evidence remains limited by heterogeneous populations, methods, thresholds and measurement timing. No study established that SAD testing improves exacerbation diagnosis or management.

Sources:
- Systematic review: https://pubmed.ncbi.nlm.nih.gov/40571430/
- 2026 review: https://link.springer.com/article/10.1186/s12890-026-04697-y

### Modalities and interpretation
- Impulse oscillometry/forced oscillation: frequency-dependent respiratory-system resistance and reactance; specialized hardware, calibration, quality criteria and reference equations required.
- Spirometry: FEV1, FVC, FEV1/FVC and selected expiratory flows; maneuver quality and reference equations are essential.
- Multiple-breath washout: ventilation inhomogeneity indices such as Scond and Sacin; specialized protocol and equipment.
- PEF: low-burden home measurement but effort/technique dependent and not a direct small-airway measurement.

Do not infer oscillometry from smartphone audio or substitute FEF25–75 for a validated small-airway diagnosis.

### Research hypothesis SAD-H1
Within-person changes in oscillometric or other small-airway measures may precede, coincide with or follow clinically meaningful worsening in a subset of people with asthma.

Falsification: no reproducible within-person change beyond measurement repeatability, no temporal association with independently adjudicated outcomes, or no incremental value over conventional clinical information.

## 4. Respiratory acoustic biomarkers

A 2024 systematic review identified 27 studies of acoustic signals in asthma. Cough and wheeze were common targets; automated event-detection accuracy varied substantially, and 70.4% of included studies had an identified risk of bias. Event recognition performance must not be conflated with asthma diagnosis or future exacerbation prediction.

Source: https://pubmed.ncbi.nlm.nih.gov/38634718/

A 2025 prospective cohort study evaluated a respiratory-responsive vocal biomarker in 84 adults with asthma over 90 days. Participants submitted daily six-second voice samples alongside PEF and symptom assessments. Elevated scores were associated with higher risk of study-defined exacerbation events; normalized scores yielded a reported risk ratio of 3.57. The study is promising but small, adult-only and based on a study endpoint that incorporated PEF and self-reported well-being. It does not establish a validated number-of-days-ahead warning system or pediatric performance.

Sources:
- JMIR full text: https://www.jmir.org/2025/1/e68741
- PubMed: https://pubmed.ncbi.nlm.nih.gov/40986855/

### Product implication
Keep separate acoustic feature families:
- spontaneous speech/voice features;
- cough event count and cough acoustics;
- respiratory-cycle and breath-sound features;
- wheeze/crackle event annotations.

Capture protocol, microphone route, sample rate, device model, environment, speaking task and quality metrics are essential covariates. A speech biomarker is not the same as lung auscultation. Neither should be interpreted as airflow, inflammation or oxygenation.

### Research hypothesis AUDIO-H1
Repeated, protocol-consistent voice and cough observations may contain within-person information associated with respiratory-state changes.

Falsification: poor test-retest reliability, device/room/task effects dominating biological variation, failure on device-held-out cohorts, or no incremental value beyond symptom and PEF records.

## 5. Digital markers and longitudinal diaries

A 2024 ERS systematic review included 23 papers on digital markers of asthma exacerbations. Studied categories included environmental, physiological, medication, lung-function and breath-related parameters. Lung function was most common but results as a predictor were conflicting. SABA-use markers were frequently studied; heart rate and cough appeared in fewer studies but were positively associated with exacerbations in the included reports. The evidence base remains uneven.

A separate 2024 systematic review of prospective patient-collected diary time series found that increased variability in diary variables was generally associated with poorer outcomes, including exacerbation risk, but model performance reporting and risk-of-bias safeguards were inconsistent.

Sources:
- ERS digital markers review: https://publications.ersnet.org/content/erjor/10/6/00014-2024.full
- Diary time-series review: https://pubmed.ncbi.nlm.nih.gov/39174060/

**Implication:** do not focus solely on daily averages. Preserve distributions, variability, missingness, event timing, recent slopes and changes in regularity. But these features are exploratory and require prespecified evaluation.

## 6. Evidence hierarchy and current product claims

| Candidate signal | What evidence currently supports | What is not established |
|---|---|---|
| Prior exacerbation, lung function, FeNO/eosinophils and other GINA risk factors | Clinically recognized risk context | A consumer app independently calculating treatment decisions |
| Oscillometry/SAD measures | Physiological differences associated with exacerbations in some studies | Improved diagnosis/management or validated early-warning thresholds |
| PEF | Useful home monitoring when incorporated into clinician-guided self-management | Universal thresholds or standalone diagnosis |
| Cough/wheeze audio | Acoustic event detection feasibility | Reliable asthma diagnosis or attack prediction from sound alone |
| Daily voice biomarker | Promising small prospective adult cohort association | Generalizable pediatric model or established lead time |
| Diary variability, SABA-use and environmental data | Associations and candidate longitudinal markers | Causal inference or universal alert cutoffs |
| Wrist PPG / chest kinematics fusion | Technical feasibility and early research | Clinically validated general-purpose asthma exacerbation prediction |

## 7. Research architecture: four separate analytical layers

### Layer A — Observed data
Store raw measurements and reports with source, time, device, protocol, quality and consent provenance.

### Layer B — Feature extraction
Produce versioned features (e.g., cough event count, voice embeddings or interpretable acoustic descriptors, PEF trend, symptom variability). Retain links to raw observations and uncertainty.

### Layer C — Personal change detection
Estimate each person's baseline and natural variability. Adjust for age/growth, device changes, protocol, season, infection, medication context, activity and environment. A deviation is a reviewable observation, not a diagnosis or warning.

### Layer D — Prognostic model research
Only after prospective cohort design, define a clinical endpoint, horizon and comparator. Compare against a clinical baseline model, report calibration, sensitivity, specificity, PPV, NPV, AUROC/AUPRC, false alerts per person-time, lead time and decision-curve/net benefit. Use patient-disjoint splits, temporal validation and external site/device validation. For children, use separate pediatric development and validation.

## 8. Prospective study design requirements

- Pre-register protocol, hypotheses, endpoints, prediction horizon and analysis plan.
- Define exacerbation using clinician-adjudicated criteria independent of candidate model scores.
- Record baseline risk factors, medication and action-plan context only under approved protocol.
- Collect daily or protocolized symptom, PEF, audio/voice and exposure data; add specialized oscillometry/FeNO only where available and ethically approved.
- Record adherence to measurement protocol and participant burden.
- Use participant-level split; avoid leakage from segments, repeated days or recordings of the same person.
- Hold out device models, sites and time periods.
- Report missingness, dropout, false-alert burden and subgroup performance.
- Analyze pediatric and adult populations separately.
- Assess whether a signal adds value beyond symptoms, PEF and established risk factors.
- Do not provide real-time clinical alerts during observational research unless an approved clinical safety pathway exists.

## 9. Immediate engineering tasks

1. Extend the event schema with explicit voice sample, cough-event summary and personal-baseline version references, preserving raw-data immutability.
2. Record capture-task type (quiet breathing, prompted cough, sustained phonation, reading/speech) so incomparable recordings are never mixed.
3. Record device route, sample rate, channel count, codec/bit depth and audio-processing state where discoverable.
4. Implement data-quality and missingness reports before any risk model.
5. Add an exploratory personal trend view that clearly labels data sufficiency and avoids danger zones or predictive claims.
6. Add a research export with observation IDs, feature versions and provenance.

## 10. Safety boundary

This work is research and personal recordkeeping, not diagnosis, triage, an emergency monitor or medication guidance. The app must not tell a user to stop, start or change prescribed medication; must not reassure based on quiet audio or missing data; and must never delay urgent care. Any future alert requires clinician-led safety design, prospective validation, external validation and appropriate regulatory review.
