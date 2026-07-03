const BloodDrop = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="dropGrad" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#ff6b8a" />
        <stop offset="50%" stopColor="#e11d48" />
        <stop offset="100%" stopColor="#7f1d1d" />
      </radialGradient>
      <radialGradient id="shineGrad" cx="35%" cy="30%" r="40%">
        <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
      </radialGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="shadow">
        <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#e11d48" floodOpacity="0.5" />
      </filter>
    </defs>
    {/* Main drop shape */}
    <path
      d="M50 5 C50 5 15 50 15 72 C15 92 31 108 50 108 C69 108 85 92 85 72 C85 50 50 5 50 5Z"
      fill="url(#dropGrad)"
      filter="url(#shadow)"
    />
    {/* 3D shine highlight */}
    <path
      d="M50 5 C50 5 15 50 15 72 C15 92 31 108 50 108 C69 108 85 92 85 72 C85 50 50 5 50 5Z"
      fill="url(#shineGrad)"
    />
    {/* Inner shine spot */}
    <ellipse cx="38" cy="45" rx="10" ry="14" fill="rgba(255,255,255,0.25)" transform="rotate(-20 38 45)" />
    {/* Small shine dot */}
    <circle cx="42" cy="38" r="4" fill="rgba(255,255,255,0.35)" />
  </svg>
)

export default BloodDrop
