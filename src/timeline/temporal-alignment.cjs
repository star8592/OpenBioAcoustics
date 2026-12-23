'use strict';

// Uncertainty-aware temporal association only. This module does not infer
// physiology, causality, event severity, or a clinical relationship.
function parseTime(value, field) {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) {
    throw new TypeError(field + ' must be a valid ISO-8601 timestamp with timezone');
  }
  return Date.parse(value);
}

function uncertainty(value, field) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new TypeError(field + ' must be a finite non-negative number of milliseconds');
  }
  return value;
}

function alignObservationTimesToRecording({ recording, observations }) {
  if (!recording || typeof recording !== 'object') throw new TypeError('recording is required');
  if (!Array.isArray(observations)) throw new TypeError('observations must be an array');

  const recordingId = typeof recording.recording_id === 'string' && recording.recording_id.trim();
  if (!recordingId) throw new TypeError('recording.recording_id is required');
  const start = parseTime(recording.started_at, 'recording.started_at');
  if (typeof recording.duration_ms !== 'number' || !Number.isFinite(recording.duration_ms) || recording.duration_ms <= 0) {
    throw new TypeError('recording.duration_ms must be positive and finite');
  }
  const end = start + recording.duration_ms;
  const recordingUncertainty = uncertainty(recording.clock_uncertainty_ms, 'recording.clock_uncertainty_ms');

  const aligned = observations.map((observation, index) => {
    if (!observation || typeof observation !== 'object') throw new TypeError('observations[' + index + '] must be an object');
    const eventId = typeof observation.event_id === 'string' && observation.event_id.trim();
    if (!eventId) throw new TypeError('observations[' + index + '].event_id is required');
    const observed = parseTime(observation.observed_at, 'observations[' + index + '].observed_at');
    const eventUncertainty = uncertainty(observation.time_uncertainty_ms, 'observations[' + index + '].time_uncertainty_ms');

    const eventEarliest = observed - eventUncertainty;
    const eventLatest = observed + eventUncertainty;
    const possibleRecordingStart = start - recordingUncertainty;
    const definiteRecordingStart = start + recordingUncertainty;
    const definiteRecordingEnd = end - recordingUncertainty;
    const possibleRecordingEnd = end + recordingUncertainty;

    let status;
    if (eventLatest < possibleRecordingStart || eventEarliest > possibleRecordingEnd) {
      status = 'definitely_outside_recording';
    } else if (eventEarliest >= definiteRecordingStart && eventLatest <= definiteRecordingEnd) {
      status = 'definitely_inside_recording';
    } else {
      status = 'boundary_or_clock_uncertainty';
    }

    return {
      event_id: eventId,
      recording_id: recordingId,
      status,
      offset_from_recording_start_ms: observed - start,
      combined_time_uncertainty_ms: eventUncertainty + recordingUncertainty,
      event_time_interval: {
        earliest: new Date(eventEarliest).toISOString(),
        latest: new Date(eventLatest).toISOString()
      }
    };
  });

  return {
    status: 'temporal_association_completed',
    method: 'uncertainty_interval_overlap_v1',
    recording_id: recordingId,
    recording_interval: {
      earliest_start: new Date(possibleRecordingStart).toISOString(),
      latest_start: new Date(definiteRecordingStart).toISOString(),
      earliest_end: new Date(definiteRecordingEnd).toISOString(),
      latest_end: new Date(possibleRecordingEnd).toISOString()
    },
    aligned
  };
}

module.exports = { alignObservationTimesToRecording };
