import { test, expect } from '../fixtures/pages.js';

test.describe('Profile Page Security (Anonymous Access)', () => {
  
  test('should redirect anonymous user to the sign-in page', async ({ page }) => {
    const dummyEmail = 'guest-user@example.com';
    await page.goto(`/${dummyEmail}`);
    await expect(page).toHaveURL(/\/sign-in/);
  });
});