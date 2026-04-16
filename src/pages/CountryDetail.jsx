import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchCountryByCode } from '../services/countries'

export default function CountryDetail() {
  const { code } = useParams()
  const [country, setCountry] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    setStatus('loading')
    fetchCountryByCode(code)
      .then((data) => {
        setCountry(data)
        setStatus('success')
      })
      .catch((err) => {
        setError(err.message)
        setStatus('error')
      })
  }, [code])

  if (status === 'loading') {
    return <p className="status-message">Chargement du détail...</p>
  }

  if (status === 'error') {
    return <p className="status-message">Erreur : {error}</p>
  }

  if (!country) {
    return <p className="status-message">Aucun pays trouvé.</p>
  }

  return (
    <div className="country-detail">
      <Link className="back-link" to="/">← Retour à la liste</Link>
      <h2>{country.name.common}</h2>
      <div className="detail-grid">
        <img src={country.flags.svg} alt={`Drapeau de ${country.name.common}`} />
        <div className="detail-info">
          <p><strong>Région :</strong> {country.region}</p>
          <p><strong>Capitale :</strong> {country.capital?.[0] ?? '–'}</p>
          <p><strong>Population :</strong> {country.population.toLocaleString('fr-FR')}</p>
          <p><strong>Code :</strong> {country.cca3}</p>
          <p><strong>Pays frontaliers :</strong> {country.borders?.length ? country.borders.join(', ') : 'Aucun'}</p>
        </div>
      </div>
    </div>
  )
}
