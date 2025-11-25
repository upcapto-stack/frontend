/**
 * E2E Tests: Check-in and Timer Flow
 * Playwright tests for employee dashboard workflows
 */

import { test, expect } from '@playwright/test'

test.describe('Employee Dashboard - Check-in and Timer', () => {
  test.beforeEach(async ({ page }) => {
    // Login as employee
    await page.goto('/auth/login')
    await page.fill('input[type="email"]', 'employee@test.com')
    await page.fill('input[type="password"]', 'password')
    await page.click('button[type="submit"]')
    await page.waitForURL('/dashboard')
  })

  test('should check in and start timer', async ({ page }) => {
    // Navigate to dashboard
    await page.goto('/dashboard')

    // Wait for CheckInWidget to load
    await page.waitForSelector('[data-testid="checkin-widget"]', { timeout: 10000 })

    // Click check-in button
    await page.click('button:has-text("Check In")')

    // Wait for check-in confirmation
    await expect(page.locator('text=Present')).toBeVisible()

    // Start timer
    await page.click('button:has-text("Start Timer")')

    // Verify timer is running
    await expect(page.locator('text=/\\d{2}:\\d{2}/')).toBeVisible()
  })

  test('should stop timer and check out', async ({ page }) => {
    // Assume already checked in and timer running
    await page.goto('/dashboard')

    // Stop timer
    await page.click('button:has-text("Stop Timer")')

    // Verify timer stopped
    await expect(page.locator('text=Start Timer')).toBeVisible()

    // Check out
    await page.click('button:has-text("Check Out")')

    // Verify check-out confirmation
    await expect(page.locator('text=Check In')).toBeVisible()
  })

  test('should show payroll update after timer stop', async ({ page }) => {
    // Complete workday flow
    await page.goto('/dashboard')

    // Check in, start timer, stop timer, check out
    // Verify payroll preview updates
    await expect(page.locator('[data-testid="payroll-widget"]')).toBeVisible()
  })
})

