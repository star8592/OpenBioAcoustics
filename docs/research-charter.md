# BioAcoustics research charter
Research only; no disease diagnosis or treatment recommendation.
Initial domains: respiratory (asthma first), voice, oral/ENT, sleep.
Capture natural breathing, spontaneous cough, sustained vowels and speech; optional sleep audio only with explicit consent.
Record microphone route, device, sample rate, gain/processing, distance, posture, noise and session clock.
Separate acoustic event annotations, participant symptoms, expert impressions and independently verified clinical labels.
Never induce symptoms, withhold treatment or use absence of wheeze as a safety signal.
Compare within-person longitudinal features against clinician-approved PEF/spirometry and symptom records.
Evaluate patient-disjoint splits, device/site holdouts, confounders, calibration, sensitivity, specificity and false alerts.
Raw audio off by default; explicit consent, local encrypted storage, deletion/export, separate health access policy. No child recruitment without ethics and guardian consent.
Public datasets: audit license, recording modality, label provenance and patient leakage before use.
Current implementation: numerical DSP only; no validated clinical inference.
