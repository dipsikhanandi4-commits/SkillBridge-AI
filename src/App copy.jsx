
import { useState } from 'react';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const menuItems = [
    'Dashboard',
    'My Profile',
    'Skill Analysis',
    'Career Roadmap',
    'AI Interview Coach'
  ];

  const skills = [
    { name: 'HTML & CSS', level: 75 },
    { name: 'JavaScript', level: 35 },
    { name: 'React', level: 15 },
    { name: 'Python', level: 60 }
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>SkillBridge AI</h2>
            <p>Career Studio</p>
          </div>
        </div>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={activePage === item ? 'nav-item active' : 'nav-item'}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-profile">
          <div className="avatar">DN</div>
          <div>
            <strong>Student Profile</strong>
            <p>Computer Science</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>SkillBridge AI / {activePage}</span>
          <span className="status">● Career Growth Workspace</span>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR AI CAREER COMPANION</p>
            <h1>{activePage === 'Dashboard' ? 'Welcome back!' : activePage}</h1>
            <p>Build your skills. Discover your gaps. Prepare for your future.</p>
          </div>
          <button className="primary-button"
            onClick={() => setActivePage('Skill Analysis')}>
            ✦ Analyze My Skills
          </button>
        </section>

        {activePage === 'Dashboard' && (
          <>
            <section className="stats">
              <div className="stat-card">
                <p>Skill Coverage</p>
                <h2>38%</h2>
                <span>Keep learning every day</span>
              </div>
              <div className="stat-card">
                <p>Skills Listed</p>
                <h2>4</h2>
                <span>Your current skill profile</span>
              </div>
              <div className="stat-card">
                <p>Learning Tasks</p>
                <h2>12</h2>
                <span>Across your roadmap</span>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel">
                <h2>Your Skill Overview</h2>
                <p className="muted">An example of your current skill levels.</p>

                {skills.map((skill) => (
                  <div className="skill" key={skill.name}>
                    <div className="skill-label">
                      <strong>{skill.name}</strong>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="progress">
                      <div style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="panel roadmap">
                <h2>Your Career Goal</h2>
                <div className="goal-icon">✦</div>
                <h3>Frontend Developer</h3>
                <p className="muted">
                  Your journey starts with strong web development foundations.
                </p>
                <button className="secondary-button"
                  onClick={() => setActivePage('Career Roadmap')}>
                  View Career Roadmap →
                </button>
              </div>
            </section>
          </>
        )}

        {activePage !== 'Dashboard' && (
          <section className="panel page-panel">
            <div className="goal-icon">✦</div>
            <h2>{activePage}</h2>
            <p className="muted">
              This section is ready for development. We'll add its features
              step by step.
            </p>
            <button className="secondary-button"
              onClick={() => setActivePage('Dashboard')}>
              ← Back to Dashboard
            </button>
          </section>
        )}

        <footer>SkillBridge AI · Your journey from learning to career readiness.</footer>
      </main>
    </div>
  );
}

export default App;
