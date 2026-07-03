import React from 'react'
import { Link } from 'react-router-dom'
import { getCompatibleDonors } from '../utils/bloodCompatibility'
import { BLOOD_GROUPS } from '../utils/constants'
import BloodDrop from '../components/BloodDrop'

const compatibilityData = [
  { group: 'O-',  canDonateTo: 'All blood groups',         canReceiveFrom: 'O-',                     badge: '🌍 Universal Donor' },
  { group: 'O+',  canDonateTo: 'O+, A+, B+, AB+',         canReceiveFrom: 'O+, O-',                 badge: null },
  { group: 'A-',  canDonateTo: 'A+, A-, AB+, AB-',        canReceiveFrom: 'A-, O-',                 badge: null },
  { group: 'A+',  canDonateTo: 'A+, AB+',                  canReceiveFrom: 'A+, A-, O+, O-',         badge: null },
  { group: 'B-',  canDonateTo: 'B+, B-, AB+, AB-',        canReceiveFrom: 'B-, O-',                 badge: null },
  { group: 'B+',  canDonateTo: 'B+, AB+',                  canReceiveFrom: 'B+, B-, O+, O-',         badge: null },
  { group: 'AB-', canDonateTo: 'AB+, AB-',                 canReceiveFrom: 'AB-, A-, B-, O-',        badge: null },
  { group: 'AB+', canDonateTo: 'AB+ only',                 canReceiveFrom: 'All blood groups',       badge: '🏆 Universal Recipient' },
]

const Home = () => (
  <div className="min-h-screen px-4 py-16 relative overflow-hidden" style={{ background: '#0a0a0a' }}>

    {/* Background glow */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.07) 0%, transparent 70%)' }} />
    </div>

    <div className="relative max-w-5xl mx-auto space-y-20">

      {/* Hero */}
      <div className="text-center space-y-6 sm:space-y-8">
        <div className="inline-flex items-center justify-center w-16 sm:w-24 h-16 sm:h-24 rounded-3xl"
          style={{ background: 'rgba(225,29,72,0.1)', border: '1px solid rgba(225,29,72,0.2)', boxShadow: '0 0 60px rgba(225,29,72,0.25)' }}>
          <BloodDrop size={40} className="sm:w-16 sm:h-16" />
        </div>

        <div className="space-y-3 sm:space-y-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
            Blood<span style={{ color: '#e11d48' }}>Bank</span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg max-w-xl mx-auto" style={{ color: '#71717a' }}>
            Premium blood bank management system. Connect donors, manage requests, and save lives.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Link to="/login"
            className="px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all duration-200"
            style={{ background: '#e11d48', boxShadow: '0 0 25px rgba(225,29,72,0.4)' }}
            onMouseEnter={e => e.target.style.background = '#f43f5e'}
            onMouseLeave={e => e.target.style.background = '#e11d48'}>
            Get Started
          </Link>
          <Link to="/dashboard"
            className="px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200"
            style={{ background: '#111111', color: '#a1a1aa', border: '1px solid #27272a' }}
            onMouseEnter={e => { e.target.style.borderColor = 'rgba(225,29,72,0.3)'; e.target.style.color = '#fff' }}
            onMouseLeave={e => { e.target.style.borderColor = '#27272a'; e.target.style.color = '#a1a1aa' }}>
            Dashboard
          </Link>
        </div>

        {/* Feature pills */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto">
          {[
            { icon: '🩸', label: 'Donor Management' },
            { icon: '🚨', label: 'Urgent Requests' },
            { icon: '📊', label: 'Admin Dashboard' },
          ].map(({ icon, label }) => (
            <div key={label} className="p-3 sm:p-4 rounded-2xl"
              style={{ background: '#111111', border: '1px solid #27272a' }}>
              <p className="text-xl sm:text-2xl mb-1 sm:mb-2">{icon}</p>
              <p className="text-xs font-medium" style={{ color: '#71717a' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Blood Compatibility Table */}
      <div className="space-y-4 sm:space-y-6">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Blood <span style={{ color: '#e11d48' }}>Compatibility</span> Chart</h2>
          <p className="text-xs sm:text-sm mt-2" style={{ color: '#71717a' }}>Know who can donate to whom</p>
        </div>

        {/* Universal badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-2xl flex items-center gap-3 sm:gap-4"
            style={{ background: 'rgba(225,29,72,0.08)', border: '1px solid rgba(225,29,72,0.25)', boxShadow: '0 0 20px rgba(225,29,72,0.08)' }}>
            <span className="text-2xl sm:text-3xl flex-shrink-0">🌍</span>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">O− Universal Donor</p>
              <p className="text-xs mt-1" style={{ color: '#a1a1aa' }}>Can donate to <span style={{ color: '#f43f5e' }}>all blood groups</span></p>
            </div>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl flex items-center gap-3 sm:gap-4"
            style={{ background: 'rgba(234,179,8,0.08)', border: '1px solid rgba(234,179,8,0.25)' }}>
            <span className="text-2xl sm:text-3xl flex-shrink-0">🏆</span>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">AB+ Universal Recipient</p>
              <p className="text-xs mt-1" style={{ color: '#a1a1aa' }}>Can receive from <span style={{ color: '#facc15' }}>all blood groups</span></p>
            </div>
          </div>
        </div>

        {/* Compatibility Table */}
        <div className="rounded-2xl overflow-x-auto" style={{ border: '1px solid #27272a' }}>
          {/* Table header */}
          <div className="grid grid-cols-3 px-3 sm:px-5 py-2 sm:py-3 text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
            style={{ background: '#1a1a1a', color: '#71717a', borderBottom: '1px solid #27272a' }}>
            <span>Blood Group</span>
            <span>Can Donate To</span>
            <span>Can Receive From</span>
          </div>

          {/* Table rows */}
          {compatibilityData.map(({ group, canDonateTo, canReceiveFrom, badge }, i) => (
            <div key={group}
              className="grid grid-cols-3 px-3 sm:px-5 py-3 sm:py-4 items-center transition-colors text-xs sm:text-sm"
              style={{
                background: i % 2 === 0 ? '#111111' : '#0f0f0f',
                borderBottom: i < compatibilityData.length - 1 ? '1px solid #1a1a1a' : 'none'
              }}>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="w-8 sm:w-10 h-8 sm:h-10 rounded-xl flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0"
                  style={{ background: 'rgba(225,29,72,0.15)', color: '#f43f5e', border: '1px solid rgba(225,29,72,0.25)' }}>
                  {group}
                </span>
                {badge && (
                  <span className="text-xs px-2 py-0.5 rounded-full hidden sm:block"
                    style={{ background: 'rgba(225,29,72,0.1)', color: '#f43f5e', border: '1px solid rgba(225,29,72,0.2)' }}>
                    {badge}
                  </span>
                )}
              </div>
              <p style={{ color: '#a1a1aa' }}>{canDonateTo}</p>
              <p style={{ color: '#a1a1aa' }}>{canReceiveFrom}</p>
            </div>
          ))}
        </div>

        {/* Compatible donors hint */}
        <p className="text-center text-xs" style={{ color: '#3f3f46' }}>
          Use the donor search to find compatible donors in your city
        </p>
      </div>

    </div>
  </div>
)

export default Home
