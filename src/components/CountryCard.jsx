import { Link } from 'react-router-dom'

export default function CountryCard({ country }) {
  return (
    <article className="country-card">
      <img src={country.flags.svg} alt={`Drapeau de ${country.name.common}`} />
      <div className="country-card-body">
        <h3>{country.name.common}</h3>
        <p><strong>Région :</strong> {country.region}</p>
        <p><strong>Capitale :</strong> {country.capital?.[0] ?? '–'}</p>
        <p><strong>Population :</strong> {country.population.toLocaleString('fr-FR')}</p>
        <Link to={`/country/${country.cca3}`}>Voir détails</Link>
      </div>
    </article>
  )
}
