import { TECH_CATEGORIES } from '../data/content';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Server, Cloud, Cpu } from 'lucide-react';

export const TechStack = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain': return <Brain className="w-5 h-5 text-sky-600 dark:text-electric-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emeraldAccent-400" />;
      case 'Server': return <Server className="w-5 h-5 text-sky-600 dark:text-electric-400" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-emerald-600 dark:text-emeraldAccent-400" />;
      default: return <Cpu className="w-5 h-5 text-sky-600 dark:text-electric-400" />;
    }
  };

  const tickerItems = [
    'PyTorch', 'LangGraph', 'Groq LPUs', 'FastAPI', 'TypeScript', 
    'PostgreSQL', 'Scikit-learn', 'Docker', 'RAG Pipelines', 'SHAP', 
    'React', 'Streamlit', 'Vercel', 'TailwindCSS'
  ];

  return (
    <section id="tech-stack" className="py-24 relative bg-slate-100/50 dark:bg-zinc-950/70 border-t border-zinc-200 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono uppercase text-sky-600 dark:text-electric-400 tracking-wider mb-4 shadow-sm">
            <span>03 // Arsenal</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Curated Technical Stack
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
            We operate with strict technology standards: modern Python for intelligence, asynchronous backend frameworks for speed, and TypeScript for end-to-end frontend safety.
          </p>
        </motion.div>

        {/* Marquee Banner */}
        <div className="w-full overflow-hidden py-3 bg-white/70 dark:bg-zinc-900/40 border-y border-zinc-200 dark:border-zinc-800/80 mb-16 relative">
          <div className="flex gap-8 whitespace-nowrap animate-[marquee_25s_linear_infinite]">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-electric-400"></span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Categorized Grid (4 Clean Pillars with Reveal) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECH_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    {getCategoryIcon(cat.icon)}
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 dark:text-white text-base">
                      {cat.category}
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                      Specialized Stack
                    </span>
                  </div>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {cat.description}
                </p>

                {/* Skill List */}
                <div className="space-y-3.5">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/60 hover:border-zinc-300 dark:hover:border-zinc-700/80 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-xs font-bold text-zinc-900 dark:text-white">
                          {skill.name}
                        </span>
                        <span className="badge-tech text-[10px] text-sky-700 dark:text-electric-400 bg-sky-50 dark:bg-electric-950/60 border border-sky-200 dark:border-electric-900/40 px-1.5 py-0.5 rounded font-medium">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom badge */}
              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                <span>Production Ready</span>
                <span className="text-emerald-600 dark:text-emeraldAccent-400 font-bold">100% Tested</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
