import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Hero() {
  const { profile } = portfolioData;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center px-4 pt-28 pb-16 sm:px-6 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-5xl gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* Left Side Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-gradient-to-r from-teal-400/15 via-sky-400/10 to-rose-400/15 px-3.5 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span className="text-xs font-medium text-teal-100">
              {profile.availability}
            </span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl">
            <span className="block">{profile.heroGreeting}</span>
            <span className="text-gradient-hero block">{profile.heroName}</span>
          </h1>

          <p className="mt-5 font-display text-lg font-semibold text-slate-100 sm:text-xl">
            {profile.heroSubheadline}
          </p>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300/85 sm:text-[15px]">
            {profile.heroSummary}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-300">
            {profile.heroStats.map((stat, idx) => (
              <span key={stat} className="inline-flex items-center gap-3">
                <span>{stat}</span>
                {idx < profile.heroStats.length - 1 && (
                  <span className="h-1 w-1 rounded-full bg-teal-400/70" />
                )}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Explore My Work
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-100 backdrop-blur-md transition-all hover:border-teal-400/40 hover:bg-white/[0.09]"
            >
              Let&apos;s Connect
            </a>
          </div>
        </motion.div>

        {/* Right Side Layered Glassmorphic Visual Focal Point */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          <div className="relative h-[370px] w-[340px] sm:h-[420px] sm:w-[400px]">
            {/* Warm coral & teal localized ambient aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -right-8 h-64 w-64 rounded-full bg-gradient-to-br from-rose-500/30 via-orange-400/20 to-purple-500/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -left-8 h-56 w-56 rounded-full bg-gradient-to-tr from-teal-400/30 via-cyan-400/20 to-purple-500/15 blur-3xl"
            />

            {/* Glowing segmented orbital ring (top-left) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="spin-slow pointer-events-none absolute -top-3 left-2 h-28 w-28 opacity-90 sm:left-4 sm:h-32 sm:w-32"
            >
              <defs>
                <linearGradient id="ringTeal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2dd4bf" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient id="ringCoral" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
                <linearGradient id="ringPurple" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#2dd4bf" />
                </linearGradient>
              </defs>
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="url(#ringTeal)"
                strokeWidth="7"
                strokeDasharray="78 212"
                strokeLinecap="round"
                transform="rotate(-110 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="url(#ringCoral)"
                strokeWidth="7"
                strokeDasharray="58 232"
                strokeLinecap="round"
                transform="rotate(5 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="url(#ringPurple)"
                strokeWidth="7"
                strokeDasharray="90 200"
                strokeLinecap="round"
                transform="rotate(115 60 60)"
              />
            </svg>

            {/* Wireframe Globe Accent (bottom-right) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -right-1 bottom-2 h-28 w-28 opacity-45 sm:right-2 sm:h-32 sm:w-32"
            >
              <circle cx="60" cy="60" r="46" fill="none" stroke="#818cf8" strokeWidth="1" />
              <ellipse cx="60" cy="60" rx="22" ry="46" fill="none" stroke="#a855f7" strokeWidth="0.9" />
              <ellipse cx="60" cy="60" rx="46" ry="18" fill="none" stroke="#2dd4bf" strokeWidth="0.9" />
              <ellipse cx="60" cy="60" rx="46" ry="34" fill="none" stroke="#818cf8" strokeWidth="0.7" />
              <line x1="14" y1="60" x2="106" y2="60" stroke="#2dd4bf" strokeWidth="0.7" />
              <line x1="60" y1="14" x2="60" y2="106" stroke="#a855f7" strokeWidth="0.7" />
            </svg>

            {/* Back Offset Rotated Glass Frame 1 */}
            <div
              aria-hidden="true"
              className="absolute top-9 left-1/2 h-[290px] w-[225px] -translate-x-1/2 rotate-[-8deg] rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-purple-500/[0.08] backdrop-blur-md sm:h-[325px] sm:w-[255px]"
            />
            {/* Back Offset Rotated Glass Frame 2 */}
            <div
              aria-hidden="true"
              className="absolute top-8 left-1/2 h-[290px] w-[225px] -translate-x-1/2 rotate-[6deg] rounded-3xl border border-white/15 bg-gradient-to-tr from-teal-400/[0.08] via-white/[0.02] to-rose-400/[0.1] backdrop-blur-md sm:h-[325px] sm:w-[255px]"
            />

            {/* Main Profile Photo Container */}
            <div className="absolute top-8 left-1/2 z-10 h-[290px] w-[225px] -translate-x-1/2 overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-[#161c2f] to-[#0d1222] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.2)] sm:h-[325px] sm:w-[255px]">
              {!imgFailed ? (
                <img
                  src={profile.profileImage}
                  alt={`${profile.name} — ${profile.role}`}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                /* Stylish Fallback Avatar when public/profile.jpg is missing */
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_28%,rgba(45,212,191,0.25),rgba(168,85,247,0.18)_42%,rgba(11,14,23,0.96)_85%)] p-6 text-center">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-teal-400/25 via-sky-400/20 to-rose-400/25 shadow-[0_0_40px_-8px_rgba(45,212,191,0.55)]">
                    <span className="font-display text-3xl font-bold tracking-tight text-white">
                      {profile.initials}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-lg font-bold text-white">
                    {profile.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-teal-300">
                    AI Automation &amp; Software
                  </p>
                  <p className="mt-3 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[9px] text-slate-300">
                    Add public/profile.jpg
                  </p>
                </div>
              )}

              {/* Subtle inner glass sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e17]/55 via-transparent to-white/[0.08]"
              />
            </div>

            {/* Floating Mini Glass Card — Top Right (AI Status Overlay) */}
            <div className="float-slow absolute top-14 left-[calc(50%+142px)] z-20 hidden w-44 flex-col rounded-2xl border border-white/15 bg-[#0B0E17]/80 p-3 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl lg:flex">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-400/90 to-indigo-500/90 text-[10px] font-bold text-white">
                  AI
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="h-1.5 w-14 rounded-full bg-white/55" />
                  <div className="h-1.5 w-10 rounded-full bg-white/25" />
                </div>
              </div>
              <div className="mt-2.5 flex items-center gap-1.5">
                <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-teal-400 to-cyan-300" />
                <span className="h-1.5 w-6 rounded-full bg-rose-400/85" />
              </div>
              <p className="mt-2 font-mono text-[9px] font-medium whitespace-nowrap text-teal-200">
                BN · EN · Banglish Bot
              </p>
            </div>

            {/* Floating Mini Glass Card — Bottom Left (Code Snippet Overlay) */}
            <div className="float-reverse absolute bottom-14 -left-1 z-20 w-40 rounded-2xl border border-white/15 bg-[#0f1526]/80 p-3 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:left-0 sm:w-44">
              <div className="mb-2 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              </div>
              <div className="space-y-1.5 font-mono text-[9px]">
                <div className="flex items-center gap-1.5">
                  <span className="text-purple-300">def</span>
                  <span className="text-teal-300">automate_ai</span>
                  <span className="text-slate-400">():</span>
                </div>
                <div className="h-1.5 w-24 rounded-full bg-sky-400/40" />
                <div className="h-1.5 w-20 rounded-full bg-teal-400/40" />
                <div className="h-1.5 w-16 rounded-full bg-rose-400/40" />
              </div>
            </div>

            {/* Floating Geometric Diamond & Circle Accents */}
            <div
              aria-hidden="true"
              className="float-slow absolute bottom-5 left-12 h-5 w-5 rotate-45 rounded-sm border-2 border-orange-400/80 shadow-[0_0_16px_rgba(249,115,22,0.75)]"
            />
            <div
              aria-hidden="true"
              className="absolute top-6 right-10 h-3 w-3 rounded-full border-2 border-teal-300 shadow-[0_0_14px_rgba(45,212,191,0.85)]"
            />
            <div
              aria-hidden="true"
              className="absolute top-32 left-4 h-2.5 w-2.5 rounded-full bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.9)]"
            />
            <div
              aria-hidden="true"
              className="absolute right-8 bottom-24 h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.9)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
