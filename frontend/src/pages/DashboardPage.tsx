import React from 'react'
import { Link } from 'react-router-dom'

export function DashboardPage() {
  return (
    <main>
      <h1>LTI — Sistema de Seguimiento de Talento</h1>
      <section>
        <Link to="/candidates/new" role="button" style={{ display: 'inline-block', padding: '0.75rem 1.5rem', background: '#1d4ed8', color: '#fff', borderRadius: '0.375rem', textDecoration: 'none', fontWeight: 'bold' }}>
          Añadir Candidato
        </Link>
      </section>
    </main>
  )
}
