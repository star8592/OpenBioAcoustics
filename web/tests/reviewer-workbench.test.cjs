const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('web/reviewer.html','utf8'),script=html.split('<script>',2)[1].split('</script>',1)[0];
new vm.Script(script);
const a=script.indexOf('const allowed='),b=script.indexOf('function render()',a);assert(a>=0&&b>a);
const box={};vm.createContext(box);vm.runInContext(script.slice(a,b)+';globalThis.api={intervalIoU,comparePair,buildReport,validateDoc};',box);const {intervalIoU,comparePair,buildReport,validateDoc}=box.api;
const doc=(annotator,annotations,recording='REC-1',subject='SUB-1')=>({schema_version:'1.0.0',recording_id:recording,subject_pseudonym:subject,annotator,sample_rate_hz:48000,recording_duration_s:10,annotations:annotations.map(x=>({...x,annotator_pseudonym:annotator}))});
const ev=(type,start,end)=>({event_type:type,start_time_s:start,end_time_s:end,confidence:.9});
const A=doc('ANN-A',[ev('inspiration',1,2),ev('expiration',2.2,3)]),B=doc('ANN-B',[ev('inspiration',1.1,2.1),ev('expiration',2.2,3.1)]);
assert(Math.abs(intervalIoU(A.annotations[0],B.annotations[0])-.8181818)<1e-5);
const p=comparePair({...A,annotator:'ANN-A'},{...B,annotator:'ANN-B'},.3,.5);assert.equal(p.matches,2);assert.equal(p.unmatched_a,0);assert.equal(p.unmatched_b,0);assert(p.f1===1);
const C=doc('ANN-C',[ev('wheeze_candidate',1,2)]);const cross=buildReport([A,C],.3,.5);assert.equal(cross.cross_label_overlaps.length,1);assert.equal(cross.pairwise[0].matches,0);
const D=doc('ANN-D',[ev('inspiration',1,2)],'REC-OTHER');assert.equal(buildReport([A,D],.3,.5).pairwise.length,0);
assert.throws(()=>validateDoc({...A,schema_version:'9'},'bad.json'));
assert.throws(()=>validateDoc(doc('ANN-X',[{...ev('inspiration',2,1)}]),'bad-event.json'));
console.log('REVIEW_INTERVAL_IOU_PASS');console.log('REVIEW_ONE_TO_ONE_MATCH_PASS');console.log('REVIEW_CROSS_LABEL_CONFLICT_PASS');console.log('REVIEW_RECORDING_ISOLATION_PASS');console.log('REVIEW_SCHEMA_VALIDATION_PASS');

const reviewerHtml=fs.readFileSync('web/reviewer.html','utf8');assert(reviewerHtml.includes('reviewer_pseudonym'));assert(reviewerHtml.includes('keep_a')&&reviewerHtml.includes('keep_b')&&reviewerHtml.includes('keep_both')&&reviewerHtml.includes('uncertain')&&reviewerHtml.includes('reject_both'));assert(reviewerHtml.includes('report.adjudications[index]'));console.log('REVIEW_ADJUDICATION_DECISION_FIELDS_PASS');
