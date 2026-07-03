import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteDonor, updateDonor } from '../features/donors/donorSlice'
import maskCnic from '../utils/maskCnic'

const DonorCard = ({ donor }) => {
  const dispatch = useDispatch()
  const { id, name, bloodGroup, city, phone, cnic, isAvailable, lastDonated } = donor

  const toggleAvailability = () => {
    dispatch(updateDonor({ id, data: { isAvailable: !isAvailable } }))
  }

  return (
    <div className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-200"
      style={{ background: '#111111', border: '1px solid #27272a' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(225,29,72,0.3)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(225,29,72,0.08)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#27272a'; e.currentTarget.style.boxShadow = 'none' }}>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{ background: 'rgba(225,29,72,0.2)', color: '#f43f5e', border: '1px solid rgba(225,29,72,0.3)' }}>
            {bloodGroup}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{name}</p>
            <p className="text-xs" style={{ color: '#71717a' }}>{city}</p>
          </div>
        </div>
        <span className="text-xs px-2 py-1 rounded-full font-medium flex-shrink-0"
          style={{
            background: isAvailable ? 'rgba(34,197,94,0.15)' : 'rgba(113,113,122,0.15)',
            color: isAvailable ? '#4ade80' : '#71717a'
          }}>
          {isAvailable ? '● Available' : '● Unavailable'}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-1.5">
        <p className="text-xs" style={{ color: '#71717a' }}>📞 {phone}</p>
        {cnic && <p className="text-xs font-mono" style={{ color: '#71717a' }}>🪪 {maskCnic(cnic)}</p>}
        {lastDonated && <p className="text-xs" style={{ color: '#71717a' }}>🩸 Last donated: {lastDonated}</p>}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-3" style={{ borderTop: '1px solid #1a1a1a' }}>
        <button onClick={toggleAvailability}
          className="flex-1 text-xs py-1.5 rounded-lg transition-colors font-medium"
          style={{ background: '#1a1a1a', color: '#a1a1aa', border: '1px solid #27272a' }}
          onMouseEnter={e => { e.target.style.borderColor = '#e11d48'; e.target.style.color = '#f43f5e' }}
          onMouseLeave={e => { e.target.style.borderColor = '#27272a'; e.target.style.color = '#a1a1aa' }}>
          {isAvailable ? 'Mark Unavailable' : 'Mark Available'}
        </button>
        <button onClick={() => dispatch(deleteDonor(id))}
          className="flex-1 text-xs py-1.5 rounded-lg transition-colors font-medium"
          style={{ background: 'rgba(225,29,72,0.1)', color: '#f43f5e', border: '1px solid rgba(225,29,72,0.2)' }}
          onMouseEnter={e => e.target.style.background = 'rgba(225,29,72,0.2)'}
          onMouseLeave={e => e.target.style.background = 'rgba(225,29,72,0.1)'}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default DonorCard
