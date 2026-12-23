# Asthma Trigger–Susceptibility–Time Research Framework v1.0

**Status:** research and product architecture specification; not a clinical decision rule.
**Scope:** adults and children, with pediatric-specific consent, assent, safeguarding and validation.
**Core principle:** model the patient's changing susceptibility, exposures, temporal context and observed response as a longitudinal system. Do not treat asthma exacerbation as a random isolated event or reduce it to a single sensor anomaly.

## 1. Product thesis

An asthma episode may follow an identifiable exposure, a change in physiological vulnerability, an interaction among several factors, or no currently identifiable trigger. The system should discover which patterns recur for each person, at what lag, under which conditions, and with what uncertainty.

The system must distinguish:
- **Trigger/exposure:** a potentially relevant external or behavioral event (virus exposure, pollen, cold/dry air, exertion, smoke, etc.).
- **Susceptibility/state:** the patient's changing vulnerability (recent infection, allergic inflammation, baseline control, sleep/circadian phase, medication adherence, comorbidity).
- **Early signal:** a measured or reported change that may precede or accompany worsening (night cough, rising reliever use, symptoms, PEF decline, respiratory acoustics).
- **Outcome:** a defined event (symptom worsening, clinician-adjudicated exacerbation, oral corticosteroid course, urgent care/ED/hospitalization), each recorded separately.
- **Context/confounder:** a concurrent factor that can explain or modify an association (season, school attendance, pollution, treatment changes, co-infection, device/measurement changes).

Co-occurrence is not causation. A positive viral test, high pollen day, cold front or unusual sound alone must never be treated as proof of an individual trigger.

## 2. Evidence grounding and corrections

### 2.1 Major trigger groups supported by current guidance

GINA 2026 lists viral respiratory infections (including rhinovirus, influenza, adenovirus and RSV), allergen exposure (including grass and other pollens and fungal spores), pollution, seasonal changes/autumn return to school, and poor adherence to ICS-containing treatment among common exacerbation triggers. It also cautions that onset can occur without a known exposure and that severe exacerbations can occur despite apparently mild or well-controlled symptoms.

Sources:
- GINA 2026 Strategy Report, exacerbations: https://www.ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf
- GINA 2026 Summary Guide: https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf

### 2.2 Viral respiratory infections

Respiratory viruses, especially rhinovirus in children, are important triggers. A 2025 systematic review/meta-analysis included 111 studies and found viruses more often in acute than stable asthma, but also found viral detection in stable asthma. Therefore, detection alone is insufficient: symptom timing, infection syndrome, baseline status and competing triggers must be considered.

Source: https://publications.ersnet.org/lookup/doi/10.1183/16000617.0179-2025

Product capture:
- cold/flu-like symptom onset and resolution (caregiver or participant reported);
- fever, sore throat, runny/blocked nose, fatigue and cough as separate symptoms;
- known household/school contact, if voluntarily reported;
- test type/result/date only when available, never infer infection from cough alone;
- clinician diagnosis and care encounter;
- subsequent asthma symptoms, PEF/lung-function change and care outcomes.

Candidate lags to evaluate prospectively: same day through 14 days, with windows stratified by age and pathogen when sample size permits. These are analysis windows, not asserted biological constants.

### 2.3 Pollen, mold and individual sensitization

Pollen is not a universal asthma trigger. Relevance depends on sensitization, local species, exposure intensity, route and co-exposures. Seasonal calendar alone is a weak proxy: use location-appropriate measured/forecast pollen where available and distinguish tree, grass and weed pollen, fungal spores and indoor mold.

Thunderstorm asthma is a distinct, uncommon but potentially severe phenomenon in sensitized people: storms can fragment pollen into respirable particles. The system should model pollen concentration, wind/gusts, thunderstorm timing and personal sensitization together rather than label every storm as dangerous.

Sources:
- Australian Asthma Handbook: https://www.asthmahandbook.org.au/clinical-topics/thunderstorm-asthma
- World Allergy Organization Journal review: https://www.worldallergyorganizationjournal.org/article/S1939-4551(22)00010-2/fulltext

