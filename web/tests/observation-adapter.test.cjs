'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { extractNumericResearchFeatures } = require('../../src/baseline/observation-adapter.cjs');

const options = { protocolVersion: 'pulmonary-function-v1', referenceContext: 'age-height-context-v1' };
const base = {
  schema_version: '1.1.0',
  event_id: 'evt-1',
  subject_pseudonym: 'study-subject-1',
  observed_at: '2026-12-20T09:30:00+08:00'
};

test('extracts raw spirometry values with equation and bronchodilator context', () => {
  const result = extractNumericResearchFeatures({
    ...base,
    event_type: 'spirometry_measurement',
    payload: {
      fev1_l: 2.1, fvc_l: 2.8, fev1_fvc_ratio: 0.75,
      maneuver_quality: 'acceptable',
      reference_equation: 'GLI',
      reference_equation_version: '2022',
      bronchodilator_context: 'pre_bronchodilator',
      device_model: 'spirometer-a',
      device_software_version: '2.4'
    }
  }, options);
  assert.equal(result.status, 'features_extracted');
  assert.equal(result.feature_count, 3);
  assert.equal(result.features[0].value, 2.1);
  assert.equal(result.features[0].unit, 'L');
  assert.match(result.features[0].reference_context, /equation=GLI/);
  assert.match(result.features[0].reference_context, /pre_bronchodilator/);
  assert.equal(result.features[0].quality_status, 'accepted');
});

test('keeps unacceptable spirometry measurements visible but not baseline-eligible', () => {
  const result = extractNumericResearchFeatures({
    ...base, event_type: 'spirometry_measurement',
    payload: {
      fev1_l: 2.1, fvc_l: 2.8, fev1_fvc_ratio: 0.75,
      maneuver_quality: 'unacceptable', reference_equation: 'GLI',
      device_model: 'spirometer-a'
    }
  }, options);
  assert.equal(result.features.length, 3);
  assert.ok(result.features.every(feature => feature.quality_status === 'needs_review'));
});

test('extracts FeNO with explicit ppb units and device signature', () => {
  const result = extractNumericResearchFeatures({
    ...base, event_type: 'feno_measurement',
    payload: { value_ppb: 18, maneuver_quality: 'acceptable', device_model: 'feno-a' }
  }, options);
  assert.equal(result.features[0].feature_key, 'feno.value');
  assert.equal(result.features[0].unit, 'ppb');
  assert.equal(result.features[0].value, 18);
});

test('keeps oscillometry frequency bins separate', () => {
  const result = extractNumericResearchFeatures({
    ...base, event_type: 'oscillometry_measurement',
    payload: {
      device_model: 'osc-a', quality_status: 'acceptable',
      measurements: [
        { frequency_hz: 5, resistance_kpa_l_s: 4.1, reactance_kpa_l_s: -0.8 },
        { frequency_hz: 20, resistance_kpa_l_s: 3.2, reactance_kpa_l_s: -0.1 }
      ]
    }
  }, options);
  assert.equal(result.features.length, 4);
  assert.deepEqual(result.features.map(x => x.feature_key), [
    'oscillometry.resistance@5Hz', 'oscillometry.reactance@5Hz',
    'oscillometry.resistance@20Hz', 'oscillometry.reactance@20Hz'
  ]);
});

test('does not silently extract pulse oximetry or audio annotations as asthma features', () => {
  const result = extractNumericResearchFeatures({
    ...base, event_type: 'pulse_oximetry_measurement',
    payload: { spo2_percent: 98, signal_quality: 'good' }
  }, options);
  assert.equal(result.status, 'unsupported_event_type');
  assert.equal(result.features.length, 0);
});

test('requires explicit research context and valid timestamps', () => {
  const event = {
    ...base, event_type: 'feno_measurement',
    payload: { value_ppb: 18, maneuver_quality: 'acceptable', device_model: 'feno-a' }
  };
  assert.throws(() => extractNumericResearchFeatures(event), /protocolVersion is required/);
  assert.throws(() => extractNumericResearchFeatures({ ...event, observed_at: 'not-a-date' }, options), /valid timestamp/);
});

test('does not fabricate values when numeric payload fields are absent', () => {
  const result = extractNumericResearchFeatures({
    ...base, event_type: 'feno_measurement',
    payload: { maneuver_quality: 'acceptable', device_model: 'feno-a' }
  }, options);
  assert.equal(result.status, 'no_numeric_features');
  assert.equal(result.feature_count, 0);
});

test('rejects duplicate oscillometry frequency bins rather than creating colliding features', () => {
  const result = extractNumericResearchFeatures({
    ...base, event_type: 'oscillometry_measurement',
    payload: {
      device_model: 'osc-a', quality_status: 'acceptable',
      measurements: [
        { frequency_hz: 5, resistance_kpa_l_s: 4.1, reactance_kpa_l_s: -0.8 },
        { frequency_hz: 5, resistance_kpa_l_s: 4.0, reactance_kpa_l_s: -0.7 }
      ]
    }
  }, options);
  assert.equal(result.status, 'duplicate_frequency_bin');
  assert.equal(result.features.length, 0);
});

test('rejects unsupported schema versions rather than guessing field semantics', () => {
  assert.throws(() => extractNumericResearchFeatures({
    ...base, schema_version: '1.0.0', event_type: 'feno_measurement',
    payload: { value_ppb: 18, maneuver_quality: 'acceptable', device_model: 'feno-a' }
  }, options), /schema_version must be 1.1.0/);
});

test('adapted FeNO observations can enter a participant-isolated descriptive reference set', () => {
  const { analyzeWithinPersonReference } = require('../../src/baseline/within-person-reference.cjs');
  const observations = [];
  for (let day = 1; day <= 5; day++) {
    const adapted = extractNumericResearchFeatures({
      ...base,
      event_id: 'feno-day-' + day,
      observed_at: new Date(Date.UTC(2026, 11, day)).toISOString(),
      event_type: 'feno_measurement',
      payload: { value_ppb: 15 + day, maneuver_quality: 'acceptable', device_model: 'feno-a' }
    }, options);
    observations.push(adapted.features[0]);
  }
  const current = extractNumericResearchFeatures({
    ...base,
    event_id: 'feno-current',
    observed_at: '2026-12-10T09:30:00+08:00',
    event_type: 'feno_measurement',
    payload: { value_ppb: 24, maneuver_quality: 'acceptable', device_model: 'feno-a' }
  }, options).features[0];
  const result = analyzeWithinPersonReference({
    baselineObservations: observations,
    currentObservation: current,
    config: { minValidObservations: 5, minSpanDays: 4 }
  });
  assert.equal(result.status, 'reference_comparison_available');
  assert.equal(result.feature_key, 'feno.value');
  assert.equal(result.unit, 'ppb');
  assert.equal(result.baseline.valid_observations, 5);
});
