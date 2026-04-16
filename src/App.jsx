import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CountryDetail from './pages/CountryDetail'
import './App.css'

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>COUNTRIES</h1>
          <p>Explorer les pays du monde avec recherche, filtre et page détail.</p>
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/country/:code" element={<CountryDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
