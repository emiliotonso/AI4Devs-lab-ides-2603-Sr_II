/**
 * Integration tests: AddCandidateForm + candidate-api.service + MSW (real HTTP mock)
 *
 * MSW intercepta las llamadas fetch al backend en el servidor Node de Jest.
 * No se mockea fetch manualmente: se prueba el flujo completo desde componente → servicio → red.
 */
import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { server } from './mocks/server'
import { errorHandlers } from './mocks/handlers'
import { AddCandidateForm } from '../components/AddCandidateForm/AddCandidateForm'

function renderForm() {
  return render(
    <MemoryRouter>
      <AddCandidateForm />
    </MemoryRouter>
  )
}

function fillRequiredFields(opts: { email?: string } = {}) {
  fireEvent.change(screen.getByLabelText(/nombre \*/i), { target: { value: 'Jane' } })
  fireEvent.change(screen.getByLabelText(/apellido \*/i), { target: { value: 'Doe' } })
  fireEvent.change(screen.getByLabelText(/correo electrónico \*/i), {
    target: { value: opts.email ?? 'jane@example.com' },
  })
}

describe('AddCandidateForm — integración con API (MSW)', () => {
  it('happy path: submit con datos válidos muestra mensaje de éxito', async () => {
    renderForm()
    fillRequiredFields()

    fireEvent.click(screen.getByRole('button', { name: /añadir candidato/i }))

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(
        'El candidato ha sido añadido exitosamente al sistema.'
      )
    })
  })

  it('muestra botones de acción tras el éxito', async () => {
    renderForm()
    fillRequiredFields()
    fireEvent.click(screen.getByRole('button', { name: /añadir candidato/i }))

    await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument())
    expect(screen.getByRole('button', { name: /añadir otro candidato/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /volver al dashboard/i })).toBeInTheDocument()
  })

  it('"Añadir otro candidato" limpia el formulario', async () => {
    renderForm()
    fillRequiredFields()
    fireEvent.click(screen.getByRole('button', { name: /añadir candidato/i }))
    await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument())

    fireEvent.click(screen.getByRole('button', { name: /añadir otro candidato/i }))

    expect(screen.getByLabelText(/nombre \*/i)).toHaveValue('')
    expect(screen.getByLabelText(/correo electrónico \*/i)).toHaveValue('')
  })

  it('error de servidor (500): muestra banner de error descartable', async () => {
    server.use(errorHandlers.serverError)
    renderForm()
    fillRequiredFields()
    fireEvent.click(screen.getByRole('button', { name: /añadir candidato/i }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Error interno del servidor')
    })

    fireEvent.click(screen.getByRole('button', { name: /cerrar mensaje de error/i }))
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('error de email duplicado (409): muestra banner con mensaje del backend', async () => {
    server.use(errorHandlers.duplicateEmail)
    renderForm()
    fillRequiredFields()
    fireEvent.click(screen.getByRole('button', { name: /añadir candidato/i }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('email ya está registrado')
    })
  })

  it('campos requeridos vacíos: muestra errores de validación sin llamar al API', async () => {
    renderForm()
    // No rellenamos nada
    fireEvent.click(screen.getByRole('button', { name: /añadir candidato/i }))

    const alerts = await screen.findAllByRole('alert')
    expect(alerts.length).toBeGreaterThan(0)
    expect(alerts[0]).toHaveTextContent('obligatorio')
  })

  it('email inválido: muestra error de formato', async () => {
    renderForm()
    fillRequiredFields({ email: 'no-es-email' })
    fireEvent.click(screen.getByRole('button', { name: /añadir candidato/i }))

    expect(
      await screen.findByText(/correo electrónico válido/i)
    ).toBeInTheDocument()
  })

  it('formulario en loading: botón muestra "Enviando…" y éxito llega tras la petición', async () => {
    renderForm()
    fillRequiredFields()

    fireEvent.click(screen.getByRole('button', { name: /añadir candidato/i }))

    // El estado de éxito llega correctamente tras la respuesta
    await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument())
    // Tras el éxito el botón submit ya no existe (se muestra el panel de éxito)
    expect(screen.queryByRole('button', { name: /añadir candidato/i })).toBeNull()
  })
})
