import { useState } from 'react';
import { CASE_STUDIES, type CaseStudy } from '../data/content';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, X } from 'lucide-react';

export const CaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'AI/ML' | 'Full-Stack'>('All');
  const [activeStudyModal, setActiveStudyModal] = useState<CaseStudy | null>(null);

  const categories = ['All', 'AI/ML', 'Full-Stack'] as const;

  const filteredStudies = activeFilter === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.category === activeFilter);

  return (
    <section id="case-studies" className="py-24 relative bg-white dark:bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono uppercase text-emerald-700 dark:text-emeraldAccent-400 tracking-wider mb-4 shadow-sm">
              <span>02 // Proof of Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
              Production Case Studies
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
              Explore battle-tested applications, national hackathon finalists, and high-frequency algorithms designed, coded, and deployed end-to-end.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 self-start md:self-end flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all ${
                  activeFilter === cat
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white font-bold border border-zinc-300 dark:border-zinc-700 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Case Studies Grid (3 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel rounded-2xl border border-zinc-200 dark:border-zinc-800/80 p-6 sm:p-8 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700/80 transition-all group"
            >
              <div>
                {/* Meta status & tag */}
                <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                  <span className="badge-tech px-2.5 py-1 rounded bg-sky-50 dark:bg-zinc-900 text-sky-700 dark:text-electric-400 border border-sky-200 dark:border-electric-900/60 font-medium">
                    {study.tag}
                  </span>
                  <span className="badge-tech px-2.5 py-1 rounded bg-emerald-50 dark:bg-emeraldAccent-950/40 text-emerald-700 dark:text-emeraldAccent-400 border border-emerald-200 dark:border-emeraldAccent-900/40">
                    {study.statusBadge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-electric-400 transition-colors">
                  {study.title}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-zinc-500 dark:text-zinc-400 mb-6">
                  {study.subtitle}
                </p>

                {/* Core description */}
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                  {study.description}
                </p>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 gap-2.5 mb-6 py-4 px-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800/70">
                  {study.metrics.slice(0, 4).map((m, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-[10px] font-mono uppercase text-zinc-400 dark:text-zinc-500">
                        {m.label}
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-bold text-zinc-900 dark:text-white mt-0.5">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-100 dark:border-zinc-800/70 mb-5">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="badge-tech px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action button */}
                <button
                  onClick={() => setActiveStudyModal(study)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 hover:border-sky-300 dark:hover:border-electric-500/40 text-xs font-mono uppercase tracking-wider text-zinc-700 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white transition-all shadow-sm"
                >
                  <span>Explore Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-600 dark:text-electric-400" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {activeStudyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveStudyModal(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="badge-tech text-sky-700 dark:text-electric-400 bg-sky-50 dark:bg-electric-950/60 border border-sky-200 dark:border-electric-800 px-2.5 py-0.5 rounded font-bold">
                {activeStudyModal.category}
              </span>
              <span className="badge-tech text-emerald-700 dark:text-emeraldAccent-400 bg-emerald-50 dark:bg-emeraldAccent-950/50 border border-emerald-200 dark:border-emeraldAccent-900 px-2.5 py-0.5 rounded font-bold">
                {activeStudyModal.statusBadge}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mb-2">
              {activeStudyModal.title}
            </h3>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-6">
              {activeStudyModal.subtitle}
            </p>

            {/* Problem & Solution Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                <span className="text-xs font-mono uppercase text-red-600 dark:text-red-400 font-bold block mb-1.5">
                  The Problem &amp; Bottleneck
                </span>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {activeStudyModal.problem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                <span className="text-xs font-mono uppercase text-emerald-600 dark:text-emeraldAccent-400 font-bold block mb-1.5">
                  The Engineering Solution
                </span>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {activeStudyModal.solution}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 font-semibold">
                Key Technical Highlights
              </h4>
              <ul className="space-y-2">
                {activeStudyModal.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <CheckCircle className="w-4 h-4 text-sky-600 dark:text-electric-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 mb-6">
              {activeStudyModal.metrics.map((m, idx) => (
                <div key={idx}>
                  <div className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 uppercase">{m.label}</div>
                  <div className="text-base font-bold font-mono text-zinc-900 dark:text-white mt-0.5">{m.value}</div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setActiveStudyModal(null)}
                className="px-5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-mono tracking-wider transition-colors"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
