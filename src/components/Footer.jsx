import { Link } from 'react-router-dom'
import { Logo } from './Navbar.jsx'

export default function Footer() {
  return (
    <footer className="sb-footer">
      <Logo />
      <nav>
        <Link to="/#about">About Us</Link>
        <Link to="/#features">Features</Link>
        {/* Put your real email here */}
        <a href="mailto:your-email@example.com">Contact</a>
        <Link to="/privacy">Privacy Policy</Link>
      </nav>
      <p>© {new Date().getFullYear()} SkillBridge AI. All rights reserved.</p>
    </footer>
  )
}
