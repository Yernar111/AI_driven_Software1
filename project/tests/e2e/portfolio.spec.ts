import { expect, test, type Page } from '@playwright/test';

const STORAGE_KEY = 'yernar-language';

const copy = {
  ru: {
    headline: 'Суйнуллаев Ернар',
    nav: ['Главная', 'Образование', 'Портфолио', 'Интересы', 'Навыки', 'Проекты', 'Планы', 'Контакты'],
    switchToEn: 'Переключить на английский',
    title: 'Суйнуллаев Ернар — портфолио AI / ML',
    lang: 'ru',
    openCertificate: 'Открыть фотографию документа',
    closeViewer: 'Закрыть просмотр',
    navLabel: 'Основная навигация',
  },
  en: {
    headline: 'Suinullayev Yernar',
    switchToRu: 'Switch to Russian',
    title: 'Suinullayev Yernar — AI / ML Portfolio',
    lang: 'en',
    navLabel: 'Primary navigation',
  },
};

const sectionIds = ['home', 'education', 'portfolio', 'hobbies', 'skills', 'projects', 'roadmap', 'contact'];

async function clearLanguagePreference(page: Page) {
  await page.addInitScript(() => window.localStorage.clear());
}

test.describe('homepage', () => {
  test('loads with the Russian hero and all sections present', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(copy.ru.headline);
    for (const id of sectionIds) {
      await expect(page.locator(`#${id}`), `section #${id}`).toHaveCount(1);
    }
  });
});

test.describe('navigation', () => {
  test('desktop nav links scroll to existing sections', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: copy.ru.navLabel });
    for (const label of copy.ru.nav) {
      await expect(nav.getByRole('link', { name: label })).toBeVisible();
    }
    await nav.getByRole('link', { name: 'Проекты' }).click();
    await expect(page.locator('#projects')).toBeInViewport();
  });

  test('mobile menu opens and navigates', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    await page.setViewportSize({ width: 390, height: 844 });
    const menuButton = page.getByRole('button', { name: 'Открыть меню' });
    await menuButton.click();
    const nav = page.getByRole('navigation', { name: copy.ru.navLabel });
    await nav.getByRole('link', { name: 'Навыки' }).click();
    await expect(page.locator('#skills')).toBeInViewport();
  });
});

test.describe('language switching and persistence', () => {
  test('switching languages updates content, html lang and title', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    await expect(page).toHaveTitle(copy.ru.title);
    expect(await page.locator('html').getAttribute('lang')).toBe(copy.ru.lang);

    await page.getByRole('button', { name: copy.ru.switchToEn }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText(copy.en.headline);
    expect(await page.locator('html').getAttribute('lang')).toBe(copy.en.lang);
    await expect(page).toHaveTitle(copy.en.title);
  });

  test('selected language persists after a page refresh', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    await page.getByRole('button', { name: copy.ru.switchToEn }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText(copy.en.headline);

    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toContainText(copy.en.headline);
    expect(await page.locator('html').getAttribute('lang')).toBe('en');
  });

  test('an invalid stored language safely falls back to Russian', async ({ page }) => {
    await page.addInitScript((key) => window.localStorage.setItem(key, 'xx'), STORAGE_KEY);
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(copy.ru.headline);
    expect(await page.locator('html').getAttribute('lang')).toBe('ru');
  });
});

test.describe('certificate lightbox', () => {
  test('opens a certificate, keeps focus inside and closes with Escape', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    await page.getByRole('button', { name: new RegExp(copy.ru.openCertificate) }).first().click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');

    const closeButton = dialog.getByRole('button', { name: copy.ru.closeViewer });
    await expect(closeButton).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(closeButton).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    await expect(page.getByRole('button', { name: new RegExp(copy.ru.openCertificate) }).first()).toBeFocused();
  });

  test('closes the lightbox with a click outside the image', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    await page.getByRole('button', { name: new RegExp(copy.ru.openCertificate) }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.click({ position: { x: 5, y: 5 } });
    await expect(dialog).toBeHidden();
  });
});

test.describe('projects and external links', () => {
  test('all three project cards are visible in the projects section', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    const projects = page.locator('#projects');
    await expect(projects.locator('article.project-card')).toHaveCount(3);
    for (const title of ['Butterfly Images Classification', 'Qwen2.5-0.5B-Instruct Fine-Tuning', 'Qwen2.5-0.5B-Instruct with RAG']) {
      await expect(projects.getByRole('heading', { name: title })).toBeVisible();
    }
  });

  test('external profile links point to the correct destinations', async ({ page }) => {
    await clearLanguagePreference(page);
    await page.goto('/');
    await expect(page.locator(`a[href="https://www.linkedin.com/in/yernar-suinullayev"]`).first()).toHaveAttribute('target', '_blank');
    await expect(page.locator(`a[href="https://github.com/Yernar111/DL"]`).first()).toHaveAttribute('rel', 'noreferrer');
    await expect(page.locator(`a[href="https://github.com/Yernar111/NLP1"]`)).toHaveCount(1);
  });
});

test.describe('responsive layout', () => {
  test('no unwanted horizontal scrolling at desktop and mobile sizes', async ({ page }) => {
    await clearLanguagePreference(page);
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      await page.goto('/');
      await expect(page.locator('#contact')).toBeInViewport({ ratio: 0 });
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return doc.scrollWidth > doc.clientWidth + 1;
      });
      expect(overflow, `horizontal overflow at ${viewport.width}px`).toBe(false);
    }
  });
});
