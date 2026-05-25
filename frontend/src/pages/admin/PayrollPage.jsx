import React, { useState } from 'react'
import { DollarSign, TrendingDown, Shield, FileText } from 'lucide-react'
import { useApp }         from '@/context/AppContext'
import { PageHeader }     from '@/components/ui/PageHeader'
import { StatCard }       from '@/components/ui/StatCard'
import { CountryChip }    from '@/components/ui/CountryChip'
import { EmployeeAvatar } from '@/components/ui/EmployeeAvatar'
import {
  calcNet, calcTax, calcDeduction, calcGross,
  formatINR, calcAttendancePct,
} from '@/utils/payroll'
import { TAX_RATES, CURRENT_PERIOD } from '@/data/mockData'

export function PayrollPage() {
  const { employees, openModal } = useApp()
  const [sort, setSort] = useState('net_desc')

  const totalPayroll  = employees.reduce((s, e) => s + calcNet(e), 0)
  const totalTax      = employees.reduce((s, e) => s + calcTax(e), 0)
  const totalDeduct   = employees.reduce((s, e) => s + calcDeduction(e), 0)
  const totalGross    = employees.reduce((s, e) => s + calcGross(e), 0)

  const sorted = [...employees].sort((a, b) => {
    if (sort === 'net_desc')  return calcNet(b) - calcNet(a)
    if (sort === 'net_asc')   return calcNet(a) - calcNet(b)
    if (sort === 'name_asc')  return a.name.localeCompare(b.name)
    return 0
  })

  return (
    <div>
      <PageHeader
        title="Payroll"
        subtitle={`Processing period: ${CURRENT_PERIOD}`}
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Gross"    value={formatINR(totalGross)}  icon={<DollarSign size={18} />} accent="purple" />
        <StatCard label="Total Tax"      value={formatINR(totalTax)}    icon={<Shield size={18} />}     accent="warn"   />
        <StatCard label="Total Deducts"  value={formatINR(totalDeduct)} icon={<TrendingDown size={18}/>} accent="danger" />
        <StatCard label="Total Net Pay"  value={formatINR(totalPayroll)} icon={<DollarSign size={18} />} accent="green"  />
      </div>

      {/* Sort control */}
      <div className="flex items-center gap-3 mb-4">
        <p className="text-xs text-dark-300 font-display font-bold uppercase tracking-wider">Sort:</p>
        {[
          ['net_desc', 'Net Pay ↓'],
          ['net_asc',  'Net Pay ↑'],
          ['name_asc', 'Name A–Z'],
        ].map(([val, lbl]) => (
          <button
            key={val}
            onClick={() => setSort(val)}
            className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold transition-all ${
              sort === val
                ? 'bg-accent text-white'
                : 'bg-dark-600 text-dark-300 hover:text-dark-50 border border-dark-500'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* Payroll table */}
      <div className="rounded-xl2 overflow-hidden border border-dark-500">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Country / Tax Rate</th>
              <th>Gross</th>
              <th>Tax</th>
              <th>Deductions</th>
              <th>Net Pay</th>
              <th className="text-center">Payslip</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((emp, i) => {
              const gross  = calcGross(emp)
              const tax    = calcTax(emp)
              const ded    = calcDeduction(emp)
              const net    = calcNet(emp)
              const txRate = Math.round((TAX_RATES[emp.country] ?? 0.1) * 100)
              return (
                <tr key={emp.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 40}ms` }}>
                  <td>
                    <div className="flex items-center gap-3">
                      <EmployeeAvatar name={emp.name} size="sm" />
                      <div>
                        <p className="font-semibold text-dark-50 text-sm">{emp.name}</p>
                        <p className="text-xs text-dark-300">{emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <CountryChip value={emp.country} />
                      <span className="text-xs text-dark-300">{txRate}% tax</span>
                    </div>
                  </td>
                  <td className="text-dark-200">{formatINR(gross)}</td>
                  <td className="text-danger font-medium">{formatINR(tax)}</td>
                  <td className="text-warning font-medium">{formatINR(ded)}</td>
                  <td className="font-display font-extrabold text-success text-[15px]">
                    {formatINR(net)}
                  </td>
                  <td className="text-center">
                    <button
                      className="btn btn-secondary btn-sm gap-1.5"
                      onClick={() => openModal('payslip', emp)}
                    >
                      <FileText size={12} /> View
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
