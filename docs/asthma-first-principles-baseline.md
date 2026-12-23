# Asthma: First-Principles Baseline for OpenBioAcoustics

**Research note:** 0.1  
**Date:** 2026-12-23  
**Status:** Initial synthesis; not a clinical guideline and not a complete literature review.

## 1. The central scientific distinction

Asthma cannot be reduced to one sound, one symptom score, one lung-function number or one inflammatory marker. The system must keep separate constructs:

- underlying airway biology and disease mechanisms;
- variable respiratory symptoms;
- variable expiratory airflow limitation;
- inflammatory activity and phenotype/endotype;
- current symptom control;
- future exacerbation risk;
- treatment exposure and response;
- comorbidities and environmental context.

The 2026 GINA Strategy Report is the current global anchor for the asthma management framework. GINA explicitly treats long-term symptom control and future risk minimization as distinct goals; people with few or no symptoms can still experience severe exacerbations. Therefore a quiet acoustic recording or symptom-free day cannot be interpreted as evidence that the person is safe or that asthma risk is absent. Source: https://ginasthma.org/2026-gina-strategy-report/

## 2. First-principles causal chain

A useful working causal map is:

`airway structure + immune/epithelial state + neural regulation + environment`
→ `airway smooth-muscle tone, wall state, mucus and airway caliber`
→ `pressure-flow behavior, resistance, dynamic closure and ventilation heterogeneity`
→ `respiratory mechanics and gas exchange`
→ `symptoms, observable sounds and clinical measurements`.

This is a conceptual map, not a deterministic one-to-one mapping. Different mechanisms can produce similar symptoms or sounds; the same mechanism can produce different observations depending on severity, timing, effort, posture, age, device and environment.

## 3. Why sound alone is insufficient

A phone microphone measures local acoustic pressure variations at its microphone port. It does not directly measure:
- airway diameter or airway resistance;
- lung volumes or expiratory flow;
- airway inflammation;
- oxygen saturation or carbon dioxide;
- ventilation/perfusion matching;
- future exacerbation probability.

Wheeze is an acoustic phenomenon associated with oscillatory behavior in narrowed airways, but its presence, absence, loudness or spectral features cannot independently quantify obstruction or establish safety. Other sounds, such as crackles or stridor, have different possible sources and require differential interpretation.

The research system must therefore treat acoustic features as observations with uncertainty, not as direct readouts of hidden pathology.

## 4. Why small-airway and respiratory-mechanics research matters

The ERS technical standard defines oscillometry as a measurement of respiratory-system mechanical properties during quiet tidal breathing using externally applied pressure/flow oscillations. It is fundamentally different from spirometry. Its output depends on device hardware, acquisition, processing, breathing protocol and quality control; these details must be transparent for comparison and replication.

The standard describes resistance and reactance as distinct components of respiratory-system impedance and discusses frequency dependence, heterogeneity and age-dependent reference values. It also emphasizes that device and processing differences can alter results. This is a useful model for our own engineering discipline: a measurement is only interpretable when the instrument, protocol, processing and quality controls are specified.

Source: King et al., ERS Technical Standards for Respiratory Oscillometry, 2020, DOI 10.1183/13993003.00753-2019: https://publications.ersnet.org/content/erj/55/2/1900753

Important limitation: oscillometry is not a smartphone microphone technique. It requires dedicated pressure/flow measurement hardware. We should study it as a clinical reference modality and possible future integration, not imply that ordinary audio can reproduce it.

## 5. The multimodal measurement principle

Different measurements answer different questions:

| Modality | Primary observable | Important limitation |
|---|---|---|
| Respiratory audio | Acoustic pressure waveform at microphone | Indirect; affected by placement, device processing, noise and anatomy |
| Cough audio | Acoustic structure of a cough event | Does not identify cause by itself |
| PEF | Peak expiratory flow during a forced maneuver | Effort/technique/device dependent |
| Spirometry | Forced expiratory volumes and flows | Requires standardized maneuver and quality grading |
| Oscillometry | Respiratory-system impedance during tidal breathing | Specialized hardware and device-specific quality/reference standards |
| FeNO | Exhaled nitric oxide concentration | Inflammatory context; not a stand-alone asthma diagnosis or severity score |
| Pulse oximetry | Estimated peripheral oxygen saturation | Not a direct measure of airway obstruction; motion/perfusion/device errors |
| Symptom diary | Participant-reported experience | Subjective but clinically important; preserve as self-report |
| Medication event | Reported use/timing | Does not prove adherence, dose delivery or pharmacologic response |
| Environment | Exposure context | Exposure does not establish causation in an individual event |

The product should preserve each modality separately, then support time-aligned analysis with uncertainty. Do not collapse all inputs into a single opaque "asthma score".

## 6. Longitudinal interpretation: within-person is not automatically predictive

Personal baselines may help characterize an individual's usual variation, but baseline models must account for:
- age and growth, especially in children;
- device and microphone changes;
- placement, distance, posture and room;
- seasonality, allergens, pollution, infection and weather;
- medication timing and changes;
- sleep, exercise and daily activity;
- missing or selectively recorded data;
- changes in behavior caused by monitoring itself.

