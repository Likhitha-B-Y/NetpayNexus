/**
 * NetPay Nexus — API Layer
 */

// Base URL — configure via .env file: VITE_API_BASE_URL=http://localhost:8080
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

// ── Auth ────────────────────────────────────────────────────────────────────

/**
 * POST /api/auth/login
 * Validates credentials and returns the matching employee or throws.
 */
export async function apiLogin(id, password, role) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, password, role }),
  })
  if (!res.ok) throw new Error('Invalid credentials or access denied.')
  const data = await res.json()
  return mapEmployee(data)
}

// ── Helpers ─────────────────────────────────────────────────────────────────
function mapEmployee(emp) {
  if (!emp) return emp;
  return {
    ...emp,
    basic: emp.basicSalary,
    dept: emp.department,
    totalDays: emp.totalDays || 30,
    daysPresent: emp.daysPresent || 30,
  }
}


// ── Employees ───────────────────────────────────────────────────────────────

/** GET /api/employees */
export async function apiGetEmployees() {
  const res = await fetch(`${BASE_URL}/api/employees`)
  if (!res.ok) throw new Error('Failed to fetch employees')
  const data = await res.json()
  return data.map(mapEmployee)
}

/** GET /api/employees/:id */
export async function apiGetEmployee(id) {
  const res = await fetch(`${BASE_URL}/api/employees/${id}`)
  if (!res.ok) throw new Error(`Employee ${id} not found`)
  const data = await res.json()
  return mapEmployee(data)
}

/** POST /api/employees */
export async function apiAddEmployee(data) {
  const payload = {
    ...data,
    basicSalary: data.basic,
    department: data.dept,
  }
  const res = await fetch(`${BASE_URL}/api/employees`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error || `Failed to add employee`)
  }
  const responseData = await res.json()
  return mapEmployee(responseData)
}

/** PUT /api/employees/:id */
export async function apiUpdateEmployee(id, updates) {
  const payload = { ...updates }
  if (payload.basic !== undefined) payload.basicSalary = payload.basic
  if (payload.dept !== undefined) payload.department = payload.dept

  const res = await fetch(`${BASE_URL}/api/employees/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Failed to update employee ${id}`)
  const data = await res.json()
  return mapEmployee(data)
}

/** DELETE /api/employees/:id */
export async function apiDeleteEmployee(id) {
  const res = await fetch(`${BASE_URL}/api/employees/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error(`Failed to delete employee ${id}`)
  return res.json()
}

// ── Attendance ──────────────────────────────────────────────────────────────

/** POST /api/attendance/mark */
export async function apiMarkAttendance(empId) {
  const res = await fetch(`${BASE_URL}/api/attendance/mark`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ empId }),
  })
  if (!res.ok) throw new Error(`Failed to mark attendance for ${empId}`)
  return res.json()
}

// ── Payroll ─────────────────────────────────────────────────────────────────

/** GET /api/payroll/history */
export async function apiGetPayrollHistory() {
  const res = await fetch(`${BASE_URL}/api/payroll/history`)
  if (!res.ok) throw new Error('Failed to fetch payroll history')
  return res.json()
}

/** GET /api/payroll/summary/:empId */
export async function apiGetPayslip(empId, currency = 'INR') {
  const res = await fetch(`${BASE_URL}/api/payroll/summary/${empId}?currency=${currency}`)
  if (!res.ok) throw new Error(`Employee ${empId} not found`)
  return res.json()
}

// ── Analytics ───────────────────────────────────────────────────────────────

/** GET /api/analytics/overview */
export async function apiGetAnalytics() {
  const res = await fetch(`${BASE_URL}/api/analytics/overview`)
  if (!res.ok) throw new Error('Failed to fetch analytics')
  return res.json()
}
