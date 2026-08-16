import { test, expect } from '@playwright/test';

test.describe('Student End-to-End Core Journeys', () => {

  test('Student can log in, view courses, submit assignment, and scan QR code', async ({ page }) => {
    // 1. Visit Login Page
    await page.goto('http://localhost:3000/login');
    await expect(page).toHaveTitle(/EduPortal Pro/);

    // 2. Perform Login as Student
    await page.fill('input[type="email"]', 'student@eduportal.com');
    await page.fill('input[type="password"]', 'Password123!');
    await page.click('button[type="submit"]');

    // 3. Verify MFA Modal and Proceed
    await page.fill('input[placeholder="123456"]', '123456');
    await page.click('button:has-text("Verify Code")');

    // 4. Verify Student Dashboard
    await expect(page).toHaveURL('http://localhost:3000/student/dashboard');
    await expect(page.locator('h1')).toContainText('Welcome back, Alex!');

    // 5. Navigate to Assignments & Perform Submission
    await page.click('a:has-text("Assignments")');
    await expect(page).toHaveURL('http://localhost:3000/student/assignments');
    await page.click('h3:has-text("Assignment 1")');

    await page.fill('textarea', 'Here is my complete implementation of the Raft consensus cluster with heartbeats.');
    await page.click('button:has-text("Submit Assignment & Run AI Audit")');

    // 6. Verify Plagiarism & Quality Audit Modal
    await expect(page.locator('h3:has-text("AI Plagiarism & Quality Audit")')).toBeVisible();
    await page.click('button:has-text("Done")');

    // 7. Test Attendance Scanner Modal
    await page.click('a:has-text("Attendance")');
    await page.click('button:has-text("Scan Class QR Code")');
    await expect(page.locator('h3:has-text("Scan Class QR Code")')).toBeVisible();
  });

});
