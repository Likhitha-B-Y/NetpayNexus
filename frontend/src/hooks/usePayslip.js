import { useState, useCallback } from 'react'
import { apiGetPayslip } from '@/utils/api'

/**
 * usePayslip — hook for generating and displaying payslips.
 *
 * Usage:
 *   const { payslip, loading, generate, clear } = usePayslip()
 *   await generate(empId, 'USD')
 */
export function usePayslip() {
  const [payslip, setPayslip] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  const generate = useCallback(async (empId, currency = 'INR') => {
    setLoading(true)
    setError(null)
    try {
      const data = await apiGetPayslip(empId, currency)
      setPayslip(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const clear = useCallback(() => {
    setPayslip(null)
    setError(null)
  }, [])

  return { payslip, loading, error, generate, clear }
}
