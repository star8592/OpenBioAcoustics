const fs = require('node:fs');
const assert = require('node:assert/strict');
const schema = JSON.parse(fs.readFileSync('schemas/longitudinal-observation-v1.1.0.schema.json', 'utf8'));

assert.equal(schema.properties.schema_version.const, '1.1.0');
const types = schema.properties.event_type.enum;
for (const type of ['spirometry_measurement','oscillometry_measurement','feno_measurement','pulse_oximetry_measurement','respiratory_audio_annotation']) {
  assert.ok(types.includes(type), 'missing event type: ' + type);
}
for (const name of ['spirometry_payload','oscillometry_payload','feno_payload','pulse_oximetry_payload','respiratory_audio_annotation_payload']) {
  assert.ok(schema.$defs[name], 'missing payload definition: ' + name);
  assert.ok(schema.properties.payload.oneOf.some(x => x.$ref === '#/$defs/' + name), 'payload not in oneOf: ' + name);
}
const mappings = Object.fromEntries(schema.allOf.map(rule => [
  rule.if.properties.event_type.const,
  rule.then.properties.payload.$ref
]));
assert.equal(mappings.spirometry_measurement, '#/$defs/spirometry_payload');
assert.equal(mappings.oscillometry_measurement, '#/$defs/oscillometry_payload');
assert.equal(mappings.feno_measurement, '#/$defs/feno_payload');
assert.equal(mappings.pulse_oximetry_measurement, '#/$defs/pulse_oximetry_payload');
assert.equal(mappings.respiratory_audio_annotation, '#/$defs/respiratory_audio_annotation_payload');

const spirometry = schema.$defs.spirometry_payload;
assert.equal(spirometry.properties.fev1_fvc_ratio.description, 'Decimal ratio, not percent.');
assert.ok(spirometry.required.includes('reference_equation'));
const oscillometry = schema.$defs.oscillometry_payload;
assert.ok(oscillometry.required.includes('quality_status'));
assert.ok(oscillometry.properties.measurements.items.required.includes('frequency_hz'));
const audio = schema.$defs.respiratory_audio_annotation_payload;
assert.ok(audio.properties.events.items.required.includes('confidence'));
assert.ok(audio.properties.events.items.properties.event_type.enum.includes('unclassifiable'));
assert.ok(!audio.properties.events.items.properties.event_type.enum.includes('asthma'));
assert.equal(schema.properties.subject_pseudonym.pattern, '^[A-Za-z0-9_-]+$');
assert.equal(schema.additionalProperties, false);
console.log('v1.1.0 multimodal schema contract checks passed');
