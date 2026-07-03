import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { selectUser, selectInitializing } from '../features/auth/authSelectors'

const ProtectedRoute = ({ children }) => {
  const user = useSelector(selectUser)
  const initializing = useSelector(selectInitializing)

  if (initializing) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0a' }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 animate-spin" style={{ borderColor: '#27272a', borderTopColor: '#e11d48' }} />
          <p className="text-sm" style={{ color: '#71717a' }}>Loading...</p>
        </div>
      </div>
    )
  }

  return user ? children : <Navigate to="/login" replace />
}

export default ProtectedRoute
