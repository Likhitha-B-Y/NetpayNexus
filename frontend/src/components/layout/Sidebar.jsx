import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  DollarSign,
  ClipboardCheck,
  BarChart3,
  Bot,
  User,
  Calendar,
  FileText,
  Hexagon,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import clsx from 'clsx'

const ADMIN_NAV = [
  { to: '/admin',            icon: LayoutDashboard, label: 'Dashboard'  },
  { to: '/admin/employees',  icon: Users,           label: 'Employees'  },
  { to: '/admin/payroll',    icon: DollarSign,      label: 'Payroll'    },
  { to: '/admin/attendance', icon: ClipboardCheck,  label: 'Attendance' },
  { to: '/admin/analytics',  icon: BarChart3,       label: 'Analytics'  },
  { to: '/admin/automations', icon: Bot,             label: 'Automations' },
]

const EMPLOYEE_NAV = [
  { to: '/employee',            icon: User,          label: 'My Profile'  },
  { to: '/employee/attendance', icon: Calendar,      label: 'Attendance'  },
  { to: '/employee/payslip',    icon: FileText,      label: 'My Payslip'  },
]

export function Sidebar() {
  const { user, isAdmin, sidebarOpen } = useApp()
  const nav = isAdmin ? ADMIN_NAV : EMPLOYEE_NAV

  return (
    <aside
      className={clsx(
        'flex flex-col bg-dark-800 border-r border-dark-500 flex-shrink-0 transition-all duration-300 overflow-hidden',
        sidebarOpen ? 'w-56' : 'w-16',
      )}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 h-14 border-b border-dark-500 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-accent-gradient flex items-center justify-center shadow-glow-sm flex-shrink-0">
          <Hexagon size={16} className="text-white fill-white/20" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden">
            <p className="font-display font-bold text-sm text-dark-50 whitespace-nowrap">NetPay Nexus</p>
            <p className="text-[10px] text-dark-300 whitespace-nowrap">Enterprise Payroll</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
        {sidebarOpen && (
          <p className="px-4 mb-2 text-[10px] font-bold text-dark-300 uppercase tracking-widest font-display">
            {isAdmin ? 'Administration' : 'Employee Portal'}
          </p>
        )}

        <div className="px-2 space-y-0.5">
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin' || to === '/employee'}
              className={({ isActive }) =>
                clsx(
                  'nav-item',
                  isActive && 'active',
                  !sidebarOpen && 'justify-center px-0',
                )
              }
              title={!sidebarOpen ? label : undefined}
            >
              <Icon size={17} className="flex-shrink-0" />
              {sidebarOpen && (
                <span className="whitespace-nowrap overflow-hidden text-ellipsis">
                  {label}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Footer — user info */}
      {sidebarOpen && (
        <div className="p-4 border-t border-dark-500">
          <div className="flex items-center gap-2 px-2 py-2 rounded-xl bg-dark-600">
            <div className="w-7 h-7 rounded-full bg-accent-gradient flex items-center justify-center text-white text-[11px] font-display font-bold flex-shrink-0">
              {(user?.name ?? '').split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-dark-50 truncate">{user?.name}</p>
              <p className="text-[10px] text-dark-300">{user?.dept}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
