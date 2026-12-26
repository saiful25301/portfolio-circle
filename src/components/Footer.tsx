import { Facebook, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();
  const { profile } = portfolioData;

  return (
    <footer className="relative mt-6 overflow-hidden border-t border-white/[0.08] bg-[#0b0e17]/60 px-4 py-12 backdrop-blur-xl sm:px-6">
      {/* Subtle bottom ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-400/15 via-purple-500/15 to-rose-400/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="text-gradient-hero font-display text-xl font-bold tracking-wide uppercase sm:text-2xl">
          LET&apos;S BUILD SOMETHING AMAZING TOGETHER
        </h2>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-teal-300"
          >
            <Mail className="h-4 w-4" />
            <span>{profile.email}</span>
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-teal-300"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-teal-300"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={profile.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-teal-300"
          >
            <Facebook className="h-4 w-4" />
            <span>Facebook</span>
          </a>
        </div>

        <p className="mt-6 text-[11px] text-slate-500">
          © {year} {profile.name} · Built with React, TypeScript &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
