'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { evaluateExposureLag } = require('../../src/triggers/lag-window.cjs');

const day = 86400000;
const exposure = { event_id: 'cold-1', occurred_at: '2026-01-01T00:00:00Z', time_uncertainty_ms: 0 };
const outcome = { event_id: 'symptom-1', occurred_at: '2026-01-03T00:00:00Z', time_uncertainty_ms: 0 };

test('classifies a lag wholly inside a pre-specified window', () => {
  const r = evaluateExposureLag({ exposure, outcome, lagWindowsMs: [{ label: '0-3d', min: 0, max: 3 * day }] });
  assert.equal(r.windows[0].status, 'definitely_within_window');
  assert.deepEqual(r.lag_interval_ms, { min: 2 * day, max: 2 * day });
});

test('marks uncertainty overlapping a lag-window boundary without forcing a match', () => {
  const r = evaluateExposureLag({
    exposure: { ...exposure, time_uncertainty_ms: day },
    outcome,
    lagWindowsMs: [{ min: 0, max: day }]
  });
  assert.equal(r.windows[0].status, 'uncertainty_overlaps_window');
});

test('marks non-overlapping lag as outside the candidate window', () => {
  const r = evaluateExposureLag({ exposure, outcome, lagWindowsMs: [{ min: 0, max: day }] });
  assert.equal(r.windows[0].status, 'outside_window');
});

test('rejects missing uncertainty rather than assuming exact timestamps', () => {
  assert.throws(() => evaluateExposureLag({
    exposure: { event_id: 'x', occurred_at: exposure.occurred_at },
    outcome,
    lagWindowsMs: [{ min: 0, max: day }]
  }), /time_uncertainty_ms/);
});

test('rejects invalid or reversed lag windows', () => {
  assert.throws(() => evaluateExposureLag({ exposure, outcome, lagWindowsMs: [{ min: day, max: 0 }] }), /max must be/);
  assert.throws(() => evaluateExposureLag({ exposure, outcome, lagWindowsMs: [{ min: -1, max: day }] }), /non-negative/);
});
