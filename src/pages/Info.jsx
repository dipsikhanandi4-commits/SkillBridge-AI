import { Link } from 'react-router-dom'
import { Logo } from '../components/Navbar.jsx'

const content = {
  forgot: ['Forgot Password', 'Password reset by email is not set up yet. It needs a server-side email service.'],
  privacy: ['Privacy Policy', 'This demo stores your account in this browser. Skills you submit for AI analysis may be sent to Google Gemini. Replace this text with your full policy before launch.'],
}

export default function Info({ type }) {
  const [title, text] = content[type]
  return (
    <div className="sb sb-auth">
      <Logo />
      <div className="sb-card">
        <h1>{title}</h1>
        <p>{text}</p>
        <Link to="/">Back to Home</Link>
      </div>
    </div>
  )
}
