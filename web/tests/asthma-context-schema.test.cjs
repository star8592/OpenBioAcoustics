'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const schema = require('../../schemas/asthma-context-event-v1.0.0.schema.json');

test('context event schema is versioned and separates event from entry time', () => {
  assert.equal(schema.properties.schema_version.const, '1.0.0');
  assert.equal(schema.properties.occurred_at.format, 'date-time');
  assert.equal(schema.properties.recorded_at.format, 'date-time');
  assert.ok(schema.required.includes('certainty'));
  assert.ok(schema.properties.event_type.enum.includes('respiratory_infection_episode'));
  assert.ok(schema.properties.event_type.enum.includes('pollen_exposure'));
  assert.ok(schema.properties.event_type.enum.includes('exercise_episode'));
  assert.ok(schema.properties.event_type.enum.includes('night_symptom'));
});
