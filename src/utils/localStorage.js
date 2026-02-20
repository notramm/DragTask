// localStorage.js - Handles all localStorage operations

const STORAGE_KEY = 'taskManagerData';

// Get tasks from localStorage
export const getTasksFromStorage = () => {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }
  
  // Return default structure if nothing in storage
  return {
    todo: [],
    inProgress: [],
    completed: []
  };
};

// Save tasks to localStorage
export const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

// Clear all tasks from localStorage
export const clearStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};