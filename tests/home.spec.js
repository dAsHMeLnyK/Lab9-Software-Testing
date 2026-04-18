import { test, expect } from '../fixtures/pages.js';

test.describe('Home Page functionality', () => {
  
  test.beforeEach(async ({ pages }) => {
    await pages.home().goto();
  });

  test('should load successfully and have a valid title', async ({ pages, page }) => {
    const title = await pages.home().title();
    expect(title).not.toBe('');
    await expect(page).toHaveURL(/umsys.com.ua/);
  });

  test('should display the main hero heading', async ({ pages }) => {
    const home = pages.home();
    await expect(home.heroHeading).toBeVisible();
    await expect(home.heroHeading).not.toBeEmpty();
  });

  test('should navigate to the Sign In page via the header link', async ({ pages, page }) => {
    await pages.home().openSignIn();
    await expect(page).toHaveURL(/\/sign-in/);
  });
});