const fs=require('node:fs'),assert=require('node:assert/strict');
const s=JSON.parse(fs.readFileSync('schemas/respiratory-recording-manifest.schema.json','utf8'));
assert.equal(s.$schema,'https://json-schema.org/draft/2020-12/schema');
assert.equal(s.properties.schema_version.const,'1.0.0');
for(const k of ['schema_version','recording_id','subject_pseudonym','consent_reference','consent_scopes','protocol_version','recorded_at_utc','duration_s','sample_rate_hz','channels','encoding','device','capture_context','quality_review'])assert(s.required.includes(k),'missing required '+k);
assert.equal(s.additionalProperties,false);
assert(s.properties.consent_scopes.items.enum.includes('model_training'));
assert(!s.properties.consent_scopes.items.enum.includes('medical_diagnosis'));
assert(s.properties.device.properties.device_pseudonym);
for(const k of ['serial_number','imei','mac_address','phone','name','date_of_birth'])assert(!Object.hasOwn(s.properties,k),'manifest must not have direct identifier '+k);
const valid={schema_version:'1.0.0',recording_id:'REC-TEST-001',subject_pseudonym:'SUBJ-TEST-001',consent_reference:'CONSENT-REF-001',consent_scopes:['audio_collection','research_analysis'],protocol_version:'1.0.0',recorded_at_utc:'2026-12-23T00:00:00Z',duration_s:30,sample_rate_hz:48000,channels:1,encoding:'pcm_s16le',bit_depth:16,device:{device_pseudonym:'DEV-001',device_class:'smartphone',microphone_position:'sternum',distance_cm:5,orientation:'fixed'},capture_context:{posture:'sitting',activity:'rest',environment:'quiet_indoor',symptom_context:['not_recorded']},reference_signals:[],quality_review:{status:'pending',reviewer_pseudonym:'QC-001'}};
function basicCheck(x){for(const k of s.required)assert(Object.hasOwn(x,k),'missing '+k);assert.equal(x.schema_version,'1.0.0');assert.match(x.recording_id,/^[A-Za-z0-9_-]+$/);assert(x.duration_s>0&&x.duration_s<=3600);assert(x.sample_rate_hz>=8000&&x.sample_rate_hz<=192000);assert(x.consent_scopes.length>0);assert(['pending','accepted','rejected','needs_review'].includes(x.quality_review.status));assert(['smartphone','tablet','digital_recorder','medical_sensor','other','unknown'].includes(x.device.device_class));}
basicCheck(valid);assert.throws(()=>basicCheck({...valid,consent_scopes:[]}));assert.throws(()=>basicCheck({...valid,duration_s:0}));assert.throws(()=>basicCheck({...valid,sample_rate_hz:1000}));assert.throws(()=>basicCheck({...valid,recording_id:'John Smith'}));
console.log('RECORDING_MANIFEST_SCHEMA_STRUCTURE_PASS');console.log('SYNTHETIC_MANIFEST_VALIDATION_PASS');console.log('CONSENT_SCOPE_AND_PRIVACY_GUARD_PASS');console.log('INVALID_DURATION_RATE_ID_REJECTED_PASS');
