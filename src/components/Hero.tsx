import { motion } from 'framer-motion';
import { Award, Terminal, ArrowRight, ShieldCheck, Zap, Code2 } from 'lucide-react';
import { HeroParticleCanvas } from './HeroParticleCanvas';

interface HeroProps {
  onStartProject: () => void;
}

export const Hero = ({ onStartProject }: HeroProps) => {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden min-h-[85vh] flex items-center justify-center">
      
      {/* 1. Animated Neural-Network Particle Canvas Mesh */}
      <HeroParticleCanvas />

      {/* 2. Slow-drifting ambient radial gradient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-sky-500/10 dark:bg-electric-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-emerald-500/10 dark:bg-emeraldAccent-500/12 rounded-full blur-[130px] pointer-events-none" />

      {/* 3. Subtle animated cyber grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Main Headline with Framer Motion Fade-Up */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.08] mb-6 drop-shadow-sm"
          >
            We Build Production-Grade{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-emerald-600 dark:from-electric-400 dark:via-sky-300 dark:to-emeraldAccent-400">
              Agentic AI, ML Systems
            </span>{' '}
            &amp; Full-Stack SaaS.
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg lg:text-xl text-zinc-600 dark:text-zinc-300 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            From autonomous LangGraph workflows to scalable FastAPI &amp; TypeScript applications—turning
            complex ideas into high-performance, revenue-ready software with zero fluff.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center mb-16"
          >
            <a
              href="#contact"
              onClick={onStartProject}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-electric-500 to-electric-600 hover:from-electric-400 hover:to-electric-500 text-white dark:text-zinc-950 font-bold text-sm uppercase tracking-wider shadow-lg shadow-electric-500/25 hover:shadow-electric-400/35 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#case-studies"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white dark:bg-zinc-900/90 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white font-mono text-sm tracking-wide transition-all shadow-sm"
            >
              <Code2 className="w-4 h-4 text-electric-600 dark:text-electric-400" />
              <span>View Case Studies</span>
            </a>
          </motion.div>

          {/* Interactive Live Terminal Snippet Box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl bg-white dark:bg-zinc-950/90 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-left shadow-lg dark:shadow-2xl backdrop-blur-md mb-12"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100 dark:border-zinc-800/80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                <span className="ml-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-zinc-400 dark:text-zinc-500" />
                  tech-sutra.orchestrate
                </span>
              </div>
              <span className="badge-tech text-[10px] text-emerald-700 dark:text-emeraldAccent-400 bg-emerald-50 dark:bg-emeraldAccent-950/50 border border-emerald-200 dark:border-emeraldAccent-800/50 px-2 py-0.5 rounded">
                ● STATUS: LIVE
              </span>
            </div>
            <div className="font-mono text-xs text-zinc-700 dark:text-zinc-300 space-y-1 overflow-x-auto">
              <p className="text-zinc-400 dark:text-zinc-500 font-mono"># Initializing Tech Sutra Engineering Engine...</p>
              <p>
                <span className="text-electric-600 dark:text-electric-400">const</span> agent = <span className="text-emerald-600 dark:text-emeraldAccent-400">new LangGraphNode</span>({'{'}
                <span className="text-zinc-500 dark:text-zinc-400"> model: 'groq/llama-3.3-70b', fallback: 'claude-3.5' </span>{'}'});
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                &gt; Graph state verified: <span className="text-emerald-600 dark:text-emeraldAccent-400 font-semibold">100% deterministic guardrails</span> active.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                &gt; Deploying API contracts: <span className="text-electric-600 dark:text-electric-400">FastAPI</span> + <span className="text-electric-600 dark:text-electric-400">PostgreSQL</span> (p95: 18ms)
              </p>
            </div>
          </motion.div>

          {/* Trust & Metrics Strip */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800/80"
          >
            <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/70 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/60 shadow-sm">
              <div className="p-2 rounded-lg bg-sky-50 dark:bg-electric-500/10 border border-sky-100 dark:border-electric-500/20 text-sky-600 dark:text-electric-400">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-mono font-bold text-base text-zinc-900 dark:text-white">5+ Hackathons Built</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Proven battle-tested engineering speed</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/70 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/60 shadow-sm">
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emeraldAccent-500/10 border border-emerald-100 dark:border-emeraldAccent-500/20 text-emerald-600 dark:text-emeraldAccent-400">
                <Zap className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-mono font-bold text-base text-zinc-900 dark:text-white">End-to-End Deployment</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Architecture to cloud infrastructure</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/70 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/60 shadow-sm">
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-mono font-bold text-base text-zinc-900 dark:text-white">Zero-Fluff Engineering</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Direct technical architecture execution</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
