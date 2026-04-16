import { useEffect, useMemo, useState } from 'react'
import { fetchAllCountries } from '../services/countries'
import CountryCard from '../components/CountryCard'

const REGIONS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania']

export default function HomePage() {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    setStatus('loading')
    fetchAllCountries()
      .then((data) => {
        setCountries(data)
        setStatus('success')
      })
      .catch((err) => {
        setError(err.message)
        setStatus('error')
      })
  }, [])

  const filteredCountries = useMemo(() => {
    return countries
      .filter((country) => {
        if (region && country.region !== region) {
          return false
        }
        const searchValue = search.trim().toLowerCase()
        if (!searchValue) {
          return true
        }
        return country.name.common.toLowerCase().includes(searchValue)
      })
      .sort((a, b) => a.name.common.localeCompare(b.name.common, 'fr'))
  }, [countries, region, search])

  return (
    <div>
      <div className="page-title">
        <div>
          <h2>Explorer les pays</h2>
          <p>Rechercher un pays et filtrer par région. Cliquez sur une carte pour afficher les détails.</p>
        </div>
      </div>

      <div className="controls">
        <input
          type="search"
          placeholder="Rechercher un pays..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="">Toutes les régions</option>
          {REGIONS.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      {status === 'loading' && <p className="status-message">Chargement des pays...</p>}
      {status === 'error' && <p className="status-message">Erreur : {error}</p>}
      {status === 'success' && (
        <section className="country-grid">
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))
          ) : (
            <p className="status-message">Aucun pays trouvé avec ces critères.</p>
          )}
        </section>
      )}
    </div>
  )
}
