# AbhiNeta - Casting Platform

## Prerequisites
- Node.js 18+
- MongoDB running locally
- Python 3.10-3.12 with pip recommended for the AI service

## Setup & Run

### 1. Start MongoDB
```bash
mongod
```

### 2. Backend
```bash
cd backend
npm install
npm run dev
```

### 3. Seed Demo Data
```bash
cd backend
npm run seed
```

### 4. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 5. AI Service
```bash
cd ai_service
python -m pip install -r requirements.txt
python app.py
```

## URLs
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- AI Service: http://localhost:5001

## Demo Logins
All demo passwords are `Password123`.

| Role | Email |
|------|-------|
| Production | casting@dharma.com |
| Production | talent@excel.com |
| Production | auditions@phantom.com |
| Actor | arjun@actor.com |
| Actor | priya@actor.com |
| Actor | vikram@actor.com |
| Actor | ananya@actor.com |

## Highlights
- MERN stack casting platform with actor and production-house journeys
- Role posting, applications, shortlisting, and audition invite workflow
- Rule-based AI match recommendations for actors
- Flask + OpenCV + DeepFace microservice for audition emotion analysis
- Seed script with realistic demo data for quick walkthroughs

## Notes
- Backend environment variables are already included in [backend/.env](/C:/Users/user/Documents/Codex/2026-04-30/files-mentioned-by-the-user-abhineta/abhineta/backend/.env).
- The frontend was production-built successfully with `npm run build`.
- The seed script was verified successfully with `npm run seed`.
- DeepFace may download model weights on first real analysis run, so keeping network access available is helpful the first time the AI service processes a video.
- If you are using Python 3.13 and hit TensorFlow / DeepFace compatibility issues, use Python 3.10-3.12 for the AI service virtual environment.
