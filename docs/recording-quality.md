# Recording signal quality checks

The browser research prototype reports engineering-level input diagnostics before showing acoustic activity intervals.

Metrics:
- recording duration and decoded sample rate
- RMS amplitude and absolute peak
- fraction of samples at or above 0.999 full scale
- mean/DC offset
- advisory warnings for very short, very quiet, clipped, DC-shifted or near-full-scale recordings

These checks are not a medical-grade signal quality standard. Thresholds are provisional software safeguards and must be validated across supported phones, microphones, audio codecs, operating systems and recording environments.

A warning does not indicate disease, and no warning does not imply a clinically suitable recording. Quality metrics must not be used to infer asthma status, severity, or safety.

Before clinical research use, define a controlled acquisition protocol, calibrate devices, compare against reference sound-pressure measurements where feasible, and assess repeatability and inter-device variability.
