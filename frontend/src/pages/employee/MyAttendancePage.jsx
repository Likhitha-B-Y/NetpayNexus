import React, { useState } from 'react'
import { CheckCircle, Calendar, Loader2, AlertTriangle } from 'lucide-react'
import { useApp }           from '@/context/AppContext'
import { PageHeader }       from '@/components/ui/PageHeader'
import { StatCard }         from '@/components/ui/StatCard'
import { AttendanceLineChart } from '@/components/charts/AttendanceLineChart'
import {
  calcAttendancePct, calcDeduction, getAttendanceStatus, formatINR,
} from '@/utils/payroll'
import { CURRENT_PERIOD } from '@/data/mockData'

// SVG ring progress indicator
function RingProgress({ pct }) {
  const r       = 52
  const circ    = 2 * Math.PI * r
  const dash    = (pct / 100) * circ
  const { color, bar } = getAttendanceStatus(pct)
  const strokeMap = { 'text-success': '#10b981', 'text-warning': '#f59e0b', 'text-danger': '#ef4444' }
  const stroke  = strokeMap[color] ?? '#10b981'

  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <circle
          cx="60" cy="60" r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: 'stroke-dasharray 0.8s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="font-display font-extrabold text-2xl text-dark-50">{pct}%</p>
        <p className="text-xs text-dark-300">score</p>
      </div>
    </div>
  )
}

export function MyAttendancePage() {
  const { currentEmployee, user, markAttendance } = useApp()
  const emp = currentEmployee ?? { daysPresent: 0, totalDays: 26, basic: 0, id: user?.id ?? '' }

  const pct     = calcAttendancePct(emp)
  const ded     = calcDeduction(emp)
  const { label, color } = getAttendanceStatus(pct)
  const [marking, setMarking] = useState(false)
  const [markedToday, setMarkedToday] = useState(false)

  async function handleMark() {
    if (markedToday || emp.daysPresent >= emp.totalDays) return
    setMarking(true)
    await markAttendance(emp.id)
    setMarking(false)
    setMarkedToday(true)
  }

  return (
    <div>
      <PageHeader title="My Attendance" subtitle={`Track your presence — ${CURRENT_PERIOD}`} />

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Days Present"  value={emp.daysPresent}          icon={<CheckCircle size={18}/>}  accent="green"  />
        <StatCard label="Days Absent"   value={emp.totalDays - emp.daysPresent} icon={<AlertTriangle size={18}/>} accent="warn" />
        <StatCard label="Total Days"    value={emp.totalDays}            icon={<Calendar size={18}/>}     accent="blue"   />
        <StatCard label="Absence Ded."  value={formatINR(ded)}           icon={<Calendar size={18}/>}     accent="danger" sub="From salary" />
      </div>

      {/* Main panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Score ring */}
        <div className="card p-6 flex flex-col items-center justify-center gap-4 text-center">
          <p className="font-display font-bold text-sm text-dark-50">Attendance Score</p>
          <RingProgress pct={pct} />
          <span className={`chip border text-xs ${
            pct >= 90 ? 'bg-success/10 text-success border-success/25'
            : pct >= 75 ? 'bg-warning/10 text-warning border-warning/25'
            : 'bg-danger/10 text-danger border-danger/25'
          }`}>
            {label}
          </span>
          <p className="text-xs text-dark-300">
            {emp.daysPresent} of {emp.totalDays} working days present
          </p>
        </div>

        {/* Mark attendance */}
        <div className="card p-6 flex flex-col justify-between">
          <div>
            <p className="font-display font-bold text-sm text-dark-50 mb-1">Today's Status</p>
            <p className="text-xs text-dark-300 mb-5">Mark your attendance for today's working day</p>

            {/* Summary rows */}
            <div className="space-y-0.5 mb-6">
              {[
                { label: 'Days Present',  value: emp.daysPresent,                     cls: 'text-accent font-bold'   },
                { label: 'Days Absent',   value: emp.totalDays - emp.daysPresent,      cls: 'text-danger font-semibold' },
                { label: 'Working Days',  value: emp.totalDays,                        cls: 'text-dark-200'           },
                { label: 'Daily Rate',    value: formatINR(Math.round(emp.basic / emp.totalDays)), cls: 'text-dark-200' },
              ].map(({ label, value, cls }) => (
                <div key={label} className="flex justify-between py-2.5 border-b border-dark-600/50 text-sm">
                  <span className="text-dark-300">{label}</span>
                  <span className={cls}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            className={`btn btn-lg w-full gap-2 ${
              markedToday || emp.daysPresent >= emp.totalDays
                ? 'bg-success/10 text-success border border-success/20 cursor-default'
                : 'btn-primary'
            }`}
            onClick={handleMark}
            disabled={marking || markedToday || emp.daysPresent >= emp.totalDays}
          >
            {marking ? (
              <><Loader2 size={16} className="animate-spin" /> Marking…</>
            ) : markedToday || emp.daysPresent >= emp.totalDays ? (
              <><CheckCircle size={16} /> Attendance Marked ✓</>
            ) : (
              <><CheckCircle size={16} /> Mark Today's Attendance</>
            )}
          </button>
        </div>
      </div>

      {/* Weekly trend */}
      <div className="card p-5">
        <p className="font-display font-bold text-sm text-dark-50 mb-0.5">Weekly Trend</p>
        <p className="text-xs text-dark-300 mb-4">Your attendance pattern this month</p>
        <AttendanceLineChart />
      </div>
    </div>
  )
}
