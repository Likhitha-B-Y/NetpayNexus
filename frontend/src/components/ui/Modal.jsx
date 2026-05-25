import React, { useEffect } from 'react'
import { X } from 'lucide-react'

export function Modal({ title, onClose, children, width = 'max-w-lg' }) {
  // Close on Escape
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div
      className="modal-overlay animate-fade-in"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className={`modal-card w-full ${width} animate-fade-in-up`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-lg text-dark-50">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-dark-300 hover:text-dark-50 hover:bg-dark-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {children}
      </div>
    </div>
  )
}
