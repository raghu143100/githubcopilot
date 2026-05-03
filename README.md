# GROQ Image-to-EPICs Converter

A full-stack TypeScript app that converts uploaded wireframes and screenshots into structured EPICs, user stories, and acceptance criteria using the GROQ Vision API.

## What is included

- **Frontend**: React + Vite + TypeScript
- **Backend**: Express + TypeScript + GROQ SDK
- **Phase 5 Refinements**: polished UI, production build readiness, linting, formatting, rate limiting, request logging, and deployment artifacts
- **Deployment**: Docker support for backend and frontend, plus `docker-compose.yml`

## Project structure

- `frontend/` - React app and client UI
- `backend/` - Express API and GROQ integration
- `PLAN.md` - implementation plan and phase tracking
- `docker-compose.yml` - local deployment configuration

## Quick start

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Run both with Docker Compose

```bash
docker compose up --build
```

Then open `http://localhost:3000` for the frontend.

## Environment variables

### Frontend

- `VITE_API_URL` - backend base URL, e.g. `http://localhost:5000/api`
- `VITE_PORT` - frontend port

### Backend

- `GROQ_API_KEY` - GROQ API key
- `GROQ_MODEL` - optional model name
- `BACKEND_PORT` - backend HTTP port

## Production build

### Frontend

```bash
cd frontend
npm run build
```

### Backend

```bash
cd backend
npm run build
npm start
```
