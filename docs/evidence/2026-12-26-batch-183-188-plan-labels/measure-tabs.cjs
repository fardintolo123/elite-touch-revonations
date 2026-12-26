#!/usr/bin/env node
/* #188 round-3 evidence: activate all three PackageSwitcher tabs at 390x844 and 1440x900 and
   measure the rendered text with getScreenCTM() (the browser's actual SVG scale), not width/viewBox.
   Usage: node measure-tabs.cjs <base-url> <out-dir> */
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');

function loadPlaywright() {
  for (const p of [
    path.join(os.homedir(), '.claude', 'skills', 'playwright-skill', 'node_modules', 'playwright'),
    path.join(os.homedir(), '.agents', 'skills', 'playwright-skill', 'node_modules', 'playwright'),
    path.join(process.cwd(), 'node_modules', 'playwright'),
    'playwright',
  ]) {
    try { return require(p); } catch {}
  }
  throw new Error('Playwright unavailable');
}
const { chromium } = loadPlaywright();
const BASE = process.argv[2] || 'http://127.0.0.1:3413';
const OUT = path.resolve(process.argv[3] || path.join(__dirname));
const PANELS = path.join(OUT, 'panels');
fs.mkdirSync(PANELS, { recursive: true });
const VIEWS = [
  { id: '390', width: 390, height: 844, mobile: true },
  { id: '1440', width: 1440, height: 900, mobile: false },
];
const NAMES = ['Basic', 'Standard', 'Premium'];
const r2 = (n) => Math.round(n * 100) / 100;
const report = { base: BASE, measuredAt: new Date().toISOString(), method: 'getScreenCTM() after real click/tap activation of each role=tab', records: [], assertions: [], errors: [] };
function assert(name, ok, detail) {
  report.assertions.push({ name, pass: Boolean(ok), detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: ${detail}`);
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const vp of VIEWS) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile, deviceScaleFactor: 1, locale: 'en-AU' });
      await ctx.route(/^https?:\/\/(?!127\.0\.0\.1(?::\d+)?\/)/, (route) => route.abort());
      const page = await ctx.newPage();
      const pageErrors = [];
      page.on('pageerror', (e) => pageErrors.push(String(e)));
      const response = await page.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => document.fonts?.status === 'loaded', null, { timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(400);
      await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
      const sec = page.locator('section[aria-labelledby="packages-heading"]');
      await sec.scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);

      for (let i = 0; i < 3; i++) {
        const tab = page.locator(`#package-tab-${i}`);
        if (vp.mobile) await tab.tap(); else await tab.click();
        await page.waitForFunction((idx) => {
          const t = document.querySelector(`#package-tab-${idx}`);
          const p = document.querySelector(`#package-panel-${idx}`);
          return t?.getAttribute('aria-selected') === 'true' && p && !p.hidden && getComputedStyle(p).display !== 'none';
        }, i, { timeout: 5000 });
        await page.waitForTimeout(250);

        const m = await page.evaluate((idx) => {
          const r2 = (n) => Math.round(n * 100) / 100;
          const panel = document.querySelector(`#package-panel-${idx}`);
          const fig = panel.querySelector('figure');
          const svg = fig.querySelector('svg');
          const caption = fig.querySelector('figcaption');
          const cs = (e) => getComputedStyle(e);
          const box = (e) => { const r = e.getBoundingClientRect(); return { x: r2(r.left + scrollX), y: r2(r.top + scrollY), w: r2(r.width), h: r2(r.height) }; };
          const vb = svg.viewBox.baseVal;
          const ctm = svg.getScreenCTM();
          const svgRect = svg.getBoundingClientRect();
          const texts = [...svg.querySelectorAll('text')].map((t) => {
            const st = cs(t);
            const tm = t.getScreenCTM();
            const rect = t.getBoundingClientRect();
            const bb = t.getBBox();
            const scale = Math.hypot(tm.a, tm.b);
            const cssFontPx = parseFloat(st.fontSize);
            return {
              text: t.textContent.trim(),
              kind: (t.getAttribute('class') || '').includes('dimText') ? 'dimension' : 'fixture',
              cssFontPx,
              ctmScaleX: +tm.a.toFixed(6),
              ctmScaleY: +tm.d.toFixed(6),
              uniformScale: +scale.toFixed(6),
              effectiveFontPx: r2(cssFontPx * scale),
              renderedTextW: r2(rect.width),
              renderedTextH: r2(rect.height),
              bbox: { x: r2(bb.x), y: r2(bb.y), w: r2(bb.width), h: r2(bb.height) },
            };
          });
          const labelTexts = texts.filter((t) => t.kind === 'fixture');
          const capStyle = cs(caption);
          const capRect = caption.getBoundingClientRect();
          return {
            viewportSize: { w: innerWidth, h: innerHeight, dpr: devicePixelRatio },
            activeTab: document.activeElement?.id || null,
            selected: [...document.querySelectorAll('[role="tab"]')].filter((t) => t.getAttribute('aria-selected') === 'true').map((t) => t.textContent.trim()),
            visiblePanels: [...document.querySelectorAll('[role="tabpanel"]')].filter((p) => !p.hidden && getComputedStyle(p).display !== 'none').length,
            panel: { rect: box(panel), padding: `${cs(panel).paddingTop} ${cs(panel).paddingRight} ${cs(panel).paddingBottom} ${cs(panel).paddingLeft}`, radius: cs(panel).borderTopLeftRadius, background: cs(panel).backgroundColor, boxShadow: cs(panel).boxShadow, borderWidth: cs(panel).borderTopWidth },
            drawing: { rect: box(fig), padding: `${cs(fig).paddingTop} ${cs(fig).paddingRight} ${cs(fig).paddingBottom} ${cs(fig).paddingLeft}`, radius: cs(fig).borderTopLeftRadius, background: cs(fig).backgroundColor, boxShadow: cs(fig).boxShadow },
            svg: { rect: { w: r2(svgRect.width), h: r2(svgRect.height) }, viewBox: `${vb.x} ${vb.y} ${vb.width} ${vb.height}`, viewBoxWidth: vb.width, viewBoxHeight: vb.height, aspectRatio: cs(svg).aspectRatio, ctmScaleX: +ctm.a.toFixed(6), ctmScaleY: +ctm.d.toFixed(6), uniformScale: +Math.hypot(ctm.a, ctm.b).toFixed(6) },
            labels: texts,
            minLabelEffectivePx: Math.min(...labelTexts.map((t) => t.effectiveFontPx)),
            minAllTextEffectivePx: Math.min(...texts.map((t) => t.effectiveFontPx)),
            caption: { text: caption.textContent.trim().replace(/\s+/g, ' '), height: r2(capRect.height), fontPx: capStyle.fontSize, lineHeight: capStyle.lineHeight, lineCount: Math.round(capRect.height / parseFloat(capStyle.lineHeight)) },
            overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          };
        }, i);

        const name = NAMES[i];
        /* Place the figure below the sticky header before its element screenshot, so the header
           cannot cover the drawing in the clean figure capture. */
        await page.evaluate((idx) => {
          const fig = document.querySelector(`#package-panel-${idx} figure`);
          const header = document.querySelector('header.et-header');
          const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
          window.scrollTo(0, Math.max(0, fig.getBoundingClientRect().top + window.scrollY - headerBottom - 12));
        }, i);
        await page.waitForTimeout(150);
        const panelFile = path.join(PANELS, `home-${vp.id}-${name.toLowerCase()}-panel.png`);
        await page.locator(`#package-panel-${i}`).screenshot({ path: panelFile });
        const figureFile = path.join(PANELS, `home-${vp.id}-${name.toLowerCase()}-figure.png`);
        await page.locator(`#package-panel-${i} figure`).first().screenshot({ path: figureFile });
        const sectionFile = path.join(PANELS, `home-${vp.id}-${name.toLowerCase()}-section.jpg`);
        await sec.screenshot({ path: sectionFile, type: 'jpeg', quality: 88 });

        const rel = (f) => path.relative(OUT, f).replace(/\\/g, '/');
        const record = { viewport: vp.id, tier: name, ...m, screenshots: { panel: rel(panelFile), figure: rel(figureFile), section: rel(sectionFile) } };
        report.records.push(record);
        console.log(`${vp.id} ${name}: svg ${m.svg.rect.w}x${m.svg.rect.h} viewBox ${m.svg.viewBox} aspect-ratio ${m.svg.aspectRatio} CTM ${m.svg.uniformScale} | min label ${m.minLabelEffectivePx}px | min all text ${m.minAllTextEffectivePx}px | caption ${m.caption.height}px (${m.caption.lineCount} lines) | overflowX ${m.overflowX}`);
        for (const t of m.labels) console.log(`   [${t.kind}] "${t.text}": ${t.cssFontPx}px × ${t.uniformScale} = ${t.effectiveFontPx}px effective; rendered ${t.renderedTextW}×${t.renderedTextH}`);
      }
      report.records.push({ viewport: vp.id, status: response?.status(), pageErrors, errors: pageErrors });
      await ctx.close();
    }
  } finally {
    await browser.close();
  }

  const tabRecords = report.records.filter((r) => r.tier);
  for (const r of tabRecords) {
    assert(`${r.viewport} ${r.tier} labels >= 12px effective (getScreenCTM)`, r.minLabelEffectivePx >= 12, `${r.minLabelEffectivePx}px (min all text ${r.minAllTextEffectivePx}px)`);
    assert(`${r.viewport} ${r.tier} all SVG text >= 12px effective`, r.minAllTextEffectivePx >= 12, `${r.minAllTextEffectivePx}px`);
    assert(`${r.viewport} ${r.tier} drawing box is square (not height-limited)`, Math.abs(r.svg.rect.w - r.svg.rect.h) < 0.5, `${r.svg.rect.w}×${r.svg.rect.h}`);
    assert(`${r.viewport} ${r.tier} CTM scale equals width ratio`, Math.abs(r.svg.uniformScale - r.svg.rect.w / r.svg.viewBoxWidth) < 0.002, `${r.svg.uniformScale} vs ${(r.svg.rect.w / r.svg.viewBoxWidth).toFixed(6)}`);
    assert(`${r.viewport} ${r.tier} single visible panel & selected tab`, r.selected.length === 1 && r.selected[0] === r.tier && r.visiblePanels === 1, `selected ${JSON.stringify(r.selected)}, visible ${r.visiblePanels}`);
    assert(`${r.viewport} ${r.tier} no horizontal overflow`, r.overflowX === 0, `overflowX ${r.overflowX}`);
    const expectedPad = r.viewport === '390' ? '32px' : '40px';
    assert(`${r.viewport} ${r.tier} paper-card role intact`, r.panel.radius === '20px' && r.panel.padding.startsWith(expectedPad) && r.panel.background === 'rgb(255, 255, 255)' && r.panel.boxShadow !== 'none', `radius ${r.panel.radius}, padding ${r.panel.padding}, bg ${r.panel.background}, shadow ${r.panel.boxShadow}`);
    assert(`${r.viewport} ${r.tier} drawing has no inner card field`, r.drawing.padding.split(' ').every((v) => v === '0px') && r.drawing.radius === '0px' && r.drawing.background === 'rgba(0, 0, 0, 0)', `padding ${r.drawing.padding}, radius ${r.drawing.radius}, background ${r.drawing.background}`);
  }
  const failed = report.assertions.filter((a) => !a.pass);
  report.passed = failed.length === 0;
  fs.writeFileSync(path.join(OUT, 'recheck-188.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(`\n${report.assertions.length - failed.length}/${report.assertions.length} assertions passed`);
  console.log('WROTE', path.join(OUT, 'recheck-188.json'));
  if (failed.length) process.exitCode = 1;
})().catch((e) => { console.error(e.stack || e); process.exit(1); });

