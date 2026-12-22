const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('web/index.html', 'utf8');
const script = html.split('<script>', 2)[1].split('</script>', 1)[0];
new vm.Script(script);
const start = script.indexOf('function drawSpec(');
const end = script.indexOf(";el('analyze').onclick=", start);
if (start < 0 || end < 0) throw new Error('drawSpec not found');
const width = Number(html.split('id="spec" width="')[1].split('"')[0]);
const height = Number(html.split('id="spec" width="')[1].split('height="')[1].split('"')[0]);
let pixels;
const context = {
  createImageData: () => ({ data: new Uint8ClampedArray(width * height * 4) }),
  putImageData: image => { pixels = image; }
};
const element = { width, height, getContext: () => context };
const sandbox = { el: () => element };
vm.createContext(sandbox);
vm.runInContext(script.slice(start, end), sandbox);
function render(sample) { sandbox.drawSpec(48000, 48000, sample); return pixels; }
const tone = render(i => 0.5 * Math.sin(2 * Math.PI * 750 * i / 48000));
let peak = -1, peakY = -1;
for (let y = 0; y < height; y++) {
  const red = tone.data[(Math.floor(width / 2) * 4) + y * width * 4];
  if (red > peak) { peak = red; peakY = y; }
}
const peakHz = (1 - peakY / (height - 1)) * 4000;
const peakDbfs = -80 + 80 * Math.sqrt(peak / 255);
if (Math.abs(peakHz - 750) > 24) throw new Error('frequency display-bin tolerance exceeded: ' + peakHz);
if (Math.abs(peakDbfs + 6.0206) > 1.5) throw new Error('amplitude calibration failed: ' + peakDbfs);
const silence = render(() => 0);
let maxRed = 0;
for (let i = 0; i < silence.data.length; i += 4) maxRed = Math.max(maxRed, silence.data[i]);
if (maxRed > 2) throw new Error('silence floor failed: ' + maxRed);
console.log(JSON.stringify({ frequency_hz: peakHz, amplitude_dbfs: peakDbfs, silence_max_red: maxRed }));
