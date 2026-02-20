# DragTask (React + Node API)

This app now stores tasks in a backend JSON database (`server/data/tasks.json`) instead of browser `localStorage`.

## What you need

- Node.js 18+ (recommended: Node.js 20 LTS)
- npm

## Install

```bash
npm install
```

## Run (2 terminals)

Terminal 1 (backend API):

```bash
npm run server
```

Terminal 2 (frontend):

```bash
npm run dev:client
```

Open the frontend URL shown by Vite (usually `http://localhost:5173`).

## API endpoints

- `GET /api/health`
- `GET /api/tasks`
- `POST /api/tasks` with `{ "text": "Task title" }`
- `PATCH /api/tasks/:id/status` with `{ "to": "todo|inProgress|completed" }`
- `DELETE /api/tasks/:id`
