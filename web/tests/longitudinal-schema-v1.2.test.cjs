'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const schema = require('../../schemas/longitudinal-observation-v1.2.0.schema.json');

test('v1.2.0 keeps explicit version and additive timestamp uncertainty', () => {
  assert.equal(schema.properties.schema_version.const, '1.2.0');
  assert.equal(schema.properties.time_uncertainty_ms.type, 'number');
  assert.equal(schema.properties.time_uncertainty_ms.minimum, 0);
  assert.match(schema.properties.time_uncertainty_ms.description, /never assume zero/);
  assert.equal(schema.additionalProperties, false);
});

test('observed_at and recorded_at remain distinct timestamps', () => {
  assert.equal(schema.properties.observed_at.format, 'date-time');
  assert.equal(schema.properties.recorded_at.format, 'date-time');
  assert.ok(schema.properties.time_uncertainty_ms);
});
