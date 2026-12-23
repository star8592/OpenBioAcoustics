# OpenBioAcoustics Research Charter

**Version:** 2.0.0  
**Status:** Active research and engineering charter  
**Last reviewed:** 2026-12-23  
**Scope:** Human respiratory physiology and disease, respiratory acoustics, asthma-focused longitudinal research, and later voice/oral-ENT extensions.

## 1. Mission and first principles

OpenBioAcoustics is a research platform, not a diagnostic or treatment device. It starts from human biology and measurement science—not from a list of app features.

The governing sequence is:

1. Anatomy and physical laws.
2. Physiology and regulatory mechanisms.
3. Pathophysiology and disease heterogeneity.
4. Observable signals and biomarkers.
5. Measurement science, uncertainty and reference standards.
6. Reproducible signal processing and statistical inference.
7. Longitudinal individual models and carefully validated decision support.
8. Software interfaces derived from the validated research requirements.

Every proposed feature must state (a) the biological mechanism it relates to, (b) what is actually measured, (c) confounders and measurement error, (d) the reference standard, and (e) the validation required before any health-related interpretation is shown.

## 2. Biological and scientific foundations

The research knowledge system is organized around causal relationships, not product modules:

- **Anatomy:** upper and lower airways, conducting and respiratory zones, small airways, alveoli, pulmonary vasculature, pleura, chest wall, diaphragm and respiratory muscles.
- **Biophysics:** pressure-flow relationships, airway resistance, compliance, elastic recoil, turbulence, gas diffusion, ventilation/perfusion, airway closure and dynamic hyperinflation.
- **Physiology:** neural and chemical respiratory control, respiratory drive, work of breathing, gas exchange, oxygen and carbon-dioxide regulation, sleep and exercise responses.
- **Immunology and pathophysiology:** airway inflammation, Type 2 and non-Type 2 pathways, eosinophils, mast cells, IgE, cytokine pathways, bronchoconstriction, mucus, epithelial dysfunction, remodeling, infection and comorbid mechanisms.
- **Phenotypes and endotypes:** asthma is heterogeneous; symptoms, inflammation, airflow limitation and exacerbation risk are not interchangeable constructs.
- **Acoustic generation:** turbulent flow, airway-wall oscillation, tissue transmission, cough biomechanics, wheeze, crackles and the effects of microphone position and room acoustics.
- **Measurement science:** calibration, repeatability, reproducibility, accuracy, precision, signal-to-noise ratio, device response, missingness, artifacts and uncertainty.

A signal is not a diagnosis. A plausible mechanism is not proof that a signal can measure that mechanism reliably.

## 3. Clinical scope and safety boundaries

Asthma is the initial disease focus because it is a chronic, heterogeneous condition with potentially abrupt and serious exacerbations. Longitudinal observation may improve understanding and support clinician-patient communication, but this research prototype must not claim that it can reliably predict or prevent attacks.

- Never induce symptoms, provoke bronchospasm, withhold medication, alter prescribed treatment or delay urgent care to obtain data.
- Never treat absence of wheeze, cough, symptoms, alerts or a sensor reading as evidence of safety.
- Never recommend medication initiation, cessation, dose changes or emergency triage from an unvalidated model.
- Any future personal action-plan display must be explicitly clinician-authored, versioned and transcribed/verified; the software must not invent thresholds or treatment instructions.
- Emergency and worsening-symptom content must be conservative, clinician-reviewed, localized and independent of model scores.
- Distinguish symptom control from future exacerbation risk. A person with few symptoms may still be at risk.
- No clinical claims until suitable analytical validation, clinical validation, usability/safety evaluation and applicable regulatory review are completed.

## 4. Pediatric and adult populations

Children are not scaled-down adults. The user's family motivation includes three children with differing degrees of asthma; this motivates careful research but does not constitute a diagnosis, consent to enroll, or permission to collect their data.

- Establish age- and development-aware research strata before model training or interpretation.
- Account for growth, height, lung development, age-dependent respiratory rates, airway dimensions, cooperation, device fit and age-specific reference equations.
- Do not apply adult thresholds, baselines, models or clinical decision rules to children.
- Use separate pediatric validation and report performance by age band, sex where appropriate, disease phenotype, device and site.
- Any child participation requires applicable ethics/IRB determination, guardian permission, age-appropriate assent, data minimization and a clear withdrawal process.
- Family relationships or a parent's consent do not automatically authorize collection or secondary use of each child's data.
- Prioritize non-invasive, low-burden, privacy-preserving methods and avoid unnecessary recording of speech or bystanders.

