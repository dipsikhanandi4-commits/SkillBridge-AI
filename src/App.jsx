
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import './App.css';

function App({ onLogout }) {
  const [activePage, setActivePage] = useState('Dashboard');

  const [profile, setProfile] = useState({
    name: '',
    college: '',
    degree: 'B.Tech',
    branch: 'Computer Science',
    year: '1st Year',
    goal: 'Frontend Developer',
    skills: 'HTML, CSS, JavaScript'
  });

  const [saved, setSaved] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const [roadmap, setRoadmap] = useState("");
  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const [roadmapError, setRoadmapError] = useState("");
  const [interviewQuestion, setInterviewQuestion] = useState("");
  const [interviewAnswer, setInterviewAnswer] = useState("");
  const [interviewFeedback, setInterviewFeedback] = useState("");
  const [interviewLoading, setInterviewLoading] = useState(false);
  const [interviewError, setInterviewError] = useState("");
  const [askedInterviewQuestions, setAskedInterviewQuestions] = useState([]);
  const [interviewQuestionNumber, setInterviewQuestionNumber] = useState(0);
  const [answerEvaluationLoading, setAnswerEvaluationLoading] = useState(false);
  const [answerEvaluationError, setAnswerEvaluationError] = useState("");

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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));

    setSaved(false);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setSaved(true);
  };

const handleAnalyzeSkills = async () => {
  setActivePage("Skill Analysis");
  setAnalysisLoading(true);
  setAnalysisError("");
  setAnalysis("");

  try {
    const response = await fetch(
      "https://skillbridge-ai-backend-2uuj.onrender.com/api/analyze-skills",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          skills: profile.skills,
          careerGoal: profile.goal,
          academicYear: profile.year,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Analysis failed.");
    }

    setAnalysis(data.analysis);
  } catch (error) {
    setAnalysisError(error.message);
  } finally {
    setAnalysisLoading(false);
  }
};


const handleGenerateRoadmap = async () => {
  setRoadmapLoading(true);
  setRoadmapError("");
  setRoadmap("");

  try {
    const response = await fetch(
      "https://skillbridge-ai-backend-2uuj.onrender.com/api/generate-roadmap",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          skills: profile.skills,
          careerGoal: profile.goal,
          academicYear: profile.year,
          branch: profile.branch,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Roadmap generation failed.");
    }

    setRoadmap(data.roadmap);
  } catch (error) {
    setRoadmapError(error.message);
  } finally {
    setRoadmapLoading(false);
  }
};


const requestInterviewQuestion = async (previousQuestions) => {
  setInterviewLoading(true);
  setInterviewError("");

  try {
    const response = await fetch(
      "https://skillbridge-ai-backend-2uuj.onrender.com/api/interview-question",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          careerGoal: profile.goal,
          skills: profile.skills,
          previousQuestions,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to start interview.");
    }

    setInterviewQuestion(data.question);
    setInterviewAnswer("");
    setInterviewFeedback("");
    setAnswerEvaluationError("");
    setAskedInterviewQuestions((questions) => [
      ...questions,
      data.question,
    ]);
    setInterviewQuestionNumber((number) => number + 1);

  } catch (error) {
    setInterviewError(error.message);
  } finally {
    setInterviewLoading(false);
  }
};

const handleStartInterview = () => {
  setAskedInterviewQuestions([]);
  setInterviewQuestionNumber(0);
  setInterviewQuestion("");
  setInterviewAnswer("");
  setInterviewFeedback("");
  setAnswerEvaluationError("");
  requestInterviewQuestion([]);
};

const handleNextInterviewQuestion = () => {
  requestInterviewQuestion(askedInterviewQuestions);
};


