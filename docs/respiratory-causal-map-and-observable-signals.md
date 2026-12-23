# Respiratory Biology Causal Map and Observable-Signal Matrix

**Version:** 1.0.0  
**Date:** 2026-12-23  
**Status:** Research framework; relationships are hypotheses/known physiology at differing evidence levels, not an automated diagnostic ontology.

## 1. Causal map

### 1.1 Upstream biological state
- Airway anatomy and caliber: upper airway, conducting airways, small airways, airway branching, wall structure.
- Airway wall and epithelial state: epithelial integrity, inflammatory cells/mediators, edema, mucus, smooth-muscle tone and remodeling.
- Neural/autonomic regulation: respiratory drive, vagal/cholinergic pathways, sensory afferents and cough reflex.
- External context: allergens, viral/bacterial infection, pollution, smoke, cold/dry air, humidity, activity, sleep and medication exposure.
- Host context: age, growth, height, sex-related physiology, prematurity, atopy, comorbidity and prior disease history.

### 1.2 Intermediate physiology
- Airway resistance and pressure-flow relationship.
- Respiratory-system compliance and elastic recoil.
- Expiratory flow limitation and dynamic airway compression.
- Airway closure, ventilation heterogeneity and gas trapping.
- Work of breathing and respiratory muscle recruitment.
- Ventilation/perfusion matching and gas exchange.
- Cough reflex activation and cough biomechanics.

### 1.3 Observable outputs
- Subjective: wheeze sensation, cough, breathlessness, chest tightness, night waking, activity limitation.
- Acoustic: breath sound waveform, wheeze, crackle, rhonchus, stridor, cough phases, respiratory timing.
- Mechanical/flow: PEF, FEV1, FVC, FEV1/FVC, flow-volume loop, oscillometric resistance/reactance.
- Inflammatory: FeNO, blood/sputum eosinophils and other clinician-ordered markers.
- Oxygenation/ventilation: SpO2 and, in appropriate settings, CO2-related measures.
- Context: medication-use event, sleep, activity, environmental exposure, infection history.

### 1.4 Inference boundary
No single observable uniquely identifies the upstream biological state. Similar sounds/symptoms can arise from different mechanisms; the same mechanism can generate different observations depending on age, severity, time, effort, posture, treatment, device and environment. Any inference must retain alternative explanations, provenance and uncertainty.

## 2. Modality-to-question matrix

| Scientific question | Candidate measure | What it measures | What it cannot establish alone | Required quality/context |
|---|---|---|---|---|
| Is airflow variably limited? | Spirometry with bronchodilator context | Forced expiratory volumes/flows | Inflammation or future attack by itself | Acceptability/repeatability, calibrated equipment, age/height/reference equation |
| What is peak expiratory flow today? | PEF meter | Maximal achieved expiratory flow | Diagnosis or full lung mechanics | Technique, best-of-session attempts, meter identity, personal clinician-set reference |
| What are respiratory mechanics during tidal breathing? | Oscillometry | Respiratory system impedance (resistance/reactance) | Direct anatomical localization or diagnosis by itself | Device-specific calibration, artifact rejection, repeatability, age/height reference |
| Is Type 2 airway inflammation likely present? | FeNO | Exhaled nitric oxide concentration | Asthma diagnosis, universal severity or all inflammatory phenotypes | Standardized maneuver, age/context, smoking/medication and device |
| What acoustic events occur? | Microphone/digital auscultation | Sound pressure waveform at sensor | Airway diameter, inflammation, airflow or oxygenation directly | Sensor response, placement/site, distance, gain/processing, ambient noise |
| Is oxygen saturation low? | Pulse oximetry | Estimated peripheral oxygen saturation | Airway obstruction or asthma control | Perfusion, motion, skin/device performance, signal quality |
| What is the person's experience? | Symptom diary | Self-reported symptoms and impact | Objective airflow or inflammation | Recall period, standardized questions, source and timestamp |
| What changed around an event? | Environment/activity/sleep/medication timeline | Contextual exposures and reported actions | Causality or pharmacologic response | Time alignment, missingness, source and uncertainty |

## 3. Respiratory sound taxonomy for research annotation

Keep acoustic event labels separate from disease labels:
- Normal/expected breath sound (site and phase must be specified).
- Wheeze: continuous musical adventitious sound; record inspiratory/expiratory/biphasic, monophonic/polyphonic if adjudicable, duration and confidence.
- Crackle: discontinuous adventitious sound; record fine/coarse only where annotator training and protocol support it.
- Rhonchus/low-pitched continuous sound: label according to the chosen standardized terminology.
- Stridor: upper-airway sound category; do not conflate with lower-airway wheeze.
- Cough: annotate event boundaries and phases only if recording quality permits.
- Unclassifiable/uncertain/noisy: retain uncertainty rather than forcing a label.

Every label requires ontology version, annotator role, timestamp interval, confidence, adjudication status and recording quality. An acoustic label is not an asthma diagnosis.

## 4. Population-specific constraints

### Preschool children (≤5 years)
- Clinical diagnosis is challenging and requires history, examination, consideration of alternatives and longitudinal clinical response.
- A first wheezing episode in infancy commonly has alternative explanations; audio classifiers must not label it asthma.
- Cooperation limits many forced maneuvers; choose age-appropriate measurements and clinician-supervised references.
- No adult thresholds or diagnostic criteria may be silently applied.

### School-age children and adolescents
- Growth and height affect lung-function interpretation.
- Record age at test and height with measurement date; reference equations must be appropriate and versioned.
- Separate child assent and guardian permission, and minimize unnecessary speech capture.

### Adults
- Preserve age, height, relevant clinical context and reference-equation version.
- Adult results cannot be used as pediatric validation.

## 5. Product implications

1. Data model must distinguish biological hypothesis, measured observation, derived feature, clinician interpretation and diagnosis.
2. Every derived feature carries algorithm/version, input event IDs, device/session metadata, quality state and uncertainty.
3. No single scalar "asthma score" should collapse symptoms, mechanics, inflammation and acoustics.
4. Personal baselines require sufficient data and contextual adjustment; deviation is not diagnosis or future-risk proof.
5. Display missing data and poor signal quality explicitly.
6. Do not infer safety from absence of wheeze or cough.
7. Model evaluation must split by participant and hold out devices/sites/populations.
8. Child-facing analysis requires separate pediatric validation.

## 6. Core falsifiable research hypotheses

- H1: A subset of respiratory acoustic features is repeatable within the same person under controlled device/placement conditions.
- H2: Device and acquisition effects can be quantified and may dominate some feature distributions; this must be tested by device-held-out evaluation.
- H3: Acoustic features may add information to symptom and standard measurement records for selected research endpoints; incremental value must be prospectively tested.
- H4: Individual baselines may characterize change, but only after natural variability, seasonality, growth and device drift are estimated.
- H5: No audio-only feature is presumed to predict asthma exacerbation until a pre-specified prospective endpoint and external validation demonstrate it.

Each hypothesis must have a null result/falsification criterion before data analysis begins.
