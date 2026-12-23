# Evidence Registry and Review Standard

**Version:** 1.0.0  
**Last reviewed:** 2026-12-23

## Purpose

Provide a reproducible, source-traceable system for translating global respiratory medicine and measurement science into software requirements. This registry is an index and review policy, not a substitute for the full source documents.

## Evidence record schema (human-readable contract)

Each source record must include:

- `source_id`: stable internal identifier.
- `title`, `authors_or_organization`, `publication_date`, `version`.
- `source_type`: guideline, technical_standard, systematic_review, meta_analysis, randomized_trial, cohort, diagnostic_accuracy, mechanistic_study, dataset, regulatory_or_platform_standard.
- `url`, `doi`, `pmid` where available.
- `population`: age bands, disease phenotype, setting, geography and relevant exclusions.
- `question`: the clinical, physiological or engineering question addressed.
- `methods`: study design, modality, device, protocol, sample size and comparator/reference standard.
- `findings`: original-language paraphrase; do not paste copyrighted passages.
- `limitations`: bias, uncertainty, generalizability, missingness, conflicts and replication status.
- `evidence_grade`: guideline_consensus, systematic_evidence, primary_clinical, mechanistic, engineering_hypothesis, unresolved.
- `claim_boundary`: what the source does not establish.
- `reviewed_on`, `reviewer`, `supersedes`, `status`.

## Review rules

1. Use the latest official guideline/standard, but preserve prior versions and mark them superseded rather than silently overwriting history.
2. A guideline recommendation and a mechanistic hypothesis are different evidence types.
3. Systematic reviews are maps; important claims must be traced to primary studies and their populations/methods.
4. A model's reported accuracy is uninterpretable without cohort construction, patient-level split, prevalence, reference standard, confidence intervals and external validation.
5. Record null/negative findings and disagreement between studies.
6. Do not pool pediatric and adult performance without a justified design and subgroup reporting.
7. Do not assume smartphone microphone measurements are equivalent to calibrated clinical instruments.
8. Do not infer attack prediction, airway inflammation, oxygenation or treatment response from audio alone.
9. Review copyright and dataset licenses before copying, storing or redistributing material.
10. All evidence summaries must distinguish fact, interpretation and open question.

## Initial authoritative source registry

### Asthma management and risk

- **GINA 2026 Strategy Report** — official source, 2026 update: https://ginasthma.org/2026-gina-strategy-report/
  - Use for current global asthma concepts, diagnosis/management framework, symptom control vs future risk, exacerbation context, children/adolescents/adults and severe asthma.
  - Copyright: link to the official report; do not reproduce or redistribute its PDF/text without permission.
- **GINA 2026 Summary Guide** — official source: https://ginasthma.org/2026-gina-summary-guide/
  - A health-professional summary for adults, adolescents and children 6–11 years; confirm the exact age scope of every recommendation.
- **NHLBI Asthma Treatment and Action Plan** — https://www.nhlbi.nih.gov/health/asthma/treatment-action-plan
  - Useful patient-facing explanation of clinician-developed written action plans; the software must not create treatment instructions or thresholds on its own.

### Respiratory mechanics and measurement

- **ERS Technical Standards for Respiratory Oscillometry (2020)** — DOI: 10.1183/13993003.00753-2019; https://publications.ersnet.org/content/erj/55/2/1900753
  - Covers respiratory-system impedance during quiet tidal breathing, device characterization, calibration, acquisition and quality issues.
- **ATS FeNO Clinical Practice Guideline (2011)** — https://pmc.ncbi.nlm.nih.gov/articles/PMC4408724/
  - Foundational guidance for interpretation of exhaled nitric oxide; review for later updates before using clinically.
- **ERS Guidelines on Diagnosis and Treatment of Chronic Cough in Adults and Children (2020 publication)** — https://publications.ersnet.org/content/erj/55/1/1901136
  - Important for cough mechanisms, evaluation and pediatric/adult distinctions; verify current updates before deriving clinical pathways.

