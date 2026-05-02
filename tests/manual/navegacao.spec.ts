(
import { test, expect } from '@playwright/test';
.
 test('navegacao homepage', async ({ page }) =^> ^{
   await page.goto('https://example.com');
   await expect(page.locator('h1')).toBeVisible();
 ^});
) > tests\manual\navegacao.spec.ts