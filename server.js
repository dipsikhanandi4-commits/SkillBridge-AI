import path from 'path';
import process from 'node:process';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(cors());
app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is missing from .env');
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post('/api/analyze-skills', async (req, res) => {
  try {
    const { skills, careerGoal, academicYear } = req.body;

    if (!skills || !careerGoal) {
      return res.status(400).json({
        error: 'Please provide your skills and career goal.'
      });
    }

    const prompt = `
You are SkillBridge AI, a helpful student career mentor.

Analyze this student's skills:
Current skills: ${skills}
Career goal: ${careerGoal}
Academic year: ${academicYear || 'Not provided'}

Give a beginner-friendly analysis containing:
1. Current strengths
2. Missing skills and skill gaps
3. Three practical recommendations
4. A suggested learning priority

Be realistic, encouraging, and specific.
Do not invent qualifications or experience.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt
    });

    res.json({
      success: true,
      analysis: response.text
    });

  } catch (error) {
    console.error('Gemini error:', error);
    res.status(500).json({
      error: 'Unable to analyze skills right now. Please try again.'
    });
  }
});


app.post('/api/generate-roadmap', async (req, res) => {
  try {
    const { skills, careerGoal, academicYear, branch } = req.body;

    if (!skills || !careerGoal) {
      return res.status(400).json({
        error: 'Please provide your skills and career goal.'
      });
    }

    const prompt = `
You are SkillBridge AI, an expert student career mentor.

Create a personalised career roadmap for this student.

Current skills: ${skills}
Career goal: ${careerGoal}
Academic year: ${academicYear || 'Not provided'}
Branch: ${branch || 'Not provided'}

Create a beginner-friendly roadmap containing:

1. Short-term goals (first 1-2 months)
2. Mid-term goals (3-6 months)
3. Long-term goals (6-12 months)
4. Skills to learn in order
5. Practical projects to build
6. Recommended tools and technologies
7. Weekly learning schedule

Make the roadmap realistic, actionable and specific.
Consider the student's academic year and current skills.
Do not invent qualifications or experience.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt
    });

    res.json({
      success: true,
      roadmap: response.text
    });

  } catch (error) {
    console.error('Roadmap error:', error);
    res.status(500).json({
      error: 'Unable to generate career roadmap right now. Please try again.'
    });
  }
});


app.post('/api/interview-question', async (req, res) => {
  console.log("Interview endpoint reached!");

  try {
    const { careerGoal, skills, previousQuestions = [] } = req.body;

    if (!careerGoal) {
      return res.status(400).json({
        error: 'Please provide your career goal.'
      });
    }

    const questionHistory = Array.isArray(previousQuestions)
      ? previousQuestions.slice(-10).join('\n')
      : '';

    const prompt = `
You are SkillBridge AI, a friendly technical interview coach.

The student's career goal is: ${careerGoal}
Their current skills are: ${skills || 'Not provided'}

Generate ONE beginner-friendly technical interview question that is
specifically based on the student's listed skills and career goal.
Prefer a different skill or concept from the student's list for each question.
If their skills are not provided, use foundational topics for their career goal.

Return only the interview question.
Do not include the answer or explanation.

Do not repeat or closely rephrase any of these earlier questions:
${questionHistory || 'No questions have been asked yet.'}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt
    });

    res.json({
      success: true,
      question: response.text
    });

  } catch (error) {
    console.error('Interview question error:', error);

    res.status(500).json({
      error: 'Unable to generate an interview question. Please try again.'
    });
  }
});


app.post('/api/evaluate-answer', async (req, res) => {
  console.log("Evaluate answer endpoint reached!");
  try {
    const { careerGoal, question, answer } = req.body;

    if (!careerGoal || !question || !answer || !answer.trim()) {
      return res.status(400).json({
        error: 'Please provide your career goal, question, and answer.'
      });
    }

    const prompt = `
You are SkillBridge AI, a friendly technical interview evaluator.

Career goal: ${careerGoal}

Interview question: ${question}

Student's answer: ${answer}

Evaluate the answer fairly for a beginner.

Return:
1. Score out of 10.
2. Strengths.
3. Areas to improve.
4. A better sample answer.
5. Two practical improvement tips.

Be encouraging, specific, and constructive.
Do not claim the student said anything they did not say.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt
    });

    res.json({
      success: true,
      feedback: response.text
    });

  } catch (error) {
    console.error('Answer evaluation error:', error);

    res.status(500).json({
      error: 'Unable to evaluate your answer. Please try again.'
    });
  }
});

// Serve the built React frontend
app.use(express.static(path.join(__dirname, 'dist')));

// Handle React routes
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api/')) {
    return res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
  next();
});


app.listen(PORT, '0.0.0.0', () => {
  console.log(`SkillBridge backend running at http://localhost:${PORT}`);
});
