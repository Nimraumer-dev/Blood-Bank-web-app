import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../features/auth/authSlice'
import { selectUser } from '../features/auth/authSelectors'
import { selectUrgentRequests } from '../features/requests/requestSelectors'
import { loadRequests } from '../features/requests/requestSlice'
import BloodDrop from './BloodDrop'

const navLinks = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/donors', label: 'Donors' },
  { path: '/donate', label: 'Donate' },
  { path: '/requests', label: 'Requests' },
  { path: '/admin', label: 'Admin' },
]

const Navbar = ({ onMenuClick }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const user = useSelector(selectUser)
  const urgentRequests = useSelector(selectUrgentRequests)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const dropdownRef = useRef(null)
  const notifRef = useRef(null)

  useEffect(() => { dispatch(loadRequests()) }, [dispatch])

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = async () => {
    await dispatch(logout())
    navigate('/login')
  }

  const currentPage = navLinks.find(l => l.path === location.pathname)?.label || ''

  return (
    <header
      className="fixed top-0 right-0 z-40 flex items-center justify-between px-6 h-16 left-0 lg:left-[260px]"
      style={{ background: 'rgba(10,10,10,0.95)', borderBottom: '1px solid #1a1a1a', backdropFilter: 'blur(12px)' }}
    >
      {/* Left */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg"
          style={{ color: '#a1a1aa' }}
        >
          <span className="block w-6 h-0.5 bg-current" />
          <span className="block w-6 h-0.5 bg-current" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>

        <Link to="/" className="flex items-center gap-1.5 sm:gap-2">
          <BloodDrop size={28} />
          <span className="font-bold text-white text-lg sm:text-xl">Blood<span style={{ color: '#e11d48' }}>Bank</span></span>
        </Link>

        {currentPage && (
          <>
            <div className="hidden lg:block w-px h-5" style={{ background: '#27272a' }} />
            <span className="hidden lg:block text-sm font-medium" style={{ color: '#71717a' }}>{currentPage}</span>
          </>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-lg transition-colors"
            style={{ color: '#a1a1aa', background: notifOpen ? '#1a1a1a' : 'transparent' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-5 sm:h-5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {urgentRequests.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center text-white font-bold"
                style={{ background: '#e11d48', fontSize: '9px', boxShadow: '0 0 8px rgba(225,29,72,0.8)' }}>
                {urgentRequests.length > 9 ? '9+' : urgentRequests.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-64 sm:w-72 rounded-xl overflow-hidden z-50"
              style={{ background: '#111111', border: '1px solid #27272a', boxShadow: '0 0 30px rgba(0,0,0,0.5)' }}>
              <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid #1a1a1a' }}>
                <p className="text-xs font-semibold text-white">Urgent Requests</p>
                {urgentRequests.length > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: 'rgba(225,29,72,0.15)', color: '#f43f5e' }}>
                    {urgentRequests.length} urgent
                  </span>
                )}
              </div>
              {urgentRequests.length === 0 ? (
                <div className="px-4 py-6 text-center">
                  <p className="text-xs" style={{ color: '#71717a' }}>No urgent requests</p>
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto">
                  {urgentRequests.slice(0, 5).map(r => (
                    <Link key={r.id} to="/requests" onClick={() => setNotifOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 transition-colors"
                      style={{ borderBottom: '1px solid #1a1a1a' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#1a1a1a'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: 'rgba(225,29,72,0.2)', color: '#f43f5e' }}>
                        {r.bloodGroup}
                      </span>
                      <div className="overflow-hidden">
                        <p className="text-xs font-medium text-white truncate">{r.patientName}</p>
                        <p className="text-xs truncate" style={{ color: '#71717a' }}>{r.hospital} • {r.city}</p>
                      </div>
                      <span className="text-xs flex-shrink-0" style={{ color: '#f43f5e' }}>🚨</span>
                    </Link>
                  ))}
                </div>
              )}
              <Link to="/requests" onClick={() => setNotifOpen(false)}
                className="block text-center py-3 text-xs font-medium transition-colors"
                style={{ color: '#e11d48', borderTop: '1px solid #1a1a1a' }}
                onMouseEnter={e => e.target.style.color = '#f43f5e'}
                onMouseLeave={e => e.target.style.color = '#e11d48'}>
                View all requests →
              </Link>
            </div>
          )}
        </div>

        {/* User dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 rounded-xl transition-all duration-200"
            style={{ background: '#1a1a1a', border: '1px solid #27272a' }}
          >
            <div className="w-6 sm:w-7 h-6 sm:h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
              style={{ background: '#e11d48' }}>
              {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <span className="hidden sm:block text-sm font-medium text-white max-w-[120px] truncate">
              {user?.displayName || user?.email}
            </span>
            <span style={{ color: '#71717a', fontSize: '8px' }} className="sm:text-xs">▼</span>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl overflow-hidden z-50"
              style={{ background: '#111111', border: '1px solid #27272a', boxShadow: '0 0 30px rgba(0,0,0,0.5)' }}>
              <div className="px-4 py-3" style={{ borderBottom: '1px solid #1a1a1a' }}>
                <p className="text-xs font-medium text-white truncate">{user?.displayName}</p>
                <p className="text-xs truncate" style={{ color: '#71717a' }}>{user?.email}</p>
              </div>
              <button onClick={handleLogout}
                className="w-full text-left px-4 py-3 text-sm transition-colors"
                style={{ color: '#f43f5e' }}
                onMouseEnter={e => e.target.style.background = 'rgba(225,29,72,0.1)'}
                onMouseLeave={e => e.target.style.background = 'transparent'}>
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
