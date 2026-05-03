# Frontend - GROQ Image-to-EPICs Converter

This frontend is a React + Vite application that uploads an image and displays generated EPICs, user stories, and acceptance criteria.

## Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

## Available scripts

- `npm run dev` - start the development server
- `npm run build` - build a production bundle
- `npm run preview` - preview the production build
- `npm run test` - run Vitest tests
- `npm run lint` - run ESLint
- `npm run format` - format source files with Prettier

## Environment variables

- `VITE_API_URL` - backend API base URL, for example `http://localhost:5000/api`
- `VITE_PORT` - port for Vite development server

## Notes

- Uses a polished upload and results UI designed for production
- Supports drag-and-drop upload, image preview, JSON export, and responsive layout
