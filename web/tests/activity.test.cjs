const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('web/index.html','utf8'),script=html.split('<script>',2)[1].split('</script>',1)[0];
new vm.Script(script);
const a=script.indexOf('function detectAcousticActivity('),b=script.indexOf(';function drawSpec(',a);
assert(a>=0&&b>a,'activity detector function must exist');
const sandbox={};vm.createContext(sandbox);vm.runInContext(script.slice(a,b),sandbox);
const detect=sandbox.detectAcousticActivity;
const rate=8000,n=rate*6, silence=new Float32Array(n);
assert.deepEqual(Array.from(detect(silence,rate)),[],'silence must not create events');
const signal=new Float32Array(n);
for(let i=0;i<n;i++){const t=i/rate;if((t>=1&&t<2)||(t>=3.2&&t<4.4))signal[i]=.08*Math.sin(2*Math.PI*220*t)}
const events=Array.from(detect(signal,rate));
assert.equal(events.length,2,'two separated acoustic bursts should produce two intervals');
assert(Math.abs(events[0].start_s-1)<.15&&Math.abs(events[0].end_s-2)<.15,JSON.stringify(events));
assert(Math.abs(events[1].start_s-3.2)<.15&&Math.abs(events[1].end_s-4.4)<.15,JSON.stringify(events));
const constant=new Float32Array(n).fill(.004);
assert.deepEqual(Array.from(detect(constant,rate)),[],'stationary low-level noise must not create events');
console.log(JSON.stringify({silence_events:0,synthetic_bursts:events,steady_noise_events:0}));
