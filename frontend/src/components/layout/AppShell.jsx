import React from 'react'
import { Sidebar }  from './Sidebar'
import { Topbar }   from './Topbar'
import { useApp }   from '@/context/AppContext'
import { EmployeeAddEditModal } from '@/components/ui/EmployeeAddEditModal'
import { PayslipModal }         from '@/components/ui/PayslipModal'

export function AppShell({ children }) {
  const { sidebarOpen, activeModal, modalPayload, closeModal } = useApp()

  return (
    <div className="flex h-screen overflow-hidden bg-dark-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Right panel */}
      <div className="flex flex-col flex-1 overflow-hidden min-w-0">
        <Topbar />

        {/* Main scrollable content */}
        <main
          className="flex-1 overflow-y-auto px-6 py-7"
          style={{ background: 'var(--dark-900, #080b14)' }}
        >
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Modals */}
      {(activeModal === 'addEmployee' || activeModal === 'editEmployee') && (
        <EmployeeAddEditModal
          employee={activeModal === 'editEmployee' ? modalPayload : null}
          onClose={closeModal}
        />
      )}

      {activeModal === 'payslip' && modalPayload && (
        <PayslipModal employee={modalPayload} onClose={closeModal} />
      )}
    </div>
  )
}
