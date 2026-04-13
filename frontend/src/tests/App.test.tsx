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
  expect(screen.getByText(/Dashboard/i)).toBeInTheDocument()
})

test('renders AddCandidatePage heading on /candidates/new route', () => {
  render(
    <MemoryRouter initialEntries={['/candidates/new']}>
      <App />
    </MemoryRouter>
  )
  expect(screen.getByRole('heading', { name: /Añadir Candidato/i })).toBeInTheDocument()
})
