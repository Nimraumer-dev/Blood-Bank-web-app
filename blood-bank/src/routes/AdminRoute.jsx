import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectUser, selectInitializing } from '../features/auth/authSelectors'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../services/firebase'

const AdminRoute = ({ children }) => {
  const user = useSelector(selectUser)
  const initializing = useSelector(selectInitializing)
  const [role, setRole] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (!user) { setChecking(false); return }
    getDoc(doc(db, 'users', user.uid)).then(snap => {
      setRole(snap.exists() ? snap.data().role : 'user')
      setChecking(false)
    })
  }, [user])

  if (initializing || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0a' }}>
        <div className="w-10 h-10 rounded-full border-2 animate-spin" style={{ borderColor: '#27272a', borderTopColor: '#e11d48' }} />
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />
  if (role !== 'admin') return <Navigate to="/dashboard" replace />

  return children
}

export default AdminRoute
