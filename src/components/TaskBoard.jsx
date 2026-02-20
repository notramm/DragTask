import React, { useState } from 'react';
import TaskColumn from './TaskColumn';

const TaskBoard = ({ tasks, onMoveTask, onDeleteTask }) => {
  const [draggedTask, setDraggedTask] = useState(null);
  const [draggedFrom, setDraggedFrom] = useState(null);
  const [draggedOverColumn, setDraggedOverColumn] = useState(null);

  // Handle when drag starts
  const handleDragStart = (task, category) => {
    setDraggedTask(task);
    setDraggedFrom(category);
  };

  // Handle when dragging over a column
  const handleDragOver = (e, category) => {
    e.preventDefault(); // Required to allow drop
    setDraggedOverColumn(category);
  };

  // Handle when dropped in a column
  const handleDrop = (targetCategory) => {
    if (!draggedTask || !draggedFrom) return;

    // Only move if dropping in a different category
    if (draggedFrom !== targetCategory) {
      onMoveTask(draggedTask, draggedFrom, targetCategory);
    }

    // Reset drag state
    setDraggedTask(null);
    setDraggedFrom(null);
    setDraggedOverColumn(null);
  };

  // Handle when drag ends (cleanup)
  const handleDragEnd = () => {
    setDraggedTask(null);
    setDraggedFrom(null);
    setDraggedOverColumn(null);
  };

  // Added colorTheme strings to pass down visual cues to the columns
  const columns = [
    { category: 'todo', title: 'To Do', colorTheme: 'slate' },
    { category: 'inProgress', title: 'In Progress', colorTheme: 'blue' },
    { category: 'completed', title: 'Completed', colorTheme: 'emerald' }
  ];

  return (
    <div 
      className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 min-h-[60vh] items-start pb-12" 
      onDragEnd={handleDragEnd}
    >
      {columns.map(({ category, title, colorTheme }) => (
        <TaskColumn
          key={category}
          category={category}
          title={title}
          colorTheme={colorTheme} // Passing down the theme
          tasks={tasks[category]}
          onDeleteTask={(taskId) => onDeleteTask(taskId, category)}
          onDragStart={(task) => handleDragStart(task, category)}
          onDragOver={(e) => handleDragOver(e, category)}
          onDrop={() => handleDrop(category)}
          isDraggedOver={draggedOverColumn === category && draggedFrom !== category}
          draggedTaskId={draggedTask?.id}
        />
      ))}
    </div>
  );
};

export default TaskBoard;