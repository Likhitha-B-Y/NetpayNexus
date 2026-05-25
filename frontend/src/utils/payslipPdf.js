import jsPDF from 'jspdf'
import { buildPayrollSummary, formatINR, formatCurrency } from '@/utils/payroll'

export function downloadPayslipPdf(employee, currency = 'INR', rates, exchange = {}) {
  if (!employee) return

  const s = buildPayrollSummary(employee, currency, rates)
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 18
  let y = 18

  const safeFilePart = value => String(value || '')
    .replace(/[^a-z0-9_-]+/gi, '_')
    .replace(/^_+|_+$/g, '')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(22)
  doc.text('NetPay Nexus', margin, y)

  doc.setFontSize(14)
  doc.text('Payslip', pageWidth - margin, y, { align: 'right' })

  y += 10
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.text(`Period: ${s.period}`, pageWidth - margin, y, { align: 'right' })
  doc.text('System generated document', margin, y)

  y += 14
  doc.setDrawColor(210)
  doc.line(margin, y, pageWidth - margin, y)

  y += 12
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('Employee Details', margin, y)

  y += 9
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.text(`Name: ${employee.name}`, margin, y)
  doc.text(`Employee ID: ${employee.id}`, pageWidth / 2, y)

  y += 8
  doc.text(`Department: ${employee.dept}`, margin, y)
  doc.text(`Country: ${employee.country}`, pageWidth / 2, y)

  y += 8
  doc.text(`Attendance: ${s.daysPresent}/${s.totalDays} days`, margin, y)

  y += 14
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('Salary Breakdown', margin, y)

  const rows = [
    ['Basic Salary', formatINR(employee.basic)],
    ['Bonus', formatINR(employee.bonus)],
    ['Gross Salary', formatINR(s.gross)],
    ['Tax Deducted', `- ${formatINR(s.tax)}`],
    ['Absence Deduction', `- ${formatINR(s.deduction)}`],
    ['Net Salary (INR)', formatINR(s.netINR)],
  ]

  if (currency !== 'INR') {
    rows.push([`Net Salary (${currency})`, formatCurrency(s.netConverted, currency)])
    rows.push(['Exchange Rate Source', exchange.source === 'Frankfurter API' ? 'Frankfurter API' : 'Fallback rates'])
    if (exchange.date) rows.push(['Rate Date', exchange.date])
  }

  y += 10
  doc.setFontSize(11)
  rows.forEach(([label, value], index) => {
    const rowY = y + index * 9
    doc.setFont('helvetica', label.includes('Net Salary') ? 'bold' : 'normal')
    doc.text(label, margin, rowY)
    doc.text(value, pageWidth - margin, rowY, { align: 'right' })
  })

  y += rows.length * 9 + 8
  doc.setDrawColor(210)
  doc.line(margin, y, pageWidth - margin, y)

  y += 10
  doc.setFont('helvetica', 'italic')
  doc.setFontSize(9)
  doc.text('This is a computer-generated payslip and does not require a signature.', margin, y)

  const fileName = `payslip_${safeFilePart(employee.id)}_${safeFilePart(s.period)}.pdf`
  doc.save(fileName)
}
