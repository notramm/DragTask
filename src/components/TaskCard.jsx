import React from 'react';
import { GripVertical, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate, formatTime } from '../utils/taskHelpers';

const TaskCard = ({ task, onDelete, onDragStart, isDragging }) => {
  return (
    <Card
      draggable
      onDragStart={onDragStart}
      className={`group cursor-grab active:cursor-grabbing hover:shadow-md transition-all border-slate-200 dark:border-slate-700 dark:bg-slate-800 ${
        isDragging ? 'opacity-50 scale-95 border-dashed' : 'opacity-100'
      }`}
    >
      <CardContent className="p-3 sm:p-4 flex items-start gap-3">
        <div className="mt-1 text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 cursor-grab">
          <GripVertical size={18} />
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-slate-800 dark:text-slate-200 font-medium text-sm sm:text-base wrap-break-word mb-1">
            {task.text}
          </p>
          <p className="text-slate-400 dark:text-slate-500 text-xs">
            {formatDate(task.createdAt)} • {formatTime(task.createdAt)}
          </p>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
        >
          <Trash2 size={18} />
        </Button>
      </CardContent>
    </Card>
  );
};

export default TaskCard;