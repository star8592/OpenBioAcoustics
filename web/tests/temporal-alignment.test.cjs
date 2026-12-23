'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { alignObservationTimesToRecording } = require('../../src/timeline/temporal-alignment.cjs');

const recording = {
  recording_id: 'rec-1',
  started_at: '2026-12-23T10:00:00-08:00',
  duration_ms: 60000,
  clock_uncertainty_ms: 20
};

test('classifies an observation as definitely inside using bounded clock uncertainty', () => {
  const result = alignObservationTimesToRecording({
    recording,
    observations: [{
      event_id: 'pef-1',
      observed_at: '2026-12-23T18:00:30Z',
      time_uncertainty_ms: 100
    }]
  });
  assert.equal(result.aligned[0].status, 'definitely_inside_recording');
  assert.equal(result.aligned[0].offset_from_recording_start_ms, 30000);
  assert.equal(result.aligned[0].combined_time_uncertainty_ms, 120);
});

test('does not force a boundary classification when timestamp uncertainty overlaps the recording edge', () => {
  const result = alignObservationTimesToRecording({
    recording,
    observations: [{
      event_id: 'symptom-1',
      observed_at: '2026-12-23T18:00:00.050Z',
      time_uncertainty_ms: 100
    }]
  });
  assert.equal(result.aligned[0].status, 'boundary_or_clock_uncertainty');
});

test('classifies an event as definitely outside only when uncertainty intervals do not overlap', () => {
  const result = alignObservationTimesToRecording({
    recording,
    observations: [{
      event_id: 'pef-2',
      observed_at: '2026-12-23T18:02:00Z',
      time_uncertainty_ms: 100
    }]
  });
  assert.equal(result.aligned[0].status, 'definitely_outside_recording');
});

test('handles timezone offsets as absolute instants', () => {
  const result = alignObservationTimesToRecording({
    recording,
    observations: [{
      event_id: 'symptom-2',
      observed_at: '2026-12-23T10:00:30-08:00',
      time_uncertainty_ms: 0
    }]
  });
  assert.equal(result.aligned[0].status, 'definitely_inside_recording');
});

test('rejects missing or invalid uncertainty instead of assuming zero', () => {
  assert.throws(() => alignObservationTimesToRecording({
    recording,
    observations: [{ event_id: 'e1', observed_at: '2026-12-23T18:00:30Z' }]
  }), /time_uncertainty_ms/);
  assert.throws(() => alignObservationTimesToRecording({
    recording: { ...recording, clock_uncertainty_ms: -1 },
    observations: []
  }), /clock_uncertainty_ms/);
});

test('rejects invalid timestamps and durations', () => {
  assert.throws(() => alignObservationTimesToRecording({
    recording: { ...recording, started_at: 'yesterday' },
    observations: []
  }), /ISO-8601/);
  assert.throws(() => alignObservationTimesToRecording({
    recording: { ...recording, duration_ms: 0 },
    observations: []
  }), /duration_ms/);
});

test('does not mutate source observations', () => {
  const observation = {
    event_id: 'symptom-3',
    observed_at: '2026-12-23T18:00:30Z',
    time_uncertainty_ms: 10
  };
  const before = JSON.stringify(observation);
  alignObservationTimesToRecording({ recording, observations: [observation] });
  assert.equal(JSON.stringify(observation), before);
});
