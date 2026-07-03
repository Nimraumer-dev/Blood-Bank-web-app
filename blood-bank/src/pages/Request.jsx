import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addRequest } from '../features/requests/requestSlice'
import { selectRequestsLoading } from '../features/requests/requestSelectors'
import { selectUser } from '../features/auth/authSelectors'
import { BLOOD_GROUPS, CITIES } from '../utils/constants'

const Field = ({ label, children }) => (
  <div>
    <label className="block text-xs font-medium mb-2" style={{ color: '#a1a1aa' }}>{label}</label>
    {children}
  </div>
)

const inputStyle = {
  width: '100%', padding: '8px 12px', borderRadius: '12px',
  background: '#1a1a1a', border: '1px solid #27272a',
  color: '#fff', fontSize: '13px', outline: 'none'
}

const Request = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(selectRequestsLoading)
  const user = useSelector(selectUser)

  const [form, setForm] = useState({
    patientName: '',
    bloodGroup: '',
    city: '',
    hospital: '',
    contact: '',
    isUrgent: false,
    isFulfilled: false,
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const focusStyle = (e) => { e.target.style.borderColor = '#e11d48' }
  const blurStyle = (e) => { e.target.style.borderColor = '#27272a' }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await dispatch(addRequest({ ...form, requestedBy: user.uid }))
    if (result.meta.requestStatus === 'fulfilled') navigate('/requests')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6 px-4 sm:px-0">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white">Blood <span style={{ color: '#e11d48' }}>Request</span></h1>
        <p className="text-xs sm:text-sm mt-1" style={{ color: '#71717a' }}>Submit an urgent blood request</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl p-4 sm:p-6 space-y-4 sm:space-y-5"
        style={{ background: '#111111', border: '1px solid #27272a', boxShadow: '0 0 40px rgba(225,29,72,0.05)' }}>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

          <Field label="Patient Name">
            <input name="patientName" value={form.patientName} onChange={handleChange}
              placeholder="Ahmed Khan" required
              style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
          </Field>

          <Field label="Blood Group">
            <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}
              required style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </Field>

          <Field label="Hospital">
            <input name="hospital" value={form.hospital} onChange={handleChange}
              placeholder="Aga Khan Hospital" required
              style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
          </Field>

          <Field label="City">
            <select name="city" value={form.city} onChange={handleChange}
              required style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}>
              <option value="">Select city</option>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>

          <Field label="Contact Number">
            <input name="contact" value={form.contact} onChange={handleChange}
              placeholder="03XX-XXXXXXX" required
              style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
          </Field>

          <Field label="Priority">
            <div className="flex gap-3">
              {[false, true].map(val => (
                <button key={String(val)} type="button"
                  onClick={() => setForm({ ...form, isUrgent: val })}
                  className="flex-1 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200"
                  style={{
                    background: form.isUrgent === val ? (val ? 'rgba(225,29,72,0.15)' : 'rgba(234,179,8,0.15)') : '#1a1a1a',
                    border: form.isUrgent === val ? (val ? '1px solid rgba(225,29,72,0.3)' : '1px solid rgba(234,179,8,0.3)') : '1px solid #27272a',
                    color: form.isUrgent === val ? (val ? '#f43f5e' : '#facc15') : '#71717a'
                  }}>
                  {val ? '🚨 Urgent' : '📋 Normal'}
                </button>
              ))}
            </div>
          </Field>

        </div>

        <button type="submit" disabled={loading}
          className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200"
          style={{ background: loading ? '#7f1d1d' : '#e11d48', boxShadow: loading ? 'none' : '0 0 20px rgba(225,29,72,0.3)' }}
          onMouseEnter={e => { if (!loading) e.target.style.background = '#f43f5e' }}
          onMouseLeave={e => { if (!loading) e.target.style.background = '#e11d48' }}>
          {loading ? 'Submitting...' : 'Submit Request'}
        </button>

      </form>
    </div>
  )
}

export default Request
