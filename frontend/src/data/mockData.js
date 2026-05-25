// ============================================================
// NetPay Nexus — Mock Data
// Replace these with real API calls in production.
// See src/context/AppContext.jsx for the API integration layer.
// ============================================================

export const MOCK_EMPLOYEES = [
  {
    id: 'A101',
    name: 'Admin User',
    email: 'admin@netpay.io',
    password: 'admin123',
    role: 'Admin',
    dept: 'Management',
    country: 'India',
    basic: 100000,
    bonus: 5000,
    daysPresent: 22,
    totalDays: 26,
    joinDate: '2021-01-15',
    phone: '+91 98765 43210',
  },
  {
    id: 'E101',
    name: 'John Doe',
    email: 'john.doe@netpay.io',
    password: 'emp123',
    role: 'Employee',
    dept: 'IT',
    country: 'USA',
    basic: 50000,
    bonus: 2000,
    daysPresent: 20,
    totalDays: 26,
    joinDate: '2022-03-10',
    phone: '+1 555 012 3456',
  },
  {
    id: 'E102',
    name: 'Priya Sharma',
    email: 'priya.sharma@netpay.io',
    password: 'priya123',
    role: 'Employee',
    dept: 'HR',
    country: 'India',
    basic: 60000,
    bonus: 3000,
    daysPresent: 24,
    totalDays: 26,
    joinDate: '2022-06-01',
    phone: '+91 87654 32109',
  },
  {
    id: 'E103',
    name: 'James Carter',
    email: 'james.carter@netpay.io',
    password: 'james123',
    role: 'Employee',
    dept: 'Finance',
    country: 'UK',
    basic: 80000,
    bonus: 4000,
    daysPresent: 18,
    totalDays: 26,
    joinDate: '2021-09-20',
    phone: '+44 7911 123456',
  },
  {
    id: 'E104',
    name: 'Anika Mehta',
    email: 'anika.mehta@netpay.io',
    password: 'anika123',
    role: 'Employee',
    dept: 'IT',
    country: 'India',
    basic: 55000,
    bonus: 2500,
    daysPresent: 25,
    totalDays: 26,
    joinDate: '2023-01-05',
    phone: '+91 76543 21098',
  },
  {
    id: 'E105',
    name: 'Robert Kim',
    email: 'robert.kim@netpay.io',
    password: 'robert123',
    role: 'Employee',
    dept: 'Operations',
    country: 'USA',
    basic: 45000,
    bonus: 1800,
    daysPresent: 21,
    totalDays: 26,
    joinDate: '2023-04-18',
    phone: '+1 555 987 6543',
  },
]

export const PAYROLL_HISTORY = [
  { month: 'Jan 2026', total: 428000, employees: 5 },
  { month: 'Feb 2026', total: 432000, employees: 5 },
  { month: 'Mar 2026', total: 445000, employees: 6 },
  { month: 'Apr 2026', total: 429000, employees: 6 },
  { month: 'May 2026', total: 451000, employees: 6 },
]

// Tax rates by country (as decimal)
export const TAX_RATES = {
  India: 0.10,
  USA:   0.22,
  UK:    0.20,
}

// FX rates against INR base
export const FX_RATES = {
  INR: 1,
  USD: 0.012,
  GBP: 0.0094,
  EUR: 0.011,
}

// Department list for form selects
export const DEPARTMENTS = [
  'IT',
  'HR',
  'Finance',
  'Management',
  'Operations',
  'Marketing',
  'Sales',
  'Legal',
]

// Country list for form selects
export const COUNTRIES = ['India', 'USA', 'UK']

// Current payroll period
export const CURRENT_PERIOD = 'MAY 2026'
