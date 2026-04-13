import { test, expect, Page } from '@playwright/test'

const API_URL = 'http://localhost:3010'

// ── Helpers ────────────────────────────────────────────────────────────────

async function mockApiSuccess(page: Page) {
  await page.route(`${API_URL}/candidates`, (route) =>
    route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({
        id: 1,
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane@example.com',
        phone: null,
        address: null,
        cvFilePath: null,
        education: [],
        workExperience: [],
      }),
    })
  )
}

async function mockApiError(page: Page, status: number, body: object) {
  await page.route(`${API_URL}/candidates`, (route) =>
    route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(body),
    })
  )
}

async function fillPersonalInfo(
  page: Page,
  opts: { firstName?: string; lastName?: string; email?: string } = {}
) {
  const { firstName = 'Jane', lastName = 'Doe', email = `jane-${Date.now()}@example.com` } = opts
  await page.fill('[id="firstName"]', firstName)
  await page.fill('[id="lastName"]', lastName)
  await page.fill('[id="email"]', email)
}

// ── Tests ──────────────────────────────────────────────────────────────────

test.describe('Add Candidate — flujo completo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/candidates/new')
  })

  test('happy path: formulario completo → mensaje de éxito', async ({ page }) => {
    await mockApiSuccess(page)
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')

    await expect(page.getByRole('status')).toContainText(
      'El candidato ha sido añadido exitosamente al sistema.'
    )
  })

  test('submit con campos requeridos vacíos → errores de validación visibles', async ({ page }) => {
    await page.click('button[type="submit"]')

    const alerts = page.getByRole('alert')
    await expect(alerts.first()).toBeVisible()
    const count = await alerts.count()
    expect(count).toBeGreaterThan(0)
  })

  test('email inválido → error en campo email', async ({ page }) => {
    await page.fill('[id="firstName"]', 'Jane')
    await page.fill('[id="lastName"]', 'Doe')
    await page.fill('[id="email"]', 'not-an-email')
    await page.click('button[type="submit"]')

    await expect(page.getByText('Introduce un correo electrónico válido')).toBeVisible()
  })

  test('"Añadir otro candidato" limpia el formulario', async ({ page }) => {
    await mockApiSuccess(page)
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')
    await expect(page.getByRole('status')).toBeVisible()

    await page.click('button:has-text("Añadir otro candidato")')

    await expect(page.locator('[id="firstName"]')).toHaveValue('')
    await expect(page.locator('[id="email"]')).toHaveValue('')
  })

  test('"Volver al Dashboard" navega a /', async ({ page }) => {
    await mockApiSuccess(page)
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')
    await expect(page.getByRole('status')).toBeVisible()

    await page.click('button:has-text("Volver al Dashboard")')

    await expect(page).toHaveURL('/')
  })

  test('error de servidor 500 → banner de error visible', async ({ page }) => {
    await mockApiError(page, 500, { error: 'Error interno del servidor.' })
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')

    await expect(page.getByRole('alert')).toContainText('Error interno del servidor')
  })

  test('email duplicado 409 → banner de error con mensaje', async ({ page }) => {
    await mockApiError(page, 409, { error: 'El email ya está registrado en el sistema.' })
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')

    await expect(page.getByRole('alert')).toContainText('email ya está registrado')
  })

  test('banner de error es descartable', async ({ page }) => {
    await mockApiError(page, 500, { error: 'Error interno del servidor.' })
    await fillPersonalInfo(page)
    await page.click('button[type="submit"]')
    await expect(page.getByRole('alert')).toBeVisible()

    await page.click('[aria-label="Cerrar mensaje de error"]')

    await expect(page.getByRole('alert')).not.toBeVisible()
  })

  test('dashboard muestra botón Añadir Candidato que navega al formulario', async ({ page }) => {
    await page.goto('/')
    await page.click('[role="button"]:has-text("Añadir Candidato")')
    await expect(page).toHaveURL('/candidates/new')
    await expect(page.getByRole('heading', { name: /añadir candidato/i })).toBeVisible()
  })
})

test.describe('Add Candidate — accesibilidad', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/candidates/new')
  })

  test('todos los inputs tienen label visible', async ({ page }) => {
    const inputs = page.locator('input:not([type="file"]):not([type="hidden"])')
    for (const input of await inputs.all()) {
      const id = await input.getAttribute('id')
      if (id) {
        const label = page.locator(`label[for="${id}"]`)
        await expect(label).toBeVisible()
      }
    }
  })

  test('errores de validación tienen role=alert', async ({ page }) => {
    await page.click('button[type="submit"]')
    const alerts = page.getByRole('alert')
    await expect(alerts.first()).toBeVisible()
  })

  test('formulario es navegable por teclado', async ({ page }) => {
    await page.keyboard.press('Tab')
    const focused = await page.evaluate(() => document.activeElement?.tagName)
    expect(['INPUT', 'BUTTON', 'A', 'TEXTAREA']).toContain(focused)
  })
})

test.describe('Add Candidate — secciones dinámicas', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/candidates/new')
  })

  test('añadir y eliminar formación académica', async ({ page }) => {
    await page.click('button:has-text("Añadir formación")')
    await expect(page.locator('[data-testid="education-entry-0"]')).toBeVisible()

    await page.click('[aria-label="Eliminar formación 1"]')
    await expect(page.locator('[data-testid="education-entry-0"]')).not.toBeVisible()
  })

  test('añadir y eliminar experiencia laboral', async ({ page }) => {
    await page.click('button:has-text("Añadir experiencia")')
    await expect(page.locator('[data-testid="work-experience-entry-0"]')).toBeVisible()

    await page.click('[aria-label="Eliminar experiencia 1"]')
    await expect(page.locator('[data-testid="work-experience-entry-0"]')).not.toBeVisible()
  })
})
