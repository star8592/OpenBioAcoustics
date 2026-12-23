# Measurement Modality Specifications — Research Requirements

**Version:** 0.1.0  
**Date:** 2026-12-23  
**Status:** Requirements baseline; clinical measurement procedures must be reviewed by qualified respiratory clinicians and relevant technical standards.

## Purpose

Prevent the software from confusing a sensor signal with the physiological construct it may inform. This document defines minimum metadata and quality requirements for each modality before ingestion into the longitudinal record.

## Shared observation envelope

Every observation should preserve:
- observation ID, subject pseudonym and consent scope reference;
- event time and entry/ingestion time separately, including UTC offset and IANA timezone;
- modality, device manufacturer/model class, hardware/firmware/software version where available;
- acquisition protocol/version, operator/source, location/site and body position;
- raw value/unit or opaque raw-data reference; do not overwrite original values;
- quality state, quality flags, missingness reason and reviewer/adjudication;
- derived value provenance: algorithm name/version, input event IDs, parameters, computation time and uncertainty;
- population context needed for interpretation, collected minimally and under approved consent.

## Audio

**Measurand:** acoustic pressure waveform at a specific microphone/sensor position.

Required metadata:
- microphone route/type and device model class;
- actual negotiated sample rate, channel count, PCM/codec, bit depth;
- automatic gain/noise suppression/echo cancellation status where discoverable;
- microphone position, approximate distance, orientation, body site, posture;
- room/environment and speech/handling-noise contamination flags;
- capture start/end, interruption/dropout, buffer overrun and Android audio-policy silencing state;
- calibration/reference procedure if absolute acoustic amplitude is ever claimed.

Quality checks:
- decode/readability, duration, sample rate and channel consistency;
- clipping/saturation, DC offset, flatline, dropout, low-level/silence, signal-to-noise and handling noise;
- device-specific frequency response and repeatability characterization;
- preserve source bytes; processed/resampled/denoised derivatives are separate versioned artifacts.

Boundary: a phone microphone waveform is not calibrated airflow, airway resistance, inflammation, SpO2 or diagnosis.

## Spirometry

**Measurand:** forced expiratory/inspiratory volumes and flows under a standardized maneuver.

Required metadata:
- device, calibration/verification, software and reference equation/version;
- age at test, standing height (measurement date and method), weight if protocol requires, sex variable as defined by reference equation and relevant population metadata;
- maneuver quality/acceptability/repeatability grades, operator competency, posture and protocol deviations;
- raw flow-volume/volume-time curves and reported values where licensed and consented.

Boundary: values without maneuver quality and reference context are not safely interpretable. Follow current ATS/ERS standards and local clinical practice; app must not coach unsafe repeated efforts.

## Peak expiratory flow

**Measurand:** maximal achieved expiratory flow during a forced maneuver.

Required metadata:
- meter manufacturer/model, calibration/maintenance where applicable;
- attempt sequence, all readings, best-of-session selection, technique/supervision and posture;
- timestamp, symptoms and medication timing context only where voluntarily reported;
- personal reference/zone thresholds only if supplied by a clinician-approved, versioned action plan.

Boundary: do not impose universal thresholds or infer diagnosis from a single PEF value.

## Oscillometry / forced oscillation

**Measurand:** respiratory-system impedance, represented by resistance and reactance over frequency.

Required metadata:
- device model, firmware, calibration and signal processing version;
- frequencies measured, replicate count/duration, artifact rejection and quality criteria;
- posture, cheek support/mouthpiece/interface and breathing condition;
- age, height, population-appropriate reference equation and z-score method.

Boundary: specialized hardware is required. Do not represent phone audio as oscillometry. Pediatric reference equations and repeatability need explicit review.

## FeNO

**Measurand:** fractional concentration of exhaled nitric oxide under a standardized exhalation protocol.

Required metadata:
- device, calibration/quality checks, exhalation flow and maneuver validity;
- age, relevant medication/smoking/exposure context when approved;
- timing relative to symptoms and other tests.

Boundary: FeNO informs one aspect of airway inflammatory biology; it is not a stand-alone asthma diagnosis, complete inflammatory phenotype or universal severity score.

## Pulse oximetry

**Measurand:** estimated peripheral oxygen saturation and pulse rate.

Required metadata:
- device model/sensor location, signal-quality/perfusion indicator if available;
- motion, cold extremity/perfusion context, measurement duration and averaging mode;
- repeated measurements and device status, if the protocol requires.

Boundary: consumer PPG/SpO2 can be inaccurate and is not a direct measurement of airway obstruction. Never use an unvalidated reading to reassure a symptomatic person or delay urgent care.

## Symptom and context observations

Store participant/caregiver reports as self-report, not inferred clinical truth:
- cough, wheeze sensation, breathlessness, chest tightness, night waking, activity limitation;
- onset, duration, severity scale definition and recall window;
- medication event (reported taken/missed/delayed/use for symptoms), without recommendation;
- environment, activity, sleep, infection contact and relevant exposures.

Preserve who reported the information, when, and whether it was contemporaneous or retrospective.

## Minimum acceptance principle

No observation enters a research analysis silently. It must be either accepted, rejected or marked needs_review, with a reason. Rejection concerns data quality, not participant health. Poor-quality and missing observations remain represented in the audit trail.
