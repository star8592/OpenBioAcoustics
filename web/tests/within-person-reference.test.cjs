'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { analyzeWithinPersonReference } = require('../../src/baseline/within-person-reference.cjs');

const config = { minValidObservations: 5, minSpanDays: 4 };
function row(i, value, overrides = {}) {
  return {
    event_id: 'e' + i,
    subject_pseudonym: 'subject-a',
    feature_key: 'cough_rate',
    unit: 'events/min',
    modality: 'audio_derived',
    protocol_version: 'cough-v1',
    device_signature: 'phone-model-a|mic-bottom|48k-mono',
    reference_context: 'adult-or-child-stratum-1|height-context-v1',
    observed_at: new Date(Date.UTC(2026, 0, 1 + i)).toISOString(),
    quality_status: 'accepted',
    value,
    ...overrides
  };
}

test('returns insufficient baseline instead of fabricating a personal reference', () => {
  const result = analyzeWithinPersonReference({
    baselineObservations: [row(0, 1), row(1, 2), row(2, 1)],
    currentObservation: row(5, 2, { event_id: 'current' }),
    config
  });
  assert.equal(result.status, 'insufficient_baseline');
  assert.equal(result.valid_observations, 3);
});

test('computes robust descriptive comparison and keeps current out of baseline', () => {
  const result = analyzeWithinPersonReference({
    baselineObservations: [row(0, 8), row(1, 9), row(2, 10), row(3, 11), row(4, 12)],
    currentObservation: row(6, 16, { event_id: 'current' }),
    config
  });
  assert.equal(result.status, 'reference_comparison_available');
  assert.equal(result.baseline.valid_observations, 5);
  assert.equal(result.baseline.median, 10);
  assert.equal(result.current.value, 16);
  assert.equal(result.comparison.absolute_difference_from_median, 6);
  assert.equal(typeof result.comparison.robust_deviation_score, 'number');
  assert.match(result.comparison.interpretation, /Not a diagnosis/);
});

test('does not pool observations across device or protocol changes', () => {
  const result = analyzeWithinPersonReference({
    baselineObservations: [row(0, 10), row(1, 11), row(2, 9), row(3, 10), row(4, 10, { device_signature: 'different-phone' })],
    currentObservation: row(6, 12, { event_id: 'current' }),
    config
  });
  assert.equal(result.status, 'incomparable_context');
});

test('excludes rejected and missing values and reports their count', () => {
  const rows = [row(0, 10), row(1, 11), row(2, 9), row(3, 10), row(4, 10),
    row(5, null, { quality_status: 'needs_review' })];
  const result = analyzeWithinPersonReference({
    baselineObservations: rows,
    currentObservation: row(7, 12, { event_id: 'current' }),
    config
  });
  assert.equal(result.baseline.valid_observations, 5);
  assert.equal(result.baseline.rejected_or_missing_observations, 1);
});

test('handles zero-MAD baselines without divide-by-zero or fake score', () => {
  const result = analyzeWithinPersonReference({
    baselineObservations: [row(0, 10), row(1, 10), row(2, 10), row(3, 10), row(4, 10)],
    currentObservation: row(6, 12, { event_id: 'current' }),
    config
  });
  assert.equal(result.comparison.scale_available, false);
  assert.equal(result.comparison.robust_deviation_score, null);
});

test('rejects duplicate event IDs', () => {
  assert.throws(() => analyzeWithinPersonReference({
    baselineObservations: [row(0, 10), row(1, 11), row(2, 9), row(3, 10), row(4, 10)],
    currentObservation: row(6, 12, { event_id: 'e1' }),
    config
  }), /Duplicate event_id/);
});

test('rejects invalid configuration', () => {
  assert.throws(() => analyzeWithinPersonReference({
    baselineObservations: [],
    currentObservation: row(0, 1),
    config: { minValidObservations: 2, minSpanDays: 1 }
  }), /config requires/);
});

test('rejects future-dated baseline rows', () => {
  const result = analyzeWithinPersonReference({
    baselineObservations: [row(0, 10), row(1, 11), row(2, 9), row(3, 10), row(7, 10)],
    currentObservation: row(6, 12, { event_id: 'current' }),
    config
  });
  assert.equal(result.status, 'invalid_temporal_order');
});

test('does not calculate a comparison from an unusable current observation', () => {
  const result = analyzeWithinPersonReference({
    baselineObservations: [row(0, 10), row(1, 11), row(2, 9), row(3, 10), row(4, 10)],
    currentObservation: row(6, null, { event_id: 'current', quality_status: 'needs_review' }),
    config
  });
  assert.equal(result.status, 'current_observation_unusable');
  assert.equal(result.comparison, undefined);
});

test('baseline statistics are invariant to input ordering', () => {
  const observations = [row(0, 10), row(1, 11), row(2, 9), row(3, 10), row(4, 10)];
  const current = row(6, 13, { event_id: 'current' });
  const forward = analyzeWithinPersonReference({ baselineObservations: observations, currentObservation: current, config });
  const reversed = analyzeWithinPersonReference({ baselineObservations: [...observations].reverse(), currentObservation: current, config });
  assert.equal(forward.baseline.median, reversed.baseline.median);
  assert.equal(forward.baseline.mad, reversed.baseline.mad);
  assert.equal(forward.baseline.iqr, reversed.baseline.iqr);
  assert.equal(forward.baseline.theil_sen_slope_per_day, reversed.baseline.theil_sen_slope_per_day);
});

test('requires explicit unit and protocol context', () => {
  const invalid = row(0, 10);
  delete invalid.unit;
  assert.throws(() => analyzeWithinPersonReference({
    baselineObservations: [invalid],
    currentObservation: row(6, 12, { event_id: 'current' }),
    config
  }), /unit is required/);
});

test('never pools observations across different participants', () => {
  const result = analyzeWithinPersonReference({
    baselineObservations: [row(0, 10), row(1, 11), row(2, 9), row(3, 10), row(4, 10, { subject_pseudonym: 'subject-b' })],
    currentObservation: row(6, 12, { event_id: 'current' }),
    config
  });
  assert.equal(result.status, 'incomparable_context');
});
