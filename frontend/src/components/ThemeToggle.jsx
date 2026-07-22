import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export default function ThemeToggle() {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const { theme, setTheme } = useTheme();

  const ThemeIcon = theme === 'dark' ? Moon : Sun;

  return (
    <div className="relative">
      <button 
        onClick={() => setShowThemeMenu(!showThemeMenu)}
        className="text-brand-500 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white transition-colors flex items-center p-2 rounded-full hover:bg-brand-100 dark:hover:bg-brand-800"
        title="Toggle Theme"
      >
        <ThemeIcon className="w-5 h-5" />
      </button>

      {showThemeMenu && (
        <div className="absolute top-12 right-0 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 rounded-xl shadow-lg p-2 w-36 z-50 flex flex-col">
          <button onClick={() => { 
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light');
            localStorage.setItem('theme', 'light');
            setTheme('light'); 
            setShowThemeMenu(false); 
          }} className="w-full flex items-center px-3 py-2 text-sm text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-700 rounded-lg">
            <Sun className="w-4 h-4 mr-3" /> Light
          </button>
          <button onClick={() => { 
            document.documentElement.classList.remove('light');
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setTheme('dark'); 
            setShowThemeMenu(false); 
          }} className="w-full flex items-center px-3 py-2 text-sm text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-700 rounded-lg">
            <Moon className="w-4 h-4 mr-3" /> Dark
          </button>
        </div>
      )}
    </div>
  );
}
