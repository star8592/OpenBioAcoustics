'use strict';

// Descriptive temporal overlap only. This function does not estimate risk,
// prove causation, or select a clinically meaningful lag window.
function timestamp(value, field) {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) {
    throw new TypeError(field + ' must be a valid ISO-8601 timestamp');
  }
  return Date.parse(value);
}
function nonNegative(value, field) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new TypeError(field + ' must be a finite non-negative number');
  }
  return value;
}
function evaluateExposureLag({ exposure, outcome, lagWindowsMs }) {
  if (!exposure || !outcome) throw new TypeError('exposure and outcome are required');
  if (!Array.isArray(lagWindowsMs) || lagWindowsMs.length === 0) {
    throw new TypeError('lagWindowsMs must be a non-empty array');
  }
  const exposureTime = timestamp(exposure.occurred_at, 'exposure.occurred_at');
  const outcomeTime = timestamp(outcome.occurred_at, 'outcome.occurred_at');
  const exposureError = nonNegative(exposure.time_uncertainty_ms, 'exposure.time_uncertainty_ms');
  const outcomeError = nonNegative(outcome.time_uncertainty_ms, 'outcome.time_uncertainty_ms');

  const lagMin = (outcomeTime - outcomeError) - (exposureTime + exposureError);
  const lagMax = (outcomeTime + outcomeError) - (exposureTime - exposureError);
  const windows = lagWindowsMs.map((window, index) => {
    if (!window || typeof window !== 'object') throw new TypeError('lagWindowsMs[' + index + '] must be an object');
    const min = nonNegative(window.min, 'lagWindowsMs[' + index + '].min');
    const max = nonNegative(window.max, 'lagWindowsMs[' + index + '].max');
    if (max < min) throw new RangeError('lag window max must be >= min');
    const overlaps = lagMax >= min && lagMin <= max;
    const fullyContained = lagMin >= min && lagMax <= max;
    return {
      label: typeof window.label === 'string' ? window.label : 'window_' + index,
      min_ms: min,
      max_ms: max,
      status: !overlaps ? 'outside_window' : fullyContained ? 'definitely_within_window' : 'uncertainty_overlaps_window'
    };
  });
  return {
    status: 'descriptive_temporal_overlap_only',
    exposure_event_id: exposure.event_id || null,
    outcome_event_id: outcome.event_id || null,
    lag_interval_ms: { min: lagMin, max: lagMax },
    windows
  };
}
module.exports = { evaluateExposureLag };
