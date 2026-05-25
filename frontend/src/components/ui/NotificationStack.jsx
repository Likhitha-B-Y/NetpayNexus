import React from 'react'
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import clsx from 'clsx'

const CONFIG = {
  success: { icon: CheckCircle, bar: 'bg-success',  text: 'text-success',  bg: 'bg-success/10 border-success/20' },
  error:   { icon: XCircle,     bar: 'bg-danger',   text: 'text-danger',   bg: 'bg-danger/10 border-danger/20'   },
  warning: { icon: AlertCircle, bar: 'bg-warning',  text: 'text-warning',  bg: 'bg-warning/10 border-warning/20' },
}

export function NotificationStack() {
  const { notifications, dispatch } = useApp()

  if (!notifications.length) return null

  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2 pointer-events-none">
      {notifications.map(n => {
        const cfg = CONFIG[n.type] ?? CONFIG.success
        const Icon = cfg.icon
        return (
          <div
            key={n.id}
            className={clsx(
              'pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border',
              'bg-dark-700 shadow-2xl animate-fade-in-up min-w-[280px] max-w-sm',
              cfg.bg,
            )}
          >
            <Icon size={16} className={cfg.text} />
            <p className="text-sm text-dark-50 flex-1">{n.message}</p>
          </div>
        )
      })}
    </div>
  )
}