const handleEvaluateAnswer = async () => {
  if (!interviewAnswer.trim()) {
    setAnswerEvaluationError("Please write your answer first.");
    return;
  }

  setAnswerEvaluationLoading(true);
  setAnswerEvaluationError("");
  setInterviewFeedback("");

  try {
    const response = await fetch(
      "https://skillbridge-ai-backend-2uuj.onrender.com/api/evaluate-answer",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          careerGoal: profile.goal,
          question: interviewQuestion,
          answer: interviewAnswer,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Answer evaluation failed.");
    }

    setInterviewFeedback(data.feedback);
  } catch (error) {
    setAnswerEvaluationError(error.message);
  } finally {
    setAnswerEvaluationLoading(false);
  }
};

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
              className={
                activePage === item
                  ? 'nav-item active'
                  : 'nav-item'
              }
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-profile">
          <div className="avatar">
            {profile.name
              ? profile.name.slice(0, 2).toUpperCase()
              : 'ST'}
          </div>
          <div>
            <strong>
              {profile.name || 'Student Profile'}
            </strong>
            <p>{profile.branch}</p>
          </div>
        </div>

        <button type="button" className="dashboard-logout" onClick={onLogout}> Logout </button>
        
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>SkillBridge AI / {activePage}</span>
          <span className="status">
            ● Career Growth Workspace
          </span>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">
              YOUR AI CAREER COMPANION
            </p>

            <h1>
              {activePage === 'Dashboard'
                ? 'Welcome back!'
                : activePage}
            </h1>

            <p>
              Build your skills. Discover your gaps.
              Prepare for your future.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={handleAnalyzeSkills}
          >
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
                <p className="muted">
                  An example of your current skill levels.
                </p>

                {skills.map((skill) => (
                  <div className="skill" key={skill.name}>
                    <div className="skill-label">
                      <strong>{skill.name}</strong>
                      <span>{skill.level}%</span>
                    </div>

                    <div className="progress">
                      <div
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="panel roadmap">
                <h2>Your Career Goal</h2>
                <div className="goal-icon">✦</div>
                <h3>{profile.goal}</h3>

                <p className="muted">
                  Your journey starts with the right learning
                  foundations.
                </p>

                <button
                  className="secondary-button"
                  onClick={() => setActivePage('Career Roadmap')}
                >
                  View Career Roadmap →
                </button>
              </div>
            </section>
          </>
        )}

        {activePage === 'My Profile' && (
          <section className="panel page-panel">
            <h2>Build Your Student Profile</h2>

            <p className="muted">
              Tell us about yourself so SkillBridge AI can
              understand your career goals.
            </p>

            <form className="profile-form" onSubmit={handleSave}>
              <label>
                Full Name
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label>
                College / University
                <input
                  name="college"
                  value={profile.college}
                  onChange={handleChange}
                  placeholder="Enter your college name"
                  required
                />
              </label>

              <label>
                Degree
                <select
                  name="degree"
                  value={profile.degree}
                  onChange={handleChange}
                >
                  <option>B.Tech</option>
                  <option>B.E.</option>
                  <option>BCA</option>
                  <option>B.Sc.</option>
                  <option>MCA</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Branch
                <input
                  name="branch"
                  value={profile.branch}
                  onChange={handleChange}
                  placeholder="e.g. Computer Science"
                  required
                />
              </label>

              <label>
                Current Academic Year
                <select
                  name="year"
                  value={profile.year}
                  onChange={handleChange}
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                  <option>Postgraduate</option>
                </select>
              </label>

              <label>
                Career Goal
                <select
                  name="goal"
                  value={profile.goal}
                  onChange={handleChange}
                >
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Full Stack Developer</option>
                  <option>AI / ML Engineer</option>
                  <option>Data Scientist</option>
                  <option>Software Engineer</option>
                </select>
              </label>

              <label className="full-width">
                Your Current Skills
                <textarea
                  name="skills"
                  value={profile.skills}
                  onChange={handleChange}
                  placeholder="e.g. HTML, CSS, Python, Java"
                  rows="3"
                />
              </label>

              <button
                type="submit"
                className="primary-button save-button"
              >
                Save My Profile
              </button>

              {saved && (
                <p className="success-message">
                  ✓ Your profile has been saved successfully!
                </p>
              )}
            </form>

            <div className="profile-summary">
              <h3>Profile Preview</h3>
              <p><strong>Name:</strong> {profile.name || 'Not entered yet'}</p>
              <p><strong>College:</strong> {profile.college || 'Not entered yet'}</p>
              <p><strong>Career Goal:</strong> {profile.goal}</p>
              <p><strong>Skills:</strong> {profile.skills}</p>
            </div>
          </section>
        )}

        {activePage !== 'Dashboard' &&
          activePage !== 'My Profile' && (
            <section className="panel page-panel">
              <div className="goal-icon">✦</div>

              <h2>{activePage}</h2>

              {activePage === 'Skill Analysis' ? (
  <div className="analysis-result">
    {analysisLoading ? (
      <p>Gemini is analyzing your skills. Please wait...</p>
    ) : analysisError ? (
      <p className="error">{analysisError}</p>
    ) : analysis ? (
      <div className="ai-response">
        <ReactMarkdown>{analysis}</ReactMarkdown>
      </div>
    ) : (
      <p>Click "Analyze My Skills" to get your AI-powered skill analysis.</p>
    )}
  </div>

) : activePage === 'Career Roadmap' ? (
  <div className="analysis-result roadmap-result">

    <button
      className="primary-button"
      onClick={handleGenerateRoadmap}
      disabled={roadmapLoading}
    >
      {roadmapLoading
        ? "Generating Your Roadmap..."
        : "Generate My Career Roadmap"}
    </button>

    {roadmapLoading ? (
      <p>Gemini is creating your personalised career roadmap. Please wait...</p>
    ) : roadmapError ? (
      <p className="error">{roadmapError}</p>
    ) : roadmap ? (
      <div className="ai-response">
        <ReactMarkdown>{roadmap}</ReactMarkdown>
      </div>
    ) : (
      <p>
        Click "Generate My Career Roadmap" to create your personalised learning plan.
      </p>
    )}

  </div>
) : (
  
<div className="analysis-result interview-content">
  <h3>AI Interview Practice</h3>

  <p className="interview-intro">
    Prepare for your dream career with AI-generated interview questions.
  </p>

  <button
    className="primary-button"
    onClick={handleStartInterview}
    disabled={interviewLoading}
  >
    {interviewLoading
      ? "Generating Question..."
      : interviewQuestionNumber > 0
        ? "Start New Mock Interview"
        : "Start Mock Interview"}
  </button>

  {interviewError && (
    <p className="error">{interviewError}</p>
  )}

  {interviewQuestion && (
    <div className="interview-question">
      <h3>Question {interviewQuestionNumber}</h3>
      <p className="question-text">{interviewQuestion}</p>

      <div className="answer-form">
        <label htmlFor="interview-answer">Write your answer</label>
        <textarea
          id="interview-answer"
          value={interviewAnswer}
          onChange={(event) =>
            setInterviewAnswer(event.target.value)
          }
          placeholder="Type your answer here..."
          rows={6}
        />
        <button
          className="primary-button"
          onClick={handleEvaluateAnswer}
          disabled={answerEvaluationLoading || !interviewAnswer.trim()}
        >
          {answerEvaluationLoading
            ? "Evaluating Your Answer..."
            : "Submit Answer"}
        </button>
      </div>

      {answerEvaluationError && (
        <p className="error">{answerEvaluationError}</p>
      )}

      {interviewFeedback && (
        <>
          <div className="ai-response interview-feedback">
            <ReactMarkdown>{interviewFeedback}</ReactMarkdown>
          </div>
          <button
            className="primary-button"
            onClick={handleNextInterviewQuestion}
            disabled={interviewLoading}
          >
            {interviewLoading ? "Generating Question..." : "Ask Another Question"}
          </button>
        </>
      )}
    </div>
  )}
</div>
)
}


              <button
                className="secondary-button"
                onClick={() => setActivePage('Dashboard')}
              >
                ← Back to Dashboard
              </button>
            </section>
          )}

        <footer>
          SkillBridge AI · Your journey from learning to career readiness.
        </footer>
      </main>
    </div>
  );
}

export default App;
