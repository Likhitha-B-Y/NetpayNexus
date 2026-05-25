import React from 'react'
import { getAttendanceStatus } from '@/utils/payroll'
import clsx from 'clsx'

export function AttendanceBar({ pct, showLabel = true, width = 'w-20', height = 'h-2' }) {
  const { label, color, bar } = getAttendanceStatus(pct)
  return (
    <div className="flex items-center gap-2">
      <div className={clsx('progress-bar', width, height)}>
        <div
          className={clsx('progress-fill', bar)}
          style={{ width: `${pct}%`, height: '100%' }}
        />
      </div>
      {showLabel && (
        <span className={clsx('text-xs font-bold', color)}>{pct}%</span>
      )}
    </div>
  )
}
