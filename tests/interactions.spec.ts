import { test, expect, type Page } from '@playwright/test';

const trapErrors = (page: Page) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  return errors;
};

test.describe('desktop', () => {
  test.use({ viewport: { width: 1366, height: 800 }, reducedMotion: 'reduce' } as object);

  test('mega menu stays open while the mouse travels from trigger to link', async ({ page }) => {
    await page.goto('/');
    await page.hover('[aria-controls="mega-services"]');
    const link = page.locator('#mega-services').getByRole('link', { name: 'AI MVP Development' });
    await expect(link).toBeVisible();
    const box = (await link.boundingBox())!;
    await page.mouse.move(box.x + 5, box.y + 5, { steps: 12 });
    await page.waitForTimeout(500); // longer than the close delay
    await expect(link).toBeVisible();
    await link.click();
    await expect(page.locator('#mega-services')).toBeHidden();
    await expect(page.locator('#svc-tab-product')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#svc-panel-product')).toBeInViewport();
  });

  test('mega menu: keyboard, single-open, outside click', async ({ page }) => {
    await page.goto('/');
    const services = page.locator('[aria-controls="mega-services"]');
    await services.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#mega-services')).toBeVisible();
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.getElementById('mega-services')!.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#mega-services')).toBeHidden();
    await expect(services).toBeFocused();
    await page.click('[aria-controls="mega-blogs"]');
    await page.click('[aria-controls="mega-industries"]');
    await expect(page.locator('#mega-industries')).toBeVisible();
    await expect(page.locator('#mega-blogs')).toBeHidden();
    await page.mouse.click(20, 700);
    await expect(page.locator('#mega-industries')).toBeHidden();
  });

  test('skip link bypasses the header', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest('main')))).toBe(true);
  });

  test('service tabs: click, arrows, End, roving tabindex', async ({ page }) => {
    await page.goto('/');
    await page.click('#svc-tab-product');
    await expect(page.locator('#svc-panel-product')).toBeVisible();
    await expect(page.locator('#svc-panel-strategy')).toBeHidden();
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('#svc-tab-conversational')).toBeFocused();
    await page.keyboard.press('End');
    await expect(page.locator('#svc-tab-data')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#services [role=tab][tabindex="0"]')).toHaveCount(1);
  });

  test('rules accordion keeps exactly one rule open', async ({ page }) => {
    await page.goto('/');
    const rule = page.locator('[aria-controls="rule-01"]');
    await rule.click();
    await expect(page.locator('#rule-01')).toBeVisible();
    await expect(page.locator('#rule-05')).toBeHidden();
    await rule.click();
    await expect(page.locator('#rule-01')).toBeVisible();
  });

  test('case studies: tab centres its card, side previews are inert, stage contains cards', async ({ page }) => {
    await page.goto('/');
    await page.click('#cs-tab-jintech');
    await expect(page.locator('.cs-card[data-pos="0"] h3')).toHaveText('Jintech');
    expect(await page.locator('.cs-card:not([data-pos="0"])').evaluateAll((c) => c.every((x) => (x as HTMLElement).inert))).toBe(true);
    const overflow = await page.evaluate(() => {
      const bottom = document.querySelector('#case-studies')!.getBoundingClientRect().bottom;
      return Math.max(...[...document.querySelectorAll('.cs-card')].map((c) => c.getBoundingClientRect().bottom)) - bottom;
    });
    expect(overflow).toBeLessThan(0);
  });

  test('testimonial arrows work and do not overlap the cards', async ({ page }) => {
    await page.goto('/');
    const status = page.locator('[data-fan-status]').last();
    const before = await status.textContent();
    await page.click('[data-fan-next]');
    await expect(status).not.toHaveText(before!);
    await page.click('[data-fan-prev]');
    await expect(status).toHaveText(before!);
    const gap = await page.evaluate(() => {
      const top = document.querySelector('.tst__nav')!.getBoundingClientRect().top;
      return top - Math.max(...[...document.querySelectorAll('.tst-card')].map((c) => c.getBoundingClientRect().bottom));
    });
    expect(gap).toBeGreaterThanOrEqual(0);
  });

  test('security cards: arrows reach both ends', async ({ page }) => {
    await page.goto('/');
    const prev = page.locator('[data-scroller-prev]');
    const next = page.locator('[data-scroller-next]');
    const fullyVisible = (i: number) =>
      page.locator('.sec-card').nth(i).evaluate((c) => { const r = c.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; });
    await prev.click();
    await expect(prev).toBeDisabled();
    expect(await fullyVisible(0)).toBe(true);
    for (let i = 0; i < 4 && (await next.isEnabled()); i++) { await next.click(); await page.waitForTimeout(100); }
    await expect(next).toBeDisabled();
    expect(await fullyVisible(2)).toBe(true);
  });

  test('tech stack, why-us and FAQ', async ({ page }) => {
    await page.goto('/');
    await page.click('#tech-tab-cloud');
    await page.locator('#tech-panel-cloud summary').nth(1).click();
    await expect(page.locator('#tech-panel-cloud details[open]')).toHaveCount(1);
    await page.click('#why-tab-1');
    await expect(page.locator('#why-panel-1')).toBeVisible();
    await page.locator('#faq summary').nth(1).click();
    await expect(page.locator('#faq details[open]')).toHaveCount(1);
    await expect(page.locator('#faq details').nth(1)).toHaveAttribute('open', '');
  });

  test('a deep link opens its tab on load, and from the 404 page', async ({ page }) => {
    const errors = trapErrors(page);
    await page.goto('/#cs-tab-hilson');
    await expect(page.locator('.cs-card[data-pos="0"] h3')).toHaveText('Hilson Technology');
    expect(errors).toEqual([]);
    await page.goto('/no-such-page');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('can’t find that page');
    await page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: 'Healthcare' }).click();
    await expect(page.locator('#ind-panel-healthcare')).toBeVisible();
  });
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('menu: focus trap, inert page, Escape, link navigation', async ({ page }) => {
    const errors = trapErrors(page);
    await page.goto('/');
    const toggle = page.locator('[data-mobile-toggle]');
    const inMenu = () => page.evaluate(() => document.getElementById('mobile-menu')!.contains(document.activeElement));
    await toggle.tap();
    await expect(page.locator('#mobile-menu')).toBeVisible();
    expect(await page.evaluate(() => document.querySelector('main')!.inert)).toBe(true);
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
    expect(await inMenu()).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-menu')).toBeHidden();
    await expect(toggle).toBeFocused();
    await toggle.tap();
    await page.locator('#mobile-menu').getByRole('link', { name: 'How we work' }).tap();
    await expect(page.locator('#mobile-menu')).toBeHidden();
    expect(await page.evaluate(() => document.querySelector('main')!.inert)).toBe(false);
    await expect(page.locator('#proc-title')).toBeInViewport();
    expect(errors).toEqual([]);
  });
});
