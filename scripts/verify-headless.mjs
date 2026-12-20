/* Blast Zone v4 — Headless Playwright Verification Script */
import { chromium } from 'playwright';

const URL = process.env.BZ_URL || 'http://localhost:4173/';
const EXECUTABLE = '/usr/bin/google-chrome';

async function main() {
  const browser = await chromium.launch({
    executablePath: EXECUTABLE,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--enable-webgl',
      '--ignore-gpu-blocklist'
    ]
  });

  const errors = [];
  const consoleErrors = [];

  try {
    // 1. Desktop test
    const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const page = await context.newPage();

    page.on('pageerror', (err) => errors.push(`PAGEERROR: ${err.message}`));
    page.on('response', (res) => {
      if (res.status() >= 400) console.log(`HTTP ${res.status()}: ${res.url()}`);
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(`CONSOLE_ERROR: ${msg.text()} (${JSON.stringify(msg.location())})`);
      }
    });

    console.log(`Opening ${URL} (desktop 1280x720)...`);
    await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 });

    await page.waitForFunction(() => Boolean(window.__bz && window.__bz.ready === true), null, {
      timeout: 30000
    });

    const info = await page.evaluate(() => {
      const bz = window.__bz;
      return {
        ready: bz.ready,
        weaponsCount: bz.weapons.length,
        hasNukes: ['m388_davy_crockett', 'b61_mod12', 'w80_tactical'].every((id) => bz.weapons.includes(id)),
        fps: bz.fps,
        cam: bz.getCameraState()
      };
    });
    console.log('Desktop boot info:', JSON.stringify(info));

    if (!info.ready) throw new Error('__bz.ready is not true');
    if (info.weaponsCount !== 22) throw new Error(`Expected 22 weapons, got ${info.weaponsCount}`);
    if (!info.hasNukes) throw new Error('Missing required nuclear weapons');

    // Verify all camera presets produce finite state
    for (const preset of ['urban', 'armor', 'bunker', 'forest', 'overview']) {
      const st = await page.evaluate((p) => {
        window.__bz.setCamera(p);
        return window.__bz.getCameraState();
      }, preset);
      const vals = [st.theta, st.phi, st.radius, st.target.x, st.target.y, st.target.z];
      if (!vals.every(Number.isFinite)) {
        throw new Error(`Non-finite camera state for preset "${preset}": ${JSON.stringify(st)}`);
      }
      console.log(`Camera preset "${preset}": ok`, JSON.stringify(st));
    }

    // Test weapon selection, openWeapons, conventional + nuclear detonations
    const detResults = await page.evaluate(async () => {
      window.__bz.selectWeapon('mk84_2000lb');
      window.__bz.openWeapons(true);
      await new Promise((r) => setTimeout(r, 150));
      window.__bz.openWeapons(false);

      window.__bz.setCamera('urban');
      const r1 = window.__bz.detonate('mk84_2000lb', -164, -148);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

      window.__bz.setCamera('forest');
      const r2 = window.__bz.detonate('m388_davy_crockett', 180, -180);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

      return {
        conv: r1 ? { peakPsoKpa: r1.peakPsoKpa, craterDiameter: r1.craterDiameter, destroyedCount: r1.destroyedCount } : null,
        nuke: r2 ? { peakPsoKpa: r2.peakPsoKpa, craterDiameter: r2.craterDiameter, glassed: r2.glassed } : null,
        cam: window.__bz.getCameraState()
      };
    });
    console.log('Detonation results:', JSON.stringify(detResults));

    await context.close();

    // 2. Mobile portrait test (390x844, touch enabled)
    const mobCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true
    });
    const mobPage = await mobCtx.newPage();
    mobPage.on('pageerror', (err) => errors.push(`MOBILE_PAGEERROR: ${err.message}`));
    mobPage.on('response', (res) => {
      if (res.status() >= 400) console.log(`MOBILE HTTP ${res.status()}: ${res.url()}`);
    });
    mobPage.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(`MOBILE_CONSOLE_ERROR: ${msg.text()} (${JSON.stringify(msg.location())})`);
      }
    });

    console.log('Opening mobile portrait 390x844...');
    await mobPage.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await mobPage.waitForFunction(() => Boolean(window.__bz && window.__bz.ready === true), null, {
      timeout: 30000
    });

    // Simulate single-finger drag orbit on mobile canvas
    const mobCheck = await mobPage.evaluate(async () => {
      const canvas = document.querySelector('#canvas-wrap canvas');
      if (!canvas) return { ok: false, reason: 'no canvas' };
      const before = window.__bz.getCameraState().theta;
      const mkTouch = (id, x, y) => new Touch({ identifier: id, target: canvas, clientX: x, clientY: y, pageX: x, pageY: y });
      canvas.dispatchEvent(new TouchEvent('touchstart', { touches: [mkTouch(1, 180, 400)], targetTouches: [mkTouch(1, 180, 400)], changedTouches: [mkTouch(1, 180, 400)], bubbles: true, cancelable: true }));
      canvas.dispatchEvent(new TouchEvent('touchmove', { touches: [mkTouch(1, 250, 360)], targetTouches: [mkTouch(1, 250, 360)], changedTouches: [mkTouch(1, 250, 360)], bubbles: true, cancelable: true }));
      canvas.dispatchEvent(new TouchEvent('touchend', { touches: [], targetTouches: [], changedTouches: [mkTouch(1, 250, 360)], bubbles: true, cancelable: true }));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r))));

      window.__bz.openWeapons(true);
      const sheetOpen = document.querySelector('#bz-weapon-sheet')?.classList.contains('is-open');
      const dockVisible = getComputedStyle(document.querySelector('#bz-dock')).display !== 'none';
      const after = window.__bz.getCameraState();
      return {
        ok: true,
        sheetOpen,
        dockVisible,
        thetaMoved: Math.abs(after.theta - before) > 0.001,
        cam: after
      };
    });
    console.log('Mobile check:', JSON.stringify(mobCheck));
    const mVals = [
      mobCheck.cam.theta,
      mobCheck.cam.phi,
      mobCheck.cam.radius,
      mobCheck.cam.target.x,
      mobCheck.cam.target.y,
      mobCheck.cam.target.z
    ];
    if (!mVals.every(Number.isFinite)) {
      throw new Error(`Non-finite mobile camera state: ${JSON.stringify(mobCheck.cam)}`);
    }

    await mobCtx.close();

    if (errors.length || consoleErrors.length) {
      console.error('Errors detected:', [...errors, ...consoleErrors]);
      process.exitCode = 1;
    } else {
      console.log('HEADLESS CHECK PASSED: zero console/page errors, __bz.ready === true');
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('Headless verification failed:', err);
  process.exit(1);
});
