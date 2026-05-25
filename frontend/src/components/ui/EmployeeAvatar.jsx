import React from 'react'
import { getInitials } from '@/utils/payroll'
import clsx from 'clsx'

export function EmployeeAvatar({ name, size = 'md', className }) {
  const sizeMap = {
    sm:  'w-8 h-8 text-xs rounded-lg',
    md:  'w-9 h-9 text-sm rounded-xl',
    lg:  'w-14 h-14 text-lg rounded-xl2',
    xl:  'w-20 h-20 text-2xl rounded-xl2',
  }
  return (
    <div
      className={clsx(
        'flex-shrink-0 bg-accent-gradient flex items-center justify-center font-display font-bold text-white shadow-glow-sm',
        sizeMap[size],
        className,
      )}
    >
      {getInitials(name ?? '')}
    </div>
  )
}
