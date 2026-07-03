import React from 'react'
import { BLOOD_GROUPS, CITIES } from '../utils/constants'

const selectStyle = {
  padding: '6px 10px', borderRadius: '10px', background: '#1a1a1a',
  border: '1px solid #27272a', color: '#a1a1aa', fontSize: '12px', outline: 'none'
}

const SearchFilters = ({ filters, onChange, onReset }) => (
  <div className="flex flex-wrap gap-2 sm:gap-3 items-center">
    <input
      placeholder="Search by name..."
      value={filters.name}
      onChange={e => onChange({ ...filters, name: e.target.value })}
      style={{ ...selectStyle, color: '#fff', minWidth: '140px', fontSize: '12px' }}
      onFocus={e => e.target.style.borderColor = '#e11d48'}
      onBlur={e => e.target.style.borderColor = '#27272a'}
    />
    <select value={filters.bloodGroup} onChange={e => onChange({ ...filters, bloodGroup: e.target.value })} style={selectStyle}>
      <option value="">All Blood Groups</option>
      {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
    </select>
    <select value={filters.city} onChange={e => onChange({ ...filters, city: e.target.value })} style={selectStyle}>
      <option value="">All Cities</option>
      {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
    </select>
    <select value={filters.availability} onChange={e => onChange({ ...filters, availability: e.target.value })} style={selectStyle}>
      <option value="">All Availability</option>
      <option value="available">Available</option>
      <option value="unavailable">Not Available</option>
    </select>
    <button onClick={onReset}
      className="text-xs px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-colors whitespace-nowrap"
      style={{ background: '#1a1a1a', color: '#71717a', border: '1px solid #27272a', fontSize: '12px' }}
      onMouseEnter={e => { e.target.style.color = '#f43f5e'; e.target.style.borderColor = '#e11d48' }}
      onMouseLeave={e => { e.target.style.color = '#71717a'; e.target.style.borderColor = '#27272a' }}>
      Reset
    </button>
  </div>
)

export default SearchFilters
