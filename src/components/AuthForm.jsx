import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Logo } from './Navbar.jsx'
import { useAuth } from '../auth.jsx'

export default function AuthForm({ title, button, fields, onSubmit, children }) {
  const { user } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [visiblePasswords, setVisiblePasswords] = useState({})
  if (user) return <Navigate to="/dashboard" replace />

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await onSubmit(Object.fromEntries(new FormData(e.target)))
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="sb sb-auth">
      <Logo />
      <form className="sb-card" onSubmit={submit}>
        <h1>{title}</h1>
        {fields.map(([name, label, type]) => (
          <div className="sb-auth-field" key={name}>
            <label htmlFor={name}>{label}</label>
            {type === 'password' ? (
              <span className="sb-password-control">
                <input
                  id={name}
                  name={name}
                  type={visiblePasswords[name] ? 'text' : 'password'}
                  required
                  minLength={8}
                />
                <button
                  className="sb-password-toggle"
                  type="button"
                  aria-label={`${visiblePasswords[name] ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
                  aria-pressed={Boolean(visiblePasswords[name])}
                  onClick={() => setVisiblePasswords((current) => ({
                    ...current,
                    [name]: !current[name],
                  }))}
                >
                  {visiblePasswords[name] ? 'Hide' : 'Show'}
                </button>
              </span>
            ) : (
              <input id={name} name={name} type={type} required />
            )}
          </div>
        ))}
        {error && <p className="sb-error" role="alert">{error}</p>}
        <button className="sb-btn" disabled={busy}>{button}</button>
        <p className="sb-demo-note">
          Demo only: this stores account data in this browser and does not provide
          secure authentication. Use a throwaway password, never a real one.
        </p>
        {children}
      </form>
    </div>
  )
}
