import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesGrid } from './components/ServicesGrid';
import { CaseStudies } from './components/CaseStudies';
import { TechStack } from './components/TechStack';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { InteractiveBackground } from './components/InteractiveBackground';

export function App() {
  const [selectedServiceForForm, setSelectedServiceForForm] = useState<string | undefined>();

  const handleStartProject = () => {
    const contactElement = document.getElementById('contact');
    contactElement?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServiceFromGrid = (serviceName: string) => {
    setSelectedServiceForForm(serviceName);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-electric-500/30 selection:text-electric-500 relative overflow-x-hidden transition-colors duration-300">
        {/* Interactive Cursor Spotlight & Ambient Dot-Grid Mesh */}
        <InteractiveBackground />

        {/* Fixed Navigation with TECH SUTRA branding, WhatsApp CTA, and 3-Way Theme Switcher */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-grow relative z-10">
          {/* 1. Hero Section with Dynamic Theme-Adaptive Neural Particle Canvas */}
          <Hero onStartProject={handleStartProject} />

          {/* 2. Core Services (6 Bento Cards, Chatbots & Voice Agents) */}
          <ServicesGrid onSelectService={handleSelectServiceFromGrid} />

          {/* 3. Featured Proof of Work (SAATHI, UreSphere, Health Analytics) */}
          <CaseStudies />

          {/* 4. Tech Stack Marquee & 4-Pillar Categorized Grid */}
          <TechStack />

          {/* 5. How We Work (3-Step Execution Model) */}
          <Process />

          {/* 6. Client Inquiry & Contact Section (WhatsApp sync with +91 76001 00448) */}
          <Contact preselectedService={selectedServiceForForm} />
        </main>

        {/* Global Minimalist Footer with TECH SUTRA branding */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
