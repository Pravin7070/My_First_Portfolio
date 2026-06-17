import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const isThemeDark = storedTheme === null || storedTheme === 'dark';
    
    if (isThemeDark) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 sm:p-3 rounded-full border-2 border-textSoft/20 dark:border-[#D7E2EA]/20 text-textSoft dark:text-[#D7E2EA] bg-[#0C0C0C]/10 dark:bg-white/5 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
      aria-label="Toggle Theme"
    >
      {isDark ? (
        <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
      ) : (
        <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" />
      )}
    </button>
  );
};
