'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {test}=require('node:test');
const page=fs.readFileSync(path.join(__dirname,'../triggers.html'),'utf8');
const schema=require('../../schemas/asthma-context-event-v1.0.0.schema.json');

test('trigger timeline is linked as a patient-facing static page with core trigger categories',()=>{
 assert.match(page,/<h1>哮喘诱因与发作时间轴/);
 for(const value of ['respiratory_infection_episode','pollen_exposure','temperature_exposure','exercise_episode','night_symptom','medication_adherence_event','clinician_adjudicated_exacerbation','recovery_milestone']) assert.ok(page.includes(value),value);
});
test('trigger diary uses the existing local vault and a separate encrypted context store',()=>{
 assert.match(page,/oba-vault-v1/);
 assert.match(page,/oba-context-v1/);
 assert.match(page,/AES-GCM/);
 assert.match(page,/PBKDF2/);
 assert.match(page,/LOCAL_SELF_TRACKING_ONLY/);
 assert.match(page,/id="profile"/);
 assert.ok(page.includes("subject_pseudonym:$('profile').value.trim()"));
 assert.ok(page.includes("ev.subject_pseudonym===currentProfile"));
});
test('trigger diary does not perform network uploads or request precise location',()=>{
 assert.doesNotMatch(page,/(fetch\s*\(|XMLHttpRequest|sendBeacon|navigator\.geolocation)/);
 assert.match(page,/不会上传位置或健康记录/);
});
test('context event schema includes outcome and recovery milestones',()=>{
 for(const value of ['symptom_worsening','clinician_adjudicated_exacerbation','emergency_department_visit','hospitalization','recovery_milestone','peak_flow_measurement']) assert.ok(schema.properties.event_type.enum.includes(value),value);
});

test('trigger page loads retrospective episode review from the shared browser module',()=>{
 assert.match(page,/<script src="\/episode-review\.js"><\/script>/);
 assert.match(page,/id="episodeReviews"/);
 assert.match(page,/发作前14天/);
 assert.match(page,/发作后7天/);
});
