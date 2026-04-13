import React from 'react'
import { Link } from 'react-router-dom'
import { AddCandidateForm } from '../components/AddCandidateForm/AddCandidateForm'

export function AddCandidatePage() {
  return (
    <>
      <nav aria-label="Miga de pan" style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
        <Link to="/" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Dashboard</Link>
        <span aria-hidden="true"> / </span>
        <span>Añadir candidato</span>
      </nav>
      <AddCandidateForm />
    </>
  )
}
