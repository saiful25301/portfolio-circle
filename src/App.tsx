import { useCallback, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Toast, type ToastState } from './components/Toast';
import { StarfieldBackground } from './components/StarfieldBackground';

export default function App() {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((next: Omit<ToastState, 'id'>) => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setToast({ ...next, id: Date.now() });
    timerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 5200);
  }, []);

  const dismissToast = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setToast(null);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0B0E17] text-slate-100">
      {/* Rich Multi-Color Ambient Radial Glows & Subtle Grid */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0" />
        {/* Hero Top-Left Teal/Cyan Aura */}
        <div className="absolute -top-36 -left-32 h-[540px] w-[540px] rounded-full bg-teal-400/[0.15] blur-[130px]" />
        {/* Hero Top-Right Warm Coral/Orange Aura */}
        <div className="absolute top-6 -right-32 h-[520px] w-[520px] rounded-full bg-rose-400/[0.16] blur-[135px]" />
        {/* Mid-Page Electric Purple Aura */}
        <div className="absolute top-[36%] left-1/3 h-[560px] w-[620px] -translate-x-1/2 rounded-full bg-purple-600/[0.14] blur-[145px]" />
        {/* Projects Right Teal/Cyan Aura */}
        <div className="absolute top-[52%] -right-40 h-[480px] w-[480px] rounded-full bg-cyan-400/[0.12] blur-[135px]" />
        {/* Experience Bottom-Left Purple + Coral Glow */}
        <div className="absolute top-[74%] -left-36 h-[480px] w-[480px] rounded-full bg-purple-500/[0.14] blur-[135px]" />
        <div className="absolute bottom-0 right-1/4 h-[380px] w-[520px] rounded-full bg-orange-400/[0.08] blur-[130px]" />
      </div>

      {/* Ambient Twinkling Starfield Layer */}
      <StarfieldBackground />

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection onNotify={showToast} />
        </main>

        <Footer />
      </div>
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
