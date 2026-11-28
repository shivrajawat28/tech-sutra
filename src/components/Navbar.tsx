import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MessageSquare } from 'lucide-react';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Proof of Work', href: '#case-studies' },
    { name: 'Tech Stack', href: '#tech-stack' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  const whatsappBookingUrl = "https://wa.me/917600100448?text=Hi%20Tech%20Sutra,%20I'd%20like%20to%20book%20a%20discovery%20call.";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090b]/85 backdrop-blur-md border-b border-zinc-800/80 py-3 shadow-xl shadow-black/40'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo: TECH SUTRA with TS Monogram */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="TECH SUTRA Homepage"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-700/80 group-hover:border-electric-400/80 transition-colors shadow-inner">
              <span className="font-mono text-sm font-bold text-electric-400 group-hover:scale-105 transition-transform tracking-wider">
                TS
              </span>
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emeraldAccent-400 animate-pulse"></span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-tight text-white flex items-center gap-1.5 text-base sm:text-lg">
                TECH SUTRA
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-zinc-800/80 text-electric-400 border border-zinc-700/50">
                  STUDIO
                </span>
              </span>
              <span className="text-[9px] font-mono text-zinc-500 -mt-0.5 tracking-wider hidden sm:block uppercase">
                AI &amp; Full-Stack Systems
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-900/60 border border-zinc-800/80 px-4 py-1.5 rounded-full shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase font-mono tracking-wider text-zinc-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-zinc-800/80 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider px-4 py-2 rounded-lg bg-zinc-900 text-zinc-200 border border-zinc-700/90 hover:border-emeraldAccent-400/80 hover:text-white hover:bg-zinc-800/90 transition-all shadow-md active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emeraldAccent-400" />
              <span>Book Discovery Call</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:translate-x-0.5 group-hover:text-white transition-all" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider px-4 py-2 rounded-lg bg-gradient-to-r from-electric-500 to-electric-600 hover:from-electric-400 hover:to-electric-500 text-zinc-950 transition-all shadow-lg shadow-electric-500/20 active:scale-95 font-bold"
            >
              Start Project
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono px-3 py-1.5 rounded bg-emeraldAccent-500 text-zinc-950 font-bold"
            >
              Call
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 pb-4 px-3 rounded-xl bg-zinc-900/95 border border-zinc-800 shadow-2xl backdrop-blur-xl animate-in slide-in-from-top-2">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-mono text-zinc-300 hover:text-white hover:bg-zinc-800/60 px-3 py-2 rounded-lg transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-600" />
                </a>
              ))}
              <div className="pt-2 border-t border-zinc-800 flex flex-col gap-2">
                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center text-xs font-mono uppercase tracking-wider py-2.5 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emeraldAccent-400" />
                  <span>Book Discovery Call (WhatsApp)</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center text-xs font-mono uppercase tracking-wider py-2.5 rounded-lg bg-electric-500 text-zinc-950 font-bold shadow-lg shadow-electric-500/20"
                >
                  Start a Project
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
