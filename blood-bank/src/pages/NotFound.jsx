import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0a' }}>
    <div className="text-center space-y-6">
      <div className="relative inline-block">
        <p className="text-8xl font-black text-white">4<span style={{ color: '#e11d48' }}>0</span>4</p>
        <div className="absolute inset-0 blur-3xl opacity-20 rounded-full" style={{ background: '#e11d48' }} />
      </div>
      <div>
        <p className="text-lg font-semibold text-white">Page Not Found</p>
        <p className="text-sm mt-1" style={{ color: '#71717a' }}>The page you're looking for doesn't exist.</p>
      </div>
      <Link to="/dashboard"
        className="inline-block px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200"
        style={{ background: '#e11d48', boxShadow: '0 0 20px rgba(225,29,72,0.3)' }}
        onMouseEnter={e => e.target.style.background = '#f43f5e'}
        onMouseLeave={e => e.target.style.background = '#e11d48'}>
        Back to Dashboard
      </Link>
    </div>
  </div>
)

export default NotFound
