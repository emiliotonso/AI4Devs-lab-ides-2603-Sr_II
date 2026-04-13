import React from 'react'
import { Link } from 'react-router-dom'
import './DashboardPage.css'

export function DashboardPage() {
  return (
    <div className="dashboard-hero">
      <h1 className="dashboard-heading">Panel de Reclutamiento</h1>
      <p className="dashboard-subtitle">
        Gestiona candidatos y procesos de selección desde un solo lugar.
      </p>
      <div className="dashboard-actions">
        <Link to="/candidates/new" role="button" className="btn btn-primary btn-lg">
          + Añadir Candidato
        </Link>
      </div>

      <div className="dashboard-card-grid">
        <div className="dashboard-stat-card">
          <p className="dashboard-stat-label">Candidatos registrados</p>
          <p className="dashboard-stat-value">—</p>
        </div>
        <div className="dashboard-stat-card">
          <p className="dashboard-stat-label">Procesos activos</p>
          <p className="dashboard-stat-value">—</p>
        </div>
        <div className="dashboard-stat-card">
          <p className="dashboard-stat-label">Contratados este mes</p>
          <p className="dashboard-stat-value">—</p>
        </div>
      </div>
    </div>
  )
}
