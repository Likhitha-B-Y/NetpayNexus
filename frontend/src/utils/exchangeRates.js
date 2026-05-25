import { FX_RATES } from '@/data/mockData'

// Primary API: open access, no API key required. It supports INR as a base currency.
// Docs: https://www.exchangerate-api.com/docs/free
const OPEN_ER_API_URL = 'https://open.er-api.com/v6/latest/INR'

// Fallback API. Frankfurter v2 is also no-key, but is kept as secondary because
// browser/network support can vary by environment.
const FRANKFURTER_API_URL = 'https://api.frankfurter.dev/v2/rates'

const CACHE_KEY = 'netpaynexus.exchangeRates.v2'
const CACHE_TTL_MS = 1000 * 60 * 60 // 1 hour
const SUPPORTED_QUOTES = Object.keys(FX_RATES).filter(code => code !== 'INR')

let cachedRates = { ...FX_RATES, INR: 1 }
let cachedMeta = {
  date: null,
  source: 'fallback',
  updatedAt: null,
  error: null,
}

function normaliseRates(rates = {}) {
  return {
    INR: 1,
    ...SUPPORTED_QUOTES.reduce((acc, code) => {
      const value = Number(rates[code])
      acc[code] = Number.isFinite(value) && value > 0 ? value : FX_RATES[code]
      return acc
    }, {}),
  }
}

function readLocalCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    const age = Date.now() - Number(parsed.savedAt ?? 0)
    if (age > CACHE_TTL_MS || !parsed.rates) return null

    return parsed
  } catch {
    return null
  }
}

function writeLocalCache(state) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...state, savedAt: Date.now() }))
  } catch {
    // Ignore private browsing / storage permission errors.
  }
}

export function getFallbackRates() {
  return { ...FX_RATES, INR: 1 }
}

export function getCachedExchangeState() {
  const stored = readLocalCache()
  if (stored?.rates) {
    cachedRates = { ...stored.rates, INR: 1 }
    cachedMeta = {
      date: stored.date ?? null,
      source: stored.source ?? 'cached live rates',
      updatedAt: stored.updatedAt ?? null,
      error: null,
    }
  }

  return {
    rates: { ...cachedRates },
    ...cachedMeta,
  }
}

async function fetchFromOpenExchangeRateApi() {
  const response = await fetch(`${OPEN_ER_API_URL}?t=${Date.now()}`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`ExchangeRate-API request failed (${response.status})`)
  }

  const data = await response.json()
  if (data?.result !== 'success' || !data?.rates) {
    throw new Error(data?.['error-type'] || 'Invalid ExchangeRate-API response')
  }

  return {
    rates: normaliseRates(data.rates),
    date: data.time_last_update_utc ?? data.time_last_update_unix ?? null,
    source: 'ExchangeRate-API live rates',
  }
}

async function fetchFromFrankfurter() {
  const url = `${FRANKFURTER_API_URL}?base=INR&quotes=${SUPPORTED_QUOTES.join(',')}&t=${Date.now()}`
  const response = await fetch(url, { cache: 'no-store' })

  if (!response.ok) {
    throw new Error(`Frankfurter request failed (${response.status})`)
  }

  const data = await response.json()
  if (!data?.rates) {
    throw new Error('Invalid Frankfurter response')
  }

  return {
    rates: normaliseRates(data.rates),
    date: data.date ?? null,
    source: 'Frankfurter API live rates',
  }
}

export async function fetchLatestExchangeRates({ force = false } = {}) {
  const stored = !force ? readLocalCache() : null
  if (stored?.rates) {
    cachedRates = { ...stored.rates, INR: 1 }
    cachedMeta = {
      date: stored.date ?? null,
      source: `${stored.source ?? 'live rates'} (cached)`,
      updatedAt: stored.updatedAt ?? null,
      error: null,
    }
    return getCachedExchangeState()
  }

  try {
    const live = await fetchFromOpenExchangeRateApi()

    cachedRates = live.rates
    cachedMeta = {
      date: live.date,
      source: live.source,
      updatedAt: new Date().toISOString(),
      error: null,
    }

    writeLocalCache({ rates: cachedRates, ...cachedMeta })
    return getCachedExchangeState()
  } catch (primaryError) {
    try {
      const live = await fetchFromFrankfurter()

      cachedRates = live.rates
      cachedMeta = {
        date: live.date,
        source: live.source,
        updatedAt: new Date().toISOString(),
        error: null,
      }

      writeLocalCache({ rates: cachedRates, ...cachedMeta })
      return getCachedExchangeState()
    } catch (secondaryError) {
      cachedRates = { ...FX_RATES, INR: 1 }
      cachedMeta = {
        source: 'fallback',
        date: null,
        updatedAt: new Date().toISOString(),
        error: `${primaryError.message}; ${secondaryError.message}`,
      }

      return getCachedExchangeState()
    }
  }
}

export function convertCurrencyLive(amountINR, targetCode, rates = cachedRates) {
  const rate = Number(rates[targetCode] ?? 1)
  return Math.round(Number(amountINR) * rate)
}
