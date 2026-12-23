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

 
## E-005 — Pediatric acute-asthma multimodal wearable monitoring

- Citation: *Monitoring Respiratory Health in Children With Acute Asthma Using Wearable Electrical Bioimpedance and Breath Sounds: Observational Case-Control Study.* JMIR mHealth and uHealth. 2026;14:e72979. DOI: 10.2196/72979.
- Source: https://mhealth.jmir.org/2026/1/e72979
- Study context: pediatric intensive-care acute asthma; multimodal wearable impedance pneumography and multichannel lung sounds, compared with healthy controls. The abstract reports 17 children admitted with acute asthma and 9 controls; detailed analyses report a patient subset of 13.
- Findings: respiratory timing and phase-contextualized acoustic subband indicators changed from acute presentation toward discharge; feasibility signal only.
- Limitations: small, hospital-based, acute-phase cohort; not a home longitudinal early-warning validation, not a consumer smartphone validation and not evidence that these markers predict attacks before symptoms.
- Design implication: respiratory phase should be independently measured or carefully annotated before phase-specific acoustic analysis. Do not infer inspiration/expiration from generic amplitude activity alone.

## E-006 — TACTICAS prospective voice study

- Citation: van Bemmel L, Reinders LG, van Helvoort HAC, et al. *Voice as a biomarker for early exacerbation detection in asthma and COPD: the TACTICAS study.* ERJ Open Research. 2026;12(6):01737-2025. DOI: 10.1183/23120541.01737-2025.
- Source: https://publications.ersnet.org/content/erjor/12/6/01737-2025
- Design: 73 participants (35 asthma, 38 COPD), daily home voice samples over three months; 38 exacerbations captured in 35 participants.
- Reported changes at onset included shorter sustained vowel duration and increases in shimmer and noise-to-harmonics ratio.
- Limitations: mixed asthma/COPD older cohort (mean age 62); voice features are not direct lung-sound features; modest event count and no pediatric validation.
- Design implication: implement voice as a distinct modality and study its own acquisition, quality and longitudinal features. Do not merge voice and respiratory auscultation into one feature distribution.

## E-007 — Smartphone acoustic airway evaluation study

- Study: Acoustic Waveform Respiratory Evaluation (AWARE), ClinicalTrials.gov NCT06512064; listed as recruiting in the September 30, 2026 listing.
- Listing: https://www.centerwatch.com/clinical-trials/listings/NCT06512064/acoustic-waveform-respiratory-evaluation
- Research question: smartphone speaker/microphone measurements compared with spirometry and oscillometry, with asthma and other airway conditions; includes supervised and at-home repeatability and participants' own devices.
- Status is time-sensitive; verify directly in ClinicalTrials.gov before relying on recruitment status or protocol amendments.
- Design implication: device repeatability, home-vs-clinic differences and cross-device transfer must be explicit validation gates, not post-hoc caveats.

## E-008 — Pediatric telemedicine and digital asthma management recommendations

- Source: *Evidence-based clinical recommendations on the use of telemedicine for the management of children, adolescents and young adults with moderate-severe asthma.* 2026.
- Source: https://link.springer.com/article/10.1186/s13052-026-02219-4
- The guideline supports symptom-monitoring apps/platforms between visits with conditional recommendations; evidence for digital early exacerbation detection in children remains limited and the relevant recommendation is expert-opinion based.
- Design implication: the near-term product value should include structured symptom monitoring, adherence/context capture, pre-visit summaries and clinician-reviewed longitudinal exports. Do not claim a validated pediatric early-warning function.

## E-009 — 2026 scoping review of multimodal wearable asthma monitoring

- Source: *Multimodal wearable sensor fusion and explainable edge artificial intelligence for early detection of asthma exacerbations: a scoping review.* 2026.
- Source: https://www.sciencedirect.com/science/article/pii/S1386505626006118
- The review maps 11 records across digital inhaler, home auscultation, pediatric impedance-plus-acoustic monitoring and related wearable respiratory sensing. It notes that a proposed wrist-PPG/chest-kinematics/acoustic fusion system is not yet clinically validated.
- Design implication: PPG-derived respiratory features are candidate correlates, not direct airway-resistance measurements. Any fusion model must prove incremental value over simpler clinical and symptom measures.

## Updated evidence-derived architecture decisions

