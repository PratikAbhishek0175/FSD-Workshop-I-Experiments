# Experiment 12: Student Management System Using MERN, Docker and Render

## Aim
To build a full-stack Student Management System with a React (Vite) frontend, Express.js REST API backend, and MongoDB database, containerize the application with Docker, and deploy it on Render.

## Architecture
- `backend/` — Express.js + Mongoose REST API (`/health`, `/api/students`, `/api/students/:id`) with CORS and `Dockerfile`
- `frontend/` — React (Vite) single-page application communicating with the API via `fetch` and `VITE_API_BASE_URL`, with multi-stage `Dockerfile`

## Steps to Run Locally
1. **Backend:**
   ```bash
   cd Experiment-12-MERN-Student-System/backend
   cp .env.example .env
   npm install
   npm run dev