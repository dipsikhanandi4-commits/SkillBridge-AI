import { lazy, Suspense } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

// Your existing App.jsx, unchanged
const App = lazy(() => import('../App.jsx'))

export default function DashboardPage() {
  const { user, logout } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return (
    <Suspense fallback={<p>Loading your dashboard…</p>}>
      {/* key remounts App when a different student logs in */}
      <App key={user.email} user={user} onLogout={logout} />
      {/* Remove once your sidebar's Logout calls onLogout */}
      <button className="sb-logout" onClick={logout}>Logout</button>
    </Suspense>
  )
}
