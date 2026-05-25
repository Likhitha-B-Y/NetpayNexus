import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from '@/context/AppContext'

// Layout
import { AppShell }   from '@/components/layout/AppShell'
import { LoginPage }  from '@/pages/LoginPage'

// Admin pages
import { DashboardPage }  from '@/pages/admin/DashboardPage'
import { EmployeesPage }  from '@/pages/admin/EmployeesPage'
import { PayrollPage }    from '@/pages/admin/PayrollPage'
import { AttendancePage } from '@/pages/admin/AttendancePage'
import { AnalyticsPage }  from '@/pages/admin/AnalyticsPage'
import { AutomationsPage } from '@/pages/admin/AutomationsPage'

// Employee pages
import { MyProfilePage }    from '@/pages/employee/MyProfilePage'
import { MyAttendancePage } from '@/pages/employee/MyAttendancePage'
import { MyPayslipPage }    from '@/pages/employee/MyPayslipPage'

// Global notifications
import { NotificationStack } from '@/components/ui/NotificationStack'

// ── Protected route wrapper ──────────────────────────────────────────────────
function Protected({ children, requiredRole }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/login" replace />
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'Admin' ? '/admin' : '/employee'} replace />
  }
  return children
}

// ── Routes inside authenticated shell ────────────────────────────────────────
function AuthenticatedRoutes() {
  const { user } = useApp()

  if (!user) return <Navigate to="/login" replace />

  return (
    <AppShell>
      <Routes>
        {/* Admin routes */}
        <Route
          path="/admin"
          element={<Protected requiredRole="Admin"><DashboardPage /></Protected>}
        />
        <Route
          path="/admin/employees"
          element={<Protected requiredRole="Admin"><EmployeesPage /></Protected>}
        />
        <Route
          path="/admin/payroll"
          element={<Protected requiredRole="Admin"><PayrollPage /></Protected>}
        />
        <Route
          path="/admin/attendance"
          element={<Protected requiredRole="Admin"><AttendancePage /></Protected>}
        />
        <Route
          path="/admin/analytics"
          element={<Protected requiredRole="Admin"><AnalyticsPage /></Protected>}
        />
        <Route
          path="/admin/automations"
          element={<Protected requiredRole="Admin"><AutomationsPage /></Protected>}
        />

        {/* Employee routes */}
        <Route
          path="/employee"
          element={<Protected requiredRole="Employee"><MyProfilePage /></Protected>}
        />
        <Route
          path="/employee/attendance"
          element={<Protected requiredRole="Employee"><MyAttendancePage /></Protected>}
        />
        <Route
          path="/employee/payslip"
          element={<Protected requiredRole="Employee"><MyPayslipPage /></Protected>}
        />

        {/* Default redirect based on role */}
        <Route
          path="*"
          element={
            <Navigate to={user.role === 'Admin' ? '/admin' : '/employee'} replace />
          }
        />
      </Routes>
    </AppShell>
  )
}

// ── App root ──────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-dark-900">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/*"     element={<AuthenticatedRoutes />} />
        </Routes>
        <NotificationStack />
      </div>
    </AppProvider>
  )
}
