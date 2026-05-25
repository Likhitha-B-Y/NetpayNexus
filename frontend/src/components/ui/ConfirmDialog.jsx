import React from 'react'
import { Modal } from './Modal'
import { AlertTriangle } from 'lucide-react'

export function ConfirmDialog({ title, message, onConfirm, onClose, danger = false }) {
  return (
    <Modal title={title} onClose={onClose} width="max-w-sm">
      <div className="flex flex-col items-center text-center gap-4">
        <div className={`w-14 h-14 rounded-full flex items-center justify-center ${danger ? 'bg-danger/10' : 'bg-warning/10'}`}>
          <AlertTriangle size={24} className={danger ? 'text-danger' : 'text-warning'} />
        </div>
        <p className="text-sm text-dark-200">{message}</p>
        <div className="flex gap-3 w-full mt-2">
          <button className="btn btn-secondary flex-1" onClick={onClose}>Cancel</button>
          <button
            className={`btn flex-1 ${danger ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => { onConfirm(); onClose() }}
          >
            Confirm
          </button>
        </div>
      </div>
    </Modal>
  )
}
