'use strict';

// Explicit adapter from longitudinal event records to numeric research features.
// No clinical interpretation, thresholding, interpolation or prediction is performed.

function requireString(value, field) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError(field + ' is required');
  return value.trim();
}

function requireTimestamp(value) {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) {
    throw new TypeError('event.observed_at must be a valid timestamp');
  }
  return value;
}

function finiteFeature(event, featureKey, unit, value, modality, protocolVersion, referenceContext, deviceSignature, qualityAccepted) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return {
    event_id: event.event_id + '__' + featureKey.replace(/[^A-Za-z0-9_-]/g, '_'),
    source_event_id: event.event_id,
    subject_pseudonym: event.subject_pseudonym,
    feature_key: featureKey,
    unit,
    value,
    modality,
    protocol_version: protocolVersion,
    device_signature: deviceSignature,
    reference_context: referenceContext,
    observed_at: event.observed_at,
    quality_status: qualityAccepted ? 'accepted' : 'needs_review'
  };
}

function extractNumericResearchFeatures(event, options = {}) {
  if (!event || typeof event !== 'object') throw new TypeError('event is required');
  if (event.schema_version !== '1.1.0') throw new TypeError('event.schema_version must be 1.1.0');
  const eventId = requireString(event.event_id, 'event.event_id');
  requireString(event.subject_pseudonym, 'event.subject_pseudonym');
  const observedAt = requireTimestamp(event.observed_at);
  const protocolVersion = requireString(options.protocolVersion, 'options.protocolVersion');
  const referenceContext = requireString(options.referenceContext, 'options.referenceContext');
  const payload = event.payload;
  if (!payload || typeof payload !== 'object') throw new TypeError('event.payload is required');

  const normalized = { ...event, event_id: eventId, observed_at: observedAt };
  const features = [];

  if (event.event_type === 'spirometry_measurement') {
    const device = requireString(payload.device_model, 'payload.device_model');
    const equation = requireString(payload.reference_equation, 'payload.reference_equation');
    const equationVersion = typeof payload.reference_equation_version === 'string' ? payload.reference_equation_version : 'unspecified';
    const bronchodilator = payload.bronchodilator_context || 'unknown';
    const context = [referenceContext, 'equation=' + equation, 'equation_version=' + equationVersion, 'bronchodilator=' + bronchodilator].join('|');
    const signature = [device, payload.device_software_version || 'unspecified'].join('|');
    const acceptable = payload.maneuver_quality === 'acceptable';
    for (const [key, unit, value] of [
      ['spirometry.fev1', 'L', payload.fev1_l],
      ['spirometry.fvc', 'L', payload.fvc_l],
      ['spirometry.fev1_fvc_ratio', 'ratio', payload.fev1_fvc_ratio]
    ]) {
      const row = finiteFeature(normalized, key, unit, value, 'spirometry', protocolVersion, context, signature, acceptable);
      if (row) features.push(row);
    }
  } else if (event.event_type === 'feno_measurement') {
    const device = requireString(payload.device_model, 'payload.device_model');
    const signature = [device, payload.device_software_version || 'unspecified'].join('|');
    const row = finiteFeature(normalized, 'feno.value', 'ppb', payload.value_ppb, 'feno', protocolVersion, referenceContext, signature, payload.maneuver_quality === 'acceptable');
    if (row) features.push(row);
  } else if (event.event_type === 'oscillometry_measurement') {
    const device = requireString(payload.device_model, 'payload.device_model');
    if (!Array.isArray(payload.measurements)) throw new TypeError('payload.measurements must be an array');
    const signature = [device, payload.device_software_version || 'unspecified'].join('|');
    const acceptable = payload.quality_status === 'acceptable';
    const frequencies = payload.measurements.filter(item => item && typeof item.frequency_hz === 'number').map(item => item.frequency_hz);
    if (new Set(frequencies).size !== frequencies.length) {
      return { status: 'duplicate_frequency_bin', source_event_id: eventId, feature_count: 0, features: [] };
    }
    for (const item of payload.measurements) {
      if (!item || typeof item !== 'object' || typeof item.frequency_hz !== 'number' || !Number.isFinite(item.frequency_hz)) continue;
      const frequency = String(item.frequency_hz);
      for (const [metric, unit, value] of [
        ['resistance', 'kPa/(L/s)', item.resistance_kpa_l_s],
        ['reactance', 'kPa/(L/s)', item.reactance_kpa_l_s]
      ]) {
        const key = 'oscillometry.' + metric + '@' + frequency + 'Hz';
        const row = finiteFeature(normalized, key, unit, value, 'oscillometry', protocolVersion, referenceContext, signature, acceptable);
        if (row) features.push(row);
      }
    }
  } else {
    return { status: 'unsupported_event_type', source_event_id: eventId, features: [] };
  }

  return {
    status: features.length ? 'features_extracted' : 'no_numeric_features',
    source_event_id: eventId,
    feature_count: features.length,
    features
  };
}

module.exports = { extractNumericResearchFeatures };