Product capture:
- clinician-confirmed or test-supported sensitization profile, with provenance;
- pollen taxon and measured concentration, geography and timestamp;
- mold/fungal spore data where available;
- time outdoors, windows open, gardening/grass exposure, indoor dampness/mold;
- allergic rhinitis/eye/skin symptoms separately from lower-airway symptoms.

Do not recommend expensive broad allergen avoidance without patient-specific evidence or clinical advice.

### 2.4 Cold air, rapid temperature change and weather

Cold, dry air can provoke bronchoconstriction in susceptible people; sudden temperature changes may also matter. A multicity Chinese adult longitudinal study analyzed 79,217 daily PEF records from 4,467 patients and reported associations between cold/sudden temperature drops and increased exacerbation risk over short lags. Pediatric weather studies also suggest weather fluctuations can affect acute-care visits, but effects vary by population and climate.

Sources:
- https://pubmed.ncbi.nlm.nih.gov/34843761/
- https://pubmed.ncbi.nlm.nih.gov/19788019/
- Chinese expert consensus: https://pmc.ncbi.nlm.nih.gov/articles/PMC6988075/

Product capture:
- hourly/daily temperature, rate of temperature change, humidity and wind chill;
- indoor/outdoor temperature and humidity if available;
- personal exposure location and time outdoors;
- respiratory symptoms and PEF before/after exposure where naturally measured.

Do not hardcode “Wuhan October–November” as a universal risk rule. Learn local climate patterns and each person's response. Weather is a contextual exposure, not a diagnosis.

### 2.5 Exercise and exertion

Exercise-induced bronchoconstriction (EIB) can occur during or, commonly, after exertion. Hyperventilation, airway heat/water loss, cold/dry air, allergen and pollution can modify risk. Exercise should not be universally discouraged; activity is beneficial, and an individualized clinician-provided plan matters.

Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC11674617/

Product capture:
- activity type, start/end time, duration and intensity (wearable or participant report);
- indoor/outdoor, temperature, humidity, pollution and pollen context;
- symptoms during activity and in the recovery period;
- objective exercise-challenge/spirometry results only when clinician-supervised;
- medication use as recorded, without generating medication instructions.

Do not equate breathlessness during running automatically with EIB; differential diagnoses and clinical assessment matter.

### 2.6 Night-time symptoms, sleep and circadian vulnerability

Night cough, waking with wheeze/breathlessness and early-morning symptoms are not merely another external trigger. They can be markers of poor control and may reflect circadian variation in airway physiology, sleep-related changes and comorbidities. Repeated night waking deserves clinical review. Sleep disruption can then impair daytime attention, learning, mood and quality of life.

Sources:
- GINA 2026 diagnostic symptom patterns: https://www.ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf
- NHLBI circadian study summary: https://www.nhlbi.nih.gov/news/2021/study-biological-clock-may-explain-why-asthma-worsens-night
- Australian National Asthma Council sleep guide: https://files.nationalasthma.org.au/resources/NAC034-Sleep-and-asthma-Information-for-health-professionals-2024_v3.pdf

Product capture:
- bedtime, wake time and awakenings;
- time of cough/wheeze/breathlessness and whether it woke the patient;
- morning symptoms, fatigue and daytime functioning;
- night-time PEF only when part of the patient's clinician-directed plan;
- snoring, reflux symptoms and rhinitis as separate possible contributors.

The model must distinguish “night-time symptom pattern” from “night-time trigger.”

### 2.7 Other high-value factors that must not be omitted

- Adherence, inhaler technique, medication changes and reliever overuse (record facts; never prescribe or adjust).
- Smoke, vaping, second-hand smoke, wildfire smoke, PM2.5, ozone, NO2 and indoor pollutants.
- Dust mites, pets, cockroach, dampness, cleaning products, fragrances and occupational/school exposures.
- Allergic rhinitis, chronic rhinosinusitis, eczema/atopy, reflux, obesity, sleep apnea and anxiety/stress where clinically relevant.
- Food allergy/anaphylaxis and medication sensitivity (e.g., NSAIDs or beta-blockers) require clinician-led handling.
- Menstrual/hormonal patterns for relevant adult participants only, with explicit consent and privacy safeguards.
- School attendance, travel, holidays and changes in routine, which may proxy infection/exposure differences.

