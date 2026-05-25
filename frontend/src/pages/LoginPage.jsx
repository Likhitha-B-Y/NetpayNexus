import React, { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { Eye, EyeOff, Hexagon, Loader2 } from 'lucide-react'
import { useApp } from '@/context/AppContext'

const HINTS = {
  Admin:    { id: 'A101', pass: 'admin123' },
  Employee: { id: 'E101', pass: 'emp123'   },
}

export function LoginPage() {
  const { login, user, authLoading, authError } = useApp()
  const [role,      setRole]      = useState('Admin')
  const [id,        setId]        = useState('')
  const [password,  setPassword]  = useState('')
  const [showPass,  setShowPass]  = useState(false)

  // Reset form when tab switches
  useEffect(() => { setId(''); setPassword('') }, [role])

  if (user) {
    return <Navigate to={user.role === 'Admin' ? '/admin' : '/employee'} replace />
  }

  function handleSubmit(e) {
    e.preventDefault()
    login(id.trim(), password, role)
  }

  function fillDemo() {
    setId(HINTS[role].id)
    setPassword(HINTS[role].pass)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl bg-accent" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-7 blur-3xl bg-blue-light" />
      </div>

      <div className="relative z-10 w-full max-w-[400px] mx-4">
        {/* Card */}
        <div className="bg-dark-700 border border-dark-400 rounded-xl3 p-9 shadow-2xl animate-fade-in-up"
             style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,92,252,0.08)' }}>

          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-accent-gradient mx-auto mb-4 flex items-center justify-center shadow-glow">
              <Hexagon size={24} className="text-white fill-white/20" />
            </div>
            <h1 className="font-display font-extrabold text-2xl text-gradient-accent mb-1">
              NetPay Nexus
            </h1>
            <p className="text-xs text-dark-300 tracking-wide">Enterprise Payroll Management</p>
          </div>

          {/* Role tabs */}
          <div className="grid grid-cols-2 gap-1 bg-dark-600 rounded-xl p-1 mb-7">
            {['Admin', 'Employee'].map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`py-2 rounded-lg text-sm font-display font-semibold transition-all duration-200 ${
                  role === r
                    ? 'bg-accent text-white shadow-glow-sm'
                    : 'text-dark-300 hover:text-dark-50'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label">{role} ID</label>
              <input
                className="form-input"
                value={id}
                onChange={e => setId(e.target.value)}
                placeholder={role === 'Admin' ? 'A101' : 'E101'}
                autoComplete="username"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="relative">
                <input
                  className="form-input pr-10"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-300 hover:text-dark-50 transition-colors"
                  tabIndex={-1}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {authError && (
              <div className="mb-4 px-3 py-2.5 rounded-lg bg-danger/10 border border-danger/20 text-danger text-xs">
                {authError}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={authLoading}
              className="btn btn-primary btn-lg w-full mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {authLoading ? (
                <><Loader2 size={16} className="animate-spin" /> Authenticating…</>
              ) : (
                `Sign in as ${role} →`
              )}
            </button>
          </form>

          {/* Demo hint */}
          <div className="mt-5 p-4 rounded-xl bg-dark-600 border border-dark-500">
            <p className="text-xs text-dark-300 text-center mb-2 font-display font-semibold uppercase tracking-wider">
              Demo Credentials
            </p>
            <p className="text-xs text-dark-200 text-center font-mono">
              {role}: <span className="text-accent">{HINTS[role].id}</span> / <span className="text-accent">{HINTS[role].pass}</span>
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="w-full mt-2 text-xs text-accent hover:text-accent-400 transition-colors font-semibold"
            >
              Fill demo credentials
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-dark-300 mt-6">
          NetPay Nexus v1.0 · C++ Backend + React Frontend
        </p>
      </div>
    </div>
  )
}
