import { calcAttendancePct, calcDeduction, calcGross, calcNet, calcTax, formatINR } from '@/utils/payroll'
import { CURRENT_PERIOD } from '@/data/mockData'

const LOW_ATTENDANCE_LIMIT = 80
const HIGH_TAX_LIMIT = 25000

export function buildPayrollRun(employees, period = CURRENT_PERIOD) {
  const total = employees.reduce((sum, emp) => sum + calcNet(emp), 0)
  return {
    month: period,
    total,
    employees: employees.length,
    generatedAt: new Date().toISOString(),
  }
}

export function buildAutomationInsights(employees) {
  const atRiskAttendance = employees
    .map(emp => ({ ...emp, attendancePct: calcAttendancePct(emp), deduction: calcDeduction(emp) }))
    .filter(emp => emp.attendancePct < LOW_ATTENDANCE_LIMIT)
    .sort((a, b) => a.attendancePct - b.attendancePct)

  const highTax = employees
    .map(emp => ({ ...emp, tax: calcTax(emp), gross: calcGross(emp), net: calcNet(emp) }))
    .filter(emp => emp.tax >= HIGH_TAX_LIMIT)
    .sort((a, b) => b.tax - a.tax)

  const pendingAttendance = employees
    .filter(emp => emp.daysPresent < emp.totalDays)
    .sort((a, b) => (b.totalDays - b.daysPresent) - (a.totalDays - a.daysPresent))

  return {
    atRiskAttendance,
    highTax,
    pendingAttendance,
    summary: [
      {
        label: 'Payroll run ready',
        value: employees.length,
        detail: `${employees.length} employees can be processed for ${CURRENT_PERIOD}`,
      },
      {
        label: 'Attendance alerts',
        value: atRiskAttendance.length,
        detail: atRiskAttendance.length ? 'Employees below 80% attendance' : 'No low-attendance employees',
      },
      {
        label: 'Pending attendance',
        value: pendingAttendance.length,
        detail: pendingAttendance.length ? 'Employees not at full attendance' : 'All attendance is complete',
      },
      {
        label: 'High tax cases',
        value: highTax.length,
        detail: highTax.length ? `Tax >= ${formatINR(HIGH_TAX_LIMIT)}` : 'No high-tax cases found',
      },
    ],
  }
}

export function buildEmployeeAlertMessage(employee) {
  const pct = calcAttendancePct(employee)
  const deduction = calcDeduction(employee)
  return `${employee.name} (${employee.id}) is at ${pct}% attendance with ${formatINR(deduction)} deduction risk.`
}