GINA risk-factor source: https://www.ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf

## 3. Causal structure: from exposure to observed episode

Use a layered directed acyclic graph as a research hypothesis, not as established causality:

1. **Stable phenotype:** age/development, sensitization, prior exacerbations, baseline lung function, known comorbidities.
2. **Dynamic susceptibility:** recent infection, current airway inflammation/control, adherence, sleep debt, recent exacerbation/recovery.
3. **Exposure:** pollen/mold, temperature/humidity shift, pollution/smoke, exertion, irritants, infectious contact.
4. **Interaction:** e.g., pollen + sensitization; exertion + cold/dry air; viral infection + pollen; poor control + missed controller doses.
5. **Early change:** night cough, increased symptoms, increased reliever use, reduced PEF relative to personal best, changes in validated physiological/clinical measures.
6. **Outcome:** worsening symptoms, clinician-assessed exacerbation, treatment escalation, urgent care, ED or hospitalization.

A useful personalized model is not “pollen causes asthma.” It is closer to: “For this participant, grass-pollen exposure on high-count days appears more often followed by nasal symptoms and then lower-airway symptoms, especially during/after a viral illness.” This statement is only permitted after adequate repeated observations, temporal ordering and uncertainty review.

## 4. Personal trigger discovery: N-of-1 before population AI

Build a per-person exposure-response profile:
- baseline susceptibility and known sensitizations;
- exposures with timestamps, duration and intensity;
- lagged outcomes at pre-specified horizons;
- exposure-free comparison periods;
- competing exposures and treatment/adherence context;
- missingness and measurement quality;
- participant/caregiver confidence in reported events.

Use within-person case-crossover or time-stratified analyses where appropriate. Compare exposed and unexposed windows for the same person and similar season/time-of-day; account for autocorrelation, seasonality, school calendar, infections, treatment changes and correlated exposures. Use hierarchical models only after enough participants/events exist. Avoid selecting a “trigger” because it happened once before an attack.

Each association must report:
- number of exposed and comparison windows;
- number of outcome events;
- effect estimate and uncertainty interval;
- lag window and outcome definition;
- confounders considered;
- missing-data rate and measurement reliability;
- whether the result is exploratory, replicated within-person, externally validated or clinically validated.

## 5. Prediction horizons and system behavior

Separate three tasks:

- **Environmental heads-up (hours to days):** pollen, weather, pollution or forecast context. This is an exposure advisory, not an asthma attack prediction.
- **Personal risk-state research (hours to days):** combines the person's exposure history, dynamic susceptibility and early changes. Show uncertainty and evidence, not a deterministic “attack in X hours.”
- **Acute safety response (now):** symptoms/signs that may represent an emergency must route to the person's clinician-provided action plan and local emergency care. Never wait for model output or sensor confirmation.

A low symptom score does not guarantee low risk. A missing sensor reading is not a normal reading. No model should suppress urgent-care advice because an acoustic classifier says “normal.”

## 6. Required app and web product capabilities

### Patient/caregiver app
- fast daily/weekly symptom and sleep check-in;
- infection episode timeline;
- activity/exertion and recovery logging;
- medication/adherence events (no medication recommendations);
- optional voice, cough and natural-breathing recording;
- PEF and connected-device measurements with technique/quality metadata;
- contextual exposure timeline and privacy-controlled location;
- individualized history, clinician action-plan access and export.

### Web / clinician / research console
- multi-person consent and role separation;
- longitudinal timeline with aligned exposure, symptoms, sleep, medication and measurements;
- source/provenance and data-quality inspection;
- episode adjudication and clinician annotations;
- personalized trigger hypothesis review;
- cohort analysis and age-stratified external validation;
- exportable pre-visit summaries and research datasets with de-identification.

