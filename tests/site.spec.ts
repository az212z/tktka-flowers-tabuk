import { test, expect } from '@playwright/test';

test('tktka-flowers-tabuk landing page smoke', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /تكتكه ورد وبالونات/ })).toBeVisible();
  await expect(page.locator('body')).toContainText('الخدمات');
  await expect(page.locator('a[href*="wa.me"], a[href*="instagram.com"]').first()).toBeVisible();
  await expect(page.locator('a[href*="google.com/maps"]').first()).toBeVisible();
  await page.locator('a[href="#services"]').first().click();
  await expect(page.locator('#services')).toBeInViewport();
  await page.locator('input[name="name"]').fill('عميل تجريبي');
  await page.locator('input[name="phone"]').fill('0500000000');
  await page.locator('input[name="date"]').fill('2026-06-25');
  await page.locator('textarea[name="notes"]').fill('طلب اختبار');
  await page.locator('form button[type="submit"]').click();
  await expect(page.locator('.form-status')).toContainText('تم حفظ الطلب');
});