1. Keep separate feature namespaces and acquisition protocols for voice, cough, respiratory auscultation, impedance/chest movement, PEF, spirometry, FeNO and medication events.
2. Build uncertainty-aware temporal association before multimodal correlation; preserve event time, entry time, device clock uncertainty and recording clock uncertainty.
3. Phase-specific acoustic analysis must be anchored to independent phase references or adjudicated annotations. Generic sound activity is not a respiratory-phase ground truth.
4. Near-term pediatric product claims should focus on structured tracking, data quality, clinician-reviewed summaries and adherence support; predictive alerts remain a research hypothesis.

 
## E-010 — GINA 2026: exacerbation triggers and risk are multifactorial

- Source: GINA 2026 Strategy Report, https://www.ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf
- GINA describes viral respiratory infections, allergen exposure, pollution, seasonal changes/return to school and poor adherence to ICS-containing treatment among common exacerbation triggers. It explicitly notes that some exacerbations occur without a known exposure and that severe exacerbations can occur despite mild or apparently controlled symptoms.
- Design implication: represent external exposure, dynamic susceptibility, treatment/adherence and clinical outcome separately; do not infer low risk from low symptom burden alone.

## E-011 — Respiratory viruses and acute asthma

- Source: 2025 systematic review/meta-analysis, 111 studies, https://publications.ersnet.org/lookup/doi/10.1183/16000617.0179-2025
- Respiratory viruses were more prevalent in acute than stable asthma, with rhinovirus prominent in children. However, viruses were also detected in stable asthma; positive viral detection alone does not prove causation in an individual episode.
- Design implication: capture infection syndrome, onset/resolution, test provenance, contact context and competing exposures; analyze temporally ordered within-person patterns.

## E-012 — Cold and sudden temperature drops

- Source: 18-city Chinese longitudinal study, 4,467 adults and 79,217 daily PEF records, https://pubmed.ncbi.nlm.nih.gov/34843761/
- Cold exposure and sudden temperature drops were associated with greater diurnal PEF variation and increased exacerbation risk over short lags in this adult cohort.
- Limitation: adult cohort; population-level association does not establish a child's personal response or a universal temperature threshold.
- Design implication: ingest local hourly/daily temperature, humidity and rate-of-change; estimate person-specific associations and lags rather than hardcode city-season rules.

## E-013 — Exercise-induced bronchoconstriction in children

- Source: pediatric EIB consensus, https://pmc.ncbi.nlm.nih.gov/articles/PMC11674617/
- Exercise-related bronchoconstriction involves complex osmotic/thermal mechanisms; cold/dry air, pollution and allergen exposures can modify susceptibility. Exercise should not be universally avoided.
- Design implication: capture activity intensity/duration, environment, symptom timing during and after exertion, and clinician-supervised objective testing where available.

## E-014 — Night-time symptoms and circadian variation

- Sources: GINA 2026 symptom patterns; NHLBI circadian study summary https://www.nhlbi.nih.gov/news/2021/study-biological-clock-may-explain-why-asthma-worsens-night; National Asthma Council sleep guidance https://files.nationalasthma.org.au/resources/NAC034-Sleep-and-asthma-Information-for-health-professionals-2024_v3.pdf
- Night/early-morning symptoms are characteristic of asthma variability and repeated night waking indicates suboptimal control. Circadian physiology contributes, although the precise mechanisms are not fully resolved.
- Design implication: model night symptoms as both an outcome/control marker and a time-of-day pattern, not merely an external trigger.

## E-015 — Pollen and thunderstorm asthma

- Sources: Australian Asthma Handbook https://www.asthmahandbook.org.au/clinical-topics/thunderstorm-asthma; World Allergy Organization Journal review https://www.worldallergyorganizationjournal.org/article/S1939-4551(22)00010-2/fulltext
- Pollen effects depend on sensitization and exposure. Specific thunderstorm conditions can fragment pollen and produce respirable particles; thunderstorm asthma is uncommon but potentially severe.
- Design implication: combine pollen taxon/concentration, sensitization, wind/gusts and storm timing; do not use season or thunderstorm alone as a universal trigger.

## E-016 — Public reporting on Barbie Hsu (Da S)

- Sources: Associated Press https://apnews.com/article/7f4910f6a22f1a23a5b72db8d6b95e75; Taipei Times https://www.taipeitimes.com/News/front/archives/2025/02/03/2003831276
- Public reporting attributes her death to influenza-associated pneumonia after contracting influenza during travel. These reports do not establish asthma as the cause of death.
- Design implication: do not cite this case as an asthma death or infer private medical history.
