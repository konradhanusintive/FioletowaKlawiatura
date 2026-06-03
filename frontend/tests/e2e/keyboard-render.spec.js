import { test, expect } from '@playwright/test';

test('US2 - keyboard renders fully with empty initial state', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('keyboard')).toBeVisible();

  for (let c = 97; c <= 122; c += 1) {
    const letter = String.fromCharCode(c);
    await expect(page.getByTestId(`key-key-${letter}`)).toBeVisible();
  }

  await expect(page.getByTestId('key-key-space')).toBeVisible();
  await expect(page.getByTestId('output-text')).toHaveText('');
  await expect(page.getByTestId('key-key-a')).not.toHaveClass(/key--highlighted/);
});
