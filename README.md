# InterviewMate
<b>Home Page</b>
<img width="1900" height="862" alt="image" src="https://github.com/user-attachments/assets/4ac41d6b-5ae0-4e7b-b4d3-592c18178562" />

InterviewMate is a full-stack resume analysis and real face-to-face AI mock interview platform. It combines a React/Vite frontend with a Flask backend, PostgreSQL storage, JWT authentication, PDF resume parsing, Ollama-powered resume analysis, Ollama-powered interview question generation, speech-based interview flow, and AI evaluation.

<img width="1901" height="871" alt="image" src="https://github.com/user-attachments/assets/b2443964-3026-4e8f-9bc3-49deddea5626" />

<img width="1911" height="877" alt="image" src="https://github.com/user-attachments/assets/68754f86-29ef-4f42-927e-c6bb59a9c278" />

## Product Goal

The goal of InterviewMate is to simulate a real technical interview. A candidate uploads a resume, receives resume-based interview questions, answers through a camera and microphone enabled interview room, and receives an AI-generated interview report with scores, strengths, weaknesses, recommendations, and feedback.

## Current Status

Authentication:

- Register
- Login
- JWT authentication
- Protected routes

Resume module:

- Resume upload
- PDF parsing
- AI resume analysis with Ollama
- ATS score
- Skills extraction
- Projects extraction
- Resume history
- Resume analysis detail page

Dashboard:

- Professional dashboard layout
- Sidebar
- Topbar
- Resume statistics
- Recent resume card
- Quick actions

AI interview:

- Resume-based question generation
- Difficulty selection
- Question count selection
- PostgreSQL interview storage
- Camera permission check
- Microphone permission check
- AI voice interviewer
- Browser speech recognition
- Live transcript
- Automatic question progression
- Interview submission
- Camera, microphone, and speech cleanup

AI evaluation:

- Ollama evaluates candidate answers
- Overall score
- Technical score
- Communication score
- Confidence score
- Strengths
- Weaknesses
- Recommendations
- Overall feedback

Interview result:

- Result page
- Score cards
- Strengths and weaknesses cards
- Recommendation card
- Feedback card
- Dashboard redirection

## Tech Stack

Frontend:

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- React Hook Form
- Zod
- Lucide React icons
- Browser MediaDevices API
- Browser Speech Recognition API
- Browser Speech Synthesis API

Backend:

- Flask
- Flask CORS
- Flask SQLAlchemy
- Flask Migrate / Alembic
- Flask JWT Extended
- PostgreSQL-compatible database URL
- PyMuPDF for PDF text extraction
- Ollama local AI client
- `llama3.2:3b` model for resume analysis, interview generation, and evaluation

## Project Structure

```text
InterviewMate/
  client/
    src/
      app/
        App.jsx
        AppRoutes.jsx
      components/
        Sidebar.jsx
        Topbar.jsx
        ProtectedRoute.jsx
      context/
        AuthContext.jsx
      features/
        auth/
        dashboard/
        history/
        home/
        interview/
          components/
          pages/
          services/
          utils/
        profile/
        resume/
      layouts/
        AuthLayout.jsx
        DashboardLayout.jsx
        MainLayout.jsx

  server/
    app/
      ai/
        interview_evaluator.py
        interview_generator.py
        ollama_client.py
        resume_analyzer.py
      auth/
      dashboard/
      extensions/
      interview/
      resume/
      utils/
    migrations/
    uploads/
```

## Frontend Routes

Public routes:

- `/` - landing page
- `/login` - login page
- `/register` - registration page

Protected routes:

- `/dashboard` - dashboard summary
- `/upload-resume` - resume upload
- `/history` - uploaded resume history
- `/resume/:resumeId` - resume analysis detail
- `/interview` - interview setup
- `/interview/:interviewId` - camera and microphone permission check
- `/interview/:interviewId/room` - live AI interview room
- `/interview/result/:interviewId` - AI interview result report
- `/profile` - profile page

## Backend API Routes

Auth:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Resume:

- `POST /api/resume/upload`
- `GET /api/resume/list`
- `GET /api/resume/<resume_id>`

Dashboard:

- `GET /api/dashboard`

Interview:

- `POST /api/interview/generate`
- `GET /api/interview/<interview_id>`
- `POST /api/interview/submit`
- `GET /api/interview/result/<interview_id>`

Most app routes are JWT protected and expect:

```text
Authorization: Bearer <access_token>
```

## Interview Flow

1. User uploads a PDF resume.
2. Backend extracts resume text and sends it to Ollama for structured analysis.
3. Resume analysis is stored with ATS score, skills, projects, strengths, weaknesses, and recommended roles.
4. User opens interview setup and selects a resume, difficulty, and question count.
5. Backend generates resume-based questions and stores a new interview record.
6. User passes camera and microphone permission checks.
7. AI interviewer speaks the question in the interview room.
8. Browser speech recognition captures the user's answer and displays a live transcript.
9. The app progresses through questions automatically.
10. On completion, answers are submitted to the backend.
11. Ollama evaluates the answers and stores the interview result.
12. User sees the final AI interview report.

## Environment Variables

Create `server/.env`:

```env
SECRET_KEY=your_flask_secret
JWT_SECRET_KEY=your_jwt_secret
DATABASE_URL=your_database_url
```

Ollama should be running locally:

```text
http://localhost:11434
```

Expected model:

```text
llama3.2:3b
```

## Running The Project

Backend:

```bash
cd server
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
flask --app run.py db upgrade
python run.py
```

Frontend:

```bash
cd client
npm install
npm run dev
```

Frontend utility commands:

```bash
npm run build
npm run lint
npm run preview
```

## Database

The backend uses Flask Migrate / Alembic migrations. Current migrations include:

- Users table
- Resumes table
- Resume analysis column
- Interviews table
- Interview evaluation fields

Run migrations from `server/`:

```bash
flask --app run.py db upgrade
```

## Review Notes

- The README was updated to match the newer interview and evaluation flow.
- `server/app/ai/ollama_client.py` imports the Ollama Python client, but `ollama` is not currently listed in `server/requirements.txt`.
- `server/app/ai/resume_analyzer.py` imports `client` but calls `ollama.chat(...)`; if resume analysis fails with `NameError: name 'ollama' is not defined`, this is the likely cause.
- Some frontend placeholder files are still empty and show as lint warnings.
- Some frontend services use direct Axios base URLs instead of one centralized API client.
- The dashboard quick action for "Start AI Interview" currently points to `/history` in code, while the interview setup route is `/interview`.

## Overall Summary

InterviewMate now has the main foundation for a real face-to-face AI interview platform: authentication, resume upload and analysis, dashboard stats, interview setup, camera and microphone permission, AI voice questions, speech recognition, answer submission, AI evaluation, and a result report. The next polishing work is mostly cleanup, dependency alignment, API centralization, and refining the interview UX.
