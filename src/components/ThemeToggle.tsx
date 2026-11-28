import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme, type Theme } from '../context/ThemeContext';

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  const themes: { value: Theme; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'system', label: 'System (Default)', icon: Laptop },
    { value: 'dark', label: 'Dark', icon: Moon },
  ];

  return (
    <div className="inline-flex items-center p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-inner">
      {themes.map(({ value, label, icon: Icon }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            onClick={() => setTheme(value)}
            className={`relative p-1.5 rounded-md transition-all duration-200 ${
              isActive
                ? 'bg-white dark:bg-zinc-800 text-electric-600 dark:text-electric-400 shadow-sm border border-zinc-200/80 dark:border-zinc-700'
                : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40'
            }`}
            title={`Set theme: ${label}`}
            aria-label={`Set theme to ${label}`}
          >
            <Icon className="w-3.5 h-3.5" />
          </button>
        );
      })}
    </div>
  );
};
