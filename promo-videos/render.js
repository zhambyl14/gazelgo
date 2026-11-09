// node render.js <vid> <mode> ... ; mode: still t1,t2,...  | frames from to outdir
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
(async () => {
  const [vid, mode, a, b, out] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--disable-web-security', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('console', m => { if (m.type() === 'error') console.error('PAGE:', m.text()); });
  page.on('pageerror', e => console.error('PAGEERR:', e.message));
  await page.goto(`http://127.0.0.1:8765/src/index.html?v=${vid}`);
  await page.evaluate(() => window.ready);
  const grab = async f => { await page.evaluate(f => window.rf(f), f); const d = await page.evaluate(() => document.getElementById('c').toDataURL('image/jpeg', .94)); return Buffer.from(d.split(',')[1], 'base64'); };
  if (mode === 'still') {
    const dir = b || 'stills'; fs.mkdirSync(dir, { recursive: true });
    for (const ts of a.split(',')) { const f = Math.round(parseFloat(ts) * 60); fs.writeFileSync(path.join(dir, `v${vid}_${ts}.jpg`), await grab(f)); }
  } else {
    fs.mkdirSync(out, { recursive: true }); const t0 = Date.now();
    for (let f = +a; f < +b; f++) { fs.writeFileSync(path.join(out, `f${String(f).padStart(5, '0')}.jpg`), await grab(f)); if (f % 120 === 0) console.log(`v${vid} f${f} ${((Date.now() - t0) / (f - +a + 1)).toFixed(0)}ms/f`); }
  }
  await browser.close();
})();
