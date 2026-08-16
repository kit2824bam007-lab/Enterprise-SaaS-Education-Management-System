import { test, expect } from '@playwright/test';

test.describe('Teacher End-to-End Journeys', () => {

  test('Teacher can grade submission with rubric and launch live QR code', async ({ page }) => {
    // 1. Log in as Teacher
    await page.goto('http://localhost:3000/login');
    await page.fill('input[type="email"]', 'teacher@eduportal.com');
    await page.fill('input[type="password"]', 'Password123!');
    await page.click('button[type="submit"]');

    // 2. Verify Teacher Dashboard
    await expect(page).toHaveURL('http://localhost:3000/teacher/dashboard');
    await expect(page.locator('h1')).toContainText('Welcome back, Dr. Chen!');

    // 3. Open Grading Suite & Submit Rubric Scores
    await page.click('a:has-text("Grading Suite")');
    await expect(page.locator('h1')).toContainText('Side-by-Side Grading Suite');

    await page.click('button:has-text("Save & Publish Grade")');
    await expect(page.locator('h3:has-text("Grade Published!")')).toBeVisible();

    // 4. Launch Dynamic QR Display Modal
    await page.click('a:has-text("Attendance & QR")');
    await page.click('button:has-text("Launch Live Class QR Display")');
    await expect(page.locator('h3:has-text("CS-401 Live Attendance Check-in")')).toBeVisible();
  });

});