## 7. Safety, ethics and claims

- The product is not a substitute for diagnosis, controller treatment or a written asthma action plan.
- No medication dose, start/stop or step-up/down advice is generated.
- Do not use a single sensor, symptom or environmental value as a clinical alarm threshold without validation.
- Pediatric use requires guardian permission, age-appropriate child assent, data minimization, safeguarding and appropriate ethics review for research.
- Sensitive health data and precise location must be optional, purpose-limited, access-controlled and deletable under a documented policy.
- Prospective validation must be participant-level, age-stratified and externally replicated; report sensitivity, specificity, PPV/NPV at realistic prevalence, calibration, false alerts, missed events and subgroup performance.
- Evaluate whether the model adds value over a simple baseline (recent exacerbations, symptom control, adherence and clinician assessment). Complexity is not value.

## 8. Immediate research implementation sequence

1. Add structured exposure, infection, activity, sleep, medication and outcome event schemas without breaking existing observations.
2. Build a unified timeline and time-zone/clock-uncertainty alignment.
3. Add an episode review workflow: pre-event window, event onset, peak, recovery and clinician adjudication.
4. Implement descriptive within-person lag analysis with minimum sample gates and explicit “insufficient evidence” state.
5. Validate against real longitudinal data and clinician review before predictive modeling.
6. Only then train calibrated models and conduct prospective silent-mode evaluation before any user-facing clinical alert.

## 9. Correcting the public example

Public reporting by the Associated Press and the Taipei Times said Taiwanese entertainer Barbie Hsu (Da S) died from influenza-associated pneumonia after contracting influenza during a trip to Japan. Those reports do not establish that asthma caused her death. Do not use her death as evidence of an asthma fatality or infer her medical history beyond reliable public statements.

Sources:
- https://apnews.com/article/7f4910f6a22f1a23a5b72db8d6b95e75
- https://www.taipeitimes.com/News/front/archives/2025/02/03/2003831276

## 10. Source quality and review rule

Prefer GINA, national asthma guidelines, peer-reviewed systematic reviews, prospective cohorts, clinical trials and official registries. Record publication date, study population, age, design, outcome and limitations. Separate guideline recommendations from observational associations and hypotheses. Re-review evidence annually and whenever major guideline updates appear.
 
## 11. Operational data collection page and within-person analysis gate

The patient/caregiver research diary exposes `/triggers.html`. It stores contextual events separately from the existing encrypted symptom/PEF diary, reusing the same locally derived vault key while preserving the existing encrypted record blob. No server upload or precise location is involved.

Event types include infection onset/contact, pollen/mold, temperature/humidity, pollution/smoke, exercise, sleep/night symptoms, medication adherence/reliever use, symptom worsening, PEF/lung-function measurements, clinician-adjudicated exacerbation, urgent care/ED/hospitalization and recovery milestones.

Each event retains `occurred_at`, `recorded_at`, explicit `time_uncertainty_ms`, timezone, source and certainty. A family-entered symptom or exposure is not automatically promoted to a clinician-confirmed outcome.

### N-of-1 matched-window analysis
`src/triggers/n-of-1-matched-windows.cjs` accepts same-person matched exposed and unexposed windows with equal duration, the same context stratum and accepted data quality. It rejects cross-participant pooling, overlapping/reused windows and unmatched comparisons. It reports observed outcome proportions, proportion difference and discordant pair counts only.

Default sample gates (5 pairs, 3 discordant pairs) are conservative software display gates, not power calculations, clinical thresholds or proof of statistical significance. A result passing them is still exploratory. The system must show `insufficient_data` otherwise.

 
## 12. Retrospective episode context review

The current diary review anchors only on clinician-adjudicated exacerbation and, separately, participant/caregiver-reported symptom worsening. It displays a 14-day lookback and 7-day follow-up context window. Event-time uncertainty intervals are retained; overlap is not forced into a before/after ordering. This is descriptive review, not trigger attribution, a risk estimate or a prediction. Emergency visits, hospitalizations and medication courses remain separate event types unless a clinician adjudicates the episode.
