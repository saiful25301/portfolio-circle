import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Facebook, Github, Hexagon, Linkedin, Mail, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Navbar() {
  const [activeId, setActiveId] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['#home', '#about', '#projects', '#experience', '#contact'];
      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.querySelector(sections[i]) as HTMLElement | null;
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const { profile, navLinks } = portfolioData;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border-white/14 bg-[#0b0e17]/75 shadow-[0_14px_44px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]'
            : 'border-white/10 bg-white/[0.05] shadow-[0_10px_36px_-14px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.07)]'
        }`}
      >
        {/* Left Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-teal-400/35 bg-gradient-to-br from-teal-400/20 via-purple-500/20 to-rose-400/20 text-teal-300 transition-transform duration-300 group-hover:scale-105">
            <Hexagon className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="whitespace-nowrap font-display text-sm font-bold text-white sm:text-[15px]">
            {profile.brandPrefix}{' '}
            <span className="font-mono text-xs font-normal text-slate-400">
              {profile.brandSuffix}
            </span>
          </span>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-teal-400/10 text-teal-300'
                    : 'text-slate-300/85 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span
                  className={`mr-1 font-mono text-[10px] ${
                    isActive ? 'text-teal-300' : 'text-slate-400'
                  }`}
                >
                  {link.num}.
                </span>
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Icons + Gradient CTA */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href={profile.resumeUrl}
            className="btn-gradient ml-1.5 inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold"
          >
            View Resume
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="mx-auto mt-2 max-w-5xl rounded-3xl border border-white/12 bg-[#0b0e17]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <span className="font-mono text-xs text-teal-300">{link.num}.</span>
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                <div className="flex items-center gap-2">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    onClick={() => setMobileOpen(false)}
                    aria-label="Email"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
                <a
                  href={profile.resumeUrl}
                  onClick={() => setMobileOpen(false)}
                  className="btn-gradient inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  View Resume
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
