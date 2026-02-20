# DragTask

A drag-and-drop task manager built with React (frontend) and Node.js (backend API).

## Overview

This project has two parts in one repo:

- Frontend: Vite + React UI for task creation, drag/drop status changes, and deletion.
- Backend: Node HTTP API that persists task data to `server/data/tasks.json`.

Task data is no longer stored in browser `localStorage`.

## Implemented Features

### Frontend

- Add new tasks from the input form.
- Drag and drop tasks across:
  - `To Do`
  - `In Progress`
  - `Completed`
- Delete tasks from any column.
- Live task counts per column.
- Loading and backend error states in UI.
- Light/dark theme toggle (theme preference still uses browser `localStorage`).

### Backend

- REST API for task operations:
  - `GET /api/health`
  - `GET /api/tasks`
  - `POST /api/tasks`
  - `PATCH /api/tasks/:id/status`
  - `DELETE /api/tasks/:id`
- JSON file persistence using:
  - `server/data/tasks.json`
- Task object shape:
  - `id` (UUID)
  - `text`
  - `createdAt` (ISO string)
- Input validation for create/move routes.
- Graceful 4xx/5xx JSON error responses.

## Tech Stack

- Frontend:
  - React 19
  - Vite 7
  - Tailwind CSS
  - shadcn-style UI components
- Backend:
  - Node.js built-in `http` server (no Express)
  - File-based JSON storage

## Project Structure

```text
DragTask/
  src/                 # React frontend
    components/
    utils/
      api.js           # Frontend API wrapper
  server/
    index.js           # Backend API server
    data/
      tasks.json       # Persistent task storage
  vite.config.js       # Includes /api proxy to backend
```

## Prerequisites

- Node.js 18+ (recommended Node.js 20 LTS)
- npm

## Installation

```bash
npm install
```

## Run Locally

Use two terminals from the project root.

1. Start backend API:

```bash
npm run server
```

2. Start frontend:

```bash
npm run dev:client
```

Open the Vite URL (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` - starts Vite frontend.
- `npm run dev:client` - starts Vite frontend.
- `npm run server` - starts backend API on port `4000`.
- `npm run build` - production build for frontend.
- `npm run preview` - preview built frontend.
- `npm run lint` - lint project files.

## API Reference

### Health

- `GET /api/health`
- Response:

```json
{ "ok": true }
```

### Get Tasks

- `GET /api/tasks`
- Response:

```json
{
  "todo": [],
  "inProgress": [],
  "completed": []
}
```

### Create Task

- `POST /api/tasks`
- Body:

```json
{ "text": "Finish assignment" }
```

### Move Task

- `PATCH /api/tasks/:id/status`
- Body:

```json
{ "to": "inProgress" }
```

Valid status values: `todo`, `inProgress`, `completed`.

### Delete Task

- `DELETE /api/tasks/:id`

## Dev Notes

- Vite proxy forwards frontend `/api/*` calls to `http://localhost:4000`.
- If backend is not running, frontend will show:
  - `Backend error: Request failed`

## Deployment Note

For production, replace file storage (`tasks.json`) with a real database (MongoDB/Postgres/Supabase/etc.), because many hosts do not persist local file writes reliably.
