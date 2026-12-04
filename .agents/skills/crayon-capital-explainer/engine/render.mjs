/* ============================================================================
 * render.mjs — drive render.html headlessly with Playwright (SwiftShader) and
 * write frames/%05d.jpg. Usage:
 *   node render.mjs <projectDir> [N] [startFrame] [endFrame]
 * projectDir must contain render.html + engine files + story.js.
 * N = number of frames (if omitted, read window.TM.N after load).
 * startFrame / endFrame = optional [start, end) slice for matrix workers.
 * ==========================================================================*/
import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';

const projectDir = process.argv[2] || '.';
let N = process.argv[3] ? parseInt(process.argv[3], 10) : 0;
const argStart = process.argv[4] !== undefined ? parseInt(process.argv[4], 10) : null;
const argEnd = process.argv[5] !== undefined ? parseInt(process.argv[5], 10) : null;
const framesDir = path.join(projectDir, 'frames');
fs.mkdirSync(framesDir, { recursive: true });

function findChromium() {
  if (process.env.PW_CHROMIUM && fs.existsSync(process.env.PW_CHROMIUM)) return process.env.PW_CHROMIUM;
  for (const p of ['/usr/local/bin/chromium', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome']) {
    if (fs.existsSync(p)) return p;
  }
  return undefined; // fall back to Playwright's installed Chromium
}

const EXE = findChromium();
const b = await chromium.launch({
  ...(EXE ? { executablePath: EXE } : {}),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
         '--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb']
});
const page = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('console', m => { if (m.type() === 'error') console.log('PAGE-ERR:', m.text()); });
page.on('pageerror', e => console.log('PAGE-EXC:', e.message));

const url = 'file://' + path.resolve(projectDir, 'render.html');
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction('window.ready === true', { timeout: 60000 });
if (!N) N = await page.evaluate('window.TM.N');
const startF = argStart !== null ? Math.max(0, argStart) : 0;
const endF = argEnd !== null ? Math.min(N, argEnd) : N;
const isChunk = argStart !== null || argEnd !== null;
console.log(`Rendering frames [${startF}, ${endF}) of ${N} -> ${framesDir}`);

const t0 = Date.now();
for (let f = startF; f < endF; f++) {
  const dataUrl = await page.evaluate((ff) => {
    window.renderFrame(ff);
    return document.getElementById('stage').toDataURL('image/jpeg', 0.92);
  }, f);
  const buf = Buffer.from(dataUrl.split(',')[1], 'base64');
  fs.writeFileSync(path.join(framesDir, String(f).padStart(5, '0') + '.jpg'), buf);
  const done = f - startF + 1;
  const total = endF - startF;
  if (done % 60 === 0 || f === endF - 1) {
    const el = (Date.now() - t0) / 1000;
    console.log(`frame ${f + 1}/${N} (chunk ${done}/${total})  ${el.toFixed(1)}s  ${(done / Math.max(el, 0.01)).toFixed(1)} fps`);
  }
}
// export auto-cued SFX events (pop/whoosh/scribble/clink/stamp/ding/...) for sfx.py mix
const cues = await page.evaluate('window.TM.CC ? window.TM.CC.cueList() : []');
const cuesFile = isChunk ? `cues_${startF}_${endF}.json` : 'cues.json';
fs.writeFileSync(path.join(projectDir, cuesFile), JSON.stringify(cues, null, 0));
console.log(`${cuesFile}:`, cues.length, 'SFX events');
// QA: text that went (partly) off the frame
const warns = await page.evaluate('window.TM.CC && window.TM.CC.warnList ? window.TM.CC.warnList() : []');
const warnFile = isChunk ? `offscreen_${startF}_${endF}.json` : 'offscreen_text.json';
fs.writeFileSync(path.join(projectDir, warnFile), JSON.stringify(warns, null, 1));
if (warns.length) { console.log(`WARNING: ${warns.length} text item(s) went off-screen — fix before delivery:`); warns.slice(0, 40).forEach(w => console.log(`  t=${w.t}s  "${w.text}"`)); }
else console.log('QA: no off-screen text');
await b.close();
console.log('DONE', endF - startF, 'frames in', ((Date.now() - t0) / 1000).toFixed(1), 's');
