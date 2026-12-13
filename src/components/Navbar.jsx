import { useState } from 'react'
import { Link } from 'react-router-dom'

export const Logo = () => (
  <Link to="/" className="sb-logo"><span>SB</span> SkillBridge AI</Link>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sb-nav">
      <Logo />
      <button className="sb-menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        <Link to="/#home">Home</Link>
        <Link to="/#features">Features</Link>
        <Link to="/#how">How It Works</Link>
        <Link to="/#about">About</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup" className="sb-btn">Get Started</Link>
      </nav>
    </header>
  )
}
