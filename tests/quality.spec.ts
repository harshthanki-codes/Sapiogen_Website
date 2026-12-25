import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

test.describe('accessibility (axe, WCAG 2.2 AA)', () => {
  for (const [path, width] of [['/', 390], ['/', 834], ['/', 1366], ['/no-such-page', 1366]] as const) {
    test(`${path} at ${width}px`, async ({ page }) => {
      test.slow(); // axe walks the whole page; allow for busy machines
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    });
  }
});

/** axe cannot judge text over images or gradients, so measure the painted pixels. */
async function worstContrast(page: Page, selector: string) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await page.addStyleTag({ content: `${selector}, ${selector} * { color: transparent !important; } .hdr { visibility: hidden; }` });
  await page.evaluate(() => Promise.all([...document.images].filter((i) => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }).map((i) => i.decode().catch(() => {}))));
  const { data } = await sharp(await el.screenshot()).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const lin = (v: number) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
  const lums: number[] = [];
  for (let i = 0; i < data.length; i += 3) lums.push(0.2126 * lin(data[i]) + 0.7152 * lin(data[i + 1]) + 0.0722 * lin(data[i + 2]));
  lums.sort((a, b) => a - b);
  return 1.05 / (lums[Math.floor(lums.length * 0.99)] + 0.05); // white text on the brightest 1%
}
for (const width of [390, 834, 1366]) {
  test(`white text over imagery meets AA at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const min = { '.hero h1': 3, '.hero__intro': 4.5, '.ctab__title': 3, '.ctab__text': 4.5, '.tech__title': 3, '.tech__lead p': 4.5, '#consult .promo__text': 4.5, '#growth .promo__text': 4.5, '#growth .promo__meta': 4.5, '.rule[data-open] .rule__panel p': 4.5 };
    for (const [selector, ratio] of Object.entries(min)) {
      expect.soft(await worstContrast(page, selector), selector).toBeGreaterThanOrEqual(ratio);
    }
  });
}

test('no horizontal overflow from 320 to 2560px, headings unclipped', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 360, 390, 430, 600, 768, 834, 1024, 1099, 1100, 1280, 1366, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const wide = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const clipped = [...document.querySelectorAll('h1, h2, h3')].filter((h) => !h.closest('[inert], .sec__track') && h.getClientRects().length && (h.getBoundingClientRect().right > w + 1 || h.scrollWidth > h.clientWidth + 2));
      return [document.documentElement.scrollWidth > w ? 'page overflows' : '', ...clipped.map((h) => h.textContent)].filter(Boolean);
    });
    expect.soft(wide, `${width}px`).toEqual([]);
  }
});

test('type scale matches the Figma guide at its three frames', async ({ page }) => {
  await page.goto('/');
  for (const [width, hero, h2, h3, lead] of [[390, 38, 32, 26, 16], [834, 51, 43, 26, 16], [1366, 58.3, 66.7, 38.4, 20.8]]) {
    await page.setViewportSize({ width, height: 900 });
    const size = (s: string) => page.locator(s).first().evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
    expect(await size('.t-hero')).toBeCloseTo(hero, 0);
    expect(await size('.t-h2')).toBeCloseTo(h2, 0);
    expect(await size('.t-h3')).toBeCloseTo(h3, 0);
    expect(await size('.hero__intro')).toBeCloseTo(lead, 0);
  }
});

test('every link has a real destination', async ({ page, request }) => {
  await page.goto('/');
  const links = await page.locator('a').evaluateAll((as) => as.map((a) => ({ text: a.textContent!.trim(), raw: a.getAttribute('href'), href: (a as HTMLAnchorElement).href })));
  const origin = new URL(page.url()).origin;
  for (const l of links) {
    expect.soft(l.raw, l.text).toBeTruthy();
    const url = new URL(l.href);
    if (url.origin === origin && url.hash) expect.soft(await page.locator(`[id="${url.hash.slice(1)}"]`).count(), `${l.text} → ${url.hash}`).toBe(1);
    // A bare social domain is a placeholder, not a profile.
    if (url.origin !== origin && url.protocol.startsWith('http')) expect.soft(url.pathname, l.href).not.toBe('/');
  }
  for (const path of new Set(links.map((l) => new URL(l.href)).filter((u) => u.origin === origin).map((u) => u.pathname))) {
    expect.soft((await request.get(path)).status(), path).toBe(200);
  }
});

test('metadata: canonical, social image, robots and sitemap agree', async ({ page, request }) => {
  await page.goto('/');
  const canonical = (await page.locator('link[rel=canonical]').getAttribute('href'))!;
  const origin = new URL(canonical).origin;
  const image = (await page.locator('meta[property="og:image"]').getAttribute('content'))!;
  expect(new URL(image).origin).toBe(origin);
  expect((await request.get(new URL(image).pathname)).headers()['content-type']).toContain('image/jpeg');
  for (const icon of await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((l) => l.map((e) => e.getAttribute('href')!))) {
    expect((await request.get(icon)).status(), icon).toBe(200);
  }
  expect(await (await request.get('/robots.txt')).text()).toContain(`${origin}/sitemap-index.xml`);
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap).toContain(`<loc>${canonical}</loc>`);
  expect(sitemap).not.toContain('404');
  JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  await expect(page.locator('h1')).toHaveCount(1);
  await page.goto('/no-such-page');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
});

test('page works under the CSP that vercel.json ships', async ({ page }) => {
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const csp: string = config.headers[0].headers.find((h: { key: string }) => h.key === 'Content-Security-Policy').value;
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    // upgrade-insecure-requests would push the http://localhost assets to https.
    await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': csp.replace('; upgrade-insecure-requests', '') } });
  });
  const problems: string[] = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()));
  await page.setViewportSize({ width: 1366, height: 800 });
  await page.goto('/');
  await page.click('#svc-tab-data');
  await expect(page.locator('#svc-panel-data')).toBeVisible();
  expect(problems).toEqual([]);
});

test('HTML stays lean and icons are intact', async ({ page, request }) => {
  const html = await (await request.get('/')).text();
  expect(html).not.toContain('c2pa');
  expect(html.length).toBeLessThan(250_000);
  await page.goto('/');
  expect(await page.locator('#svc-tab-product svg rect').first().getAttribute('width')).toBe('18');
});
