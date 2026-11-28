import { useState, type FormEvent } from 'react';
import { SERVICES } from '../data/content';
import { motion } from 'framer-motion';
import { 
  Send, 
  CheckCircle2, 
  ShieldCheck,
  Calendar,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import confetti from 'canvas-confetti';

interface ContactProps {
  preselectedService?: string;
}

export const Contact = ({ preselectedService }: ContactProps) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceNeeded: preselectedService || SERVICES[0].title,
    estimatedBudget: '$1.5k–$5k',
    projectBrief: ''
  });

  const WHATSAPP_NUMBER = "917600100448";
  const whatsappCallUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Tech%20Sutra,%20I%20want%20to%20schedule%20a%2020-minute%20video%20scoping%20call.`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.projectBrief) {
      alert('Please fill out your name, email, and a brief description of your project.');
      return;
    }

    const textMsg = 
`*🚀 NEW PROJECT SPECIFICATION (TECH SUTRA)*
-----------------------------------
*Client Name:* ${formData.name}
*Email:* ${formData.email}
*Service Vertical:* ${formData.serviceNeeded}
*Estimated Budget:* ${formData.estimatedBudget}
*Project Brief:* 
${formData.projectBrief}
-----------------------------------
*Sent via Tech Sutra Client Portal*`;

    const encodedMessage = encodeURIComponent(textMsg);
    const whatsappDestination = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    setFormSubmitted(true);
    setRedirecting(true);

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      window.open(whatsappDestination, '_blank');
      setRedirecting(false);
    }, 1100);
  };

  const budgetOptions = ['<$500', '$500–$1.5k', '$1.5k–$5k', '$5k+'];

  return (
    <section id="contact" className="py-24 relative bg-slate-100/50 dark:bg-zinc-950/80 border-t border-zinc-200 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono uppercase text-sky-600 dark:text-electric-400 tracking-wider mb-4 shadow-sm">
            <span>05 // Let's Build</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Initiate Project Inquiry
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
            Have an AI agent architecture to build, a full-stack MVP to ship, or an enterprise ML workflow to automate? Drop your project specs below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Pure Agency Branding Card (5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Direct Studio Card */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 flex items-center gap-1.5 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-electric-400" />
                  Engineering Studio
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emeraldAccent-950/60 border border-emerald-200 dark:border-emeraldAccent-800/40 text-emerald-700 dark:text-emeraldAccent-400 text-[11px] font-mono font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Accepting New Projects
                </span>
              </div>

              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                TECH SUTRA Engineering Studio
              </h3>

              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-8">
                Building battle-tested AI workflows, enterprise RAG pipelines, autonomous multi-agent systems, and resilient full-stack applications with high-velocity engineering sprints.
              </p>

              {/* Verified Engineering Profiles */}
              <div>
                <span className="text-[11px] font-mono uppercase text-zinc-500 block mb-3 font-semibold">
                  Verified Engineering Profiles
                </span>
                <a
                  href="https://github.com/shivrajawat28"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-xs font-mono text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-all shadow-sm"
                >
                  <GithubIcon className="w-4 h-4 text-sky-600 dark:text-electric-400" />
                  <span>github.com/shivrajawat28</span>
                </a>
              </div>
            </div>

            {/* Book Call Connected directly to WhatsApp */}
            <div className="p-6 rounded-2xl bg-white dark:bg-gradient-to-br dark:from-zinc-900 dark:to-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4 shadow-sm">
              <div>
                <h4 className="font-bold text-zinc-900 dark:text-white text-sm">
                  Prefer a Face-to-Face Chat?
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Book an immediate 20-minute video scoping call.
                </p>
              </div>
              <a
                href={whatsappCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 text-xs font-mono uppercase tracking-wider border border-zinc-300 dark:border-zinc-700 transition-colors shadow-sm"
              >
                <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emeraldAccent-400" />
                <span>Book Call</span>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Interactive Inquiry Form (7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800">
              
              {formSubmitted ? (
                <div className="text-center py-12 px-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emeraldAccent-500/10 border border-emerald-200 dark:border-emeraldAccent-500/30 text-emerald-600 dark:text-emeraldAccent-400 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                    Specifications Logged!
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-md mx-auto mb-4">
                    {redirecting ? (
                      <span className="text-emerald-700 dark:text-emeraldAccent-400 font-mono font-medium flex items-center justify-center gap-2">
                        <MessageSquare className="w-4 h-4 animate-pulse" />
                        Redirecting to Tech Sutra WhatsApp...
                      </span>
                    ) : (
                      <span>
                        Your project brief has been recorded. We opened WhatsApp with your formatted specs ready to send.
                      </span>
                    )}
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-700 transition-colors"
                    >
                      Submit Another Brief
                    </button>
                    <a
                      href={whatsappCallUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-xs font-mono uppercase tracking-wider text-white dark:text-zinc-950 font-bold transition-colors shadow-sm"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Re-open WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      Project Specification Form
                    </h3>
                    <span className="text-[11px] font-mono text-emerald-700 dark:text-emeraldAccent-400 flex items-center gap-1.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Direct WhatsApp Delivery
                    </span>
                  </div>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-zinc-500 dark:text-zinc-400 mb-2 font-medium">
                        Your Full Name / Entity *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Vance (Acme Corp)"
                        className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-sky-500 dark:focus:border-electric-400 focus:ring-1 focus:ring-sky-500 dark:focus:ring-electric-400 transition-all font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-zinc-500 dark:text-zinc-400 mb-2 font-medium">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@acmecorp.com"
                        className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-sky-500 dark:focus:border-electric-400 focus:ring-1 focus:ring-sky-500 dark:focus:ring-electric-400 transition-all font-sans"
                      />
                    </div>
                  </div>

                  {/* Service Needed Dropdown */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-500 dark:text-zinc-400 mb-2 font-medium">
                      Primary Service Vertical *
                    </label>
                    <select
                      value={formData.serviceNeeded}
                      onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-sky-500 dark:focus:border-electric-400 focus:ring-1 focus:ring-sky-500 dark:focus:ring-electric-400 transition-all font-mono"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.number}. {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget Segment Selectors */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-500 dark:text-zinc-400 mb-2 font-medium">
                      Estimated Project Budget *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {budgetOptions.map((budget) => (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setFormData({ ...formData, estimatedBudget: budget })}
                          className={`py-2.5 px-3 rounded-xl text-xs font-mono tracking-wider transition-all border ${
                            formData.estimatedBudget === budget
                              ? 'bg-sky-50 dark:bg-electric-950/80 border-sky-500 dark:border-electric-500 text-sky-800 dark:text-electric-300 font-bold shadow-sm'
                              : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-200'
                          }`}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Brief */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-500 dark:text-zinc-400 mb-2 font-medium">
                      Project Goals &amp; Technical Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.projectBrief}
                      onChange={(e) => setFormData({ ...formData, projectBrief: e.target.value })}
                      placeholder="Tell us what you're looking to build: target user, key integrations, existing repositories, or specific timeline constraints..."
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-sky-500 dark:focus:border-electric-400 focus:ring-1 focus:ring-sky-500 dark:focus:ring-electric-400 transition-all font-sans leading-relaxed"
                    ></textarea>
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 text-white dark:text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 transform active:scale-[0.99]"
                  >
                    <span>Submit Project Specification</span>
                    <Send className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
                    <span>Non-disclosure &amp; strict confidentiality guaranteed.</span>
                  </div>

                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
