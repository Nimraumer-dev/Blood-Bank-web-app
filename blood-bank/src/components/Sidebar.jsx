import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../features/auth/authSlice'
import { selectUser } from '../features/auth/authSelectors'
import BloodDrop from './BloodDrop'

const navLinks = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/donors', label: 'Donors', icon: '🩸' },
  { path: '/donate', label: 'Register Donor', icon: '💉' },
  { path: '/requests', label: 'Requests', icon: '🚨' },
  { path: '/request', label: 'New Request', icon: '➕' },
  { path: '/admin', label: 'Admin', icon: '⚙️' },
]

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(selectUser)

  const handleLogout = async () => {
    await dispatch(logout())
    navigate('/login')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 h-16 flex-shrink-0" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <Link to="/" className="flex items-center gap-2">
          <BloodDrop size={28} />
          <span className="font-bold text-white text-lg">Blood<span style={{ color: '#e11d48' }}>Bank</span></span>
        </Link>
        <button onClick={onClose} className="lg:hidden text-zinc-500 hover:text-white transition-colors text-xl leading-none">×</button>
      </div>

      {/* User info */}
      <div className="mx-4 mt-4 p-3 rounded-xl flex-shrink-0" style={{ background: '#1a1a1a', border: '1px solid #27272a' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
            style={{ background: '#e11d48', boxShadow: '0 0 12px rgba(225,29,72,0.3)' }}>
            {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">{user?.displayName || 'User'}</p>
            <p className="text-xs truncate" style={{ color: '#71717a' }}>{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-4 mt-5 space-y-1 overflow-y-auto">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3 px-3" style={{ color: '#3f3f46' }}>Navigation</p>
        {navLinks.map(({ path, label, icon }) => {
          const active = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: active ? 'rgba(225,29,72,0.15)' : 'transparent',
                color: active ? '#f43f5e' : '#a1a1aa',
                border: active ? '1px solid rgba(225,29,72,0.25)' : '1px solid transparent',
                boxShadow: active ? '0 0 15px rgba(225,29,72,0.1)' : 'none',
              }}
            >
              <span className="text-base w-5 text-center">{icon}</span>
              {label}
              {active && <span className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#e11d48', boxShadow: '0 0 6px rgba(225,29,72,0.8)' }} />}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 flex-shrink-0" style={{ borderTop: '1px solid #1a1a1a' }}>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
          style={{ color: '#71717a' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(225,29,72,0.1)'; e.currentTarget.style.color = '#f43f5e' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#71717a' }}
        >
          <span>🚪</span>
          Sign Out
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        />
      )}

      {/* Mobile sidebar (slide-in) */}
      <aside
        className="fixed top-0 left-0 h-full z-50 lg:hidden transition-transform duration-300 ease-in-out"
        style={{
          width: '260px',
          background: '#0f0f0f',
          borderRight: '1px solid #1a1a1a',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        }}
      >
        <SidebarContent />
      </aside>

      {/* Desktop sidebar (always visible) */}
      <aside
        className="hidden lg:flex flex-col fixed top-0 left-0 h-full z-30"
        style={{
          width: '260px',
          background: '#0f0f0f',
          borderRight: '1px solid #1a1a1a',
        }}
      >
        <SidebarContent />
      </aside>
    </>
  )
}

export default Sidebar
