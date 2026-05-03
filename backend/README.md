# Backend - GROQ Image-to-EPICs Converter

This backend provides a single API endpoint for image upload and EPIC generation using the GROQ Vision API.

## Local setup

```bash
cd backend
npm install
cp .env.local.example .env.local
# add your GROQ_API_KEY to .env.local
npm run dev
```

## API endpoints

- `GET /` - health check text response
- `GET /api/health` - JSON health response
- `POST /api/generate-epics` - upload an image and generate EPICs
- `GET /api/sessions/:sessionId` - retrieve stored session results

### `POST /api/generate-epics`

Request:
- multipart/form-data
- field name: `image`
- accepted content types: `image/png`, `image/jpeg`, `image/jpg`, `image/gif`, `image/webp`

Response:
- `200 OK` with generated JSON body:
  - `sessionId`
  - `epics`

Example response schema:

```json
{
  "sessionId": "session-...",
  "epics": [
    {
      "id": "EPIC-001",
      "title": "...",
      "description": "...",
      "userStories": [
        {
          "id": "US-001",
          "title": "...",
          "description": "As a ...",
          "acceptanceCriteria": [
            { "id": "AC-001.1", "text": "..." }
          ]
        }
      ]
    }
  ]
}
```

## Production readiness

- Request logging with `morgan`
- Rate limiting on `/api` endpoints
- Error handling middleware for file validation and GROQ API failures
- Dockerfile for container builds
