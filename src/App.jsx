import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AddTask from './components/AddTask';
import TaskBoard from './components/TaskBoard';
import Instructions from './components/Instructions';
import ThemeToggle from './components/ThemeToggle';
import { getTasksFromStorage, saveTasksToStorage } from './utils/localStorage';
import { createTask } from './utils/taskHelpers';

function App() {
  const [tasks, setTasks] = useState(getTasksFromStorage);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const handleAddTask = (taskText) => {
    const newTask = createTask(taskText);
    setTasks(prev => ({ ...prev, todo: [newTask, ...prev.todo] }));
  };

  const handleMoveTask = (task, from, to) => {
    setTasks(prev => ({
      ...prev,
      [from]: prev[from].filter(t => t.id !== task.id),
      [to]: [task, ...prev[to]]
    }));
  };

  const handleDeleteTask = (taskId, category) => {
    setTasks(prev => ({
      ...prev,
      [category]: prev[category].filter(t => t.id !== taskId)
    }));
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

          <TaskBoard 
            tasks={tasks}
            onMoveTask={handleMoveTask}
            onDeleteTask={handleDeleteTask}
          />
          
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