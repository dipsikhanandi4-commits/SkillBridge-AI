# SkillBridge AI

SkillBridge AI helps students analyze their skills, plan a career roadmap, and practice interviews using Gemini.

## Setup

1. Add your Gemini API key to `.env`:

   ```text
   GEMINI_API_KEY=your_api_key
   ```

2. Install dependencies with `npm install`.
3. Run `npm run dev`. This starts both the API server on port 5000 and the Vite development server.

For production, run `npm run build`, then `npm start` to serve the built frontend and API from the same origin.
