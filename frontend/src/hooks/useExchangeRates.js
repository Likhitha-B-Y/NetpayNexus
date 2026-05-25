import { useCallback, useEffect, useState } from 'react'
import { fetchLatestExchangeRates, getCachedExchangeState } from '@/utils/exchangeRates'

export function useExchangeRates() {
  const [exchange, setExchange] = useState(getCachedExchangeState())
  const [loading, setLoading] = useState(false)

  const refresh = useCallback(async (force = false) => {
    setLoading(true)
    const latest = await fetchLatestExchangeRates({ force })
    setExchange(latest)
    setLoading(false)
    return latest
  }, [])

  useEffect(() => {
    let ignore = false

    async function loadRates() {
      setLoading(true)
      const latest = await fetchLatestExchangeRates()
      if (!ignore) {
        setExchange(latest)
        setLoading(false)
      }
    }

    loadRates()

    return () => {
      ignore = true
    }
  }, [])

  return { ...exchange, loading, refresh }
}
