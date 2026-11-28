import { useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/content';
import { motion } from 'framer-motion';
import { 
  Bot, 
  Database, 
  Layers, 
  TrendingUp, 
  MessageSquare, 
  Cpu, 
  ArrowUpRight, 
  Check, 
  X,
  Workflow
} from 'lucide-react';

interface ServicesGridProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesGrid = ({ onSelectService }: ServicesGridProps) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bot': return <Bot className="w-5 h-5 text-sky-600 dark:text-electric-400" />;
      case 'Database': return <Database className="w-5 h-5 text-emerald-600 dark:text-emeraldAccent-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-sky-600 dark:text-electric-400" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emeraldAccent-400" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-sky-600 dark:text-electric-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-emerald-600 dark:text-emeraldAccent-400" />;
      default: return <Workflow className="w-5 h-5 text-sky-600 dark:text-electric-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative bg-slate-100/50 dark:bg-zinc-950/60 border-t border-zinc-200 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono uppercase text-sky-600 dark:text-electric-400 tracking-wider mb-4 shadow-sm">
              <span>01 // Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
              Core Engineering Services
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
              We specialize in production-grade AI infrastructure, autonomous agent orchestration, custom AI voice &amp; chat assistants, and robust full-stack applications.
            </p>
          </div>
          <div className="font-mono text-xs text-zinc-500 bg-white dark:bg-zinc-900/80 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 self-start md:self-end shadow-sm">
            6 Specialized Verticals • Fixed Timeline Delivery
          </div>
        </motion.div>

        {/* 6 Bento Grid Cards with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setSelectedService(service)}
              className="group glass-panel rounded-2xl p-6 relative cursor-pointer glass-panel-hover flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle accent corner glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 dark:bg-electric-500/5 rounded-bl-full group-hover:bg-sky-500/10 dark:group-hover:bg-electric-500/10 transition-colors pointer-events-none" />

              <div>
                {/* Header: Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 group-hover:border-zinc-300 dark:group-hover:border-zinc-700 transition-colors">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                      {service.number}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white group-hover:border-sky-400 dark:group-hover:border-electric-400/50 transition-colors">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-electric-400 transition-colors mb-3">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {service.shortDesc}
                </p>
              </div>

              <div>
                {/* Metric pill */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/90 text-xs font-mono text-emerald-700 dark:text-emeraldAccent-400 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  {service.metric}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                  {service.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="badge-tech px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                  {service.tags.length > 3 && (
                    <span className="badge-tech px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-500">
                      +{service.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700/80 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs font-bold text-sky-700 dark:text-electric-400 px-2 py-1 rounded bg-sky-50 dark:bg-electric-950/60 border border-sky-200 dark:border-electric-800/50">
                VERTICAL {selectedService.number}
              </span>
              <span className="text-xs font-mono text-emerald-700 dark:text-emeraldAccent-400 font-bold">
                {selectedService.metric}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
              {selectedService.title}
            </h3>

            <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
              {selectedService.description}
            </p>

            {/* Architecture summary */}
            <div className="mb-6 p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-700 dark:text-zinc-300">
              <span className="text-zinc-400 dark:text-zinc-500 block mb-1 uppercase tracking-wider text-[10px]">
                Architecture Blueprint
              </span>
              <span className="text-sky-600 dark:text-electric-400 font-bold">{selectedService.architectureSummary}</span>
            </div>

            {/* Key Deliverables */}
            <div className="mb-8">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 font-semibold">
                Key Production Capabilities
              </h4>
              <ul className="space-y-2.5">
                {selectedService.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emeraldAccent-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => {
                  const serviceName = selectedService.title;
                  setSelectedService(null);
                  onSelectService(serviceName);
                  const contactSection = document.getElementById('contact');
                  contactSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-electric-500 hover:bg-electric-400 text-white dark:text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider shadow-md shadow-electric-500/20 transition-all"
              >
                <span>Inquire About This Service</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSelectedService(null)}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-mono tracking-wider transition-colors"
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
