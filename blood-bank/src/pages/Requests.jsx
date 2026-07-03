import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { loadRequests } from '../features/requests/requestSlice'
import { selectRequests, selectRequestsLoading, selectUrgentRequests } from '../features/requests/requestSelectors'
import RequestCard from '../components/RequestCard'
import { BLOOD_GROUPS } from '../utils/constants'

const selectStyle = {
  padding: '8px 12px', borderRadius: '10px', background: '#1a1a1a',
  border: '1px solid #27272a', color: '#a1a1aa', fontSize: '13px', outline: 'none'
}

const Requests = () => {
  const dispatch = useDispatch()
  const requests = useSelector(selectRequests)
  const loading = useSelector(selectRequestsLoading)
  const urgent = useSelector(selectUrgentRequests)
  const [filter, setFilter] = useState({ status: '', bloodGroup: '' })

  useEffect(() => { dispatch(loadRequests()) }, [dispatch])

  const filtered = requests.filter(r => {
    const statusMatch =
      !filter.status ||
      (filter.status === 'urgent' && r.isUrgent && !r.isFulfilled) ||
      (filter.status === 'fulfilled' && r.isFulfilled) ||
      (filter.status === 'active' && !r.isFulfilled && !r.isUrgent)

    const bloodMatch = !filter.bloodGroup || r.bloodGroup === filter.bloodGroup
    return statusMatch && bloodMatch
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Blood <span style={{ color: '#e11d48' }}>Requests</span></h1>
          <p className="text-sm mt-1" style={{ color: '#71717a' }}>{urgent.length} urgent • {requests.length} total</p>
        </div>
        <Link to="/request"
          className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
          style={{ background: '#e11d48', boxShadow: '0 0 20px rgba(225,29,72,0.3)' }}
          onMouseEnter={e => e.target.style.background = '#f43f5e'}
          onMouseLeave={e => e.target.style.background = '#e11d48'}>
          + New Request
        </Link>
      </div>

      {/* Urgent Banner */}
      {urgent.length > 0 && (
        <div className="rounded-2xl p-4 flex items-center gap-3"
          style={{ background: 'rgba(225,29,72,0.08)', border: '1px solid rgba(225,29,72,0.25)' }}>
          <span className="text-xl">🚨</span>
          <p className="text-sm font-medium" style={{ color: '#f43f5e' }}>
            {urgent.length} urgent request{urgent.length > 1 ? 's' : ''} need immediate attention!
          </p>
        </div>
      )}

      {/* Filters */}
      <div className="rounded-2xl p-4 flex flex-wrap gap-3" style={{ background: '#111111', border: '1px solid #27272a' }}>
        <select value={filter.status} onChange={e => setFilter({ ...filter, status: e.target.value })} style={selectStyle}>
          <option value="">All Status</option>
          <option value="urgent">Urgent</option>
          <option value="active">Active</option>
          <option value="fulfilled">Fulfilled</option>
        </select>
        <select value={filter.bloodGroup} onChange={e => setFilter({ ...filter, bloodGroup: e.target.value })} style={selectStyle}>
          <option value="">All Blood Groups</option>
          {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
        </select>
        <button onClick={() => setFilter({ status: '', bloodGroup: '' })}
          className="text-xs px-3 py-2 rounded-lg transition-colors"
          style={{ background: '#1a1a1a', color: '#71717a', border: '1px solid #27272a' }}
          onMouseEnter={e => { e.target.style.color = '#f43f5e'; e.target.style.borderColor = '#e11d48' }}
          onMouseLeave={e => { e.target.style.color = '#71717a'; e.target.style.borderColor = '#27272a' }}>
          Reset
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-10 h-10 rounded-full border-2 animate-spin" style={{ borderColor: '#27272a', borderTopColor: '#e11d48' }} />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl" style={{ background: '#111111', border: '1px solid #27272a' }}>
          <p className="text-4xl mb-3">📋</p>
          <p className="text-sm font-medium text-white">No requests found</p>
          <p className="text-xs mt-1" style={{ color: '#71717a' }}>Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(r => <RequestCard key={r.id} request={r} />)}
        </div>
      )}
    </div>
  )
}

export default Requests
