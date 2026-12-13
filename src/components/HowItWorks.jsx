const steps = [
  'Create your profile',
  'Add your skills',
  'Take skill-based mock tests',
  'Discover your strengths and follow your AI career roadmap',
]

export default function HowItWorks() {
  return (
    <section id="how" className="sb-section">
      <h2>How It Works</h2>
      <ol className="sb-steps">
        {steps.map((s, i) => <li key={s}><b>Step {i + 1}</b>{s}</li>)}
      </ol>
    </section>
  )
}
