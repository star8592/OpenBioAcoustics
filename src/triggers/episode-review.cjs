'use strict';
const ANCHORS=new Set(['clinician_adjudicated_exacerbation','symptom_worsening']);
function time(value,field){if(typeof value!=='string'||!Number.isFinite(Date.parse(value)))throw new TypeError(field+' must be a valid ISO-8601 timestamp');return Date.parse(value)}
function uncertainty(value,field){if(typeof value!=='number'||!Number.isFinite(value)||value<0)throw new TypeError(field+' must be a finite non-negative number');return value}
function buildEpisodeReview({events,subjectPseudonym,lookbackDays=14,followupDays=7}){
 if(!Array.isArray(events))throw new TypeError('events must be an array');
 if(typeof subjectPseudonym!=='string'||!subjectPseudonym.trim())throw new TypeError('subjectPseudonym is required');
 if(!Number.isFinite(lookbackDays)||lookbackDays<=0||!Number.isFinite(followupDays)||followupDays<0)throw new RangeError('lookbackDays must be positive and followupDays non-negative');
 const selected=events.filter(e=>e&&e.subject_pseudonym===subjectPseudonym);
 const parsed=selected.map((e,i)=>({...e,_time:time(e.occurred_at,'events['+i+'].occurred_at'),_error:uncertainty(e.time_uncertainty_ms,'events['+i+'].time_uncertainty_ms')}));
 const rows=parsed.filter(e=>ANCHORS.has(e.event_type)).sort((a,b)=>a._time-b._time);
 const labels={clinician_adjudicated_exacerbation:'医生确认的急性加重',symptom_worsening:'本人/家长报告的症状加重'};
 return rows.map(anchor=>{
  const start=anchor._time-anchor._error,end=anchor._time+anchor._error;
  const relevant=parsed.filter(e=>e.event_id!==anchor.event_id).map(e=>{
   const eStart=e._time-e._error,eEnd=e._time+e._error;
   const lagMin=eStart-end,lagMax=eEnd-start;
   let phase;
   if(lagMax<0)phase='before';
   else if(lagMin>0)phase='after';
   else phase='time_uncertainty_overlaps';
   const withinLookback=eEnd>=start-lookbackDays*86400000&&eStart<=end;
   const withinFollowup=eStart<=end+followupDays*86400000&&eEnd>=start;
   return {...e,phase,withinLookback,withinFollowup,lag_interval_ms:{min:lagMin,max:lagMax}};
  }).filter(e=>(e.phase==='before'&&e.withinLookback)||(e.phase==='after'&&e.withinFollowup)||e.phase==='time_uncertainty_overlaps')
   .sort((a,b)=>a._time-b._time);
  return {episode_event_id:anchor.event_id,subject_pseudonym:subjectPseudonym,anchor_type:anchor.event_type,anchor_label:labels[anchor.event_type],anchor_time:anchor.occurred_at,anchor_time_uncertainty_ms:anchor._error,anchor_certainty:anchor.certainty||'unknown',anchor_source:anchor.source||'unknown',interpretation:anchor.event_type==='clinician_adjudicated_exacerbation'?'Clinician-adjudicated anchor; temporal context only, not causal attribution.':'Participant/caregiver-reported worsening; not a clinician-confirmed exacerbation.',lookback_days:lookbackDays,followup_days:followupDays,context_events:relevant.map(e=>({event_id:e.event_id,event_type:e.event_type,occurred_at:e.occurred_at,time_uncertainty_ms:e._error,certainty:e.certainty||'unknown',source:e.source||'unknown',phase:e.phase,lag_interval_ms:e.lag_interval_ms,notes:e.notes||null}))};
 });
}
if (typeof module !== 'undefined' && module.exports) module.exports={buildEpisodeReview};
if (typeof window !== 'undefined') window.buildEpisodeReview=buildEpisodeReview;
