import React, { useState } from 'react'
import { Modal } from './Modal'
import { buildPayrollSummary, formatINR, formatCurrency } from '@/utils/payroll'
import { downloadPayslipPdf } from '@/utils/payslipPdf'
import { FX_RATES } from '@/data/mockData'
import { Download, Printer } from 'lucide-react'
import { useExchangeRates } from '@/hooks/useExchangeRates'

const CURRENCIES = Object.keys(FX_RATES)

export function PayslipModal({ employee, onClose }) {
  const [currency, setCurrency] = useState('INR')
  const exchange = useExchangeRates()
  const s = buildPayrollSummary(employee, currency, exchange.rates)

  const rows = [
    { label: 'Basic Salary',      value: formatINR(employee.basic),    color: 'text-dark-100' },
    { label: 'Bonus',             value: formatINR(employee.bonus),    color: 'text-dark-100' },
    { label: 'Gross Salary',      value: formatINR(s.gross),           color: 'text-dark-50 font-semibold' },
    { label: 'Tax Deducted',      value: `− ${formatINR(s.tax)}`,      color: 'text-danger'   },
    { label: 'Absence Deduction', value: `− ${formatINR(s.deduction)}`, color: 'text-warning' },
  ]

  return (
    <Modal title={`Payslip — ${s.period}`} onClose={onClose} width="max-w-lg">
      {/* Employee header */}
      <div className="flex items-start justify-between pb-4 border-b border-dark-500 mb-4">
        <div>
          <p className="font-display font-bold text-base text-dark-50">{employee.name}</p>
          <p className="text-xs text-dark-300 mt-0.5">
            {employee.id} &middot; {employee.dept} &middot; {employee.country}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-dark-300">Attendance</p>
          <p className="font-display font-bold text-accent">
            {s.daysPresent}/{s.totalDays} days
          </p>
        </div>
      </div>

      {/* Currency switcher */}
      <div className="flex gap-2 mb-4">
        {CURRENCIES.map(c => (
          <button
            key={c}
            onClick={() => setCurrency(c)}
            className={`px-3 py-1 rounded-lg text-xs font-bold font-display transition-all ${
              currency === c
                ? 'bg-accent text-white shadow-glow-sm'
                : 'bg-dark-600 text-dark-300 hover:text-dark-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Breakdown rows */}
      <div className="space-y-0.5 mb-4">
        {rows.map(({ label, value, color }) => (
          <div key={label} className="flex justify-between py-2.5 border-b border-dark-600/50 last:border-0">
            <span className="text-sm text-dark-300">{label}</span>
            <span className={`text-sm font-medium ${color}`}>{value}</span>
          </div>
        ))}
      </div>

      {/* Net salary highlight */}
      <div className="bg-dark-600 rounded-xl p-4 flex items-center justify-between mb-3">
        <span className="font-display font-bold text-sm text-dark-50">Net Salary (INR)</span>
        <span className="font-display font-extrabold text-xl text-success">
          {formatINR(s.netINR)}
        </span>
      </div>

      {/* Converted amount */}
      {currency !== 'INR' && (
        <div className="bg-success/10 border border-success/20 rounded-xl px-4 py-3 flex items-center justify-between mb-4">
          <span className="font-display font-bold text-sm text-dark-50">
            Net Salary ({currency})
          </span>
          <span className="font-display font-extrabold text-lg text-success">
            {exchange.loading ? 'Updating...' : formatCurrency(s.netConverted, currency)}
          </span>
        </div>
      )}

      {/* Footer note */}
      <p className="text-center text-[11px] text-dark-300 mb-4">
        {exchange.source?.includes('live rates')
          ? `Live exchange rates${exchange.date ? ` · Rate date: ${exchange.date}` : ''}`
          : `Using fallback exchange rates${exchange.error ? ` · ${exchange.error}` : ''}`}
        <br />
        System generated document · No signature required
      </p>

      {/* Actions */}
      <div className="flex gap-3">
        <button className="btn btn-secondary flex-1 gap-2" onClick={onClose}>
          <Printer size={14} /> Print
        </button>
        <button
          className="btn btn-primary flex-1 gap-2"
          onClick={() => downloadPayslipPdf(employee, currency, exchange.rates, exchange)}
        >
          <Download size={14} /> Download PDF
        </button>
      </div>
    </Modal>
  )
}
