import { chromium } from 'playwright';
import { spawn } from 'child_process';

const srv = spawn('npx', ['vite', 'preview', '--port', '4180', '--strictPort'], { stdio: 'ignore', detached: true });
await new Promise((r) => setTimeout(r, 3000));
const URL = 'http://localhost:4180/';
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});
const errs = [];
const out = {};

async function setup(ctxOpts, tag) {
  const ctx = await browser.newContext(ctxOpts);
  const p = await ctx.newPage();
  p.on('console', (m) => { if (m.type() === 'error') errs.push(tag + ': ' + m.text()); });
  p.on('pageerror', (e) => errs.push(tag + ' PAGEERR: ' + e.message));
  await p.goto(URL, { waitUntil: 'domcontentloaded', timeout: 180000 });
  await p.waitForFunction(() => window.__bz && window.__bz.ready, null, { timeout: 120000 });
  await p.waitForTimeout(2500);
  return p;
}

try {
  const d = await setup({ viewport: { width: 1280, height: 800 } }, 'desk');
  out.deskFps = await d.evaluate(() => window.__bz.fps);
  await d.screenshot({ path: 'shots/d1_initial.png' });

  await d.evaluate(() => window.__bz.setCamera('urban'));
  await d.waitForTimeout(1500);
  await d.screenshot({ path: 'shots/d2_urban.png' });

  await d.evaluate(() => window.__bz.setCamera('armor'));
  await d.waitForTimeout(1500);
  out.abramsScale = await d.evaluate(() => window.__bz.getModelBounds('armor_mbt_m1a2'));
  if (!out.abramsScale) {
    errs.push('desk: abramsScale missing');
  } else {
    if (out.abramsScale.length < 9.3 || out.abramsScale.length > 10.2) {
      errs.push(`desk: abramsScale.length out of range: ${out.abramsScale.length}`);
    }
    if (out.abramsScale.width < 3.4 || out.abramsScale.width > 4.0) {
      errs.push(`desk: abramsScale.width out of range: ${out.abramsScale.width}`);
    }
    if (out.abramsScale.height < 2.2 || out.abramsScale.height > 3.2) {
      errs.push(`desk: abramsScale.height out of range: ${out.abramsScale.height}`);
    }
  }
  await d.screenshot({ path: 'shots/d3_armor.png' });

  await d.evaluate(() => window.__bz.setCamera('bunker'));
  await d.waitForTimeout(1500);
  await d.screenshot({ path: 'shots/d4_bunker.png' });

  await d.evaluate(() => window.__bz.setCamera('forest'));
  await d.waitForTimeout(1500);
  await d.screenshot({ path: 'shots/d5_forest.png' });

  await d.evaluate(() => window.__bz.setCamera('urban'));
  const cs = await d.evaluate(() => window.__bz.getCameraState());
  out.urbanCam = cs;
  await d.evaluate((t) => window.__bz.detonate('mk84_2000lb', t.x, t.z), cs.target);
  await d.waitForTimeout(400);
  await d.screenshot({ path: 'shots/d6_blast_400ms.png' });
  await d.waitForTimeout(1200);
  await d.screenshot({ path: 'shots/d7_blast_1600ms.png' });
  await d.waitForTimeout(4000);
  out.mk84Telemetry = await d.evaluate(() => window.__bz.getLastTelemetry());
  if (!out.mk84Telemetry || out.mk84Telemetry.craterDiameter < 10 || out.mk84Telemetry.craterDiameter > 15) {
    errs.push(`desk: mk84Telemetry.craterDiameter out of range [10, 15]: ${out.mk84Telemetry?.craterDiameter}`);
  }
  await d.screenshot({ path: 'shots/d8_blast_aftermath.png' });

  // Wait an additional 14.5 s (total ~20.1 s after Mk 84 detonation) to verify VFX cleanup
  await d.waitForTimeout(14500);
  out.vfxAfter20s = await d.evaluate(() => window.__bz.getVfxCounts());
  if (!out.vfxAfter20s || out.vfxAfter20s.transientMeshes > 0) {
    errs.push(`desk: vfxAfter20s.transientMeshes > 0: ${JSON.stringify(out.vfxAfter20s)}`);
  }

  await d.evaluate(() => window.__bz.setCamera('overview'));
  const co = await d.evaluate(() => window.__bz.getCameraState());
  out.ovCam = co;
  await d.evaluate((t) => window.__bz.detonate('w80_tactical', t.x, t.z), co.target);
  await d.waitForTimeout(1500);
  await d.screenshot({ path: 'shots/d9_nuke_1500ms.png' });
  await d.waitForTimeout(6000);
  await d.screenshot({ path: 'shots/d10_nuke_mushroom.png' });
  await d.waitForTimeout(8000);
  out.vfxLateNuke = await d.evaluate(() => window.__bz.getVfxCounts());
  if (!out.vfxLateNuke || out.vfxLateNuke.shockwaves > 0 || out.vfxLateNuke.wilsons > 0) {
    errs.push(`desk: vfxLateNuke lingering shells: ${JSON.stringify(out.vfxLateNuke)}`);
  }
  await d.screenshot({ path: 'shots/d11_nuke_late.png' });
  console.log(JSON.stringify(out));
  await d.context().close();

  const m = await setup({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, 'mob');
  out.mobFps = await m.evaluate(() => window.__bz.fps);
  await m.screenshot({ path: 'shots/m1_initial.png' });
  const before = await m.evaluate(() => window.__bz.getCameraState());
  const cdp = await m.context().newCDPSession(m);
  const tp = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await tp('touchStart', 200, 400);
  for (let i = 1; i <= 15; i++) {
    await tp('touchMove', 200 + i * 8, 400 + i * 3);
    await m.waitForTimeout(16);
  }
  await tp('touchEnd');
  await m.waitForTimeout(800);
  const after = await m.evaluate(() => window.__bz.getCameraState());
  out.touch = { before, after };
  await m.screenshot({ path: 'shots/m2_after_drag.png' });

  await m.evaluate(() => window.__bz.openWeapons());
  await m.waitForTimeout(800);
  await m.screenshot({ path: 'shots/m3_weapons_sheet.png' });

  out.errs = errs;
  console.log(JSON.stringify(out, null, 1));
} finally {
  await browser.close();
  try { process.kill(-srv.pid); } catch {}
}
