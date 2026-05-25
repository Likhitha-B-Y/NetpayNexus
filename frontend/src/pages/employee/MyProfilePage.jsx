import React from 'react'
import {
  User, Mail, Phone, MapPin, Briefcase,
  Calendar, DollarSign, Activity,
} from 'lucide-react'
import { useApp }         from '@/context/AppContext'
import { PageHeader }     from '@/components/ui/PageHeader'
import { StatCard }       from '@/components/ui/StatCard'
import { EmployeeAvatar } from '@/components/ui/EmployeeAvatar'
import { CountryChip }    from '@/components/ui/CountryChip'
import {
  calcNet, calcGross, calcTax, calcDeduction,
  calcAttendancePct, formatINR,
} from '@/utils/payroll'
import { CURRENT_PERIOD } from '@/data/mockData'

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-dark-600 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
        <Icon size={14} className="text-accent" />
      </div>
      <div>
        <p className="text-xs text-dark-300 mb-0.5">{label}</p>
        <p className="text-sm font-medium text-dark-50">{value}</p>
      </div>
    </div>
  )
}

export function MyProfilePage() {
  const { currentEmployee, user } = useApp()
  const emp = currentEmployee ?? { name: user?.name ?? '', id: user?.id ?? '', dept: '', country: 'India', basic: 0, bonus: 0, daysPresent: 0, totalDays: 26, role: 'Employee', email: '', phone: '', joinDate: '' }

  const net        = calcNet(emp)
  const gross      = calcGross(emp)
  const attPct     = calcAttendancePct(emp)

  return (
    <div>
      <PageHeader title="My Profile" subtitle="Your personal information and salary overview" />

      {/* Profile hero */}
      <div className="card p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 animate-fade-in-up">
        <EmployeeAvatar name={emp.name} size="xl" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <h2 className="font-display font-extrabold text-xl text-dark-50">{emp.name}</h2>
            <CountryChip value={emp.role} />
          </div>
          <p className="text-sm text-dark-300 mb-3">
            {emp.id} &middot; {emp.dept} &middot; {emp.country}
          </p>
          <div className="flex flex-wrap gap-2">
            <CountryChip value={emp.country} />
            <span className="chip bg-dark-600 text-dark-200 border border-dark-500 text-[11px]">
              Joined {emp.joinDate ?? '—'}
            </span>
          </div>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-xs text-dark-300 mb-1">Net Salary {CURRENT_PERIOD}</p>
          <p className="font-display font-extrabold text-2xl text-success">{formatINR(net)}</p>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Basic Salary"  value={formatINR(emp.basic)} icon={<DollarSign size={18}/>} accent="purple" className="delay-50"  />
        <StatCard label="Gross Salary"  value={formatINR(gross)}     icon={<DollarSign size={18}/>} accent="blue"   className="delay-100" />
        <StatCard label="Net Pay"       value={formatINR(net)}       icon={<DollarSign size={18}/>} accent="green"  className="delay-150" />
        <StatCard label="Attendance"    value={`${attPct}%`}         icon={<Activity size={18}/>}   accent="teal"   sub={`${emp.daysPresent}/${emp.totalDays} days`} className="delay-200" />
      </div>

      {/* Details + salary breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Personal info */}
        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-4">Personal Information</p>
          <InfoRow icon={User}      label="Full Name"   value={emp.name}         />
          <InfoRow icon={Mail}      label="Email"       value={emp.email ?? '—'} />
          <InfoRow icon={Phone}     label="Phone"       value={emp.phone ?? '—'} />
          <InfoRow icon={MapPin}    label="Country"     value={emp.country}      />
          <InfoRow icon={Briefcase} label="Department"  value={emp.dept}         />
          <InfoRow icon={Calendar}  label="Joined"      value={emp.joinDate ?? '—'} />
        </div>

        {/* Salary breakdown */}
        <div className="card p-5">
          <p className="font-display font-bold text-sm text-dark-50 mb-4">Salary Breakdown — {CURRENT_PERIOD}</p>
          {[
            { label: 'Basic Salary',      value: formatINR(emp.basic),           color: 'text-dark-100' },
            { label: 'Bonus',             value: formatINR(emp.bonus),           color: 'text-dark-100' },
            { label: 'Gross Salary',      value: formatINR(gross),               color: 'text-dark-50 font-semibold' },
            { label: 'Tax Deducted',      value: `−${formatINR(calcTax(emp))}`,  color: 'text-danger'   },
            { label: 'Absence Deduction', value: `−${formatINR(calcDeduction(emp))}`, color: 'text-warning' },
          ].map(({ label, value, color }) => (
            <div key={label} className="flex justify-between py-2.5 border-b border-dark-600/50 last:border-0 text-sm">
              <span className="text-dark-300">{label}</span>
              <span className={`font-medium ${color}`}>{value}</span>
            </div>
          ))}
          <div className="mt-4 bg-dark-600 rounded-xl px-4 py-3 flex items-center justify-between">
            <span className="font-display font-bold text-sm text-dark-50">Net Salary</span>
            <span className="font-display font-extrabold text-lg text-success">{formatINR(net)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
