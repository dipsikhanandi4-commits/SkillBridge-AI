import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Features from '../components/Features.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  const location = useLocation()
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [location])

  return (
    <div className="sb">
      <Navbar />
      <section id="home" className="sb-section sb-hero">
        <div>
          <h1>Discover Your Skills. Build Your Future.</h1>
          <p>Your personal AI-powered career companion. Evaluate your skills, identify your strengths, discover learning gaps and prepare for your dream career.</p>
          <div className="sb-actions">
            <Link to="/signup" className="sb-btn">Get Started</Link>
            <Link to="/#features" className="sb-btn ghost">Explore Features</Link>
          </div>
        </div>
        {/* A bridge of rising steps: learning leads to a career */}
        <svg viewBox="0 0 420 300" role="img" aria-label="Steps rising from learning to practice to career">
          {[['Learn', 20, 200], ['Practise', 150, 140], ['Career', 280, 80]].map(([label, x, y]) => (
            <g key={label}>
              <rect x={x} y={y} width="120" height={280 - y} rx="10" fill="#BFDBFE" />
              <text x={x + 60} y={y + 34} textAnchor="middle" fill="#1E3A5F" fontSize="18" fontWeight="600">{label}</text>
            </g>
          ))}
          <path d="M50 170 Q200 20 340 50" fill="none" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" />
          <circle cx="340" cy="50" r="13" fill="#16A34A" />
        </svg>
      </section>
      <Features />
      <HowItWorks />
      <section id="about" className="sb-section">
        <h2>About</h2>
        <p>SkillBridge AI helps students understand where they stand today, what their chosen career asks for, and what to learn next.</p>
      </section>
      <section className="sb-section sb-cta">
        <h2>Your Future Starts With Understanding Your Strengths.</h2>
        <p>Start evaluating your skills and take the next step towards your dream career.</p>
        <Link to="/signup" className="sb-btn">Get Started Now</Link>
      </section>
      <Footer />
    </div>
  )
}
