import { WORK_PROCESS_STEPS } from '../data/content';
import { motion } from 'framer-motion';
import { CloudLightning, Check, ArrowRight } from 'lucide-react';

export const Process = () => {
  return (
    <section id="process" className="py-24 relative bg-white dark:bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono uppercase text-emerald-700 dark:text-emeraldAccent-400 tracking-wider mb-4 shadow-sm">
            <span>04 // Execution Model</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            How We Build &amp; Ship
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
            No endless meetings, no offshore communication delays. Direct collaboration with principal engineering expertise from initial scope to live cloud handoff.
          </p>
        </motion.div>

        {/* 3-Step Horizontal Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          <div className="hidden md:block absolute top-14 left-1/6 right-1/6 h-[1px] bg-gradient-to-r from-sky-500/0 via-sky-500/30 to-sky-500/0 dark:from-electric-500/0 dark:via-electric-500/30 dark:to-electric-500/0 pointer-events-none" />

          {WORK_PROCESS_STEPS.map((stepItem, index) => (
            <motion.div
              key={stepItem.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="glass-panel rounded-2xl p-8 border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between relative group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center font-mono font-bold text-lg text-zinc-900 dark:text-white group-hover:border-sky-400 dark:group-hover:border-electric-400/60 group-hover:text-sky-600 dark:group-hover:text-electric-400 transition-colors shadow-inner">
                  {stepItem.step}
                </div>
                <span className="badge-tech px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 font-medium">
                  {stepItem.timeline}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-electric-400 transition-colors">
                  {stepItem.title}
                </h3>
                <p className="text-xs font-mono text-emerald-700 dark:text-emeraldAccent-400 mb-4 font-semibold">
                  {stepItem.tagline}
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                  {stepItem.description}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800/80">
                <span className="text-[11px] font-mono uppercase text-zinc-400 dark:text-zinc-500 block mb-3 font-semibold">
                  Guaranteed Deliverables
                </span>
                <ul className="space-y-2.5">
                  {stepItem.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                      <Check className="w-3.5 h-3.5 text-sky-600 dark:text-electric-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emeraldAccent-950/60 border border-emerald-200 dark:border-emeraldAccent-800/50 text-emerald-600 dark:text-emeraldAccent-400 shrink-0">
              <CloudLightning className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-zinc-900 dark:text-white text-base">
                Code Ownership &amp; IP Protection Guaranteed
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                You retain 100% intellectual property, clean Git repository history, and complete environment documentation upon final delivery.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/917600100448?text=Hi%20Tech%20Sutra,%20I%20want%20to%20discuss%20a%20project%20scope."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-xl bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-200 hover:text-black dark:hover:text-white text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 shadow-sm"
          >
            <span>Book Scope Consultation</span>
            <ArrowRight className="w-4 h-4 text-emerald-600 dark:text-emeraldAccent-400" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
