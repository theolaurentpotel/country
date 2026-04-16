const BASE_URL = 'https://restcountries.com/v3.1'
const FIELDS = 'name,cca3,flags,capital,region,population,borders'

async function fetchJson(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Impossible de charger les données des pays.')
  }
  return response.json()
}

export async function fetchAllCountries() {
  return fetchJson(`${BASE_URL}/all?fields=${FIELDS}`)
}

export async function fetchCountryByCode(code) {
  const data = await fetchJson(`${BASE_URL}/alpha/${encodeURIComponent(code)}?fields=${FIELDS}`)
  return Array.isArray(data) ? data[0] : data
}
