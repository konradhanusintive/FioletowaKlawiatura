import { test, expect } from '@playwright/test';

test('US1 - user can type text and see keyboard playback output', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('input-field').fill('hello');
  await page.getByTestId('start-button').click();

  await expect(page.getByTestId('key-key-h')).toHaveClass(/key--highlighted/, { timeout: 3000 });

  await expect(page.getByTestId('output-text')).toHaveText('hello', { timeout: 5000 });
});

test('US1 - space bar is highlighted for spaces', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('input-field').fill(' ');
  await page.getByTestId('start-button').click();

  await expect(page.getByTestId('key-key-space')).toHaveClass(/key--highlighted/, {
    timeout: 3000,
  });
});
