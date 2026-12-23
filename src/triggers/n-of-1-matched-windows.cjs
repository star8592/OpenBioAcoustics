'use strict';
function parseTime(value, field) {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) throw new TypeError(field + ' must be a valid ISO-8601 timestamp');
  return Date.parse(value);
}
function validateWindow(window, index) {
  if (!window || typeof window !== 'object') throw new TypeError('windows[' + index + '] must be an object');
  for (const key of ['pair_id','subject_pseudonym','context_stratum']) if (typeof window[key] !== 'string' || !window[key].trim()) throw new TypeError('windows[' + index + '].' + key + ' is required');
  if (typeof window.exposure_present !== 'boolean' || typeof window.outcome_present !== 'boolean') throw new TypeError('windows[' + index + '] exposure_present and outcome_present must be booleans');
  if (window.quality_status !== 'accepted') throw new TypeError('windows[' + index + '] quality_status must be accepted');
  const start=parseTime(window.start_at,'windows['+index+'].start_at'),end=parseTime(window.end_at,'windows['+index+'].end_at');
  if(end<=start)throw new RangeError('windows['+index+'] end_at must be after start_at');
  return {...window,_start:start,_end:end,_duration:end-start};
}
function analyzeMatchedWindows({subject_pseudonym,windows,minimumPairs=5,minimumDiscordantPairs=3}) {
  if(typeof subject_pseudonym!=='string'||!subject_pseudonym.trim())throw new TypeError('subject_pseudonym is required');
  if(!Array.isArray(windows))throw new TypeError('windows must be an array');
  if(!Number.isInteger(minimumPairs)||minimumPairs<1||!Number.isInteger(minimumDiscordantPairs)||minimumDiscordantPairs<1)throw new RangeError('minimum sample gates must be positive integers');
  const parsed=windows.map(validateWindow),pairs=new Map();
  for(const w of parsed){
    if(w.subject_pseudonym!==subject_pseudonym)throw new Error('cross-participant pooling is prohibited');
    const key=w.pair_id+'\u0000'+w.subject_pseudonym;
    if(!pairs.has(key))pairs.set(key,[]);
    pairs.get(key).push(w);
  }
  const matched=[];
  for(const pair of pairs.values()){
    if(pair.length!==2)throw new Error('each pair must contain exactly two windows');
    const [a,b]=pair;
    if(a.exposure_present===b.exposure_present)throw new Error('each pair must contain one exposed and one unexposed window');
    if(a.context_stratum!==b.context_stratum)throw new Error('matched windows must share context_stratum');
    if(a._duration!==b._duration)throw new Error('matched windows must have equal duration');
    if(Math.max(a._start,b._start)<Math.min(a._end,b._end))throw new Error('matched windows must not overlap');
    matched.push({pair_id:a.pair_id,exposed:a.exposure_present?a:b,unexposed:a.exposure_present?b:a});
  }
  matched.sort((a,b)=>a.pair_id.localeCompare(b.pair_id));
  const all=matched.flatMap(p=>[p.exposed,p.unexposed]).sort((a,b)=>a._start-b._start);
  for(let i=1;i<all.length;i++)if(all[i].subject_pseudonym===all[i-1].subject_pseudonym&&all[i]._start<all[i-1]._end)throw new Error('windows across pairs must not overlap or reuse the same time interval');
  let exposedOutcomes=0,unexposedOutcomes=0,exposedOnly=0,unexposedOnly=0,both=0,neither=0;
  for(const p of matched){const x=p.exposed.outcome_present,y=p.unexposed.outcome_present;if(x)exposedOutcomes++;if(y)unexposedOutcomes++;if(x&&!y)exposedOnly++;else if(!x&&y)unexposedOnly++;else if(x&&y)both++;else neither++;}
  const n=matched.length,discordant=exposedOnly+unexposedOnly,passed=n>=minimumPairs&&discordant>=minimumDiscordantPairs;
  return {status:passed?'exploratory_within_person_descriptive_association':'insufficient_data',interpretation:'Temporal matched-window description only; not proof of causation, not a clinical risk estimate and not a prediction.',subject_pseudonym,matched_pair_count:n,exposed_outcome_count:exposedOutcomes,unexposed_outcome_count:unexposedOutcomes,exposed_outcome_proportion:n?exposedOutcomes/n:null,unexposed_outcome_proportion:n?unexposedOutcomes/n:null,proportion_difference:n?(exposedOutcomes-unexposedOutcomes)/n:null,discordant_pairs:{exposure_only_outcome:exposedOnly,unexposed_only_outcome:unexposedOnly,total:discordant},concordant_pairs:{both_outcome:both,neither_outcome:neither},sample_gates:{minimum_pairs:minimumPairs,minimum_discordant_pairs:minimumDiscordantPairs,passed}};
}
module.exports={analyzeMatchedWindows};
