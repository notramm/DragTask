import React from 'react';
import TaskCard from './TaskCard';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const TaskColumn = ({ 
  title, tasks, onDeleteTask, onDragStart, onDragOver, onDrop, isDraggedOver, draggedTaskId 
}) => {
  return (
    <Card className="flex flex-col h-full bg-slate-100/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 shadow-none">
      <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg font-semibold text-slate-700 dark:text-slate-300">
          {title}
        </CardTitle>
        <Badge variant="secondary" className="font-mono text-sm dark:bg-slate-800 dark:text-slate-400">
          {tasks.length}
        </Badge>
      </CardHeader>
      
      <CardContent 
        onDragOver={onDragOver}
        onDrop={onDrop}
        className={`flex-1 flex flex-col gap-3 min-h-100 transition-colors rounded-b-xl ${
          isDraggedOver ? 'bg-slate-200/80 dark:bg-slate-800 border-2 border-dashed border-slate-400 dark:border-slate-600 m-2 p-4' : 'p-6 pt-0'
        }`}
      >
        {tasks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 italic text-sm py-10">
            Drop tasks here
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => onDeleteTask(task.id)}
              onDragStart={() => onDragStart(task)}
              isDragging={draggedTaskId === task.id}
            />
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default TaskColumn;