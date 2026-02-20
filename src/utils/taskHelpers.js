// taskHelpers.js - Helper functions for task operations

// Generate unique ID for tasks
export const generateTaskId = () => {
  return Date.now() + Math.random();
};

// Create a new task object
export const createTask = (text) => {
  return {
    id: generateTaskId(),
    text: text.trim(),
    createdAt: new Date().toISOString()
  };
};

// Format date for display
export const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleDateString();
};

// Format time for display
export const formatTime = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString();
};

// Get category color scheme
export const getCategoryColors = (category) => {
  const colorSchemes = {
    todo: {
      bg: 'bg-gray-50',
      border: 'border-gray-300',
      header: 'bg-gray-600',
      text: 'text-gray-700',
      hover: 'hover:border-gray-400'
    },
    inProgress: {
      bg: 'bg-blue-50',
      border: 'border-blue-300',
      header: 'bg-blue-600',
      text: 'text-blue-700',
      hover: 'hover:border-blue-400'
    },
    completed: {
      bg: 'bg-green-50',
      border: 'border-green-300',
      header: 'bg-green-600',
      text: 'text-green-700',
      hover: 'hover:border-green-400'
    }
  };
  
  return colorSchemes[category] || colorSchemes.todo;
};