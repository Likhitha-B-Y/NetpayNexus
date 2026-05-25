import React from 'react'
import { Menu, Bell, LogOut, ChevronDown } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { getInitials } from '@/utils/payroll'
import { CURRENT_PERIOD } from '@/data/mockData'

export function Topbar() {
  const { user, logout, toggleSidebar, isAdmin } = useApp()

  return (
    <header className="flex items-center justify-between px-6 h-14 bg-dark-800 border-b border-dark-500 flex-shrink-0 z-10">
      {/* Left — hamburger + brand */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg text-dark-300 hover:text-dark-50 hover:bg-dark-600 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={18} />
        </button>

        {/* Breadcrumb / period */}
        <span className="text-xs text-dark-300 font-display font-semibold tracking-widest uppercase hidden sm:block">
          {CURRENT_PERIOD}
        </span>
      </div>

      {/* Right — role, user info, logout */}
      <div className="flex items-center gap-3">
        {/* Role badge */}
        <span
          className={`hidden sm:inline-flex chip text-xs ${
            isAdmin ? 'chip-admin' : 'chip-employee'
          }`}
        >
          {user?.role}
        </span>

        {/* Notification bell (decorative — wire up in production) */}
        <button
          className="relative p-1.5 rounded-lg text-dark-300 hover:text-dark-50 hover:bg-dark-600 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={17} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent" />
        </button>

        {/* User avatar + name */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-accent-gradient flex items-center justify-center text-white text-xs font-display font-bold shadow-glow-sm">
            {getInitials(user?.name ?? '')}
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-dark-50 leading-none">{user?.name}</p>
            <p className="text-[10px] text-dark-300 mt-0.5">{user?.id}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-dark-300
                     border border-dark-500 hover:border-dark-400 hover:text-dark-50
                     transition-all duration-150 ml-1"
          title="Sign out"
        >
          <LogOut size={13} />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  )
}
