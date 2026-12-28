/* #156 proof-line placement measurement. Usage: node proof-measure.cjs <base-url> <out-dir> <phase> */
const { chromium } = require('C:/Users/Administrator/.claude/skills/playwright-skill/node_modules/playwright');
const fs = require('fs');
const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:3440';
const OUT = path.resolve(process.argv[3] || 'D:/tmp/etr-issue156-work/before');
const PHASE = process.argv[4] || 'before';
fs.mkdirSync(OUT, { recursive: true });
const ROUTES = [
  ['home', '/'],
  ['service', '/services/bathroom-renovations/'],
  ['contact', '/contact-us/'],
];
const VIEWS = [
  { id: '390', width: 390, height: 844, mobile: true },
  { id: '1440', width: 1440, height: 900, mobile: false },
];
const records = [];
const errors = [];
function r2(n) { return Math.round(n * 100) / 100; }
(async () => {
  const browser = await chromium.launch();
  try {
    for (const vp of VIEWS) {
      for (const [slug, route] of ROUTES) {
        const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile, deviceScaleFactor: 1, locale: 'en-AU' });
        await ctx.route(/^https?:\/\/(?!127\.0\.0\.1(?::\d+)?\/)/, (route) => route.abort());
        const page = await ctx.newPage();
        const pageErrors = [];
        page.on('pageerror', (e) => pageErrors.push(String(e)));
        const res = await page.goto(BASE + route, { waitUntil: 'load', timeout: 60000 });
        await page.waitForFunction(() => document.fonts?.status === 'loaded', null, { timeout: 10000 }).catch(() => {});
        await page.waitForFunction(() => document.querySelector('form.et-stack')?.dataset.enhanced === 'true', null, { timeout: 8000 });
        await page.waitForTimeout(200);
        // Step 1: pick the first room like a visitor does (real click/tap).
        const room = page.locator('label[for="service-bathroom-renovations"]');
        if (vp.mobile) await room.tap(); else await room.click();
        await page.waitForFunction(() => document.querySelector('form.et-stack')?.dataset.currentStep === '2', null, { timeout: 5000 });
        await page.waitForTimeout(200);
        // Whole enquiry card as context.
        await page.locator('#enquire .et-card').screenshot({ path: path.join(OUT, `${PHASE}-${vp.id}-${slug}-card.png`) });

        // Put the Send button in the middle of the viewport, as the issue measures it.
        const sendTop = await page.evaluate(() => {
          const send = document.querySelector('form.et-stack button[type="submit"]');
          const r = send.getBoundingClientRect();
          window.scrollTo(0, window.scrollY + r.top - (window.innerHeight - r.height) / 2);
          return Math.round(r.top + window.scrollY);
        });
        await page.waitForTimeout(300);

        const m = await page.evaluate(() => {
          const r2 = (n) => Math.round(n * 100) / 100;
          const abs = (r) => ({ top: r2(r.top + window.scrollY), bottom: r2(r.bottom + window.scrollY), left: r2(r.left), right: r2(r.right), w: r2(r.width), h: r2(r.height) });
          const form = document.querySelector('form.et-stack');
          const send = form.querySelector('button[type="submit"]');
          const section = document.querySelector('#enquire');
          const card = section.querySelector('.et-card');
          const sr = send.getBoundingClientRect();
          const ratings = [...section.querySelectorAll('.et-google-rating')].map((a) => {
            const r = a.getBoundingClientRect();
            const cs = getComputedStyle(a);
            return {
              text: (a.textContent || '').replace(/\s+/g, ' ').trim(),
              classNames: a.getAttribute('class'),
              compact: a.classList.contains('et-google-rating-compact'),
              insideForm: form.contains(a),
              inViewport: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth,
              rect: abs(r),
              viewportTop: r2(r.top), viewportBottom: r2(r.bottom),
              gapAboveSend: r2(sr.top - r.bottom),
              display: cs.display, fontSize: cs.fontSize, color: cs.color,
            };
          });
          const proof = document.querySelector('[data-enquiry-proof]');
          let proofInfo = null;
          if (proof) {
            const pr = proof.getBoundingClientRect();
            const cs = getComputedStyle(proof);
            const range = document.createRange();
            range.selectNodeContents(proof);
            const boxes = [...range.getClientRects()].filter((b) => b.width > 1 && b.height > 1);
            const lines = [...new Set(boxes.map((b) => Math.round(b.top + window.scrollY)))].sort((a, b) => a - b).map((top) => {
              const inLine = boxes.filter((b) => Math.round(b.top + window.scrollY) === top);
              return { top, left: r2(Math.min(...inLine.map((b) => b.left))), right: r2(Math.max(...inLine.map((b) => b.right))), width: r2(Math.max(...inLine.map((b) => b.right)) - Math.min(...inLine.map((b) => b.left))) };
            });
            const texts = [...proof.querySelectorAll('span, a')].filter((e) => !e.querySelector('span, a')).map((e) => (e.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
            proofInfo = {
              text: (proof.textContent || '').replace(/\s+/g, ' ').trim(),
              tag: proof.tagName,
              className: proof.getAttribute('class'),
              rect: abs(pr),
              viewportTop: r2(pr.top), viewportBottom: r2(pr.bottom),
              fullyInViewport: pr.top >= 0 && pr.bottom <= innerHeight && pr.left >= 0 && pr.right <= innerWidth,
              gapBelowSend: r2(pr.top - sr.bottom),
              lines,
              lineCount: lines.length,
              fontSize: cs.fontSize, lineHeight: cs.lineHeight, color: cs.color, textAlign: cs.textAlign,
              ratingsInsideProof: proof.querySelectorAll('.et-google-rating').length,
              containsLicence: /475204C/.test(proof.textContent || ''),
              containsWarranty: /10-year workmanship warranty/.test(proof.textContent || ''),
              leafTexts: texts,
            };
          }
          return {
            viewportSize: { w: innerWidth, h: innerHeight, dpr: devicePixelRatio },
            send: { rect: abs(sr), viewportTop: r2(sr.top), viewportBottom: r2(sr.bottom), text: (send.textContent || '').trim(), disabled: send.disabled, inViewport: sr.top >= 0 && sr.bottom <= innerHeight },
            card: { rect: abs(card.getBoundingClientRect()), padding: getComputedStyle(card).padding },
            ratingCountInSection: ratings.length,
            ratingCountInsideForm: ratings.filter((a) => a.insideForm).length,
            ratings,
            proof: proofInfo,
            overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            sectionHeight: r2(section.getBoundingClientRect().height),
          };
        });

        const shot = path.join(OUT, `${PHASE}-${vp.id}-${slug}-send.png`);
        await page.screenshot({ path: shot });
        records.push({ viewport: vp.id, route: slug, path: route, status: res?.status(), pageErrors, ...m, screenshot: shot, sendTop });
        console.log(`${PHASE} ${vp.id} ${route}: send ${m.send.rect.w}x${m.send.rect.h} viewportTop ${m.send.viewportTop} | ratings in section ${m.ratingCountInSection} (in form ${m.ratingCountInsideForm}) | nearest above gap ${m.ratings.map((r) => r.gapAboveSend).join(',')} | proof ${m.proof ? `${m.proof.lineCount} lines, ${m.proof.rect.w}x${m.proof.rect.h}, gap below send ${m.proof.gapBelowSend}, inViewport ${m.proof.fullyInViewport}` : 'absent'} | overflow ${m.overflowX} | errors ${pageErrors.length}`);
        if (pageErrors.length) errors.push(...pageErrors);
        await ctx.close();
      }
    }
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT, `measure-${PHASE}.json`), JSON.stringify({ phase: PHASE, base: BASE, measuredAt: new Date().toISOString(), records, errors }, null, 2) + '\n');
  console.log('WROTE', path.join(OUT, `measure-${PHASE}.json`));
})().catch((e) => { console.error(e.stack || e); process.exit(1); });
