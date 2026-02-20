import React from 'react';
import { CheckSquare } from 'lucide-react';

const Header = () => {
  return (
    <header className="text-center flex flex-col items-center py-8 mb-8 border-b border-slate-200/60 dark:border-slate-800/60">
      <div className="flex items-center justify-center gap-3 md:gap-4 mb-3">
        <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 rounded-xl shadow-sm border border-blue-100/50 dark:border-blue-800/30">
          <CheckSquare size={32} className="text-blue-600 dark:text-blue-400 md:w-10 md:h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-400 tracking-tight">
          Task Manager
        </h1>
      </div>
      <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium max-w-md mx-auto">
        Organize your workflow efficiently with seamless drag and drop
      </p>
    </header>
  );
};

export default Header;