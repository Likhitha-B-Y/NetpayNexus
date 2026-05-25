import React, { useState } from 'react'
import { DollarSign, Download, Printer, Globe } from 'lucide-react'
import { useApp }         from '@/context/AppContext'
import { PageHeader }     from '@/components/ui/PageHeader'
import { StatCard }       from '@/components/ui/StatCard'
import {
  calcNet, calcGross, calcTax, calcDeduction,
  calcAttendancePct, formatINR, formatCurrency, convertCurrency,
} from '@/utils/payroll'
import { downloadPayslipPdf } from '@/utils/payslipPdf'
import { useExchangeRates } from '@/hooks/useExchangeRates'
import { FX_RATES, CURRENT_PERIOD } from '@/data/mockData'

const CURRENCIES = Object.keys(FX_RATES)

export function MyPayslipPage() {
  const { currentEmployee, user, openModal } = useApp()
  const emp = currentEmployee ?? {
    name: user?.name ?? '', id: user?.id ?? '',
    basic: 0, bonus: 0, daysPresent: 0, totalDays: 26,
    country: 'India', dept: '',
  }

  const [currency, setCurrency] = useState('INR')
  const exchange = useExchangeRates()
  const gross  = calcGross(emp)
  const tax    = calcTax(emp)
  const ded    = calcDeduction(emp)
  const net    = calcNet(emp)
  const netConverted = convertCurrency(net, currency, exchange.rates)

  return (
    <div>
      <PageHeader
        title="My Payslip"
        subtitle={`Salary breakdown for ${CURRENT_PERIOD}`}
        action={
          <button className="btn btn-primary gap-2" onClick={() => downloadPayslipPdf(emp, currency, exchange.rates, exchange)}>
            <Download size={14} /> Download PDF
          </button>
        }
      />

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Gross Salary"  value={formatINR(gross)} icon={<DollarSign size={18}/>} accent="purple" className="delay-50"  />
        <StatCard label="Tax Deducted"  value={formatINR(tax)}   icon={<DollarSign size={18}/>} accent="warn"   className="delay-100" />
        <StatCard label="Net Salary"    value={formatINR(net)}   icon={<DollarSign size={18}/>} accent="green"  className="delay-150" />
      </div>

      {/* Main payslip card */}
      <div className="card p-6 mb-4">
        {/* Header */}
        <div className="flex items-start justify-between pb-5 border-b border-dark-600 mb-5">
          <div>
            <p className="font-display font-bold text-lg text-dark-50">{emp.name}</p>
            <p className="text-xs text-dark-300 mt-0.5">
              {emp.id} &middot; {emp.dept} &middot; {emp.country}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-dark-300">Period</p>
            <p className="font-display font-bold text-accent text-sm">{CURRENT_PERIOD}</p>
          </div>
        </div>

        {/* Currency switcher */}
        <div className="flex items-center gap-2 mb-5">
          <Globe size={14} className="text-dark-300" />
          <span className="text-xs text-dark-300 font-display font-semibold uppercase tracking-wider mr-1">Currency:</span>
          {CURRENCIES.map(c => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={`px-3 py-1 rounded-lg text-xs font-display font-bold transition-all ${
                currency === c
                  ? 'bg-accent text-white shadow-glow-sm'
                  : 'bg-dark-600 text-dark-300 hover:text-dark-50 border border-dark-500'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Breakdown */}
        <div className="space-y-0.5 mb-5">
          {[
            { label: 'Basic Salary',       value: formatINR(emp.basic),    color: 'text-dark-100'       },
            { label: 'Bonus',              value: formatINR(emp.bonus),    color: 'text-dark-100'       },
            { label: 'Gross Salary',       value: formatINR(gross),        color: 'text-dark-50 font-semibold' },
            { label: 'Tax Deducted',       value: `− ${formatINR(tax)}`,   color: 'text-danger'         },
            { label: 'Absence Deduction',  value: `− ${formatINR(ded)}`,   color: 'text-warning'        },
          ].map(({ label, value, color }) => (
            <div key={label} className="flex justify-between py-3 border-b border-dark-600/50 last:border-0 text-sm">
              <span className="text-dark-300">{label}</span>
              <span className={`font-medium ${color}`}>{value}</span>
            </div>
          ))}
        </div>

        {/* Net INR */}
        <div className="bg-dark-600 rounded-xl px-5 py-4 flex items-center justify-between mb-3">
          <div>
            <p className="font-display font-bold text-sm text-dark-50">Net Salary (INR)</p>
            <p className="text-xs text-dark-300 mt-0.5">
              Attendance: {emp.daysPresent}/{emp.totalDays} days ({calcAttendancePct(emp)}%)
            </p>
          </div>
          <p className="font-display font-extrabold text-2xl text-success">{formatINR(net)}</p>
        </div>

        {/* Converted amount */}
        {currency !== 'INR' && (
          <div className="bg-success/10 border border-success/20 rounded-xl px-5 py-4 flex items-center justify-between">
            <p className="font-display font-bold text-sm text-dark-50">
              Net Salary ({currency})
            </p>
            <p className="font-display font-extrabold text-xl text-success">
              {exchange.loading ? 'Updating...' : formatCurrency(netConverted, currency)}
            </p>
          </div>
        )}


        <p className="mt-3 text-center text-[11px] text-dark-300">
          {exchange.source?.includes('live rates')
            ? `Live exchange rates${exchange.date ? ` · Rate date: ${exchange.date}` : ''}`
            : `Using fallback exchange rates${exchange.error ? ` · ${exchange.error}` : ''}`}
        </p>

        {/* Multi-currency strip */}
        <div className="mt-4 flex flex-wrap gap-3 px-1">
          {Object.entries(exchange.rates).filter(([c]) => c !== 'INR').map(([code]) => (
            <div key={code} className="text-xs text-dark-300">
              <span className="font-display font-semibold">{code}: </span>
              <span className="text-dark-200">{formatCurrency(convertCurrency(net, code, exchange.rates), code)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button className="btn btn-secondary flex-1 gap-2">
          <Printer size={14} /> Print Payslip
        </button>
        <button className="btn btn-primary flex-1 gap-2" onClick={() => downloadPayslipPdf(emp, currency, exchange.rates, exchange)}>
          <Download size={14} /> Download PDF
        </button>
      </div>
    </div>
  )
}
