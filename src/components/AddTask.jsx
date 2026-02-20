import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

const AddTask = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (taskText.trim() === '') return;
    onAddTask(taskText);
    setTaskText('');
  };

  return (
    <div className="flex justify-center w-full px-4 mb-8">
      <Card className="w-full max-w-3xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="p-4 sm:p-6">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Input
                type="text"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                placeholder="What needs to be done?"
                className="w-full text-base h-12 px-5 bg-slate-50/50 dark:bg-slate-800/50 focus:bg-white dark:focus:bg-slate-800 transition-all border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 dark:text-white"
              />
            </div>
            <Button 
              type="submit" 
              size="lg" 
              className="w-full sm:w-auto h-12 px-10 font-bold text-white bg-linear-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 rounded-xl shadow-md active:scale-95 transition-all duration-200 uppercase tracking-wide text-sm"
            >
              Add Task
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddTask;