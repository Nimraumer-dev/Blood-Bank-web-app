import React, { useState } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Offset for desktop sidebar */}
      <div className="lg:pl-[260px]">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="pt-16 min-h-screen">
          <div className="px-3 sm:px-4 md:px-6 py-6 sm:py-8 max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout
