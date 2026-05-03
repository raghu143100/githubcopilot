# Phase 4 Testing Guide

## Overview
This guide describes the validation steps for the GROQ Image-to-EPICs Converter project.
Phase 4 focuses on integration and testing for both backend and frontend.

## Backend

### Run backend tests
```bash
cd backend
npm test
```

### What is covered
- Root endpoint health check
- `/api/health` endpoint
- `POST /api/generate-epics` handling when the image is missing
- `GET /api/sessions/:sessionId` handling when the session is not found

## Frontend

### Run frontend tests
```bash
cd frontend
npm test
```

### What is covered
- `ImageUpload` component
  - submit button disables until a valid file is selected
  - file selection triggers `onSubmit`
- `ResultsDisplay` component
  - placeholder UI for empty results
  - rendering EPIC, user story, and acceptance criteria data

## Manual Validation

1. Start the backend server:
```bash
cd backend
npm run dev
```

2. Start the frontend app:
```bash
cd frontend
npm run dev
```

3. Upload a supported image and confirm the UI displays generated EPICs.
4. Confirm that the backend returns a JSON response with `epics`, `userStories`, and `acceptanceCriteria`.

## Notes
- The backend test suite uses Mocha, Chai, Supertest, and ts-node.
- The frontend test suite uses Vitest and Testing Library.
- `jsdom` is required for the frontend test environment.
