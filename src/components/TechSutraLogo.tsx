import React from 'react';

interface TechSutraLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const TechSutraLogo: React.FC<TechSutraLogoProps> = ({
  className = '',
  size = 36,
  showText = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Dynamic Emblem / Monogram Symbol */}
      <div 
        className="relative flex items-center justify-center shrink-0 rounded-xl transition-all duration-300 group-hover:scale-105"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          <defs>
            {/* Background container gradient */}
            <linearGradient id="tsBgGradDark" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#18181B" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>

            <linearGradient id="tsBgGradLight" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#F1F5F9" />
            </linearGradient>

            {/* Glowing Accent Gradient: Electric Cyan to Emerald */}
            <linearGradient id="tsCyanEmerald" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>

            <linearGradient id="tsCyanEmeraldLight" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="50%" stopColor="#0369A1" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            <linearGradient id="tsStrokeGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Outer Rounded Squircle Frame */}
          <rect
            x="3"
            y="3"
            width="94"
            height="94"
            rx="24"
            className="fill-slate-100 stroke-zinc-300 dark:fill-[#121215] dark:stroke-zinc-800"
            strokeWidth="3.5"
          />

          {/* Corner Tech Circuit Notches */}
          <circle cx="18" cy="18" r="2.5" className="fill-sky-500 dark:fill-electric-400 opacity-80" />
          <circle cx="82" cy="82" r="2.5" className="fill-emerald-500 dark:fill-emeraldAccent-400 opacity-80" />

          {/* 
            "TECH SUTRA" Monogram Concept:
            A stylized geometric 'T' seamlessly interlocking with an infinity-flowing 'S' knot (Sutra/thread),
            symbolizing code threads and neural architectures.
          */}
          
          {/* Top Bar of 'T' / Circuit bus */}
          <path
            d="M24 30C24 27.7909 25.7909 26 28 26H72C74.2091 26 76 27.7909 76 30C76 32.2091 74.2091 34 72 34H28C25.7909 34 24 32.2091 24 30Z"
            className="fill-sky-600 dark:fill-[url(#tsCyanEmerald)]"
          />

          {/* Stem of 'T' transforming into the curving 'S' Sutra helix */}
          <path
            d="M50 34V46C50 51.5228 45.5228 56 40 56H34C28.4772 56 24 60.4772 24 66C24 71.5228 28.4772 76 34 76H68C72.4183 76 76 72.4183 76 68C76 63.5817 72.4183 60 68 60H54C49.5817 60 46 56.4183 46 52V34"
            stroke="url(#tsCyanEmerald)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="hidden dark:block"
          />

          <path
            d="M50 34V46C50 51.5228 45.5228 56 40 56H34C28.4772 56 24 60.4772 24 66C24 71.5228 28.4772 76 34 76H68C72.4183 76 76 72.4183 76 68C76 63.5817 72.4183 60 68 60H54C49.5817 60 46 56.4183 46 52V34"
            stroke="url(#tsCyanEmeraldLight)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="block dark:hidden"
          />

          {/* Central Neural Nexus Point (Sutra Thread Center) */}
          <circle
            cx="50"
            cy="52"
            r="4.5"
            className="fill-emerald-500 dark:fill-[#34D399]"
          />
        </svg>

        {/* Live Pulse Indicator Ring */}
        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className="font-extrabold tracking-tight text-zinc-900 dark:text-white flex items-center gap-1.5 text-base sm:text-lg">
            TECH SUTRA
            <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800/80 text-sky-700 dark:text-electric-400 border border-zinc-300 dark:border-zinc-700/50">
              STUDIO
            </span>
          </span>
          <span className="text-[9px] font-mono text-zinc-500 -mt-0.5 tracking-wider hidden sm:block uppercase">
            AI &amp; Full-Stack Systems
          </span>
        </div>
      )}
    </div>
  );
};
