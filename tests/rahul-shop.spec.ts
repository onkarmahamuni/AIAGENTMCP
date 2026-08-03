import { test, expect } from '@playwright/test';

test('sign in, add iPhone X to cart, and verify checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('input#username', 'rahulshettyacademy');
  await page.fill('input#password', 'Learning@830$3mK2');
  await page.check('input#terms');
  await page.click('input[value="Sign In"]');

  await expect(page.getByRole('link', { name: 'Shop' })).toBeVisible();

  const productCard = page.locator('.card', { hasText: 'iphone X' }).first();
  await expect(productCard).toBeVisible();
  await productCard.getByRole('button', { name: 'Add' }).click();

  await expect(page.getByText('Checkout ( 1 )')).toBeVisible();
  await page.getByText('Checkout ( 1 )').click();

  const cartRow = page.locator('tbody tr').filter({ hasText: 'iphone X' }).first();
  await expect(cartRow).toContainText('iphone X');
  await expect(page.getByText('Checkout')).toBeVisible();
});