## 5. Observable domains and what they can/cannot establish

Potential data domains include respiratory audio, cough events, respiratory timing, spirometry, peak expiratory flow (PEF), oscillometry, FeNO, pulse oximetry, symptoms, sleep, medication-use records and environmental exposures.

For each modality, document its measurand, calibration, operating conditions, repeatability, device limitations, artifacts, reference method and clinical interpretation boundary. Examples:

- Microphone audio measures pressure variations at a microphone; it does not directly measure airway caliber, inflammation, oxygenation or airflow.
- PEF is effort- and technique-dependent and must retain meter, attempt, context and personal reference provenance.
- Spirometry measures forced expiratory volumes/flows under a standardized maneuver; quality and acceptability matter.
- Oscillometry characterizes respiratory-system mechanical impedance during tidal breathing; device and processing standards matter.
- FeNO provides information related to airway inflammation, but is not a stand-alone asthma diagnosis or universal measure of disease severity.
- Pulse oximetry estimates peripheral oxygen saturation and is affected by device performance, perfusion, motion and other factors.

Multimodal associations must not be mistaken for causal proof. Preserve modality-specific uncertainty and timestamps.

## 6. Evidence and knowledge governance

Every knowledge claim must be traceable to a source and assigned an evidence status:

- **Guideline/consensus:** current professional guideline or technical standard.
- **Systematic evidence:** systematic review/meta-analysis with population and limitations recorded.
- **Primary clinical evidence:** trial, cohort, diagnostic-accuracy or validation study.
- **Mechanistic evidence:** physiology, pathology, bench or experimental evidence.
- **Engineering hypothesis:** plausible but not clinically established.
- **Unresolved/contradicted:** conflicting or insufficient evidence.

Record publication date, version, population, setting, modality, sample size, reference standard, device, outcome, limitations, conflicts of interest, DOI/PMID/URL and review date. Prefer primary sources and official societies. Do not reproduce copyrighted guideline text; summarize in original words and link to the source.

Negative findings, failed replications and uncertainty are first-class knowledge, not discarded results.

## 7. Data governance and privacy

- Raw audio is off by default for sharing and model training; explicit, purpose-specific consent is required.
- Use local encrypted storage, least-privilege access, export/deletion controls and auditable access.
- Never commit raw patient audio, identifiable health information, consent documents, direct identifiers or clinical records to this repository.
- Keep identity/consent records separate from pseudonymized research events.
- Audio capture must be explicit and visible; no covert, background or boot-time recording.
- Keep consent for collection, longitudinal follow-up, research analysis, model training and controlled sharing as distinct scopes.
- Public datasets require license, consent, provenance, population, label-quality, leakage and representativeness review before use.

## 8. Model evaluation and validation

- Split data by participant, not by recording or audio segment, to prevent leakage.
- Reserve device-, site-, time- and population-held-out evaluations.
- Report calibration, sensitivity, specificity, predictive values at realistic prevalence, confidence intervals, false-alert burden, missing-data behavior and subgroup performance.
- Compare to clinically appropriate reference standards and baseline methods.
- Assess robustness to microphone, phone model, operating system, placement, distance, room, posture, speech, noise, infection, age and comorbidity.
- Separate analytical validity, clinical validity and clinical utility.
- Do not describe a model as an early-warning system until prospective, externally validated evidence supports a clearly specified prediction horizon and clinical workflow.

## 9. Feature admission gate

A proposed feature is not admitted to the product roadmap until it has:
1. A documented biological or clinical question.
2. A source-backed evidence review and explicit uncertainty.
3. A defined measurand and data provenance.
4. A reference standard or a clear statement that none exists.
5. A reproducible protocol and synthetic test fixtures.
6. A measurement-quality and confounder plan.
7. Population-specific validation, including pediatric considerations where relevant.
8. A safety, privacy and failure-mode analysis.
9. An explicit claim boundary and user-facing explanation.

## 10. Current implementation status

The Android app and web research surfaces are experimental capture/annotation/longitudinal prototypes. Existing DSP calculations are exploratory; no respiratory disease classifier, asthma diagnosis, exacerbation prediction or treatment recommendation is clinically validated. A successful build, encrypted file, or software test proves engineering behavior only—not clinical validity.

## 11. Research priority

The initial priority is to build a rigorous respiratory medicine knowledge base and measurement framework, then derive software requirements from it. App feature expansion is subordinate to this scientific program.
