import React from 'react';
import { Info } from 'lucide-react';

const Instructions = () => {
  return (
    <div className="mt-8 bg-linear-to-br from-blue-50/80 to-slate-50 dark:from-slate-900 dark:to-slate-950 border border-blue-100/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm transition-all hover:shadow-md">
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="p-2.5 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-blue-100 dark:border-slate-700 text-blue-600 dark:text-blue-400 shrink-0">
          <Info size={24} className="stroke-[2.5]" />
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-lg mb-3">How to use:</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></span>
              <p><strong className="text-slate-700 dark:text-slate-300">Add tasks:</strong> Type and click "Add Task" or press Enter</p>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></span>
              <p><strong className="text-slate-700 dark:text-slate-300">Move tasks:</strong> Drag cards between columns to change status</p>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></span>
              <p><strong className="text-slate-700 dark:text-slate-300">Delete:</strong> Click the trash icon to remove tasks</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Instructions;