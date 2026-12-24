import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { CONTENT } from '../src/content';
import { CONTACT, CV, PATHS, PROJECTS } from '../src/content/site';
import type { Locale } from '../src/content/types';

const LOCALES: Locale[] = ['es', 'en'];

for (const locale of LOCALES) {
  const copy = CONTENT[locale];

  test.describe(locale, () => {
    for (const colorScheme of ['light', 'dark'] as const) {
      test(`${colorScheme}: accessible, no console errors, every image loads`, async ({ page }) => {
        const errors: string[] = [];
        page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
        page.on('pageerror', (error) => errors.push(error.message));
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
        await page.goto(PATHS[locale]);

        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);

        for (const image of await page.locator('img:visible').all()) {
          await image.scrollIntoViewIfNeeded();
          await expect
            .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
            .toBeGreaterThan(0);
        }

        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => [id, nodes[0]?.html])).toEqual([]);
        expect(errors).toEqual([]);
      });
    }

    test('fits every width without horizontal scroll', async ({ page }) => {
      await page.goto(PATHS[locale]);
      for (const width of [320, 375, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${width}px`).toBe(0);
      }
    });

    test('tells search engines about both languages', async ({ page }) => {
      await page.goto(PATHS[locale]);
      await expect(page).toHaveTitle(copy.meta.title);
      const href = (selector: string) => page.locator(selector).getAttribute('href');
      expect(new URL((await href('link[rel=canonical]'))!).pathname).toBe(PATHS[locale]);
      for (const other of LOCALES) {
        const alternate = await href(`link[rel=alternate][hreflang=${other}]`);
        expect(new URL(alternate!).pathname).toBe(PATHS[other]);
      }
    });

    test('downloads the CV of its language', async ({ page, request }) => {
      const file = CV[locale];
      test.skip(!file);
      await page.goto(PATHS[locale]);
      const link = page.getByRole('link', { name: copy.contact.cv });
      await expect(link).toHaveAttribute('href', file!);
      const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
      expect(download.suggestedFilename()).toBe(file!.split('/').at(-1));
      const response = await request.get(file!);
      expect(response.headers()['content-type']).toBe('application/pdf');
      expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });

    test('links to the demos, the code and every contact channel', async ({ page }) => {
      await page.goto(PATHS[locale]);
      for (const project of PROJECTS) {
        const article = page.getByRole('article', {
          name: copy.projects.items[project.id].headline,
        });
        await expect(article.getByRole('link', { name: copy.ui.demo })).toHaveAttribute(
          'href',
          project.demoUrl,
        );
        const code = article.getByRole('link', { name: copy.ui.code });
        if (project.repoUrl) await expect(code).toHaveAttribute('href', project.repoUrl);
        else await expect(code).toHaveCount(0);
      }
      const contact = page.locator('#contact');
      for (const url of [
        `mailto:${CONTACT.email}`,
        CONTACT.phoneHref,
        CONTACT.linkedin,
        CONTACT.github,
      ]) {
        await expect(contact.locator(`a[href="${url}"]`)).toBeVisible();
      }
    });
  });
}

test('the language switch keeps the section on screen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#skills');
  await page.getByRole('link', { name: CONTENT.es.ui.otherLanguage }).click();
  await expect(page).toHaveURL(/\/en#skills$/);
  await expect(page.getByRole('heading', { name: CONTENT.en.skills.title })).toBeInViewport();
});

test('moving through the header with the keyboard does not scroll the page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#skills');
  const before = await page.evaluate(() => window.scrollY);
  expect(before).toBeGreaterThan(0);
  await page.getByRole('button', { name: CONTENT.es.ui.theme }).focus();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('link', { name: CONTENT.es.ui.otherLanguage })).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
});

test('the chosen theme survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: CONTENT.es.ui.theme }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('the mobile menu opens, closes with Escape and navigates', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto('/');
  const { openMenu, closeMenu, sections } = CONTENT.es.ui;
  const menu = page.getByRole('navigation', { name: sections });

  await page.getByRole('button', { name: openMenu }).click();
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(page.getByRole('button', { name: openMenu })).toBeFocused();

  await page.getByRole('button', { name: openMenu }).click();
  await expect(page.getByRole('button', { name: closeMenu })).toBeVisible();
  await menu.getByRole('link', { name: CONTENT.es.nav.contact }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
});

test('a wrong URL answers 404 in both languages', async ({ page }) => {
  const response = await page.goto('/nope');
  expect(response?.status()).toBe(404);
  for (const locale of LOCALES) {
    await expect(page.getByRole('heading', { name: CONTENT[locale].notFound.title })).toBeVisible();
  }
});
