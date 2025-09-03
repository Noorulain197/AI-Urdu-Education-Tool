# AI Urdu Education Tool (Next.js + Tailwind)

An MVP web app where students can ask questions in Urdu/English and get clear explanations in **both Urdu and English**. Optionally generates **3 MCQs** per topic.

## Quick Start

### 1) Prerequisites
- Node.js 18+ installed
- A terminal (PowerShell / CMD / bash)
- An OpenAI API key

### 2) Install
```bash
# unzip the project first, then inside the folder:
npm install
```

### 3) Configure your API key
Create a file named `.env.local` at the project root:

```
OPENAI_API_KEY=sk-your-key-here
```

(You can also copy `.env.example` to `.env.local` and fill your key.)

### 4) Run in dev
```bash
npm run dev
# then open http://localhost:3000
```

### 5) Build & start (production)
```bash
npm run build
npm start
```

### 6) Deploy to Vercel
- Push to GitHub
- Import the repo in Vercel
- Add `OPENAI_API_KEY` in Project → Settings → Environment Variables
- Deploy 🚀

## Tech
- Next.js 14 (pages router for simplicity)
- Tailwind CSS
- Axios for API calls
- Serverless API route calls OpenAI (model: gpt-4o-mini)

## Notes
- Keep responses concise, student-friendly.
- You can modify the behavior in `pages/api/ask.js` (systemPrompt).
- To add voice (TTS), use the Web Speech API on the client later.
