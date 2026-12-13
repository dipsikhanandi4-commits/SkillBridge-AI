const features = [
  ['AI Skill Analysis', ['Identify strengths and weaknesses', 'Analyze technical and non-technical skills', 'Get personalized improvement suggestions']],
  ['Smart Mock Tests', ['Take skill-based mock exams', 'Get instant results', 'Understand performance and mistakes']],
  ['Career Roadmap', ['Receive a personalized learning path', 'Discover skills your career needs', 'Track learning milestones']],
  ['AI Interview Coach', ['Practise interview questions', 'Improve technical and spoken answers', 'Receive AI-powered feedback']],
  ['Skill Assessment', ['Evaluate what you know', 'Discover skill gaps', 'Find areas to improve']],
  ['Progress Tracking', ['Monitor learning progress', 'Compare results over time', 'Understand your development']],
]

export default function Features() {
  return (
    <section id="features" className="sb-section">
      <h2>Features</h2>
      <div className="sb-grid">
        {features.map(([title, points]) => (
          <article key={title} className="sb-card">
            <h3>{title}</h3>
            <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
