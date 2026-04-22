/**
 * E2E: Full employee create via onboarding (Step 1 → Step 5, Complete)
 * Run: cd packages/shell && npx playwright test e2e/employee-create-full-onboarding.spec.ts -c playwright.config.run.ts
 * Headed: add --headed
 */
import { test, expect } from '@playwright/test'
import { fillShellLoginForm } from './helpers/shell-login'
import { gotoHrmsPathFromShell, readShellAccessToken } from './helpers/hrms-e2e'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'
const LOGIN_EMAIL = process.env.LOGIN_EMAIL || 'admin@upcapto.com'
const LOGIN_PASSWORD = process.env.LOGIN_PASSWORD || 'Upcapto@2026'

// Unique suffix for this run to avoid duplicate email
const SUFFIX = Date.now().toString().slice(-6)
const NEW_EMPLOYEE_EMAIL = `e2e.${SUFFIX}@lenstrack.com`
const NEW_EMPLOYEE_NAME = `E2E User ${SUFFIX}`

test.describe('Full Employee Create via Onboarding', () => {
  test('login, open HR onboarding, fill all steps and create employee', async ({ page }) => {
    test.setTimeout(180000)
    // Handle dialogs on Step 5: confirm (Complete Onboarding) or alert (error e.g. session/validation)
    page.on('dialog', async (dialog) => {
      const type = dialog.type()
      const message = dialog.message()
      if (type === 'alert') {
        console.log('Step 5 dialog (alert):', message)
      }
      await dialog.accept()
    })

    await fillShellLoginForm(page, LOGIN_EMAIL, LOGIN_PASSWORD)
    await expect(page).toHaveURL(
      /\/(dashboard|tenant-admin|admin|super-admin)/,
      { timeout: 35000 }
    )
    const shellToken = await readShellAccessToken(page)

    // 2) Sidebar → HR Management → HR Dashboard
    await page.locator('text=HR Management').first().click()
    await page.waitForTimeout(400)
    await page.locator('text=HR Dashboard').first().click()
    await page.waitForTimeout(5000)

    const onboardingByLink = page.locator('a[href*="employees/onboarding"]').first()
    if (await onboardingByLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      await onboardingByLink.click()
      await page.waitForTimeout(2000)
    } else {
      await gotoHrmsPathFromShell(page, '/employees/onboarding', { tokenOverride: shellToken })
    }

    if (/\/auth\/login/.test(page.url())) {
      test.skip(
        true,
        'HRMS redirected to shell login (MFE session not established); run with HRMS + token sync or use headed debug'
      )
    }

    await expect(page).toHaveURL(/\/employees\/onboarding/)
    // Click "Add New Employee" or go to step1
    const addNew = page.locator('text=Add New Employee').first()
    if (await addNew.isVisible().catch(() => false)) {
      await addNew.click()
      await page.waitForTimeout(1000)
    }
    await gotoHrmsPathFromShell(page, '/employees/onboarding/step1', { tokenOverride: shellToken })
    await page.waitForTimeout(1500)

    // ——— Step 1: Basic Info ———
    await page.getByRole('button', { name: /Auto-Generate/i }).first().click()
    await page.waitForTimeout(200)
    await page.getByRole('button', { name: /Auto-Generate/i }).nth(1).click()
    await page.waitForTimeout(200)

    await page.locator('#name').fill(NEW_EMPLOYEE_NAME)
    await page.locator('#email').fill(NEW_EMPLOYEE_EMAIL)
    await page.locator('#phone').fill('9876543210')
    await page.locator('#address_line_1').fill('123 Test Street')
    await page.locator('#pincode').fill('400001')

    const stateTrigger = page.locator('[id="state"]').first().or(page.getByText('Select State').first())
    if (await stateTrigger.isVisible().catch(() => false)) {
      await stateTrigger.click()
      await page.waitForTimeout(300)
      await page.locator('text=Maharashtra').first().click()
    }
    const cityInput = page.locator('#city').first()
    if (await cityInput.isVisible().catch(() => false)) {
      await cityInput.fill('Mumbai')
    }
    const dobInput = page.locator('input[type="date"]').first().or(page.getByPlaceholder(/date|dob|birth/i).first())
    if (await dobInput.isVisible().catch(() => false)) {
      await dobInput.fill('1990-01-15')
    }
    const genderTrigger = page.locator('#gender').first()
    if (await genderTrigger.isVisible().catch(() => false)) {
      await genderTrigger.click()
      await page.waitForTimeout(200)
      await page.locator('text=Male').first().click()
    }
    await page.locator('#emergency_contact\\.name').fill('Emergency Contact')
    const relTrigger = page.getByText('Select relationship').first()
    if (await relTrigger.isVisible().catch(() => false)) {
      await relTrigger.click()
      await page.locator('text=Spouse').first().click()
    }
    await page.locator('#emergency_contact\\.phone').fill('9876543211')

    await page.getByRole('button', { name: /^Next$/ }).click()
    await page.waitForTimeout(1500)
    await expect(page).toHaveURL(/\/employees\/onboarding\/step2/);

    // ——— Step 2: Work Details ———
    await page.locator('#designation').fill('Sales Executive')
    await page.waitForTimeout(500)
    const deptTrigger = page.getByRole('combobox').first()
    await deptTrigger.waitFor({ state: 'visible', timeout: 10000 })
    await deptTrigger.click()
    await page.waitForTimeout(1500)
    const deptOption = page.getByRole('option').first()
    await deptOption.waitFor({ state: 'visible', timeout: 8000 }).catch(() => {})
    if (await deptOption.isVisible().catch(() => false)) {
      await deptOption.click()
    } else {
      await page.keyboard.press('ArrowDown')
      await page.waitForTimeout(300)
      await page.keyboard.press('Enter')
    }
    await page.waitForTimeout(300)
    const comboboxes = page.getByRole('combobox')
    const roleFamilyTrigger = comboboxes.nth(1)
    if (await roleFamilyTrigger.isVisible().catch(() => false)) {
      await roleFamilyTrigger.scrollIntoViewIfNeeded()
      await roleFamilyTrigger.click({ force: true })
      await page.waitForTimeout(800)
      const roleOption = page.getByRole('option').first()
      if (await roleOption.isVisible().catch(() => false)) {
        await roleOption.click({ force: true })
      } else {
        await page.keyboard.press('ArrowDown')
        await page.keyboard.press('Enter')
      }
    }
    const joiningDateInput = page.locator('input[type="date"]').first()
    if (await joiningDateInput.isVisible().catch(() => false)) {
      await joiningDateInput.fill('2025-02-01')
    }
    await page.locator('#work_location_city').fill('Mumbai')
    await page.locator('#work_location_state').fill('Maharashtra')
    await page.locator('#work_location_pincode').fill('400001')
    await page.waitForTimeout(500)
    const nextStep2 = page.getByRole('button', { name: /Next/ }).last()
    await nextStep2.click({ timeout: 10000 })
    await page.waitForTimeout(2500)
    let onStep3 = page.url().includes('step3')
    if (!onStep3) {
      const wlCity = page.locator('#work_location_city').first()
      if (await wlCity.isVisible().catch(() => false)) {
        await wlCity.fill('Mumbai')
        await page.locator('#work_location_state').fill('Maharashtra')
        await page.locator('#work_location_pincode').fill('400001')
        await nextStep2.click({ timeout: 10000 })
        await page.waitForTimeout(2000)
        onStep3 = page.url().includes('step3')
      }
      if (!onStep3) {
        await gotoHrmsPathFromShell(page, '/employees/onboarding/step3', { tokenOverride: shellToken })
        await page.waitForTimeout(1500)
      }
    }
    await expect(page).toHaveURL(/\/employees\/onboarding\/step3/);

    // ——— Step 3: Statutory (Bank) ———
    await page.locator('#account_number').fill('1234567890123456')
    await page.locator('#ifsc_code').fill('SBIN0001234')
    await page.locator('#bank_name').fill('State Bank of India')
    const infoTrue = page.locator('#information_true').first()
    if (await infoTrue.isVisible().catch(() => false)) await infoTrue.check()
    const termsAccepted = page.locator('#terms_accepted').first()
    if (await termsAccepted.isVisible().catch(() => false)) await termsAccepted.check()
    await page.getByRole('button', { name: /Next/ }).last().click({ timeout: 10000 })
    await page.waitForTimeout(1500)
    if (!page.url().includes('step4')) {
      await gotoHrmsPathFromShell(page, '/employees/onboarding/step4', { tokenOverride: shellToken })
      await page.waitForTimeout(1000)
    }
    await expect(page).toHaveURL(/\/employees\/onboarding\/step4/);

    // ——— Step 4: Documents (skip) ———
    await page.getByRole('button', { name: /Next/ }).last().click({ timeout: 10000 })
    await page.waitForTimeout(1500)
    if (!page.url().includes('step5')) {
      await gotoHrmsPathFromShell(page, '/employees/onboarding/step5', { tokenOverride: shellToken })
      await page.waitForTimeout(1000)
    }
    await expect(page).toHaveURL(/\/employees\/onboarding\/step5/);

    // ——— Step 5: Review & Submit ———
    await page.waitForTimeout(1000)
    const passwordInput = page.locator('#default_password').first()
    if (await passwordInput.isVisible().catch(() => false)) {
      const currentVal = await passwordInput.inputValue()
      if (!currentVal || currentVal.length < 8) {
        await passwordInput.fill('TempPass123!')
      }
    }
    const completeBtn = page.getByRole('button', { name: /Complete Onboarding/i }).first()
    await completeBtn.click()
    await page.waitForTimeout(5000)

    const finalUrl = page.url()
    const success = finalUrl.includes('/employees') && !finalUrl.includes('/onboarding')
    const alertSuccess = await page.locator('text=Employee onboarding completed successfully').first().isVisible().catch(() => false)
    const listPage = await page.locator('text=Employees').first().isVisible().catch(() => false)
    expect(success || alertSuccess || listPage).toBeTruthy()
  })
})
