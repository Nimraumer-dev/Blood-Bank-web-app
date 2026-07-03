import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { loadDonors } from '../features/donors/donorSlice'
import { selectDonors, selectDonorsLoading } from '../features/donors/donorSelectors'
import DonorCard from '../components/DonorCard'
import SearchFilters from '../components/SearchFilters'

const defaultFilters = { name: '', bloodGroup: '', city: '', availability: '' }

const Donors = () => {
  const dispatch = useDispatch()
  const donors = useSelector(selectDonors)
  const loading = useSelector(selectDonorsLoading)
  const [filters, setFilters] = useState(defaultFilters)

  useEffect(() => { dispatch(loadDonors()) }, [dispatch])

  const filtered = donors.filter(d => {
    return (
      (!filters.name || d.name?.toLowerCase().includes(filters.name.toLowerCase())) &&
      (!filters.bloodGroup || d.bloodGroup === filters.bloodGroup) &&
      (!filters.city || d.city === filters.city) &&
      (!filters.availability || (filters.availability === 'available' ? d.isAvailable : !d.isAvailable))
    )
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Blood <span style={{ color: '#e11d48' }}>Donors</span></h1>
          <p className="text-sm mt-1" style={{ color: '#71717a' }}>{donors.length} donors registered</p>
        </div>
        <Link to="/donate"
          className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
          style={{ background: '#e11d48', boxShadow: '0 0 20px rgba(225,29,72,0.3)' }}
          onMouseEnter={e => e.target.style.background = '#f43f5e'}
          onMouseLeave={e => e.target.style.background = '#e11d48'}>
          + Add Donor
        </Link>
      </div>

      <div className="rounded-2xl p-4" style={{ background: '#111111', border: '1px solid #27272a' }}>
        <SearchFilters filters={filters} onChange={setFilters} onReset={() => setFilters(defaultFilters)} />
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-10 h-10 rounded-full border-2 animate-spin" style={{ borderColor: '#27272a', borderTopColor: '#e11d48' }} />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl" style={{ background: '#111111', border: '1px solid #27272a' }}>
          <p className="text-4xl mb-3">🩸</p>
          <p className="text-sm font-medium text-white">No donors found</p>
          <p className="text-xs mt-1" style={{ color: '#71717a' }}>Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(donor => <DonorCard key={donor.id} donor={donor} />)}
        </div>
      )}
    </div>
  )
}

export default Donors
