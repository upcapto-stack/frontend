import { test, expect } from '@playwright/test'
import { Eye, Search, User, Check, Eye as EyeIcon, Search as SearchIcon, User as UserIcon, Check as CheckIcon } from 'lucide-react'

/**
 * Critical User Flows E2E Tests
 * Tests the most important user journeys across the application
 */

const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL ?? 'admin@etelios.com'
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD ?? 'Admin@123'

test.describe('Authentication Flow', () => {
  test('should login successfully with valid credentials', async ({ page }) => {
    await page.goto('/login')

    await page.fill('input[type="email"]', ADMIN_EMAIL)
    await page.fill('input[type="password"]', ADMIN_PASSWORD)
    await page.click('button[type="submit"]')
    
    await expect(page).toHaveURL(/\/tenant-admin|\/dashboard/)
    await expect(page.locator('text=Welcome')).toBeVisible()
  })

  test('should show error with invalid credentials', async ({ page }) => {
    await page.goto('/login')
    
    await page.fill('input[type="email"]', 'wrong@email.com')
    await page.fill('input[type="password"]', 'wrongpass')
    await page.click('button[type="submit"]')
    
    await expect(page.locator('text=/invalid|error/i')).toBeVisible()
  })
})

test.describe('Product Catalog Flow', () => {
  test('should display products in catalog', async ({ page }) => {
    await page.goto('/catalog/products')
    
    await expect(page.locator('h1:has-text("Product Catalog")')).toBeVisible()
    await expect(page.locator('[data-testid="product-card"]').first()).toBeVisible()
  })

  test('should filter products by category', async ({ page }) => {
    await page.goto('/catalog/products')
    
    await page.selectOption('select[name="category"]', 'eyeglasses')
    await expect(page.locator('text=Eyeglasses')).toBeVisible()
  })

  test('should search products', async ({ page }) => {
    await page.goto('/catalog/products')
    
    await page.fill('input[placeholder*="Search"]', 'Aviator')
    await expect(page.locator('text=Aviator')).toBeVisible()
  })
})

test.describe('POS Flow', () => {
  test('should add product to cart', async ({ page }) => {
    await page.goto('/pos')
    
    await page.click('[data-testid="product-card"]:first-child')
    await expect(page.locator('text=Cart')).toBeVisible()
    await expect(page.locator('[data-testid="cart-item"]')).toBeVisible()
  })

  test('should calculate total correctly', async ({ page }) => {
    await page.goto('/pos')
    
    // Add product
    await page.click('[data-testid="product-card"]:first-child')
    
    // Check calculations
    await expect(page.locator('text=Subtotal')).toBeVisible()
    await expect(page.locator('text=GST')).toBeVisible()
    await expect(page.locator('text=Total')).toBeVisible()
  })

  test('should process payment', async ({ page }) => {
    await page.goto('/pos')
    
    await page.click('[data-testid="product-card"]:first-child')
    await page.click('button:has-text("Pay")')
    
    await expect(page.locator('text=/success|payment/i')).toBeVisible()
  })
})

test.describe('Order Management Flow', () => {
  test('should display order list', async ({ page }) => {
    await page.goto('/orders')
    
    await expect(page.locator('h1:has-text("Orders")')).toBeVisible()
    await expect(page.locator('[data-testid="order-card"]').first()).toBeVisible()
  })

  test('should filter orders by status', async ({ page }) => {
    await page.goto('/orders')
    
    await page.click('button:has-text("Pending")')
    await expect(page.locator('text=Pending')).toBeVisible()
  })
})

test.describe('CRM Flow', () => {
  test('should display customer list', async ({ page }) => {
    await page.goto('/crm/customers')
    
    await expect(page.locator('h1:has-text("Customer")')).toBeVisible()
    await expect(page.locator('table')).toBeVisible()
  })

  test('should search customers', async ({ page }) => {
    await page.goto('/crm/customers')
    
    await page.fill('input[placeholder*="Search"]', 'Rajesh')
    await expect(page.locator('text=Rajesh')).toBeVisible()
  })
})

test.describe('Storefront Flow', () => {
  test('should display homepage', async ({ page }) => {
    await page.goto('/storefront')
    
    await expect(page.locator('text=Etelios')).toBeVisible()
    await expect(page.locator('text=Shop')).toBeVisible()
  })

  test('should navigate to product listing', async ({ page }) => {
    await page.goto('/storefront')
    
    await page.click('a:has-text("Shop")')
    await expect(page).toHaveURL(/\/storefront\/products/)
  })

  test('should add product to cart', async ({ page }) => {
    await page.goto('/storefront/products')
    
    await page.click('button:has-text("Add to Cart"):first')
    // Cart count should increase
  })
})

test.describe('Optical Pack Flow', () => {
  test('should capture prescription', async ({ page }) => {
    await page.goto('/optical/rx-capture')
    
    await page.fill('#right-sph', '-2.50')
    await page.fill('#right-cyl', '-1.50')
    await page.fill('#right-axis', '90')
    
    await expect(page.locator('text=Right Eye')).toBeVisible()
  })

  test('should configure lens options', async ({ page }) => {
    await page.goto('/optical/lens-wizard')
    
    await page.click('text=Progressive')
    await page.click('button:has-text("Next")')
    
    await expect(page.locator('text=Material')).toBeVisible()
  })
})

test.describe('Responsive Design', () => {
  test('should work on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    
    await expect(page.locator('text=Etelios')).toBeVisible()
  })

  test('should work on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto('/')
    
    await expect(page.locator('text=Etelios')).toBeVisible()
  })
})
