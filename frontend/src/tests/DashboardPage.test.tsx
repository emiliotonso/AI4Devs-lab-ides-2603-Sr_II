import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { DashboardPage } from '../pages/DashboardPage'

function renderDashboard() {
  return render(
    <MemoryRouter>
      <DashboardPage />
    </MemoryRouter>
  )
}

describe('DashboardPage', () => {
  it('renderiza el título del dashboard', () => {
    renderDashboard()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/panel de reclutamiento/i)
  })

  it('renderiza el botón Añadir Candidato', () => {
    renderDashboard()
    expect(screen.getByRole('button', { name: /añadir candidato/i })).toBeInTheDocument()
  })

  it('el enlace apunta a /candidates/new', () => {
    renderDashboard()
    const link = screen.getByRole('button', { name: /añadir candidato/i })
    expect(link).toHaveAttribute('href', '/candidates/new')
  })

  it('muestra el contador de candidatos cargado desde la API', async () => {
    renderDashboard()
    // mientras carga muestra "…"
    expect(screen.getAllByText('…').length).toBeGreaterThan(0)
    // tras la respuesta MSW (totalCandidates: 0) muestra el número
    await waitFor(() => expect(screen.getByText('0')).toBeInTheDocument())
  })
})
