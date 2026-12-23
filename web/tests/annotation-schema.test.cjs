const fs=require('node:fs'),assert=require('node:assert/strict');
const schema=JSON.parse(fs.readFileSync('schemas/respiratory-annotation.schema.json','utf8'));
assert.equal(schema.$schema,'https://json-schema.org/draft/2020-12/schema');
assert.equal(schema.properties.schema_version.const,'1.0.0');
assert.deepEqual(schema.required,['schema_version','recording_id','subject_pseudonym','annotations']);
const event=schema.properties.annotations.items.properties.event_type.enum;
for(const label of ['inspiration','expiration','pause','cough','speech','wheeze_candidate','other_artifact','uncertain'])assert(event.includes(label));
assert.equal(schema.properties.annotations.items.additionalProperties,false);
console.log('ANNOTATION_SCHEMA_STRUCTURE_PASS');
