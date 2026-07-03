import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteRequest, updateRequest } from '../features/requests/requestSlice'

const RequestCard = ({ request }) => {
  const dispatch = useDispatch()
  const { id, patientName, bloodGroup, city, hospital, contact, isUrgent, isFulfilled } = request

  const statusStyle = isFulfilled
    ? { bg: 'rgba(34,197,94,0.15)', color: '#4ade80', border: 'rgba(34,197,94,0.3)', label: '✔ Fulfilled' }
    : isUrgent
    ? { bg: 'rgba(225,29,72,0.15)', color: '#f43f5e', border: 'rgba(225,29,72,0.3)', label: '🚨 Urgent' }
    : { bg: 'rgba(234,179,8,0.15)', color: '#facc15', border: 'rgba(234,179,8,0.3)', label: '📋 Active' }

  return (
    <div className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-200"
      style={{
        background: '#111111',
        border: `1px solid ${isUrgent && !isFulfilled ? 'rgba(225,29,72,0.3)' : '#27272a'}`,
        boxShadow: isUrgent && !isFulfilled ? '0 0 20px rgba(225,29,72,0.1)' : 'none'
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(225,29,72,0.3)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = isUrgent && !isFulfilled ? 'rgba(225,29,72,0.3)' : '#27272a' }}>

      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{ background: 'rgba(225,29,72,0.2)', color: '#f43f5e', border: '1px solid rgba(225,29,72,0.3)' }}>
            {bloodGroup}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{patientName}</p>
            <p className="text-xs" style={{ color: '#71717a' }}>{hospital} • {city}</p>
          </div>
        </div>
        <span className="text-xs px-2 py-1 rounded-full font-medium flex-shrink-0"
          style={{ background: statusStyle.bg, color: statusStyle.color, border: `1px solid ${statusStyle.border}` }}>
          {statusStyle.label}
        </span>
      </div>

      {/* Contact */}
      {contact && (
        <p className="text-xs" style={{ color: '#71717a' }}>📞 {contact}</p>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-3" style={{ borderTop: '1px solid #1a1a1a' }}>
        {!isFulfilled && (
          <button onClick={() => dispatch(updateRequest({ id, data: { isFulfilled: true } }))}
            className="flex-1 text-xs py-1.5 rounded-lg font-medium transition-colors"
            style={{ background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)' }}
            onMouseEnter={e => e.target.style.background = 'rgba(34,197,94,0.2)'}
            onMouseLeave={e => e.target.style.background = 'rgba(34,197,94,0.1)'}>
            Mark Fulfilled
          </button>
        )}
        <button onClick={() => dispatch(deleteRequest(id))}
          className="flex-1 text-xs py-1.5 rounded-lg font-medium transition-colors"
          style={{ background: 'rgba(225,29,72,0.1)', color: '#f43f5e', border: '1px solid rgba(225,29,72,0.2)' }}
          onMouseEnter={e => e.target.style.background = 'rgba(225,29,72,0.2)'}
          onMouseLeave={e => e.target.style.background = 'rgba(225,29,72,0.1)'}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default RequestCard
