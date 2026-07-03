import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login, register, clearError } from '../features/auth/authSlice'
import { selectAuthLoading, selectAuthError } from '../features/auth/authSelectors'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(selectAuthLoading)
  const error = useSelector(selectAuthError)

  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ displayName: '', email: '', password: '' })

  const handleChange = (e) => {
    dispatch(clearError())
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const action = isRegister
      ? register({ email: form.email, password: form.password, displayName: form.displayName })
      : login({ email: form.email, password: form.password })
    const result = await dispatch(action)
    if (result.meta.requestStatus === 'fulfilled') navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#0a0a0a' }}>

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.08) 0%, transparent 70%)' }} />
      </div>

      <div className="relative w-full max-w-md px-4 sm:px-0">

        {/* Logo */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-12 sm:w-16 h-12 sm:h-16 rounded-2xl mb-3 sm:mb-4" style={{ background: 'rgba(225,29,72,0.15)', border: '1px solid rgba(225,29,72,0.3)', boxShadow: '0 0 30px rgba(225,29,72,0.2)' }}>
            <svg width="32" height="32" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-10 sm:h-10">
              <defs>
                <radialGradient id="dropGrad" cx="40%" cy="35%" r="60%">
                  <stop offset="0%" stopColor="#ff6b8a" />
                  <stop offset="50%" stopColor="#e11d48" />
                  <stop offset="100%" stopColor="#7f1d1d" />
                </radialGradient>
              </defs>
              <path d="M50 5 C50 5 15 50 15 72 C15 92 31 108 50 108 C69 108 85 92 85 72 C85 50 50 5 50 5Z" fill="url(#dropGrad)" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Blood<span style={{ color: '#e11d48' }}>Bank</span></h1>
          <p className="mt-1 text-xs sm:text-sm" style={{ color: '#71717a' }}>Premium Blood Bank Management</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-6 sm:p-8" style={{ background: '#111111', border: '1px solid #27272a', boxShadow: '0 0 40px rgba(225,29,72,0.08)' }}>

          {/* Tabs */}
          <div className="flex rounded-xl p-1 mb-6 sm:mb-8" style={{ background: '#1a1a1a' }}>
            {['Login', 'Register'].map((tab) => (
              <button
                key={tab}
                onClick={() => { setIsRegister(tab === 'Register'); dispatch(clearError()) }}
                className="flex-1 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200"
                style={{
                  background: (tab === 'Register') === isRegister ? '#e11d48' : 'transparent',
                  color: (tab === 'Register') === isRegister ? '#fff' : '#71717a',
                  boxShadow: (tab === 'Register') === isRegister ? '0 0 15px rgba(225,29,72,0.4)' : 'none',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">

            {isRegister && (
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: '#a1a1aa' }}>Full Name</label>
                <input
                  type="text"
                  name="displayName"
                  value={form.displayName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl text-sm text-white placeholder-zinc-600 outline-none transition-all duration-200"
                  style={{ background: '#1a1a1a', border: '1px solid #27272a' }}
                  onFocus={e => e.target.style.borderColor = '#e11d48'}
                  onBlur={e => e.target.style.borderColor = '#27272a'}
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: '#a1a1aa' }}>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl text-sm text-white placeholder-zinc-600 outline-none transition-all duration-200"
                style={{ background: '#1a1a1a', border: '1px solid #27272a' }}
                onFocus={e => e.target.style.borderColor = '#e11d48'}
                onBlur={e => e.target.style.borderColor = '#27272a'}
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: '#a1a1aa' }}>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl text-sm text-white placeholder-zinc-600 outline-none transition-all duration-200"
                style={{ background: '#1a1a1a', border: '1px solid #27272a' }}
                onFocus={e => e.target.style.borderColor = '#e11d48'}
                onBlur={e => e.target.style.borderColor = '#27272a'}
              />
            </div>

            {error && (
              <div className="px-3 sm:px-4 py-2 sm:py-3 rounded-xl text-xs sm:text-sm" style={{ background: 'rgba(225,29,72,0.1)', border: '1px solid rgba(225,29,72,0.3)', color: '#f43f5e' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 sm:py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 mt-2"
              style={{ background: loading ? '#7f1d1d' : '#e11d48', boxShadow: loading ? 'none' : '0 0 20px rgba(225,29,72,0.4)' }}
              onMouseEnter={e => { if (!loading) e.target.style.background = '#f43f5e' }}
              onMouseLeave={e => { if (!loading) e.target.style.background = '#e11d48' }}
            >
              {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
            </button>

          </form>
        </div>

        <p className="text-center text-xs mt-4 sm:mt-6" style={{ color: '#3f3f46' }}>
          © {new Date().getFullYear()} BloodBank. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Login
