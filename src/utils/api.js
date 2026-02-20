const API_BASE = '/api';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || 'Request failed');
  }

  return data;
};

export const getTasks = async () => request('/tasks');

export const createTask = async (text) =>
  request('/tasks', {
    method: 'POST',
    body: JSON.stringify({ text })
  });

export const moveTask = async (taskId, to) =>
  request(`/tasks/${taskId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ to })
  });

export const deleteTask = async (taskId) =>
  request(`/tasks/${taskId}`, {
    method: 'DELETE'
  });