### Android acquisition and platform behavior

- **Android AudioRecord API** — https://developer.android.com/reference/android/media/AudioRecord
- **Android AudioRecordingConfiguration** — https://developer.android.com/reference/android/media/AudioRecordingConfiguration
- **Android sharing audio input** — https://developer.android.com/media/platform/sharing-audio-input
- **Android microphone foreground service requirements** — https://developer.android.com/develop/background-work/services/fgs/service-types#microphone
  - These sources describe platform capture behavior, not clinical measurement validity.

## Initial research hypotheses to investigate (not established facts)

1. Within-person respiratory acoustic features may show measurable change during some respiratory-state changes.
2. Some acoustic features may be complementary to, but not substitutes for, PEF, spirometry, oscillometry or inflammatory biomarkers.
3. A multi-signal longitudinal model may better characterize context than audio-only models.
4. Personal baselines may reduce some between-person variability, but require adequate baseline duration and control for season, growth, device and environment.
5. Consumer phone microphones may be suitable for selected research endpoints only after device-specific characterization and repeatability testing.

Each hypothesis requires an explicit study design and falsification criteria before being used in product claims.

### New 2026 respiratory acoustics evidence (reviewed 2026-12-23)

- **Kim et al. (18 Nov 2026), Acquisition and demographic factors shape pathology-related variability in respiratory sound analysis.** Frontiers in Physiology. DOI: https://doi.org/10.3389/fphys.2026.1969577
  - Primary research across ICBHI, SPRSound, SNUBH and SMART datasets.
  - Reports substantial demographic/acquisition-related variability; recording device remained strongly associated with Fbank-mean features after adjustment (partial eta-squared 0.6764; 95% participant-bootstrap interval 0.5393–0.7825).
  - Implication: device/site/population holdouts and acquisition metadata are mandatory. Domain adaptation may help but does not replace external validation.
  - Claim boundary: this is respiratory sound classification research, not proof of asthma exacerbation prediction or clinical utility.
- **SMART-Ped pediatric smartphone respiratory sound dataset.** Scientific Data, 2026. DOI: https://doi.org/10.1038/s41597-026-08805-9; dataset DOI: https://doi.org/10.5281/zenodo.22676591
  - Reported 1,500 recordings from 209 participants aged 0–17, four recording locations and 15 smartphone models; catalog lists CC BY 4.0.
  - Implication: high-priority pediatric smartphone acquisition candidate for metadata and split audit.
  - Claim boundary: wheeze/crackle annotation is not asthma diagnosis, control or exacerbation-risk ground truth. Verify the exact dataset version and license before use.
- **Seidaliyeva et al. (4 Aug 2026), AI-Based Respiratory Sound Analysis: A Scoping Review of Digital Auscultation Technologies, Public Datasets, Signal Processing, and Deep Learning Methods.** Technologies 2026, 14(8), 486. DOI: https://doi.org/10.3390/technologies14080486
  - Maps 89 reports and emphasizes dataset, acquisition, annotation, validation and deployment heterogeneity.
  - Claim boundary: scoping review; evidence mapping does not establish clinical effectiveness.
- **2026 review: Multimodal wearable sensor fusion and explainable edge AI for early detection of asthma exacerbations.** https://www.sciencedirect.com/science/article/pii/S1386505626006118
  - The abstract reports only 11 records, including three empirical asthma studies, one protocol, four supporting technical studies and three reviews.
  - Claim boundary: feasibility evidence; the reviewed literature does not establish clinical validity of a wrist-PPG/chest-kinematics/acoustic system for predicting future exacerbations.

### Dataset records

See `docs/respiratory-dataset-catalog.md` for candidate dataset intake and audit status. No dataset is approved for model training until license, consent/provenance, participant-level split, label and representativeness checks are completed.
### Pediatric diagnostic and digital auscultation evidence (reviewed 2026-12-23)

- **GINA 2026 Strategy Report, diagnosis of asthma in children 5 years and younger.** Official report: https://ginasthma.org/2026-gina-strategy-report/
  - Diagnosis is clinically challenging and relies on compatible recurrent symptom history, consideration of alternative causes and timely clinical response, with reassessment where diagnosis remains provisional.
  - Claim boundary: this clinical framework must not be reduced to a wheeze-audio classifier or automated app diagnosis.
- **Digital respiratory sound analysis in children: a narrative review of adventitious sound recognition and clinical translation.** https://tp.amegroups.org/article/view/165147
  - Highlights acquisition standardization, signal-quality checks, respiratory-phase separation, event detection and the gap between sound-event recognition and disease-level prediction/clinical utility.
  - Claim boundary: narrative review; it does not establish clinical effectiveness for a specific app or model.
- **Park et al. Artificial Intelligence Models for Pediatric Lung Sound Analysis: Systematic Review and Meta-Analysis.** PubMed: https://pubmed.ncbi.nlm.nih.gov/40249944/
  - Reports pooled wheeze-detection sensitivity/specificity but also substantial heterogeneity, small single-center datasets and limited external validation.
  - Claim boundary: pooled sound-event recognition performance is not asthma diagnostic accuracy or exacerbation prediction.

### Schema and software data contracts

- schemas/longitudinal-observation-v1.1.0.schema.json adds separate spirometry, oscillometry, FeNO, pulse-oximetry and respiratory-audio-annotation event types.
- Synthetic Draft 2020-12 validation was run locally on 2026-12-23: schema meta-validation passed, all five modality fixtures passed, and five deliberately mismatched event/payload combinations were rejected.
- The v1.0.0 schema remains unchanged; do not silently migrate historical records.
### Early exacerbation signal evidence (reviewed 2026-12-23)

- **Can measures of small airway dysfunction aid with the diagnosis or management of asthma exacerbations? A systematic review.** https://pubmed.ncbi.nlm.nih.gov/40571430/ — Seven adult studies; small-airway measures worsened during exacerbation and improved during recovery, but no study established improved diagnosis/monitoring utility.
- **Can we predict or diagnose asthma exacerbations earlier using tests of small airways?** BMC Pulmonary Medicine, 2026. https://link.springer.com/article/10.1186/s12890-026-04697-y — SAD may identify impairment not captured by conventional spirometry, but methods, populations, thresholds and timing are heterogeneous; clinical benefit is not established.
- **Acoustic biomarkers in asthma: a systematic review.** https://pubmed.ncbi.nlm.nih.gov/38634718/ — 27 studies; cough/wheeze event recognition is promising, but risk of bias was identified in 70.4% of studies. Sound event recognition is not disease diagnosis or prediction.
- **Respiratory-Responsive Vocal Biomarker for Asthma Exacerbation Monitoring: Prospective Cohort Study.** JMIR 2025. https://www.jmir.org/2025/1/e68741 — 84 adults followed 90 days with daily 6-second voice samples, PEF and symptom reports; promising association, but no established generalizable lead time or pediatric validity.
- **Digital markers of asthma exacerbations: a systematic review.** ERS Open Research 2024. https://publications.ersnet.org/content/erjor/10/6/00014-2024.full — 23 studies across environmental, physiological, medication, lung-function and breath-related markers; evidence is heterogeneous and lung-function prediction results conflict.
- **Multivariate time series approaches to extract predictive asthma biomarkers from prospectively patient-collected diary data: a systematic review.** https://pubmed.ncbi.nlm.nih.gov/39174060/ — Diary variability is a candidate signal, but model-performance reporting and bias assessment require stronger standards.

Claim boundary across this evidence set: candidate associations and event detection feasibility do not establish clinically useful early warning. Require prospective, external, subgroup-aware validation and false-alert burden analysis.
