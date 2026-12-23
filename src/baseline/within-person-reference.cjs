'use strict';

// Research-only within-person reference statistics.
// This module does not diagnose, triage, predict exacerbations, or emit alerts.

function median(values) {
  if (!values.length) return null;
  const a = [...values].sort((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}

function quantile(values, p) {
  if (!values.length) return null;
  const a = [...values].sort((x, y) => x - y);
  const pos = (a.length - 1) * p;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return a[lo] + (a[hi] - a[lo]) * (pos - lo);
}

function parseObservation(o) {
  if (!o || typeof o !== 'object') throw new TypeError('Observation must be an object');
  if (typeof o.event_id !== 'string' || !o.event_id) throw new TypeError('event_id is required');
  if (typeof o.subject_pseudonym !== 'string' || !o.subject_pseudonym) throw new TypeError('subject_pseudonym is required');
  if (typeof o.feature_key !== 'string' || !o.feature_key) throw new TypeError('feature_key is required');
  if (typeof o.unit !== 'string' || !o.unit) throw new TypeError('unit is required');
  if (typeof o.modality !== 'string' || !o.modality) throw new TypeError('modality is required');
  if (typeof o.protocol_version !== 'string' || !o.protocol_version) throw new TypeError('protocol_version is required');
  if (typeof o.device_signature !== 'string' || !o.device_signature) throw new TypeError('device_signature is required');
  if (typeof o.reference_context !== 'string' || !o.reference_context) throw new TypeError('reference_context is required');
  const time = Date.parse(o.observed_at);
  if (!Number.isFinite(time)) throw new TypeError('observed_at must be a valid timestamp');
  return { ...o, _time: time };
}

function signature(o) {
  return [o.subject_pseudonym, o.feature_key, o.unit, o.modality, o.protocol_version, o.device_signature, o.reference_context].join('\u001f');
}

function theilSenSlopePerDay(rows) {
  const slopes = [];
  for (let i = 0; i < rows.length; i++) {
    for (let j = i + 1; j < rows.length; j++) {
      const days = (rows[j]._time - rows[i]._time) / 86400000;
      if (days > 0) slopes.push((rows[j].value - rows[i].value) / days);
    }
  }
  return slopes.length ? median(slopes) : null;
}

function analyzeWithinPersonReference({ baselineObservations, currentObservation, config }) {
  if (!Array.isArray(baselineObservations)) throw new TypeError('baselineObservations must be an array');
  if (!config || !Number.isInteger(config.minValidObservations) || config.minValidObservations < 3 ||
      !Number.isFinite(config.minSpanDays) || config.minSpanDays <= 0) {
    throw new TypeError('config requires minValidObservations >= 3 and minSpanDays > 0');
  }

  const current = parseObservation(currentObservation);
  const seen = new Set();
  const parsed = baselineObservations.map(parseObservation);
  for (const row of parsed) {
    if (seen.has(row.event_id) || row.event_id === current.event_id) {
      throw new TypeError('Duplicate event_id in baseline/current input');
    }
    seen.add(row.event_id);
  }

  const expectedSignature = signature(current);
  for (const row of parsed) {
    if (row._time >= current._time) {
      return { status: 'invalid_temporal_order', reason: 'Baseline observations must all precede the current observation.' };
    }
    if (signature(row) !== expectedSignature) {
      return { status: 'incomparable_context', reason: 'Feature, modality, protocol, device or reference context changed; do not pool observations.' };
    }
  }

  if (current.quality_status !== 'accepted' || !Number.isFinite(current.value) || typeof current.value !== 'number') {
    return { status: 'current_observation_unusable', reason: 'Current observation failed quality or numeric-value requirements; no comparison was calculated.' };
  }

  const valid = parsed.filter(row => row.quality_status === 'accepted' &&
    Number.isFinite(row.value) && typeof row.value === 'number');
  const rejectedCount = parsed.length - valid.length;
  valid.sort((a, b) => a._time - b._time);

  const spanDays = valid.length > 1 ? (valid[valid.length - 1]._time - valid[0]._time) / 86400000 : 0;
  if (valid.length < config.minValidObservations || spanDays < config.minSpanDays) {
    return {
      status: 'insufficient_baseline',
      valid_observations: valid.length,
      rejected_or_missing_observations: rejectedCount,
      required_valid_observations: config.minValidObservations,
      observed_span_days: Number(spanDays.toFixed(3)),
      required_span_days: config.minSpanDays
    };
  }

  const values = valid.map(row => row.value);
  const center = median(values);
  const deviations = values.map(value => Math.abs(value - center));
  const mad = median(deviations);
  const q1 = quantile(values, 0.25), q3 = quantile(values, 0.75);
  const scale = mad > 0 ? 1.4826 * mad : null;
  const delta = current.value - center;
  const robustScore = scale === null ? null : delta / scale;

  return {
    status: 'reference_comparison_available',
    feature_key: current.feature_key,
    unit: current.unit,
    modality: current.modality,
    protocol_version: current.protocol_version,
    device_signature: current.device_signature,
    reference_context: current.reference_context,
    baseline: {
      valid_observations: valid.length,
      rejected_or_missing_observations: rejectedCount,
      span_days: Number(spanDays.toFixed(3)),
      median: center,
      mad: mad,
      q1: q1,
      q3: q3,
      iqr: q3 - q1,
      theil_sen_slope_per_day: theilSenSlopePerDay(valid)
    },
    current: { event_id: current.event_id, observed_at: current.observed_at, value: current.value },
    comparison: {
      absolute_difference_from_median: delta,
      robust_deviation_score: robustScore,
      scale_available: scale !== null,
      interpretation: 'Descriptive within-person research comparison only. Not a diagnosis, risk estimate, alert or treatment recommendation.'
    }
  };
}

module.exports = { analyzeWithinPersonReference, median, quantile };
