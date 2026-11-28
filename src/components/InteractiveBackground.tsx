import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export const InteractiveBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Interactive cursor spotlight - Adaptive glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[130px] opacity-25 dark:opacity-25 transition-opacity duration-300 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, rgba(16, 185, 129, 0.2) 40%, transparent 70%)'
            : 'radial-gradient(circle, rgba(2, 132, 199, 0.25) 0%, rgba(16, 185, 129, 0.15) 40%, transparent 70%)',
          left: `${mousePosition.x - 300}px`,
          top: `${mousePosition.y - 300}px`,
          transform: 'translate3d(0, 0, 0)',
        }}
      />

      {/* Floating slow ambient gradient orbs */}
      <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-electric-500/10 dark:bg-electric-500/10 rounded-full blur-[150px] animate-pulse-subtle pointer-events-none" />
      <div className="absolute top-1/2 -right-20 w-[450px] h-[450px] bg-emerald-500/10 dark:bg-emeraldAccent-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-electric-600/10 dark:bg-electric-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Engineering cyber dot-grid texture */}
      <div 
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.035]"
        style={{
          backgroundImage: isDark 
            ? 'radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)'
            : 'radial-gradient(rgba(0, 0, 0, 0.4) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  );
};
