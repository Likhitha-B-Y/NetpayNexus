import { TAX_RATES, FX_RATES } from '@/data/mockData'

/**
 * Calculate tax for an employee based on country tax strategy.
 * Mirrors the C++ TaxStrategy polymorphic engine.
 */
export function calcTax(employee) {
  const rate = TAX_RATES[employee.country] ?? 0.10
  return Math.round(employee.basic * rate)
}

/**
 * Calculate absence deduction.
 * Mirrors AttendanceManager::calculateDeduction in C++.
 */
export function calcDeduction(employee) {
  const { basic, totalDays, daysPresent } = employee
  const absentDays = totalDays - daysPresent
  return Math.round((basic / totalDays) * absentDays)
}

/**
 * Calculate gross salary (basic + bonus).
 */
export function calcGross(employee) {
  return employee.basic + employee.bonus
}

/**
 * Calculate net salary after tax and deductions.
 */
export function calcNet(employee) {
  return calcGross(employee) - calcTax(employee) - calcDeduction(employee)
}

/**
 * Convert INR amount to target currency using BST-cached rates.
 * Mirrors CurrencyConverter::convertFromBase in C++.
 */
export function convertCurrency(amountINR, targetCode, rates = FX_RATES) {
  const rate = rates[targetCode] ?? 1
  return Math.round(amountINR * rate)
}

/**
 * Calculate attendance percentage.
 */
export function calcAttendancePct(employee) {
  return Math.round((employee.daysPresent / employee.totalDays) * 100)
}

/**
 * Get attendance status label and color class.
 */
export function getAttendanceStatus(pct) {
  if (pct >= 90) return { label: 'Excellent', color: 'text-success', bar: 'bg-success' }
  if (pct >= 75) return { label: 'Good',      color: 'text-warning', bar: 'bg-warning' }
  return               { label: 'At Risk',    color: 'text-danger',  bar: 'bg-danger'  }
}

/**
 * Get initials from a full name.
 */
export function getInitials(name) {
  return name
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

/**
 * Format a number as INR currency string.
 */
export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`
}

/**
 * Format number with currency symbol.
 */
export function formatCurrency(amount, code = 'INR') {
  const symbols = { INR: '₹', USD: '$', GBP: '£', EUR: '€' }
  const sym = symbols[code] ?? code
  return `${sym}${Math.round(amount).toLocaleString()}`
}

/**
 * Build a full payroll summary object for an employee.
 */
export function buildPayrollSummary(employee, targetCurrency = 'INR', rates = FX_RATES) {
  const gross       = calcGross(employee)
  const tax         = calcTax(employee)
  const deduction   = calcDeduction(employee)
  const netINR      = gross - tax - deduction
  const netConverted = convertCurrency(netINR, targetCurrency, rates)
  const attPct      = calcAttendancePct(employee)

  return {
    employee,
    period:     'MAY 2026',
    gross,
    tax,
    deduction,
    netINR,
    targetCurrency,
    netConverted,
    attPct,
    daysPresent: employee.daysPresent,
    totalDays:   employee.totalDays,
  }
}
