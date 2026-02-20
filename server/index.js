/* global process */
import { createServer } from 'node:http';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const PORT = Number(process.env.PORT) || 4000;
const DATA_DIR = path.join(process.cwd(), 'server', 'data');
const DATA_FILE = path.join(DATA_DIR, 'tasks.json');
const VALID_STATUSES = ['todo', 'inProgress', 'completed'];

const defaultTaskState = () => ({
  todo: [],
  inProgress: [],
  completed: []
});

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload));
};

const readBody = async (req) =>
  new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });

const normalizeTaskState = (value) => {
  if (!value || typeof value !== 'object') return defaultTaskState();
  return {
    todo: Array.isArray(value.todo) ? value.todo : [],
    inProgress: Array.isArray(value.inProgress) ? value.inProgress : [],
    completed: Array.isArray(value.completed) ? value.completed : []
  };
};

const ensureDataFile = async () => {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(defaultTaskState(), null, 2), 'utf-8');
  }
};

const readTasks = async () => {
  const content = await fs.readFile(DATA_FILE, 'utf-8');
  return normalizeTaskState(JSON.parse(content));
};

const writeTasks = async (tasks) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(normalizeTaskState(tasks), null, 2), 'utf-8');
};

const removeTaskFromAnyStatus = (tasks, taskId) => {
  for (const status of VALID_STATUSES) {
    const index = tasks[status].findIndex((task) => task.id === taskId);
    if (index !== -1) {
      const [task] = tasks[status].splice(index, 1);
      return task;
    }
  }
  return null;
};

const server = createServer(async (req, res) => {
  const method = req.method || 'GET';
  const url = new URL(req.url || '/', `http://${req.headers.host}`);
  const pathname = url.pathname;

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  try {
    if (method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true });
    }

    if (method === 'GET' && pathname === '/api/tasks') {
      const tasks = await readTasks();
      return sendJson(res, 200, tasks);
    }

    if (method === 'POST' && pathname === '/api/tasks') {
      const body = await readBody(req);
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      if (!text) {
        return sendJson(res, 400, { message: 'Task text is required.' });
      }

      const tasks = await readTasks();
      const newTask = {
        id: randomUUID(),
        text,
        createdAt: new Date().toISOString()
      };

      tasks.todo.unshift(newTask);
      await writeTasks(tasks);
      return sendJson(res, 201, tasks);
    }

    if (method === 'PATCH' && pathname.startsWith('/api/tasks/') && pathname.endsWith('/status')) {
      const parts = pathname.split('/').filter(Boolean);
      const taskId = parts[2];
      const body = await readBody(req);
      const to = body.to;

      if (!VALID_STATUSES.includes(to)) {
        return sendJson(res, 400, { message: 'Invalid target status.' });
      }

      const tasks = await readTasks();
      const task = removeTaskFromAnyStatus(tasks, taskId);
      if (!task) {
        return sendJson(res, 404, { message: 'Task not found.' });
      }

      tasks[to].unshift(task);
      await writeTasks(tasks);
      return sendJson(res, 200, tasks);
    }

    if (method === 'DELETE' && pathname.startsWith('/api/tasks/')) {
      const parts = pathname.split('/').filter(Boolean);
      const taskId = parts[2];
      const tasks = await readTasks();
      const removed = removeTaskFromAnyStatus(tasks, taskId);
      if (!removed) {
        return sendJson(res, 404, { message: 'Task not found.' });
      }

      await writeTasks(tasks);
      return sendJson(res, 200, tasks);
    }

    return sendJson(res, 404, { message: 'Route not found.' });
  } catch (error) {
    console.error(error);
    return sendJson(res, 500, { message: 'Internal server error.' });
  }
});

ensureDataFile()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Task API running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize storage.', error);
    process.exit(1);
  });
