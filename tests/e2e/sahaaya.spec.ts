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

async function completeOnboardingWithContacts(page: import('@playwright/test').Page) {
  await expect(page.getByRole('heading', { name: 'What should we call you?' })).toBeVisible();
  await page.getByLabel('Your name (optional)').fill('Ramesh Kumar');
  await page.getByRole('button', { name: 'Continue to emergency contacts' }).click();
  await page.getByRole('button', { name: 'Add 2 sample demo contacts' }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Finish setup' }).click();
  await expect(page.getByRole('heading', { name: 'Emergency help' })).toBeVisible();
}

test.describe('Sahaaya Complete Emergency Prototype — Responsive, Capsule, Contacts, Watch & A11y', () => {
  for (const vp of VIEWPORTS) {
    test(`zero horizontal overflow, >=48px targets, and clean device framing at ${vp.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      await expect(page.getByRole('heading', { name: 'What should we call you?' })).toBeVisible();
      if (vp.name === '390x844' || vp.name === 'desktop-1280x800') {
        await page.waitForTimeout(160);
        await page.screenshot({ path: `screenshots/v5-onboarding-${vp.name}.png` });
      }

      await page.getByRole('button', { name: 'Skip setup' }).click();
      await expect(page.getByRole('heading', { name: 'Emergency help' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Send SOS' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Help someone else' })).toBeVisible();

      await page.waitForTimeout(160);
      await page.screenshot({ path: `screenshots/v5-home-${vp.name}.png` });

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);

      if (vp.width >= 768) {
        const switcher = page.getByRole('navigation', { name: 'Device preview switcher' });
        await expect(switcher).toBeVisible();
        const frame = await page.locator('.phone-frame').boundingBox();
        const switcherBox = await switcher.boundingBox();
        expect(frame).not.toBeNull();
        expect(switcherBox).not.toBeNull();
        expect(frame!.height).toBeLessThanOrEqual(vp.height);
        expect(frame!.width).toBeGreaterThanOrEqual(380);
        expect(frame!.width).toBeLessThanOrEqual(430);
        expect(frame!.height / frame!.width).toBeGreaterThanOrEqual(1.95);
        expect(switcherBox!.x).toBeGreaterThan(frame!.x + frame!.width);
      } else {
        await expect(
          page.getByRole('navigation', { name: 'Device preview switcher' }),
        ).not.toBeVisible();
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

  test('verifies fixed 48px 6-state capsule, right-side contact indicator & sheet, medical CPR/Road paths, and offline recovery at 390x844', async ({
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

    await completeOnboardingWithContacts(page);
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    // 1. Bystander entry selector
    await page.getByRole('button', { name: 'Help someone else' }).click();
    await expect(page.getByRole('button', { name: 'Not sure' })).toBeVisible();
    await page.waitForTimeout(160);
    await page.screenshot({ path: 'screenshots/v5-bystander-select-390x844.png' });

    // 2. Heart emergency -> Call 112 -> Fixed 48px 6-state capsule + right contact indicator
    await page.getByRole('button', { name: 'Chest pain / Possible heart attack' }).click();
    await expect(page.getByRole('heading', { name: 'Call for emergency help' })).toBeVisible();

    const beforeUrl = page.url();
    await page.getByRole('button', { name: 'Dial 112' }).click();
    expect(page.url()).toBe(beforeUrl);

    const capsule = page.getByTestId('emergency-status-capsule');
    const indicator = page.getByTestId('emergency-contact-indicator');
    const mainEl = page.locator('#sahaaya-main');

    await expect(capsule).toContainText('Calling 112');
    await expect(indicator).toBeVisible();
    const initialCapsuleBox = await capsule.boundingBox();
    const initialMainBox = await mainEl.boundingBox();
    expect(initialCapsuleBox).not.toBeNull();
    expect(Math.round(initialCapsuleBox!.height)).toBe(48);

    // Wait for Sent · Demo transient label; verify zero overflow & zero overlap with capsule or main content
    await expect(page.getByText('Location sent to 2 contacts · Demo')).toBeVisible({
      timeout: 3000,
    });
    const overflowDuringTransient = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflowDuringTransient).toBe(false);
    const indTransientBox = await indicator.boundingBox();
    expect(indTransientBox).not.toBeNull();
    expect(indTransientBox!.x + indTransientBox!.width).toBeLessThanOrEqual(390);
    expect(indTransientBox!.y + indTransientBox!.height).toBeLessThanOrEqual(initialCapsuleBox!.y);
    expect(indTransientBox!.y + indTransientBox!.height).toBeLessThanOrEqual(initialMainBox!.y);
    await page.screenshot({ path: 'screenshots/v5-capsule-indicator-transient-390x844.png' });

    // Wait for all 6 capsule states -> Responder on the way · Demo; check dimensions & layout never shift
    await expect(capsule).toContainText('Responder on the way · Demo', { timeout: 7000 });
    const finalCapsuleBox = await capsule.boundingBox();
    const finalMainBox = await mainEl.boundingBox();
    expect(Math.round(finalCapsuleBox!.height)).toBe(48);
    expect(Math.abs(finalCapsuleBox!.width - initialCapsuleBox!.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(finalMainBox!.y - initialMainBox!.y)).toBeLessThanOrEqual(1);

    // Right-side contact indicator check + sheet open
    await indicator.click();
    const sheet = page.getByRole('dialog', { name: 'Emergency contact status (Demo)' });
    await expect(sheet).toBeVisible();
    await expect(sheet).toContainText('Acknowledged · Demo');
    await page.waitForTimeout(160);
    await page.screenshot({ path: 'screenshots/v5-contact-sheet-390x844.png' });
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
    await page.getByRole('button', { name: 'Close contact status' }).click();

    await page.waitForTimeout(160);
    await page.screenshot({ path: 'screenshots/v5-capsule-indicator-390x844.png' });

    // 3. Detailed Medical Flows: Heart signs -> speaker -> awake -> unresponsive -> Adult CPR -> AED
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(
      page.getByRole('heading', { name: 'Could this be a heart emergency?' }),
    ).toBeVisible();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Keep 112 on speaker.' })).toBeVisible();
    await page.getByRole('button', { name: 'Check awake' }).click();

    await page.getByRole('button', { name: 'No', exact: true }).click();
    await page.getByRole('button', { name: 'No / Only gasping' }).click();
    await expect(page.getByRole('heading', { name: 'Prepare for adult CPR.' })).toBeVisible();
    await page.getByRole('button', { name: 'Start CPR' }).click();
    await expect(page.getByRole('heading', { name: 'Start chest compressions.' })).toBeVisible();
    await page.waitForTimeout(160);
    await page.screenshot({ path: 'screenshots/v5-heart-cpr-390x844.png' });
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    // 4. Road accident -> Bleeding -> Direct pressure -> Embedded object
    await page.getByRole('button', { name: /Sahaaya/i }).click();
    await page.getByRole('button', { name: 'Help someone else' }).click();
    await page.getByRole('button', { name: 'Road accident / Injury' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Make the surroundings safe.' })).toBeVisible();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Heavy bleeding visible' }).click();
    await expect(page.getByRole('heading', { name: 'Apply firm direct pressure.' })).toBeVisible();
    await page.waitForTimeout(160);
    await page.screenshot({ path: 'screenshots/v5-road-pressure-390x844.png' });

    // 5. Offline No-Signal recovery + AlertDialog reset + Helper placard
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
    await page.waitForTimeout(160);
    await page.screenshot({ path: 'screenshots/v5-offline-nosignal-390x844.png' });
    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    await page.getByRole('button', { name: 'Ask someone nearby to call 112' }).click();
    await expect(page.getByRole('heading', { name: 'Please call 112 now.' })).toBeVisible();
    await page.waitForTimeout(160);
    await page.screenshot({ path: 'screenshots/v5-offline-helper-390x844.png' });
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

  test('verifies desktop phone-frame contact indicator containment, desktop Phone|Watch switcher, and watch fall detection at 1280x800', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await completeOnboardingWithContacts(page);

    // Send SOS from Home
    await page.getByRole('button', { name: 'Send SOS' }).click();
    const phoneFrame = page.locator('.phone-frame');
    const indicator = page.getByTestId('emergency-contact-indicator');
    await expect(indicator).toBeVisible();

    const frameBox = await phoneFrame.boundingBox();
    const indBox = await indicator.boundingBox();
    expect(frameBox).not.toBeNull();
    expect(indBox).not.toBeNull();

    // Right-side contact indicator MUST sit cleanly inside the desktop phone frame
    expect(indBox!.x).toBeGreaterThanOrEqual(frameBox!.x);
    expect(indBox!.x + indBox!.width).toBeLessThanOrEqual(frameBox!.x + frameBox!.width + 1);
    expect(indBox!.y).toBeGreaterThanOrEqual(frameBox!.y);
    expect(indBox!.y + indBox!.height).toBeLessThanOrEqual(frameBox!.y + frameBox!.height + 1);

    await page.waitForTimeout(200);
    await page.screenshot({ path: 'screenshots/v5-desktop-phone-sos-1280x800.png' });

    // Switch to Watch view via desktop top switcher (shows active SOS + New SOS)
    await page.getByRole('button', { name: 'Watch', exact: true }).click();
    await expect(page.getByLabel('Sahaaya smartwatch simulator')).toBeVisible();
    await expect(page.getByText('Calling 112 · Demo')).toBeVisible();
    await expect(page.getByRole('button', { name: 'New SOS' })).toBeVisible();

    await page.waitForTimeout(200);
    await page.screenshot({ path: 'screenshots/v5-desktop-watch-1280x800.png' });

    let axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);

    // Watch-native New SOS resets cleanly to big circular SOS button on the watch face
    await page.getByRole('button', { name: 'New SOS' }).click();
    await expect(page.getByRole('button', { name: 'Hold or activate SOS on watch' })).toBeVisible();
    await page.waitForTimeout(160);
    await page.screenshot({ path: 'screenshots/v5-watch-sos-ready-1280x800.png' });

    await page.getByRole('button', { name: 'Simulate fall-detection demo' }).click();
    await expect(page.getByRole('alertdialog')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Are you okay?' })).toBeVisible();
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'screenshots/v5-watch-fall-detect-1280x800.png' });

    axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('supports keyboard Tab focus traversal and Escape dialog dismissal', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();

    await page.getByRole('button', { name: 'Skip setup' }).click();
    await page.getByRole('button', { name: /Demo setup/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('respects reduced-motion preferences on CPR metronome pulse', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Skip setup' }).click();

    await page.getByRole('button', { name: 'Help someone else' }).click();
    await page.getByRole('button', { name: 'Chest pain / Possible heart attack' }).click();
    await page.getByRole('button', { name: 'Dial 112' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Check awake' }).click();
    await page.getByRole('button', { name: 'No', exact: true }).click();
    await page.getByRole('button', { name: 'No / Only gasping' }).click();
    await page.getByRole('button', { name: 'Start CPR' }).click();
    await page.getByRole('button', { name: 'Start beat' }).click();

    const dotDur = await page
      .locator('.rhythm-dot')
      .first()
      .evaluate((el) => getComputedStyle(el).animationDuration);
    expect(parseFloat(dotDur)).toBeLessThanOrEqual(0.01);
  });
});
