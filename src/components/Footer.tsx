import { ArrowUp } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-100 dark:bg-[#09090B] border-t border-zinc-200 dark:border-zinc-900 text-zinc-500 dark:text-zinc-400 py-16 relative z-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-zinc-200 dark:border-zinc-900">
          
          {/* Brand & Tagline: TECH SUTRA */}
          <div className="max-w-md">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800">
                <span className="font-mono text-xs font-bold text-sky-600 dark:text-electric-400">TS</span>
              </div>
              <span className="font-extrabold tracking-tight text-zinc-900 dark:text-white text-base">
                TECH SUTRA <span className="text-zinc-400 dark:text-zinc-600 font-normal">|</span> STUDIO
              </span>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
              "Engineering intelligent systems that scale." High-velocity Agentic AI workflows, custom AI chatbots, machine learning models, and production-grade full-stack web applications.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            <a href="#services" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Services</a>
            <a href="#case-studies" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Proof of Work</a>
            <a href="#tech-stack" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Tech Stack</a>
            <a href="#process" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Process</a>
            <a href="#contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact</a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-2 text-xs font-mono shadow-sm"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-sky-600 dark:text-electric-400" />
          </button>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400 dark:text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} TECH SUTRA. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/shivrajawat28"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors flex items-center gap-1.5"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>github.com/shivrajawat28</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
