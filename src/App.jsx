import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AddTask from './components/AddTask';
import TaskBoard from './components/TaskBoard';
import Instructions from './components/Instructions';
import ThemeToggle from './components/ThemeToggle';
import { createTask, deleteTask, getTasks, moveTask } from './utils/api';

const EMPTY_TASKS = {
  todo: [],
  inProgress: [],
  completed: []
};

function App() {
  const [tasks, setTasks] = useState(EMPTY_TASKS);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setApiError('');
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        setApiError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  const handleAddTask = async (taskText) => {
    try {
      setApiError('');
      const updatedTasks = await createTask(taskText);
      setTasks(updatedTasks);
    } catch (error) {
      setApiError(error.message);
    }
  };

  const handleMoveTask = async (task, from, to) => {
    if (from === to) return;
    try {
      setApiError('');
      const updatedTasks = await moveTask(task.id, to);
      setTasks(updatedTasks);
    } catch (error) {
      setApiError(error.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      setApiError('');
      const updatedTasks = await deleteTask(taskId);
      setTasks(updatedTasks);
    } catch (error) {
      setApiError(error.message);
    }
  };

  return (
    <div className={`${theme} transition-colors duration-300`}>
      <div className="min-h-screen flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
        
        <ThemeToggle theme={theme} setTheme={setTheme} />

        <main className="container mx-auto px-4 py-8 sm:py-12 max-w-6xl w-full flex flex-col gap-10">
          <Header />
          
          <section className="w-full flex justify-center">
            <div className="w-full max-w-3xl">
              <AddTask onAddTask={handleAddTask} />
            </div>
          </section>

          {isLoading ? (
            <p className="text-center text-slate-500 dark:text-slate-400">Loading tasks...</p>
          ) : (
            <TaskBoard 
              tasks={tasks}
              onMoveTask={handleMoveTask}
              onDeleteTask={handleDeleteTask}
            />
          )}

          {apiError ? (
            <p className="text-center text-sm text-red-600 dark:text-red-400">
              Backend error: {apiError}
            </p>
          ) : null}
          
          <footer className="w-full flex justify-center mt-6">
            <div className="w-full max-w-3xl">
              <Instructions />
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
