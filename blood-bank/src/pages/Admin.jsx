import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadDonors, deleteDonor } from '../features/donors/donorSlice'
import { loadRequests } from '../features/requests/requestSlice'
import { selectDonors } from '../features/donors/donorSelectors'
import { selectRequests, selectUrgentRequests } from '../features/requests/requestSelectors'
import { getUsers, updateUserRole } from '../services/rtdbService'
import { BLOOD_GROUPS } from '../utils/constants'

const tabs = ['overview', 'donors', 'requests', 'users']

const Admin = () => {
  const dispatch = useDispatch()
  const donors = useSelector(selectDonors)
  const requests = useSelector(selectRequests)
  const urgent = useSelector(selectUrgentRequests)
  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    dispatch(loadDonors())
    dispatch(loadRequests())
    getUsers().then(u => { setUsers(u); setUsersLoading(false) })
  }, [dispatch])

  const handleRoleChange = async (id, role) => {
    await updateUserRole(id, role)
    setUsers(users.map(u => u.id === id ? { ...u, role } : u))
  }

  const bloodGroupStats = BLOOD_GROUPS.map(bg => ({
    group: bg,
    count: donors.filter(d => d.bloodGroup === bg).length
  }))

  const stats = [
    { label: 'Total Donors', value: donors.length, icon: '🩸' },
    { label: 'Available', value: donors.filter(d => d.isAvailable).length, icon: '✅' },
    { label: 'Total Requests', value: requests.length, icon: '📋' },
    { label: 'Urgent', value: urgent.length, icon: '🚨', glow: true },
    { label: 'Fulfilled', value: requests.filter(r => r.isFulfilled).length, icon: '✔️' },
    { label: 'Total Users', value: users.length, icon: '👥' },
  ]

  return (
    <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white">Admin <span style={{ color: '#e11d48' }}>Dashboard</span></h1>
        <p className="text-xs sm:text-sm mt-1" style={{ color: '#71717a' }}>Full system overview and management</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 sm:gap-2 p-1 rounded-xl w-fit overflow-x-auto" style={{ background: '#1a1a1a' }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className="px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium capitalize transition-all duration-200 whitespace-nowrap"
            style={{
              background: activeTab === tab ? '#e11d48' : 'transparent',
              color: activeTab === tab ? '#fff' : '#71717a',
              boxShadow: activeTab === tab ? '0 0 15px rgba(225,29,72,0.4)' : 'none'
            }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
            {stats.map(({ label, value, icon, glow }) => (
              <div key={label} className="rounded-2xl p-3 sm:p-4 flex flex-col gap-1 sm:gap-2"
                style={{ background: '#111111', border: `1px solid ${glow ? 'rgba(225,29,72,0.3)' : '#27272a'}`, boxShadow: glow ? '0 0 20px rgba(225,29,72,0.1)' : 'none' }}>
                <span className="text-lg sm:text-xl">{icon}</span>
                <p className="text-lg sm:text-2xl font-bold text-white">{value}</p>
                <p className="text-xs" style={{ color: '#71717a' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Blood Group Distribution */}
          <div className="rounded-2xl p-4 sm:p-6" style={{ background: '#111111', border: '1px solid #27272a' }}>
            <h2 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">Blood Group Distribution</h2>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3">
              {bloodGroupStats.map(({ group, count }) => (
                <div key={group} className="flex flex-col items-center gap-1 sm:gap-2 p-2 sm:p-3 rounded-xl"
                  style={{ background: '#1a1a1a', border: count > 0 ? '1px solid rgba(225,29,72,0.25)' : '1px solid #27272a' }}>
                  <span className="text-xs sm:text-sm font-bold" style={{ color: count > 0 ? '#f43f5e' : '#3f3f46' }}>{group}</span>
                  <span className="text-base sm:text-lg font-bold text-white">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Donors Tab */}
      {activeTab === 'donors' && (
        <div className="rounded-2xl p-4 sm:p-6" style={{ background: '#111111', border: '1px solid #27272a' }}>
          <h2 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">All Donors ({donors.length})</h2>
          {donors.length === 0 ? (
            <p className="text-xs sm:text-sm text-center py-6" style={{ color: '#3f3f46' }}>No donors yet</p>
          ) : (
            <div className="space-y-2 overflow-x-auto">
              {donors.map(d => (
                <div key={d.id} className="flex items-center justify-between p-2 sm:p-3 rounded-xl gap-2" style={{ background: '#1a1a1a' }}>
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <span className="w-8 sm:w-9 h-8 sm:h-9 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: 'rgba(225,29,72,0.2)', color: '#f43f5e' }}>{d.bloodGroup}</span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-white truncate">{d.name}</p>
                      <p className="text-xs" style={{ color: '#71717a' }}>{d.city} • {d.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs px-2 py-1 rounded-full whitespace-nowrap"
                      style={{ background: d.isAvailable ? 'rgba(34,197,94,0.15)' : 'rgba(113,113,122,0.15)', color: d.isAvailable ? '#4ade80' : '#71717a' }}>
                      {d.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                    <button onClick={() => dispatch(deleteDonor(d.id))}
                      className="text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap"
                      style={{ background: 'rgba(225,29,72,0.1)', color: '#f43f5e', border: '1px solid rgba(225,29,72,0.2)' }}
                      onMouseEnter={e => e.target.style.background = 'rgba(225,29,72,0.2)'}
                      onMouseLeave={e => e.target.style.background = 'rgba(225,29,72,0.1)'}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Requests Tab */}
      {activeTab === 'requests' && (
        <div className="rounded-2xl p-4 sm:p-6" style={{ background: '#111111', border: '1px solid #27272a' }}>
          <h2 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">All Requests ({requests.length})</h2>
          {requests.length === 0 ? (
            <p className="text-xs sm:text-sm text-center py-6" style={{ color: '#3f3f46' }}>No requests yet</p>
          ) : (
            <div className="space-y-2 overflow-x-auto">
              {requests.map(r => (
                <div key={r.id} className="flex items-center justify-between p-2 sm:p-3 rounded-xl gap-2" style={{ background: '#1a1a1a' }}>
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <span className="w-8 sm:w-9 h-8 sm:h-9 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: 'rgba(225,29,72,0.2)', color: '#f43f5e' }}>{r.bloodGroup}</span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-white truncate">{r.patientName}</p>
                      <p className="text-xs" style={{ color: '#71717a' }}>{r.hospital} • {r.city}</p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full whitespace-nowrap"
                    style={{
                      background: r.isFulfilled ? 'rgba(34,197,94,0.15)' : r.isUrgent ? 'rgba(225,29,72,0.15)' : 'rgba(234,179,8,0.15)',
                      color: r.isFulfilled ? '#4ade80' : r.isUrgent ? '#f43f5e' : '#facc15'
                    }}>
                    {r.isFulfilled ? 'Fulfilled' : r.isUrgent ? '🚨 Urgent' : 'Active'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="rounded-2xl p-4 sm:p-6" style={{ background: '#111111', border: '1px solid #27272a' }}>
          <h2 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">User Management ({users.length})</h2>
          {usersLoading ? (
            <div className="flex justify-center py-8">
              <div className="w-8 h-8 rounded-full border-2 animate-spin" style={{ borderColor: '#27272a', borderTopColor: '#e11d48' }} />
            </div>
          ) : users.length === 0 ? (
            <p className="text-xs sm:text-sm text-center py-4" style={{ color: '#3f3f46' }}>No users found</p>
          ) : (
            <div className="space-y-2 overflow-x-auto">
              {users.map(u => (
                <div key={u.id} className="flex items-center justify-between p-2 sm:p-3 rounded-xl gap-2" style={{ background: '#1a1a1a' }}>
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm text-white flex-shrink-0"
                      style={{ background: '#e11d48' }}>
                      {u.displayName?.[0]?.toUpperCase() || u.email?.[0]?.toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-white truncate">{u.displayName || 'No name'}</p>
                      <p className="text-xs" style={{ color: '#71717a' }}>{u.email}</p>
                    </div>
                  </div>
                  <select value={u.role || 'user'} onChange={e => handleRoleChange(u.id, e.target.value)}
                    style={{ padding: '4px 8px', borderRadius: '8px', background: '#111111', border: '1px solid #27272a', color: u.role === 'admin' ? '#f43f5e' : '#a1a1aa', fontSize: '11px', outline: 'none', whiteSpace: 'nowrap' }}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Admin
