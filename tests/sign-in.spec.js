import { test, expect } from '../fixtures/pages.js';

test.describe('Sign In Page UI and Validation', () => {

  test.beforeEach(async ({ pages }) => {
    await pages.signIn().goto();
  });

  test('should render all form elements correctly', async ({ pages }) => {
    const signIn = pages.signIn();
    await expect(signIn.emailInput).toBeVisible();
    await expect(signIn.passwordInput).toBeVisible();
    await expect(signIn.submitButton).toBeVisible();
  });

  test('should have proper input types for security', async ({ pages }) => {
    const signIn = pages.signIn();
    await expect(signIn.emailInput).toHaveAttribute('type', 'email');
    await expect(signIn.passwordInput).toHaveAttribute('type', 'password');
  });

  test('should prevent form submission with empty fields', async ({ pages, page }) => {
    const signIn = pages.signIn();
    await signIn.submitButton.click();
    await expect(page).toHaveURL(/\/sign-in/);
  });

  test('should have required attribute on the email field', async ({ pages }) => {
    const isRequired = await pages.signIn().emailInput.getAttribute('required');
    expect(isRequired).not.toBeNull();
  });
});