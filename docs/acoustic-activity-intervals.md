# Acoustic activity intervals — research prototype

## Purpose
This module marks intervals with elevated short-time acoustic energy. It is an exploratory signal-processing aid for reviewing recordings. It does **not** identify breaths, inhale/exhale phases, wheeze, asthma, exacerbations, or clinical risk.

## Current method
- Convert the decoded recording to mono in the browser.
- Compute 50 ms non-overlapping RMS windows.
- Smooth the envelope with a three-window moving average.
- Estimate the recording-specific 20th and 90th percentile energy levels.
- Set the activation threshold to max(1e-5, 2.5 × the 20th percentile, baseline + 25% of the baseline-to-90th-percentile range).
- Use 70% of the activation threshold as the release threshold (hysteresis).
- Merge intervals separated by at most 200 ms.
- Discard intervals shorter than 250 ms.

These are engineering defaults for synthetic-fixture testing, not clinically validated thresholds. Recording gain, microphone response, room noise, clothing, body position, speech, cough, movement and sensor placement can all change the envelope.

## Validation currently available
Synthetic tests cover silence, two separated amplitude-modulated tone bursts, and constant low-level noise. These tests check basic software behavior only. They do not establish sensitivity, specificity, breath segmentation accuracy, or generalization to people/devices.

## Next research steps
1. Collect ethically approved, consented, de-identified recordings paired with expert respiratory-cycle annotations and synchronized reference measurements.
2. Define recording protocol and device calibration; quantify noise and signal quality.
3. Evaluate on subject-disjoint and device-disjoint splits; report event sensitivity, false positives per minute, onset/offset error, and confidence intervals.
4. Compare energy-envelope segmentation with spectral flux, band-limited energy and probabilistic temporal models.
5. Only after validation consider labeling inhale/exhale or wheeze events.

## Safety
Never use these intervals for diagnosis, medication changes, emergency triage or reassurance. A quiet recording or missing detected interval does not imply normal breathing. Severe or rapidly worsening breathing difficulty requires urgent medical assessment.