A deviation from baseline is an observation requiring context, not proof of an exacerbation. Prediction requires a defined outcome, prediction horizon, prospective cohort, patient-disjoint analysis, external validation, calibration and acceptable false-alert burden.

## 7. Child-specific research implications

Pediatric physiology and reference values vary with age and growth. The ERS oscillometry standard includes pediatric-specific acquisition and reference considerations; it recommends different acquisition durations and repeatability criteria for children under 12 compared with adults. This illustrates why adult protocols and thresholds cannot simply be reused for children.

The three children in the founder's family provide motivation for a child-aware design, but they are not automatically research participants. No child recording or health-data collection should occur without the required ethics determination, guardian permission, age-appropriate assent, purpose-specific consent and privacy controls.

## 8. Software consequences

From the evidence above, the current product should prioritize:

1. explicit, user-controlled capture and reliable local encrypted storage;
2. device and session metadata, including microphone route, actual sample rate, capture state and audio-policy silencing;
3. quality metrics (clipping, noise, silence, signal level, dropout and handling artifacts);
4. separate annotation of respiratory cycles, cough and other acoustic events;
5. longitudinal event timelines retaining self-report, device measurement and clinician-reviewed observations as distinct source types;
6. exportable research records with algorithm version, provenance and uncertainty;
7. transparent display of missingness and data-quality limitations.

Do not yet implement a disease classifier, asthma attack prediction, clinical alert threshold or treatment suggestion.

## 9. Initial research questions and falsification requirements

### Q1. Can phone audio yield repeatable respiratory-cycle or acoustic-event features?
Test repeatability across sessions, phone models, operating systems, microphone routes, placement, posture and environments. A feature that changes more with device/placement than with the physiological condition is not ready for longitudinal use.

### Q2. Do acoustic features add information beyond symptom reports and standard home measurements?
Compare pre-specified models with and without audio against appropriate clinical references. Report incremental value and uncertainty; do not claim utility from correlation alone.

### Q3. Can individual baselines detect meaningful within-person changes?
Estimate natural variability first. Define a change independently of the model, then test prospective association with clinician-verified outcomes. Report false alerts and missed events.

### Q4. Can a model generalize across age groups?
Use separate pediatric and adult protocols and validation cohorts. Never infer pediatric performance from adult results.

### Q5. Can the system safely support earlier awareness?
Only after prospective external validation of a defined endpoint and prediction horizon, plus human-factors and clinical safety review. Until then, label outputs as experimental observations, not warnings or predictions.

## 10. Sources and review notes

- Global Initiative for Asthma. 2026 Strategy Report: https://ginasthma.org/2026-gina-strategy-report/
- Global Initiative for Asthma. 2026 Summary Guide: https://ginasthma.org/2026-gina-summary-guide/
- King GG et al. Technical standards for respiratory oscillometry. Eur Respir J. 2020;55:1900753. DOI: 10.1183/13993003.00753-2019. https://publications.ersnet.org/content/erj/55/2/1900753
- NHLBI. Asthma Treatment and Action Plan: https://www.nhlbi.nih.gov/health/asthma/treatment-action-plan
- ATS. Interpretation of Exhaled Nitric Oxide Levels for Clinical Applications: https://pmc.ncbi.nlm.nih.gov/articles/PMC4408724/
- ERS. Guidelines on the diagnosis and treatment of chronic cough in adults and children: https://publications.ersnet.org/content/erj/55/1/1901136

Review caveat: GINA documents are copyrighted. Link to the official documents and paraphrase findings; do not reproduce or redistribute the source PDFs. Verify whether ATS/ERS cough and FeNO guidance has been superseded before using it to define any clinical workflow.

## 11. Pediatric diagnosis and interpretation boundary (GINA 2026)

GINA 2026 treats asthma diagnosis in children aged 5 years and younger as particularly challenging and primarily clinical. Its framework requires a compatible pattern of recurrent acute wheezing episodes (or an episode plus interval asthma-like symptoms), no more likely alternative explanation, and a timely clinical response to asthma treatment, with periodic reassessment where the diagnosis remains provisional. Family history or allergic disease may strengthen suspicion but is neither required nor specific. These criteria are not to be converted into a smartphone audio classifier.

For the software:
- Record caregiver-reported symptoms as caregiver reports, not clinician-confirmed wheeze.
- Keep a clinician-confirmed wheeze observation distinct from an acoustic model's wheeze label.
- Preserve differential diagnoses and diagnostic uncertainty.
- Do not infer asthma from wheeze audio, family history or an isolated symptom.
- Do not treat no detected wheeze as evidence against asthma or as reassurance.
- The app may help organize longitudinal observations for clinician review; it must not diagnose preschool asthma.

Official source: GINA 2026 Strategy Report, section "Diagnosis of asthma in children 5 years and younger": https://ginasthma.org/2026-gina-strategy-report/
