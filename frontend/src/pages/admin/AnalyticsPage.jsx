import React from 'react'
import { BarChart3, Globe, Users, TrendingUp } from 'lucide-react'
import { useApp }          from '@/context/AppContext'
import { PageHeader }      from '@/components/ui/PageHeader'
import { StatCard }        from '@/components/ui/StatCard'
import { NetPayBarChart }  from '@/components/charts/NetPayBarChart'
import { PayrollTrendChart } from '@/components/charts/PayrollTrendChart'
import { CountryChip }     from '@/components/ui/CountryChip'
import { formatINR, calcNet } from '@/utils/payroll'
import { TAX_RATES } from '@/data/mockData'

export function AnalyticsPage() {
  const { employees, payrollHistory } = useApp()

  const totalPayroll  = employees.reduce((s, e) => s + calcNet(e), 0)
  const avgNet        = employees.length ? Math.round(totalPayroll / employees.length) : 0
  const highestPaid   = [...employees].sort((a, b) => calcNet(b) - calcNet(a))[0]

  // Country breakdown
  const countryMap = employees.reduce((acc, emp) => {
    acc[emp.country] = acc[emp.country] ?? { total: 0, count: 0 }
    acc[emp.country].total += calcNet(emp)
    acc[emp.country].count += 1
    return acc
  }, {})

  const countryRows = Object.entries(countryMap).map(([country, { total, count }]) => ({
    country, total, count,
    share: Math.round((total / totalPayroll) * 100),
    taxRate: Math.round((TAX_RATES[country] ?? 0.1) * 100),
  })).sort((a, b) => b.total - a.total)

  // Department breakdown
  const deptMap = employees.reduce((acc, emp) => {
    acc[emp.dept] = acc[emp.dept] ?? { total: 0, count: 0 }
    acc[emp.dept].total += calcNet(emp)
    acc[emp.dept].count += 1
    return acc
  }, {})

  const deptRows = Object.entries(deptMap).map(([dept, { total, count }]) => ({
    dept, total, count,
  })).sort((a, b) => b.total - a.total)

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="System-wide payroll insights and breakdown"
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Payroll"
          value={formatINR(totalPayroll)}
          sub="MAY 2026"
          icon={<TrendingUp size={18} />}
          accent="purple"
        />
        <StatCard
          label="Avg Net Pay"
          value={formatINR(avgNet)}
          sub="Per employee"
          icon={<Users size={18} />}
          accent="blue"
        />
        <StatCard
          label="Highest Paid"
          value={highestPaid ? formatINR(calcNet(highestPaid)) : '—'}
          sub={highestPaid?.name ?? ''}
          icon={<BarChart3 size={18} />}
          accent="teal"
        />
        <StatCard
          label="Countries"
          value={countryRows.length}
          sub="Active regions"
          icon={<Globe size={18} />}
          accent="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Net Pay Ranking</p>
          <p className="text-xs text-dark-300 mb-4">Employees sorted by take-home pay</p>
          <NetPayBarChart />
        </div>

        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Payroll History</p>
          <p className="text-xs text-dark-300 mb-4">Month-over-month trend</p>
          <PayrollTrendChart data={payrollHistory} />
        </div>
      </div>

      {/* Country breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-4">Country-wise Payroll</p>
          <div className="rounded-xl overflow-hidden border border-dark-500">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Country</th>
                  <th>Employees</th>
                  <th>Total</th>
                  <th>Tax Rate</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {countryRows.map(({ country, total, count, share, taxRate }) => (
                  <tr key={country}>
                    <td><CountryChip value={country} /></td>
                    <td className="text-dark-300">{count}</td>
                    <td className="font-semibold text-dark-50">{formatINR(total)}</td>
                    <td className="text-dark-300">{taxRate}%</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-dark-600 rounded-full overflow-hidden">
                          <div className="h-full bg-accent rounded-full" style={{ width: `${share}%` }} />
                        </div>
                        <span className="text-xs text-dark-300">{share}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Department breakdown */}
        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-4">Department-wise Payroll</p>
          <div className="rounded-xl overflow-hidden border border-dark-500">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Headcount</th>
                  <th>Total Payroll</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {deptRows.map(({ dept, total, count }) => {
                  const share = Math.round((total / totalPayroll) * 100)
                  return (
                    <tr key={dept}>
                      <td className="font-semibold text-dark-50">{dept}</td>
                      <td className="text-dark-300">{count}</td>
                      <td className="text-dark-200">{formatINR(total)}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-dark-600 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-accent rounded-full" style={{ width: `${share}%` }} />
                          </div>
                          <span className="text-xs text-dark-300">{share}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
