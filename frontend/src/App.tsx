import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { DashboardPage } from './pages/DashboardPage'
import { AddCandidatePage } from './pages/AddCandidatePage'
import './App.css'

export default function App() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="app-header-inner">
          <Link to="/" className="app-header-logo">LTI</Link>
          <span className="app-header-subtitle">Sistema de Seguimiento de Talento</span>
        </div>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/candidates/new" element={<AddCandidatePage />} />
        </Routes>
      </main>
    </div>
  )
}
