/* Demo authentication: accounts live in this browser only.
   Replace with server-side auth before real students use it. */
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)
const read = (key, fallback) => {
  const stored = localStorage.getItem(key)
  return stored === null ? fallback : JSON.parse(stored) ?? fallback
}
const hash = async (text) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('sb_session', null))

  const start = ({ name, email }) => {
    const session = { name, email }
    localStorage.setItem('sb_session', JSON.stringify(session))
    setUser(session)
  }

  const signup = async (name, email, password) => {
    const users = read('sb_users', [])
    const id = email.trim().toLowerCase()
    if (users.some((u) => u.email === id)) throw new Error('This email already has an account. Log in instead.')
    const account = { name: name.trim(), email: id, password: await hash(id + password) }
    localStorage.setItem('sb_users', JSON.stringify([...users, account]))
    start(account)
  }

  const login = async (email, password) => {
    const id = email.trim().toLowerCase()
    const hashed = await hash(id + password)
    const found = read('sb_users', []).find((u) => u.email === id && u.password === hashed)
    if (!found) throw new Error('Email or password is incorrect.')
    start(found)
  }

  const logout = () => {
    localStorage.removeItem('sb_session')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, signup, login, logout }}>{children}</AuthContext.Provider>
}

// The provider and its matching hook intentionally share one auth module.
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
