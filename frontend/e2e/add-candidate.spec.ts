import { test, expect, Page } from '@playwright/test'

async function fillPersonalInfo(page: Page, overrides: Partial<{
  firstName: string; lastName: string; email: string
}> = {}) {
  const { firstName = 'Jane', lastName = 'Doe', email = `jane-${Date.now()}@example.com` } = overrides
  await page.fill('[id="firstName"]', firstName)
  await page.fill('[id="lastName"]', lastName)
  await page.fill('[id="email"]', email)
}

test.describe('Add Candidate form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/candidates/new')
  })

  test('happy path: fill form and see success message', async ({ page }) => {
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')
    await expect(page.getByRole('status')).toContainText(
      'El candidato ha sido añadido exitosamente al sistema.'
    )
  })

  test('submit with empty required fields shows validation errors', async ({ page }) => {
    await page.click('button[type="submit"]')
    const alerts = page.getByRole('alert')
    await expect(alerts.first()).toBeVisible()
    const count = await alerts.count()
    expect(count).toBeGreaterThan(0)
  })

  test('submit with invalid email shows email error', async ({ page }) => {
    await page.fill('[id="firstName"]', 'Jane')
    await page.fill('[id="lastName"]', 'Doe')
    await page.fill('[id="email"]', 'not-an-email')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Introduce un correo electrónico válido')).toBeVisible()
  })

  test('"Añadir otro candidato" resets the form', async ({ page }) => {
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')
    await expect(page.getByRole('status')).toBeVisible()
    await page.click('button:has-text("Añadir otro candidato")')
    await expect(page.locator('[id="firstName"]')).toHaveValue('')
    await expect(page.locator('[id="email"]')).toHaveValue('')
  })

  test('"Volver al Dashboard" navigates to /', async ({ page }) => {
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')
    await expect(page.getByRole('status')).toBeVisible()
    await page.click('button:has-text("Volver al Dashboard")')
    await expect(page).toHaveURL('/')
  })
})
