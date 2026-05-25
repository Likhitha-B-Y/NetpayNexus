import React from 'react'
import {
  Users, DollarSign, TrendingUp, Activity,
  Star, Globe,
} from 'lucide-react'
import { useApp }              from '@/context/AppContext'
import { PageHeader }          from '@/components/ui/PageHeader'
import { StatCard }            from '@/components/ui/StatCard'
import { PayrollTrendChart, normalizePayrollTrend }   from '@/components/charts/PayrollTrendChart'
import { CountryDonutChart }   from '@/components/charts/CountryDonutChart'
import { EmployeeAvatar }      from '@/components/ui/EmployeeAvatar'
import { CountryChip }         from '@/components/ui/CountryChip'
import {
  calcNet, calcAttendancePct, formatINR, getInitials,
} from '@/utils/payroll'
import { CURRENT_PERIOD }      from '@/data/mockData'

export function DashboardPage() {
  const { employees, payrollHistory, isAdmin, user } = useApp()

  const totalPayroll  = employees.reduce((s, e) => s + calcNet(e), 0)
  const highestPaid   = [...employees].sort((a, b) => calcNet(b) - calcNet(a))[0]
  const avgAttendance = employees.length
    ? Math.round(employees.reduce((s, e) => s + calcAttendancePct(e), 0) / employees.length)
    : 0

  const payrollTrend = normalizePayrollTrend(payrollHistory)
  const prevTotal = payrollTrend.slice(-2, -1)[0]?.total ?? totalPayroll
  const trend = prevTotal ? Math.round(((totalPayroll - prevTotal) / prevTotal) * 100) : 0

  return (
    <div>
      <PageHeader
        title="Dashboard Overview"
        subtitle={`Welcome back, ${user?.name} · ${CURRENT_PERIOD}`}
      />

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Employees"
          value={employees.length}
          sub={`${employees.filter(e => e.role === 'Admin').length} admin · ${employees.filter(e => e.role === 'Employee').length} staff`}
          icon={<Users size={18} />}
          accent="purple"
          trend={8}
          className="delay-50"
        />
        <StatCard
          label="Monthly Payroll"
          value={formatINR(totalPayroll)}
          sub={CURRENT_PERIOD}
          icon={<DollarSign size={18} />}
          accent="blue"
          trend={trend}
          className="delay-100"
        />
        <StatCard
          label="Highest Net Pay"
          value={highestPaid ? formatINR(calcNet(highestPaid)) : '—'}
          sub={highestPaid?.name ?? ''}
          icon={<Star size={18} />}
          accent="teal"
          className="delay-150"
        />
        <StatCard
          label="Avg Attendance"
          value={`${avgAttendance}%`}
          sub="Across all staff"
          icon={<Activity size={18} />}
          accent="green"
          trend={2}
          className="delay-200"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Payroll trend — 2/3 width */}
        <div className="card lg:col-span-2 p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Payroll Trend</p>
          <p className="text-xs text-dark-300 mb-4">Monthly expense across all employees</p>
          <PayrollTrendChart data={payrollHistory} />
        </div>

        {/* Country donut — 1/3 width */}
        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Country Split</p>
          <p className="text-xs text-dark-300 mb-4">Payroll by region</p>
          <CountryDonutChart />
        </div>
      </div>

      {/* Recent employees table */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-display font-bold text-sm text-dark-50">Recent Employees</p>
            <p className="text-xs text-dark-300">Quick snapshot of your workforce</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-dark-500">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Country</th>
                <th>Role</th>
                <th className="text-right">Net Pay</th>
              </tr>
            </thead>
            <tbody>
              {employees.slice(0, 5).map((emp, i) => (
                <tr key={emp.id} style={{ animationDelay: `${i * 50}ms` }}>
                  <td>
                    <div className="flex items-center gap-3">
                      <EmployeeAvatar name={emp.name} size="sm" />
                      <div>
                        <p className="font-semibold text-dark-50 text-sm">{emp.name}</p>
                        <p className="text-xs text-dark-300">{emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td>{emp.dept}</td>
                  <td><CountryChip value={emp.country} /></td>
                  <td><CountryChip value={emp.role} /></td>
                  <td className="text-right font-display font-bold text-success">
                    {formatINR(calcNet(emp))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
