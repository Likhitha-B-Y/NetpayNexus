import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
} from 'react'
import {
  apiLogin,
  apiGetEmployees,
  apiAddEmployee,
  apiUpdateEmployee,
  apiDeleteEmployee,
  apiMarkAttendance,
  apiGetPayrollHistory,
  apiGetPayslip,
} from '@/utils/api'

// ── State shape ──────────────────────────────────────────────────────────────
const initialState = {
  // Auth
  user:        null,       // currently logged-in employee (no password)
  authLoading: false,
  authError:   null,

  // Employees
  employees:   [],
  empLoading:  false,
  empError:    null,

  // Payroll
  payrollHistory: [],

  // UI
  sidebarOpen:  true,      // collapsible sidebar
  activeModal:  null,      // 'addEmployee' | 'editEmployee' | 'payslip' | null
  modalPayload: null,      // data passed to the active modal
  notifications: [],       // toast-style notifications
}

// ── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    // Auth
    case 'AUTH_START':   return { ...state, authLoading: true, authError: null }
    case 'AUTH_SUCCESS': return { ...state, authLoading: false, user: action.payload }
    case 'AUTH_ERROR':   return { ...state, authLoading: false, authError: action.payload }
    case 'LOGOUT':       return { ...initialState }

    // Employees
    case 'EMP_START':    return { ...state, empLoading: true, empError: null }
    case 'EMP_LOADED':   return { ...state, empLoading: false, employees: action.payload }
    case 'EMP_ERROR':    return { ...state, empLoading: false, empError: action.payload }
    case 'EMP_ADD':      return { ...state, employees: [...state.employees, action.payload] }
    case 'EMP_UPDATE':   return {
      ...state,
      employees: state.employees.map(e => e.id === action.payload.id ? action.payload : e),
      // Update user if they edited their own profile
      user: state.user?.id === action.payload.id
        ? { ...state.user, ...action.payload }
        : state.user,
    }
    case 'EMP_DELETE':   return {
      ...state,
      employees: state.employees.filter(e => e.id !== action.payload),
    }
    case 'EMP_ATTENDANCE': return {
      ...state,
      employees: state.employees.map(e =>
        e.id === action.payload.id
          ? { ...e, daysPresent: action.payload.daysPresent }
          : e,
      ),
      user: state.user?.id === action.payload.id
        ? { ...state.user, daysPresent: action.payload.daysPresent }
        : state.user,
    }

    // Payroll
    case 'PAYROLL_LOADED': return { ...state, payrollHistory: action.payload }
    case 'PAYROLL_ADD_RUN': return {
      ...state,
      payrollHistory: [
        ...state.payrollHistory.filter(item => item.month !== action.payload.month),
        action.payload,
      ],
    }

    // UI
    case 'TOGGLE_SIDEBAR': return { ...state, sidebarOpen: !state.sidebarOpen }
    case 'OPEN_MODAL':     return { ...state, activeModal: action.modal, modalPayload: action.payload ?? null }
    case 'CLOSE_MODAL':    return { ...state, activeModal: null, modalPayload: null }
    case 'NOTIFY':         return { ...state, notifications: [...state.notifications, action.payload] }
    case 'DISMISS_NOTIFY': return { ...state, notifications: state.notifications.filter(n => n.id !== action.id) }

    default: return state
  }
}

// ── Context ──────────────────────────────────────────────────────────────────
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // ── Notifications helper ────────────────────────────────────────────────
  const notify = useCallback((message, type = 'success') => {
    const id = Date.now()
    dispatch({ type: 'NOTIFY', payload: { id, message, type } })
    setTimeout(() => dispatch({ type: 'DISMISS_NOTIFY', id }), 3500)
  }, [])

  // ── Auth actions ────────────────────────────────────────────────────────
  const login = useCallback(async (id, password, role) => {
    dispatch({ type: 'AUTH_START' })
    try {
      const user = await apiLogin(id, password, role)
      dispatch({ type: 'AUTH_SUCCESS', payload: user })
      // Load employees data after login
      const employees = await apiGetEmployees()
      dispatch({ type: 'EMP_LOADED', payload: employees })
      const history = await apiGetPayrollHistory()
      dispatch({ type: 'PAYROLL_LOADED', payload: history })
    } catch (err) {
      dispatch({ type: 'AUTH_ERROR', payload: err.message })
    }
  }, [])

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' })
  }, [])

  // ── Employee actions ────────────────────────────────────────────────────
  const addEmployee = useCallback(async (data) => {
    try {
      const emp = await apiAddEmployee(data)
      dispatch({ type: 'EMP_ADD', payload: emp })
      dispatch({ type: 'CLOSE_MODAL' })
      notify(`${emp.name} added successfully`)
    } catch (err) {
      notify(err.message, 'error')
    }
  }, [notify])

  const updateEmployee = useCallback(async (id, updates) => {
    try {
      await apiUpdateEmployee(id, updates)
      const merged = { ...state.employees.find(e => e.id === id), ...updates }
      dispatch({ type: 'EMP_UPDATE', payload: merged })
      dispatch({ type: 'CLOSE_MODAL' })
      notify('Employee updated')
    } catch (err) {
      notify(err.message, 'error')
    }
  }, [state.employees, notify])

  const deleteEmployee = useCallback(async (id) => {
    try {
      await apiDeleteEmployee(id)
      dispatch({ type: 'EMP_DELETE', payload: id })
      notify('Employee removed')
    } catch (err) {
      notify(err.message, 'error')
    }
  }, [notify])

  const addPayrollRun = useCallback((run) => {
    dispatch({ type: 'PAYROLL_ADD_RUN', payload: run })
  }, [])

  const markAttendance = useCallback(async (empId) => {
    try {
      const { daysPresent } = await apiMarkAttendance(empId)
      dispatch({ type: 'EMP_ATTENDANCE', payload: { id: empId, daysPresent } })
      notify('Attendance marked for today!')
    } catch (err) {
      notify(err.message, 'error')
    }
  }, [notify])

  // ── UI helpers ──────────────────────────────────────────────────────────
  const openModal  = useCallback((modal, payload) => dispatch({ type: 'OPEN_MODAL', modal, payload }), [])
  const closeModal = useCallback(() => dispatch({ type: 'CLOSE_MODAL' }), [])
  const toggleSidebar = useCallback(() => dispatch({ type: 'TOGGLE_SIDEBAR' }), [])

  // ── Context value ───────────────────────────────────────────────────────
  const value = {
    ...state,
    // Actions
    login,
    logout,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    markAttendance,
    addPayrollRun,
    openModal,
    closeModal,
    toggleSidebar,
    notify,
    // Derived helpers
    isAdmin: state.user?.role === 'Admin',
    currentEmployee: state.employees.find(e => e.id === state.user?.id),
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// ── Hook ─────────────────────────────────────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
