import React, { useState } from 'react'
import { Modal } from './Modal'
import { useApp } from '@/context/AppContext'
import { DEPARTMENTS, COUNTRIES } from '@/data/mockData'

const EMPTY = {
  id: '', name: '', email: '', password: '',
  role: 'Employee', dept: 'IT', country: 'India',
  basic: '', bonus: '', phone: '',
}

export function EmployeeAddEditModal({ employee, onClose }) {
  const { addEmployee, updateEmployee } = useApp()
  const isEdit = Boolean(employee)
  const [form, setForm] = useState(isEdit ? { ...employee } : { ...EMPTY })
  const [errors, setErrors] = useState({})

  const f = (key, val) => setForm(p => ({ ...p, [key]: val }))

  function validate() {
    const e = {}
    if (!form.id.trim())   e.id   = 'ID is required'
    if (!form.name.trim()) e.name = 'Name is required'
    if (!isEdit && !form.password.trim()) e.password = 'Password is required'
    if (!form.basic || isNaN(+form.basic) || +form.basic <= 0) e.basic = 'Valid salary required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    const data = { ...form, basic: +form.basic, bonus: +(form.bonus || 0) }
    if (isEdit) updateEmployee(employee.id, data)
    else        addEmployee(data)
  }

  return (
    <Modal title={isEdit ? 'Edit Employee' : 'Add New Employee'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        {/* Row 1 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">Employee ID</label>
            <input
              className={`form-input ${errors.id ? 'border-danger' : ''}`}
              value={form.id}
              onChange={e => f('id', e.target.value)}
              placeholder="E106"
              disabled={isEdit}
            />
            {errors.id && <p className="text-danger text-xs mt-1">{errors.id}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              className={`form-input ${errors.name ? 'border-danger' : ''}`}
              value={form.name}
              onChange={e => f('name', e.target.value)}
              placeholder="Jane Smith"
            />
            {errors.name && <p className="text-danger text-xs mt-1">{errors.name}</p>}
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              type="email"
              value={form.email}
              onChange={e => f('email', e.target.value)}
              placeholder="jane@netpay.io"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              className="form-input"
              value={form.phone}
              onChange={e => f('phone', e.target.value)}
              placeholder="+91 99999 00000"
            />
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">Role</label>
            <select className="form-input" value={form.role} onChange={e => f('role', e.target.value)}>
              <option>Admin</option>
              <option>Employee</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-input" value={form.dept} onChange={e => f('dept', e.target.value)}>
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>

        {/* Row 4 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">Country</label>
            <select className="form-input" value={form.country} onChange={e => f('country', e.target.value)}>
              {COUNTRIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          {!isEdit && (
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                className={`form-input ${errors.password ? 'border-danger' : ''}`}
                type="password"
                value={form.password}
                onChange={e => f('password', e.target.value)}
                placeholder="••••••••"
              />
              {errors.password && <p className="text-danger text-xs mt-1">{errors.password}</p>}
            </div>
          )}
        </div>

        {/* Row 5 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">Basic Salary (INR)</label>
            <input
              className={`form-input ${errors.basic ? 'border-danger' : ''}`}
              type="number"
              value={form.basic}
              onChange={e => f('basic', e.target.value)}
              placeholder="50000"
            />
            {errors.basic && <p className="text-danger text-xs mt-1">{errors.basic}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Bonus (INR)</label>
            <input
              className="form-input"
              type="number"
              value={form.bonus}
              onChange={e => f('bonus', e.target.value)}
              placeholder="2000"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-2">
          <button type="button" className="btn btn-secondary flex-1" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary flex-1">
            {isEdit ? 'Save Changes' : 'Add Employee'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
