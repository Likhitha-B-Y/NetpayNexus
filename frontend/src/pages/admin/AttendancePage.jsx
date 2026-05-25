import React from 'react'
import { CheckCircle, AlertTriangle, XCircle, Calendar } from 'lucide-react'
import { useApp }            from '@/context/AppContext'
import { PageHeader }        from '@/components/ui/PageHeader'
import { StatCard }          from '@/components/ui/StatCard'
import { AttendanceBar }     from '@/components/ui/AttendanceBar'
import { EmployeeAvatar }    from '@/components/ui/EmployeeAvatar'
import { AttendanceLineChart } from '@/components/charts/AttendanceLineChart'
import {
  calcAttendancePct, calcDeduction, formatINR,
} from '@/utils/payroll'
import { CURRENT_PERIOD } from '@/data/mockData'

export function AttendancePage() {
  const { employees } = useApp()

  const avgPct       = employees.length
    ? Math.round(employees.reduce((s, e) => s + calcAttendancePct(e), 0) / employees.length)
    : 0
  const perfect      = employees.filter(e => e.daysPresent === e.totalDays)
  const atRisk       = employees.filter(e => calcAttendancePct(e) < 80)
  const totalDeduct  = employees.reduce((s, e) => s + calcDeduction(e), 0)

  return (
    <div>
      <PageHeader
        title="Attendance"
        subtitle={`Team presence for ${CURRENT_PERIOD}`}
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Avg Attendance"
          value={`${avgPct}%`}
          sub="Across all employees"
          icon={<Calendar size={18} />}
          accent="green"
          trend={2}
        />
        <StatCard
          label="Perfect Record"
          value={perfect.length}
          sub={`${perfect.length === 1 ? 'employee' : 'employees'} full attendance`}
          icon={<CheckCircle size={18} />}
          accent="purple"
        />
        <StatCard
          label="At Risk (<80%)"
          value={atRisk.length}
          sub="Below threshold"
          icon={<AlertTriangle size={18} />}
          accent="warn"
        />
        <StatCard
          label="Total Deductions"
          value={formatINR(totalDeduct)}
          sub="Absence impact"
          icon={<XCircle size={18} />}
          accent="danger"
        />
      </div>

      {/* Weekly chart */}
      <div className="card p-5 mb-6">
        <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Weekly Attendance Trend</p>
        <p className="text-xs text-dark-300 mb-4">Days present vs absent per week</p>
        <AttendanceLineChart />
      </div>

      {/* Attendance table */}
      <div className="rounded-xl2 overflow-hidden border border-dark-500">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Days Present</th>
              <th>Total Days</th>
              <th>Attendance</th>
              <th>Deduction</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, i) => {
              const pct = calcAttendancePct(emp)
              const ded = calcDeduction(emp)
              const status = pct >= 90 ? { label: 'Excellent', cls: 'bg-success/10 text-success border-success/25' }
                : pct >= 75 ? { label: 'Good',      cls: 'bg-warning/10 text-warning border-warning/25' }
                :              { label: 'At Risk',   cls: 'bg-danger/10  text-danger  border-danger/25'  }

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
                  <td>{emp.dept}</td>
                  <td>
                    <span className="font-display font-bold text-accent">{emp.daysPresent}</span>
                  </td>
                  <td className="text-dark-300">{emp.totalDays}</td>
                  <td>
                    <AttendanceBar pct={pct} width="w-24" />
                  </td>
                  <td className="text-danger font-semibold">
                    {ded > 0 ? `−${formatINR(ded)}` : '—'}
                  </td>
                  <td>
                    <span className={`chip border ${status.cls}`}>{status.label}</span>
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
