import React from 'react'

const Loader = ({ fullScreen = false }) => {
  const content = (
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 rounded-full border-2 animate-spin"
        style={{ borderColor: '#27272a', borderTopColor: '#e11d48' }} />
      <p className="text-sm" style={{ color: '#71717a' }}>Loading...</p>
    </div>
  )

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0a' }}>
        {content}
      </div>
    )
  }

  return <div className="flex justify-center py-16">{content}</div>
}

export default Loader
