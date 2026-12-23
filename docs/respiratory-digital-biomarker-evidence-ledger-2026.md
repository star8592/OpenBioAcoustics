# Respiratory Digital Biomarker Evidence Ledger

**Snapshot date:** 2026-12-23  
**Scope:** Asthma monitoring, pediatric safety, respiratory acoustics and smartphone voice signals.  
**Use:** Research design input only; not a clinical guideline, diagnostic tool or treatment instruction.

## E-001 — GINA 2026 Strategy Report and Summary Guide

- Source: Global Initiative for Asthma (GINA), 2026 Strategy Report and Summary Guide.
- Official pages:
  - https://ginasthma.org/2026-gina-strategy-report/
  - https://ginasthma.org/2026-gina-summary-guide/
  - https://ginasthma.org/2026-gina-strategy-report-executive-summary-published/
- Population: adults, adolescents and children; separate sections for children 5 years and younger, and 6–11 years.
- Research implications:
  1. The system must distinguish long-term asthma control, current symptoms, lung function, inflammatory activity and acute exacerbation risk; they are not one score.
  2. A digital signal must never delay urgent clinical assessment or replace the person's written asthma action plan.
  3. Pediatric pathways require age-specific interpretation. GINA 2026 highlights use of validated clinical severity scores in patients under 18 during acute assessment; this is not something an unvalidated consumer audio model can approximate.
  4. The platform should support review and longitudinal documentation, not recommend medication changes.
- Copyright: do not copy or redistribute GINA report text or figures. Link to the official source and write original summaries only.

## E-002 — Smartphone respiratory-responsive vocal biomarker prospective cohort

- Citation: Larsen E, Song X, Joachim D, et al. *Respiratory-Responsive Vocal Biomarker for Asthma Exacerbation Monitoring: Prospective Cohort Study.* Journal of Medical Internet Research. 2025;27:e68741. DOI: 10.2196/68741. PMID: 40986855. PMCID: PMC12504899.
- Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC12504899/
- Design: prospective, single academic-center cohort; 84 adults with asthma followed for 90 days.
- Measurement: daily 6-second sustained /ɑ/ voice sample, PEF, symptom/well-being questionnaires. State labels combined PEF reduction and self-reported well-being.
- Reported association: high RRVB score was associated with higher exacerbation prevalence (RR 2.15; 95% CI 1.62–2.85); participant-normalized score RR 3.57 (95% CI 2.70–4.73).
- Critical limitations for our design:
  1. Adult-only cohort; does not validate pediatric use.
  2. The signal is sustained phonation/voice, not direct lung auscultation or a wheeze detector.
  3. Exacerbation labels combined PEF and self-report; not an independent clinician-adjudicated hard endpoint.
  4. Participant reference score was estimated from all normal-function sessions across the study period. That is useful for retrospective normalization but can introduce future-information leakage if copied directly into a real-time prospective alert pipeline.
  5. Participants were instructed not to use the score for asthma management.
  6. Moderate engagement and score interpretability remain product-design concerns.
- Design decision: our online baseline must use only information available before the prediction time. Freeze a baseline at each index time; never use future sessions to normalize earlier scores. Voice, cough and respiratory audio remain distinct modalities.

## E-003 — Systematic review of acoustic biomarkers in asthma

- Citation: *Acoustic biomarkers in asthma: a systematic review.* PMID: 38634718.
- Source: https://pubmed.ncbi.nlm.nih.gov/38634718/
- Search covered studies published before November 2023; 27 studies were included.
- Cough and wheeze were the predominant acoustic signals; devices included smartphones, custom sensors and digital stethoscopes.
- The review reported wide performance ranges and identified risk of bias in 19/27 studies (70.4%).
- Design implications:
  1. Published accuracy must not be treated as transportable across device, age, language, environment or population.
  2. Build a dataset audit and leakage audit before model training.
  3. Report sensitivity, specificity, PPV/NPV at realistic prevalence, calibration, subgroup results and uncertainty—not accuracy alone.
  4. Separate event detection (is a cough/wheeze-like event present?) from disease inference (does this indicate asthma or exacerbation?).

## E-004 — On-device cough detection and disease attribution (2026)

- Citation: Kontogiannis G, Tzamalis P, Giannikopoulos A, Nikoletseas S. *On-device cough detection and respiratory disease classification enhanced by generative data augmentation.* Computers in Biology and Medicine. 2026;213:111784. DOI: 10.1016/j.compbiomed.2026.111784.
- Source: https://www.sciencedirect.com/science/article/pii/S0010482526003483
- Reported highlights include a lightweight cough detector and disease-attribution experiments with generative augmentation and abstention.
- Design implications:
  1. On-device inference and privacy-preserving processing are worth evaluating.
  2. Disease attribution is a separate, higher-risk task from cough-event detection.
  3. An abstain/unknown state and coverage reporting are mandatory; do not force a disease label for every clip.
  4. Independently audit participant-level train/test separation, external validation and age/device composition before relying on reported metrics.
- Evidence status: abstract/highlights-level review in this ledger; full methods and supplementary material still require detailed appraisal.

## Evidence gaps and decisions

- No retrieved study here establishes that generic frame-level spectral descriptors can predict an individual's asthma exacerbation.
- No evidence here validates our current Rust descriptors as wheeze, crackle, obstruction or inflammation detectors.
- The strongest immediate engineering task is measurement reliability and prospective data integrity—not a clinical classifier.
- For any future prognostic model, predefine index time, prediction horizon, outcome adjudication, missing-data handling, participant-level splits, calibration, decision thresholds and external validation.
- Pediatric validation must be independent and age-stratified; family motivation is not a substitute for ethics review, guardian permission and child assent.
