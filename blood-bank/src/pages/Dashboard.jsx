import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { loadDonors } from '../features/donors/donorSlice'
import { loadRequests } from '../features/requests/requestSlice'
import { selectDonors } from '../features/donors/donorSelectors'
import { selectRequests, selectUrgentRequests } from '../features/requests/requestSelectors'
import { selectUser } from '../features/auth/authSelectors'
import { BLOOD_GROUPS } from '../utils/constants'

const StatCard = ({ label, value, icon, glow }) => (
  <div className="rounded-2xl p-6 flex items-center gap-4 transition-all duration-200"
    style={{ background: '#111111', border: `1px solid ${glow ? 'rgba(225,29,72,0.3)' : '#27272a'}`, boxShadow: glow ? '0 0 20px rgba(225,29,72,0.1)' : 'none' }}>
    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
      style={{ background: glow ? 'rgba(225,29,72,0.15)' : '#1a1a1a' }}>{icon}</div>
    <div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs mt-0.5" style={{ color: '#71717a' }}>{label}</p>
    </div>
  </div>
)

const Dashboard = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const donors = useSelector(selectDonors)
  const requests = useSelector(selectRequests)
  const urgent = useSelector(selectUrgentRequests)

  useEffect(() => {
    dispatch(loadDonors())
    dispatch(loadRequests())
  }, [dispatch])

  const available = donors.filter(d => d.isAvailable).length
  const fulfilled = requests.filter(r => r.isFulfilled).length

  const bloodGroupStats = BLOOD_GROUPS.map(bg => ({
    group: bg,
    count: donors.filter(d => d.bloodGroup === bg).length
  }))

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Welcome back, <span style={{ color: '#e11d48' }}>{user?.displayName || 'User'}</span> 👋</h1>
        <p className="text-sm mt-1" style={{ color: '#71717a' }}>Here's what's happening in your blood bank today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Donors" value={donors.length} icon="🩸" glow />
        <StatCard label="Available Donors" value={available} icon="✅" />
        <StatCard label="Total Requests" value={requests.length} icon="📋" />
        <StatCard label="Urgent Requests" value={urgent.length} icon="🚨" glow />
      </div>

      {/* Blood Group Stats */}
      <div className="rounded-2xl p-6" style={{ background: '#111111', border: '1px solid #27272a' }}>
        <h2 className="text-sm font-semibold text-white mb-4">Blood Group Distribution</h2>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {bloodGroupStats.map(({ group, count }) => (
            <div key={group} className="flex flex-col items-center gap-2 p-3 rounded-xl"
              style={{ background: '#1a1a1a', border: count > 0 ? '1px solid rgba(225,29,72,0.25)' : '1px solid #27272a' }}>
              <span className="text-sm font-bold" style={{ color: count > 0 ? '#f43f5e' : '#3f3f46' }}>{group}</span>
              <span className="text-lg font-bold text-white">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Requests */}
      <div className="rounded-2xl p-6" style={{ background: '#111111', border: '1px solid #27272a' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white">Recent Requests</h2>
          <Link to="/requests" className="text-xs font-medium transition-colors" style={{ color: '#e11d48' }}>View all →</Link>
        </div>
        {requests.length === 0 ? (
          <p className="text-sm text-center py-6" style={{ color: '#3f3f46' }}>No requests yet</p>
        ) : (
          <div className="space-y-3">
            {requests.slice(0, 5).map(r => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: '#1a1a1a' }}>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: 'rgba(225,29,72,0.2)', color: '#f43f5e' }}>{r.bloodGroup}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{r.patientName}</p>
                    <p className="text-xs" style={{ color: '#71717a' }}>{r.city} • {r.hospital}</p>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full font-medium"
                  style={{
                    background: r.isFulfilled ? 'rgba(34,197,94,0.15)' : r.isUrgent ? 'rgba(225,29,72,0.15)' : 'rgba(234,179,8,0.15)',
                    color: r.isFulfilled ? '#4ade80' : r.isUrgent ? '#f43f5e' : '#facc15'
                  }}>
                  {r.isFulfilled ? 'Fulfilled' : r.isUrgent ? 'Urgent' : 'Active'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/donate', label: 'Register Donor', icon: '💉', desc: 'Add a new blood donor' },
          { to: '/request', label: 'New Request', icon: '🚑', desc: 'Submit a blood request' },
          { to: '/donors', label: 'Find Donors', icon: '🔍', desc: 'Search available donors' },
        ].map(({ to, label, icon, desc }) => (
          <Link key={to} to={to}
            className="flex items-center gap-4 p-5 rounded-2xl transition-all duration-200 group"
            style={{ background: '#111111', border: '1px solid #27272a' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(225,29,72,0.3)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(225,29,72,0.08)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#27272a'; e.currentTarget.style.boxShadow = 'none' }}
          >
            <span className="text-2xl">{icon}</span>
            <div>
              <p className="text-sm font-semibold text-white">{label}</p>
              <p className="text-xs" style={{ color: '#71717a' }}>{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
