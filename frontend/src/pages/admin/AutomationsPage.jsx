import React, { useMemo, useState } from 'react'
import {
  Bot, CalendarCheck, FileStack, RefreshCw, AlertTriangle,
  CheckCircle2, ShieldAlert, Clock3,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { PageHeader } from '@/components/ui/PageHeader'
import { StatCard } from '@/components/ui/StatCard'
import { EmployeeAvatar } from '@/components/ui/EmployeeAvatar'
import { downloadPayslipPdf } from '@/utils/payslipPdf'
import { formatINR, calcNet, calcTax } from '@/utils/payroll'
import { fetchLatestExchangeRates } from '@/utils/exchangeRates'
import {
  buildAutomationInsights,
  buildPayrollRun,
  buildEmployeeAlertMessage,
} from '@/utils/automationRules'
import { CURRENT_PERIOD } from '@/data/mockData'

function RunLog({ logs }) {
  if (!logs.length) {
    return (
      <div className="rounded-xl border border-dashed border-dark-500 p-5 text-center text-sm text-dark-300">
        No automation activity yet. Run an automation to see the audit trail here.
      </div>
    )
  }

  return (
    <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
      {logs.map(log => (
        <div key={log.id} className="rounded-xl bg-dark-600 border border-dark-500 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display font-bold text-sm text-dark-50">{log.title}</p>
            <span className="text-[10px] text-dark-300">{log.time}</span>
          </div>
          <p className="text-xs text-dark-300 mt-1">{log.message}</p>
        </div>
      ))}
    </div>
  )
}

export function AutomationsPage() {
  const { employees, markAttendance, addPayrollRun, notify } = useApp()
  const [logs, setLogs] = useState([])
  const [running, setRunning] = useState(null)

  const insights = useMemo(() => buildAutomationInsights(employees), [employees])

  const addLog = (title, message) => {
    setLogs(prev => [{
      id: `${Date.now()}-${Math.random()}`,
      title,
      message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }, ...prev].slice(0, 10))
  }

  const runWithState = async (key, fn) => {
    setRunning(key)
    try {
      await fn()
    } finally {
      setRunning(null)
    }
  }

  const runPayrollAutomation = () => runWithState('payroll', async () => {
    const run = buildPayrollRun(employees, CURRENT_PERIOD)
    addPayrollRun(run)
    addLog('Payroll generated', `${CURRENT_PERIOD} payroll added to trend history: ${formatINR(run.total)} for ${run.employees} employees.`)
    notify('Automated payroll run completed')
  })

  const runAttendanceAutomation = () => runWithState('attendance', async () => {
    const targets = insights.pendingAttendance.slice(0, 5)
    if (!targets.length) {
      addLog('Attendance checked', 'No pending attendance records found.')
      notify('Attendance already up to date')
      return
    }

    for (const emp of targets) {
      await markAttendance(emp.id)
    }

    addLog('Attendance auto-marked', `Marked attendance for ${targets.length} pending employee record${targets.length === 1 ? '' : 's'}.`)
    notify('Attendance automation completed')
  })

  const runAlertAutomation = () => runWithState('alerts', async () => {
    const alerts = insights.atRiskAttendance.map(buildEmployeeAlertMessage)
    if (!alerts.length) {
      addLog('Risk scan completed', 'No attendance-risk employees found.')
      notify('No attendance alerts found')
      return
    }
    addLog('Risk alerts generated', alerts.join(' '))
    notify(`${alerts.length} attendance alert${alerts.length === 1 ? '' : 's'} generated`, 'warning')
  })

  const runPayslipAutomation = () => runWithState('payslips', async () => {
    const exchange = await fetchLatestExchangeRates()
    employees.forEach(emp => downloadPayslipPdf(emp, 'INR', exchange.rates, exchange))
    addLog('Payslips exported', `Downloaded ${employees.length} PDF payslip${employees.length === 1 ? '' : 's'} for ${CURRENT_PERIOD}.`)
    notify('Payslip PDFs downloaded')
  })

  const automations = [
    {
      key: 'payroll',
      title: 'Auto-generate payroll run',
      desc: 'Calculates net pay for every employee and pushes the total into payroll trend history.',
      icon: FileStack,
      action: runPayrollAutomation,
    },
    {
      key: 'attendance',
      title: 'Auto-mark pending attendance',
      desc: 'Marks today’s attendance for employees who are still below total working days.',
      icon: CalendarCheck,
      action: runAttendanceAutomation,
    },
    {
      key: 'alerts',
      title: 'Attendance risk alerts',
      desc: 'Scans employees below 80% attendance and creates an audit note for HR follow-up.',
      icon: AlertTriangle,
      action: runAlertAutomation,
    },
    {
      key: 'payslips',
      title: 'Bulk PDF payslip export',
      desc: 'Downloads payslip PDFs for all employees using the current payroll and exchange-rate logic.',
      icon: RefreshCw,
      action: runPayslipAutomation,
    },
  ]

  return (
    <div>
      <PageHeader
        title="Automations"
        subtitle="Run payroll, attendance, alerts, and payslip tasks from one control center"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {insights.summary.map((item, index) => (
          <StatCard
            key={item.label}
            label={item.label}
            value={item.value}
            sub={item.detail}
            icon={index === 0 ? <Bot size={18} /> : index === 1 ? <ShieldAlert size={18} /> : index === 2 ? <Clock3 size={18} /> : <CheckCircle2 size={18} />}
            accent={index === 1 && item.value ? 'warn' : index === 2 && item.value ? 'blue' : 'green'}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {automations.map(({ key, title, desc, icon: Icon, action }) => (
            <div key={key} className="card p-5 flex flex-col justify-between min-h-[190px]">
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <p className="font-display font-bold text-dark-50 text-sm mb-1">{title}</p>
                <p className="text-xs text-dark-300 leading-relaxed">{desc}</p>
              </div>
              <button
                className="btn btn-primary btn-sm mt-5 justify-center"
                onClick={action}
                disabled={running === key}
              >
                {running === key ? 'Running...' : 'Run automation'}
              </button>
            </div>
          ))}
        </div>

        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Automation Audit Trail</p>
          <p className="text-xs text-dark-300 mb-4">Latest local automation actions in this session</p>
          <RunLog logs={logs} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Attendance Risk Queue</p>
          <p className="text-xs text-dark-300 mb-4">Employees automatically flagged below 80%</p>
          <div className="space-y-3">
            {insights.atRiskAttendance.length ? insights.atRiskAttendance.map(emp => (
              <div key={emp.id} className="flex items-center justify-between rounded-xl bg-dark-600 border border-dark-500 p-3">
                <div className="flex items-center gap-3">
                  <EmployeeAvatar name={emp.name} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-dark-50">{emp.name}</p>
                    <p className="text-xs text-dark-300">{emp.id} · {emp.dept}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-display font-bold text-warning">{emp.attendancePct}%</p>
                  <p className="text-xs text-danger">{formatINR(emp.deduction)} risk</p>
                </div>
              </div>
            )) : <p className="text-sm text-dark-300">No attendance-risk employees found.</p>}
          </div>
        </div>

        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Payroll Review Queue</p>
          <p className="text-xs text-dark-300 mb-4">High tax cases and current net salary snapshot</p>
          <div className="space-y-3">
            {employees.slice().sort((a, b) => calcTax(b) - calcTax(a)).slice(0, 5).map(emp => (
              <div key={emp.id} className="flex items-center justify-between rounded-xl bg-dark-600 border border-dark-500 p-3">
                <div className="flex items-center gap-3">
                  <EmployeeAvatar name={emp.name} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-dark-50">{emp.name}</p>
                    <p className="text-xs text-dark-300">Tax {formatINR(calcTax(emp))}</p>
                  </div>
                </div>
                <p className="text-sm font-display font-bold text-success">{formatINR(calcNet(emp))}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
