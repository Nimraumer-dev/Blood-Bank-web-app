import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addDonor } from '../features/donors/donorSlice'
import { selectDonorsLoading } from '../features/donors/donorSelectors'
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

const Donate = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(selectDonorsLoading)
  const user = useSelector(selectUser)

  const [form, setForm] = useState({
    name: '',
    cnic: '',
    bloodGroup: '',
    city: '',
    phone: '',
    lastDonated: '',
    medicalNotes: '',
    isAvailable: true,
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const focusStyle = (e) => { e.target.style.borderColor = '#e11d48' }
  const blurStyle = (e) => { e.target.style.borderColor = '#27272a' }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await dispatch(addDonor({ ...form, userId: user.uid }))
    if (result.meta.requestStatus === 'fulfilled') navigate('/donors')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6 px-4 sm:px-0">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white">Register <span style={{ color: '#e11d48' }}>Donor</span></h1>
        <p className="text-xs sm:text-sm mt-1" style={{ color: '#71717a' }}>Fill in your details to become a blood donor</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl p-4 sm:p-6 space-y-4 sm:space-y-5"
        style={{ background: '#111111', border: '1px solid #27272a', boxShadow: '0 0 40px rgba(225,29,72,0.05)' }}>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

          <Field label="Full Name">
            <input name="name" value={form.name} onChange={handleChange}
              placeholder="Ali Khan" required
              style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
          </Field>

          <Field label="CNIC">
            <input name="cnic" value={form.cnic} onChange={handleChange}
              placeholder="XXXXX-XXXXXXX-X" required
              style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
          </Field>

          <Field label="Blood Group">
            <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}
              required style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </Field>

          <Field label="City">
            <select name="city" value={form.city} onChange={handleChange}
              required style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}>
              <option value="">Select city</option>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>

          <Field label="Phone Number">
            <input name="phone" value={form.phone} onChange={handleChange}
              placeholder="03XX-XXXXXXX" required
              style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
          </Field>

          <Field label="Last Donation Date">
            <input name="lastDonated" type="date" value={form.lastDonated} onChange={handleChange}
              style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
          </Field>

        </div>

        <Field label="Medical Notes">
          <textarea name="medicalNotes" value={form.medicalNotes} onChange={handleChange}
            placeholder="Any medical conditions, allergies, or notes..."
            rows={3} style={{ ...inputStyle, resize: 'none' }}
            onFocus={focusStyle} onBlur={blurStyle} />
        </Field>

        <Field label="Availability">
          <div className="flex gap-3">
            {[true, false].map(val => (
              <button key={String(val)} type="button"
                onClick={() => setForm({ ...form, isAvailable: val })}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: form.isAvailable === val ? (val ? 'rgba(34,197,94,0.15)' : 'rgba(225,29,72,0.15)') : '#1a1a1a',
                  border: form.isAvailable === val ? (val ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(225,29,72,0.3)') : '1px solid #27272a',
                  color: form.isAvailable === val ? (val ? '#4ade80' : '#f43f5e') : '#71717a'
                }}>
                {val ? '✅ Available' : '❌ Not Available'}
              </button>
            ))}
          </div>
        </Field>

        <button type="submit" disabled={loading}
          className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200"
          style={{ background: loading ? '#7f1d1d' : '#e11d48', boxShadow: loading ? 'none' : '0 0 20px rgba(225,29,72,0.3)' }}
          onMouseEnter={e => { if (!loading) e.target.style.background = '#f43f5e' }}
          onMouseLeave={e => { if (!loading) e.target.style.background = '#e11d48' }}>
          {loading ? 'Saving...' : 'Register as Donor'}
        </button>

      </form>
    </div>
  )
}

export default Donate
