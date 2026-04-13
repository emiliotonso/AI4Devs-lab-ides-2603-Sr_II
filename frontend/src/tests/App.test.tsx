import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

test('renders DashboardPage on root route', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  )
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/panel de reclutamiento/i)
})

test('renders AddCandidatePage heading on /candidates/new route', () => {
  render(
    <MemoryRouter initialEntries={['/candidates/new']}>
      <App />
    </MemoryRouter>
  )
  expect(screen.getByRole('heading', { name: /Añadir Candidato/i })).toBeInTheDocument()
})
