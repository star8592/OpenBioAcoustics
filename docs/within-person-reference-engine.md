# Within-Person Reference Engine — Contract and Limitations

**Version:** 0.1.0  
**Date:** 2026-12-23  
**Status:** Research-only implementation contract.

## Purpose

Provide a deterministic, auditable comparison between a new numeric feature observation and a prior within-person reference set. This is not an asthma score, anomaly alarm, diagnosis, exacerbation prediction or treatment recommendation.

Implementation: `src/baseline/within-person-reference.cjs`. The schema adapter is `src/baseline/observation-adapter.cjs` and accepts only validated v1.1.0 event records.

## Input contract

Each observation must include:
- `event_id`: unique event identifier;
- `subject_pseudonym`: study-scoped participant pseudonym; cross-participant pooling is prohibited;
- `feature_key`: stable feature definition;
- `unit`: explicit unit, never inferred;
- `modality`: source modality;
- `protocol_version`: acquisition/feature protocol version;
- `device_signature`: stable device + microphone route signature;
- `reference_context`: versioned population/physiological context (for example age/development stratum and growth-context version);
- `observed_at`: parseable event timestamp;
- `quality_status`: only `accepted` observations are eligible;
- `value`: finite numeric feature value.

The reference set and current observation must match on participant pseudonym, feature, unit, modality, protocol, device and reference context. A changed phone, microphone route, task, feature version or growth-context version is not silently pooled.

## Configuration

Caller must explicitly supply:
- `minValidObservations` (integer >= 3);
- `minSpanDays` (> 0).

No universal clinically meaningful minimum is asserted. The chosen research protocol must justify these values and preregister them. An insufficient reference returns `insufficient_baseline`; it does not lower the requirement automatically.

## Statistics

For accepted, finite, prior observations:
- median as robust center;
- median absolute deviation (MAD);
- first and third quartiles and IQR;
- Theil–Sen median pairwise slope per day as an exploratory trend descriptor;
- count of rejected/missing observations and temporal span.

For a usable current observation:
- absolute difference from baseline median;
- robust deviation score `(current - median) / (1.4826 × MAD)`, only when MAD > 0.

If MAD is zero, the score is null. The implementation must not invent a small epsilon, fabricate a standardized score or interpret zero variability as infinite certainty.

## Output states

- `insufficient_baseline`: insufficient valid count or temporal span.
- `incomparable_context`: feature/unit/modality/protocol/device/reference context mismatch.
- `invalid_temporal_order`: a reference observation is not earlier than the current observation.
- `current_observation_unusable`: current value is missing/non-numeric or quality is not accepted.
- `reference_comparison_available`: descriptive comparison can be calculated.

No state means normal, safe, worsening, asthma attack or future risk. A numerical deviation is not an alert.

## Data handling

- Current observation is never included in the reference set.
- Duplicate event IDs are rejected.
- Rejected/low-quality reference observations are excluded and counted; they are not converted to zero.
- Missing observations are not imputed by this component.
- Raw observations remain immutable; derived output must retain input IDs and algorithm version in the calling layer.
- Do not pool child and adult references. The reference context must be versioned for age/development/growth, and re-baselining requires a study protocol.

## Validation performed

Synthetic unit tests cover insufficient baseline, robust comparison, device mismatch, rejected/missing data, zero MAD, duplicate IDs, invalid configuration, future-dated reference rows and unusable current data.

These tests establish software behavior only. They do not validate the feature clinically, establish a baseline duration, choose a safe threshold or demonstrate prediction.

## Next validation

1. Property-based tests for permutation invariance and robust-statistic correctness.
2. Large-baseline performance and numerical stability.
3. Independent test vectors checked against a second implementation (e.g. Python/R).
4. Repeatability and minimal detectable change estimated from appropriate measurement studies.
5. Prospective study of within-person variability before any threshold is considered.

## Schema-to-feature adapter

The adapter currently exposes only explicit numeric research features from:
- Spirometry: FEV1 (L), FVC (L), FEV1/FVC ratio; only acceptable maneuvers are baseline-eligible. Reference equation/version and bronchodilator context are retained in the context signature.
- FeNO: value (ppb); only acceptable maneuvers are baseline-eligible.
- Oscillometry: resistance/reactance at each explicitly reported frequency; only acceptable quality is baseline-eligible.

Questionable/unacceptable measurements remain visible as `needs_review`; they are not silently discarded or treated as accepted. Missing numeric values do not become zero. Duplicate oscillometry frequency bins are rejected rather than averaged without a declared replicate protocol.

Pulse oximetry, symptom reports and acoustic annotation labels are intentionally not converted into asthma numeric features by this adapter. They require separate measurement semantics and must not be treated as interchangeable signals.
