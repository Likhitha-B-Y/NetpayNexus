import React from 'react'
import clsx from 'clsx'

const ACCENT_MAP = {
  purple: {
    icon: 'bg-accent/15 text-accent',
    trend: { up: 'text-success', down: 'text-danger' },
  },
  blue: {
    icon: 'bg-blue-accent/15 text-blue-accent',
    trend: { up: 'text-success', down: 'text-danger' },
  },
  teal: {
    icon: 'bg-blue-light/10 text-blue-light',
    trend: { up: 'text-success', down: 'text-danger' },
  },
  green: {
    icon: 'bg-success/10 text-success',
    trend: { up: 'text-success', down: 'text-danger' },
  },
  warn: {
    icon: 'bg-warning/10 text-warning',
    trend: { up: 'text-success', down: 'text-danger' },
  },
  danger: {
    icon: 'bg-danger/10 text-danger',
    trend: { up: 'text-success', down: 'text-danger' },
  },
}

/**
 * StatCard — summary metric tile used across all dashboard pages.
 *
 * Props:
 *   label    {string}        Card label
 *   value    {string|number} Primary metric
 *   sub      {string}        Secondary text below value
 *   icon     {ReactNode}     Lucide icon element
 *   accent   {string}        One of the ACCENT_MAP keys
 *   trend    {number}        Percentage change (positive = up, negative = down)
 *   className {string}
 */
export function StatCard({ label, value, sub, icon, accent = 'purple', trend, className }) {
  const colors = ACCENT_MAP[accent] ?? ACCENT_MAP.purple
  const trendUp = trend > 0

  return (
    <div className={clsx('stat-card p-5 animate-fade-in-up', className)}>
      {/* Icon */}
      <div className={clsx('absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center', colors.icon)}>
        {icon}
      </div>

      {/* Label */}
      <p className="text-[11px] font-bold uppercase tracking-widest text-dark-300 mb-2 font-display">
        {label}
      </p>

      {/* Value */}
      <p className="font-display font-extrabold text-2xl text-dark-50 leading-none mb-1">
        {value}
      </p>

      {/* Trend or sub */}
      {trend !== undefined ? (
        <span className={clsx('text-xs font-semibold', trendUp ? colors.trend.up : colors.trend.down)}>
          {trendUp ? '↑' : '↓'} {Math.abs(trend)}% vs last month
        </span>
      ) : sub ? (
        <p className="text-xs text-dark-300">{sub}</p>
      ) : null}
    </div>
  )
}
