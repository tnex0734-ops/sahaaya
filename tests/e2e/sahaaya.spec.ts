import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: '320x700', width: 320, height: 700 },
  { name: '360x800', width: 360, height: 800 },
  { name: '390x844', width: 390, height: 844 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: 'desktop-1280x800', width: 1280, height: 800 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
];

test.describe('Sahaaya Unslop UI, Fixed Capsule & Responsive Verification', () => {
  for (const vp of VIEWPORTS) {
    test(`zero horizontal overflow, >=48px targets, and clean framing at ${vp.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      await expect(page.getByRole('heading', { name: 'Emergency help' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Send SOS' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Help someone else' })).toBeVisible();

      await page.waitForTimeout(200);
      await page.screenshot({ path: `screenshots/v4-home-${vp.name}.png` });

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);

      if (vp.width >= 768) {
        const frame = await page.locator('.phone-viewport').boundingBox();
        expect(frame).not.toBeNull();
        expect(frame!.height).toBeLessThanOrEqual(vp.height);
        expect(frame!.width).toBeGreaterThanOrEqual(380);
        expect(frame!.width).toBeLessThanOrEqual(430);
      }

      const undersized = await page.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll('button, a:not(.skip-link)'));
        return buttons
          .map((el) => {
            const r = el.getBoundingClientRect();
            return {
              text: (el.textContent || el.getAttribute('aria-label') || '').trim(),
              w: Math.round(r.width),
              h: Math.round(r.height),
            };
          })
          .filter((x) => x.w > 0 && x.h > 0 && (x.w < 48 || x.h < 48));
      });
      expect(undersized).toEqual([]);
    });
  }

  test('verifies non-expanding fixed-height capsule, all emergency branches, offline recovery & 0 axe violations', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    let axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    // 1. Bystander entry selector
    await page.getByRole('button', { name: 'Help someone else' }).click();
    await expect(page.getByRole('button', { name: 'Not sure' })).toBeVisible();
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'screenshots/v4-bystander-select-390x844.png' });

    // 2. Heart emergency -> Call 112 -> Fixed-height capsule check
    await page.getByRole('button', { name: 'Chest pain / Possible heart attack' }).click();
    await expect(page.getByRole('heading', { name: 'Call for emergency help' })).toBeVisible();

    const beforeUrl = page.url();
    await page.getByRole('button', { name: 'Dial 112' }).click();
    expect(page.url()).toBe(beforeUrl);

    const capsule = page.getByTestId('emergency-status-capsule');
    const mainEl = page.locator('#sahaaya-main');
    await expect(capsule).toContainText('Calling 112');
    const initialCapsuleBox = await capsule.boundingBox();
    const initialMainBox = await mainEl.boundingBox();
    expect(initialCapsuleBox).not.toBeNull();
    expect(Math.round(initialCapsuleBox!.height)).toBe(48);
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-capsule-calling-390x844.png' });

    // Wait for automatic transition through all states; verify dimensions & main top NEVER move
    await expect(capsule).toContainText('Help on the way · Demo', { timeout: 6000 });
    const finalCapsuleBox = await capsule.boundingBox();
    const finalMainBox = await mainEl.boundingBox();
    expect(Math.round(finalCapsuleBox!.height)).toBe(48);
    expect(Math.abs(finalCapsuleBox!.width - initialCapsuleBox!.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(finalMainBox!.y - initialMainBox!.y)).toBeLessThanOrEqual(1);
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-capsule-enroute-390x844.png' });

    // 3. Heart attack signs -> Check awake -> Responsive Step 1 -> Adult CPR
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(
      page.getByRole('heading', { name: 'Could this be a heart emergency?' }),
    ).toBeVisible();
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-heart-signs-390x844.png' });
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    await page.getByRole('button', { name: 'Check awake' }).click();
    await page.getByRole('button', { name: 'Yes, awake' }).click();
    await expect(page.getByRole('heading', { name: 'Help them rest.' })).toBeVisible();
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-heart-rest-390x844.png' });

    // Back -> No response -> No / Only gasping -> Adult CPR
    await page.getByRole('button', { name: 'Back' }).click();
    await page.getByRole('button', { name: 'No response' }).click();
    await page.getByRole('button', { name: 'No / Only gasping' }).click();
    await expect(page.getByRole('heading', { name: 'Start chest compressions.' })).toBeVisible();
    const brokenOnCpr = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src')),
    );
    expect(brokenOnCpr).toEqual([]);
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-heart-cpr-390x844.png' });
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    // 4. Road accident -> Direct pressure -> Embedded object
    await page.getByRole('button', { name: /Sahaaya/i }).click();
    await page.getByRole('button', { name: 'Help someone else' }).click();
    await page.getByRole('button', { name: 'Road accident / Injury' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Check your surroundings.' })).toBeVisible();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Heavy bleeding visible' }).click();
    await expect(page.getByRole('heading', { name: 'Press firmly on the wound.' })).toBeVisible();
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-road-pressure-390x844.png' });

    // 5. Offline No-Signal recovery + AlertDialog confirmation + Helper placard + Wearable
    await page.getByRole('button', { name: /Demo setup/i }).click();
    await page.getByRole('button', { name: /Restart demo simulation/i }).click();
    await page.getByRole('button', { name: 'Restart demo' }).click();

    await page.getByRole('button', { name: /Demo setup/i }).click();
    await page.getByLabel(/No connection \(Phone cannot connect\)/i).click();
    await page.getByRole('button', { name: 'Close' }).click();

    await page.getByRole('button', { name: 'Send SOS' }).click();
    await expect(
      page.getByText(/We couldn't connect\. Your emergency request has not been sent\./i),
    ).toBeVisible();
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-offline-nosignal-390x844.png' });
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    await page.getByRole('button', { name: 'Ask someone nearby to call 112' }).click();
    await expect(page.getByRole('heading', { name: 'Please call 112 now.' })).toBeVisible();
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-offline-helper-390x844.png' });
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    await page.getByRole('button', { name: /Check independent wearable/i }).click();
    await expect(
      page.getByRole('heading', { name: 'Wearable & IoT emergency options' }),
    ).toBeVisible();
    await page.waitForTimeout(180);
    await page.screenshot({ path: 'screenshots/v4-wearable-demo-390x844.png' });
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src')),
    );
    expect(brokenImages).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('supports keyboard Tab focus traversal and Escape dialog dismissal', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();

    await page.getByRole('button', { name: /Demo setup/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('respects reduced-motion preferences', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Help someone else' }).click();
    await page.getByRole('button', { name: 'Chest pain / Possible heart attack' }).click();
    await page.getByRole('button', { name: 'Dial 112' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Check awake' }).click();
    await page.getByRole('button', { name: 'No response' }).click();
    await page.getByRole('button', { name: 'No / Only gasping' }).click();
    await page.getByRole('button', { name: 'Start beat' }).click();

    const dotDur = await page
      .locator('.rhythm-dot')
      .first()
      .evaluate((el) => getComputedStyle(el).animationDuration);
    expect(parseFloat(dotDur)).toBeLessThanOrEqual(0.01);
  });
});
