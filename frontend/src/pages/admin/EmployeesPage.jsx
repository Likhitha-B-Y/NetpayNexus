import React, { useState } from 'react'
import { Search, Plus, Edit2, Trash2, FileText } from 'lucide-react'
import { useApp }           from '@/context/AppContext'
import { PageHeader }       from '@/components/ui/PageHeader'
import { EmployeeAvatar }   from '@/components/ui/EmployeeAvatar'
import { CountryChip }      from '@/components/ui/CountryChip'
import { ConfirmDialog }    from '@/components/ui/ConfirmDialog'
import { calcNet, formatINR, calcAttendancePct } from '@/utils/payroll'

export function EmployeesPage() {
  const { employees, openModal, deleteEmployee } = useApp()
  const [search, setSearch]           = useState('')
  const [roleFilter, setRoleFilter]   = useState('All')
  const [confirmId, setConfirmId]     = useState(null)

  const filtered = employees.filter(emp => {
    const matchSearch = (
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toLowerCase().includes(search.toLowerCase()) ||
      emp.dept.toLowerCase().includes(search.toLowerCase())
    )
    const matchRole = roleFilter === 'All' || emp.role === roleFilter
    return matchSearch && matchRole
  })

  const confirmEmp = employees.find(e => e.id === confirmId)

  return (
    <div>
      <PageHeader
        title="Employees"
        subtitle={`${employees.length} total · Manage your workforce`}
        action={
          <button
            className="btn btn-primary gap-2"
            onClick={() => openModal('addEmployee')}
          >
            <Plus size={15} /> Add Employee
          </button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-300" />
          <input
            className="form-input pl-9"
            placeholder="Search by name, ID or department…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Admin', 'Employee'].map(r => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-2 rounded-lg text-xs font-display font-bold transition-all ${
                roleFilter === r
                  ? 'bg-accent text-white'
                  : 'bg-dark-600 text-dark-300 hover:text-dark-50 border border-dark-500'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl2 overflow-hidden border border-dark-500">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Country</th>
              <th>Role</th>
              <th>Basic</th>
              <th>Net Pay</th>
              <th>Attendance</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-10 text-dark-300 text-sm">
                  No employees match your search.
                </td>
              </tr>
            )}
            {filtered.map((emp, i) => {
              const pct = calcAttendancePct(emp)
              return (
                <tr key={emp.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 40}ms` }}>
                  <td>
                    <div className="flex items-center gap-3">
                      <EmployeeAvatar name={emp.name} size="sm" />
                      <div>
                        <p className="font-semibold text-dark-50 text-sm leading-snug">{emp.name}</p>
                        <p className="text-xs text-dark-300">{emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td>{emp.dept}</td>
                  <td><CountryChip value={emp.country} /></td>
                  <td><CountryChip value={emp.role} /></td>
                  <td className="text-dark-200">{formatINR(emp.basic)}</td>
                  <td className="font-display font-bold text-success">{formatINR(calcNet(emp))}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-dark-600 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${pct >= 90 ? 'bg-success' : pct >= 75 ? 'bg-warning' : 'bg-danger'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className={`text-xs font-bold ${pct >= 90 ? 'text-success' : pct >= 75 ? 'text-warning' : 'text-danger'}`}>
                        {pct}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center justify-center gap-1">
                      <button
                        className="btn btn-secondary btn-sm"
                        title="View Payslip"
                        onClick={() => openModal('payslip', emp)}
                      >
                        <FileText size={12} />
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        title="Edit Employee"
                        onClick={() => openModal('editEmployee', emp)}
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        title="Delete Employee"
                        onClick={() => setConfirmId(emp.id)}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Delete confirm dialog */}
      {confirmId && (
        <ConfirmDialog
          title="Delete Employee"
          message={`Are you sure you want to remove ${confirmEmp?.name ?? confirmId}? This action cannot be undone.`}
          danger
          onConfirm={() => deleteEmployee(confirmId)}
          onClose={() => setConfirmId(null)}
        />
      )}
    </div>
  )
}
