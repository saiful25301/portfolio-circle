import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, CheckCircle2, Code2, MessageSquareText, Server } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

/* Rich dark dashboard UI mockup for Project 1: AGC Support Assistant Bot & Console */
function AgcDashboardMockup() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0d1222]/90 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.85)]">
      {/* Glow behind mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-purple-500/25 blur-2xl"
      />
      {/* Top browser bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-300/80" />
          <span className="h-2 w-2 rounded-full bg-teal-400/80" />
        </div>
        <span className="font-mono text-[9px] text-slate-400">
          agc-support-console / overview
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-400/15 px-2 py-0.5 font-mono text-[8px] text-teal-300">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
          LIVE
        </span>
      </div>

      {/* Dashboard Body */}
      <div className="grid grid-cols-12 gap-2.5 p-3">
        {/* Mini Sidebar */}
        <div className="col-span-3 hidden space-y-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 sm:block">
          <div className="flex items-center gap-1.5 pb-1">
            <Bot className="h-3.5 w-3.5 text-teal-300" />
            <span className="font-mono text-[8px] font-semibold text-white">AGC Bot</span>
          </div>
          {['Overview', 'Telegram', 'Tickets', 'Follow-ups', 'Prompts'].map((label, i) => (
            <div
              key={label}
              className={`rounded-md px-2 py-1 text-[8px] ${
                i === 0
                  ? 'bg-gradient-to-r from-teal-400/20 to-purple-500/20 font-medium text-teal-200'
                  : 'text-slate-400'
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Main Panel */}
        <div className="col-span-12 space-y-2.5 sm:col-span-9">
          {/* KPI Mini Cards */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Resolved AI', value: '94.2%', color: 'text-teal-300' },
              { label: 'Languages', value: 'BN / EN', color: 'text-purple-300' },
              { label: 'Active Groups', value: 'Multi', color: 'text-rose-300' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-2"
              >
                <p className="font-mono text-[7px] text-slate-400">{kpi.label}</p>
                <p className={`mt-0.5 font-display text-xs font-bold ${kpi.color}`}>
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          {/* Chart + Donut Row */}
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-7 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5">
              <p className="mb-2 font-mono text-[8px] text-slate-300">Support Queue (Live)</p>
              <div className="space-y-1.5">
                {[
                  { label: 'Voice (BN)', pct: 'w-[86%]', grad: 'from-teal-400 to-cyan-300' },
                  { label: 'Banglish', pct: 'w-[74%]', grad: 'from-purple-400 to-indigo-400' },
                  { label: 'English', pct: 'w-[62%]', grad: 'from-rose-400 to-orange-300' },
                ].map((row) => (
                  <div key={row.label} className="space-y-0.5">
                    <div className="flex justify-between font-mono text-[7px] text-slate-400">
                      <span>{row.label}</span>
                      <span>Auto</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/[0.06]">
                      <div className={`h-full rounded-full bg-gradient-to-r ${row.pct} ${row.grad}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-5 flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] p-2">
              <svg viewBox="0 0 64 64" className="h-14 w-14">
                <defs>
                  <linearGradient id="agcDonut" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2dd4bf" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#fb7185" />
                  </linearGradient>
                </defs>
                <circle
                  cx="32"
                  cy="32"
                  r="22"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="6"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="22"
                  fill="none"
                  stroke="url(#agcDonut)"
                  strokeWidth="6"
                  strokeDasharray="112 140"
                  strokeLinecap="round"
                  transform="rotate(-90 32 32)"
                />
                <text
                  x="32"
                  y="35"
                  textAnchor="middle"
                  className="fill-white font-mono text-[9px] font-bold"
                >
                  AI
                </text>
              </svg>
              <span className="mt-0.5 font-mono text-[7px] text-slate-400">
                OpenAI + Gemini
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SMS & Ticket Verification visual for Project 4: AGC Tech SMS & Ticket Verify */
function SmsVerifyVisual() {
  return (
    <div className="relative flex h-36 w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1222]/85 p-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-teal-400/20 blur-xl"
      />
      {/* Top Polling Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2">
        <div className="flex items-center gap-1.5">
          <MessageSquareText className="h-3.5 w-3.5 text-teal-300" />
          <span className="font-mono text-[9px] font-medium text-slate-200">
            SMS Polling
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-teal-400/30 bg-teal-400/15 px-2 py-0.5 font-mono text-[8px] text-teal-200">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.9)]" />
          LIVE
        </span>
      </div>

      {/* Verification Queue Rows */}
      <div className="relative z-10 mt-2 space-y-1.5">
        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" />
            <span className="font-mono text-[9px] text-slate-200">TKT-4821 · BN</span>
          </div>
          <span className="rounded bg-teal-400/15 px-1.5 py-0.5 font-mono text-[8px] text-teal-200">
            Verified
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-purple-300" />
            <span className="font-mono text-[9px] text-slate-200">TKT-4822 · EN</span>
          </div>
          <span className="rounded bg-purple-400/15 px-1.5 py-0.5 font-mono text-[8px] text-purple-200">
            Keyword OK
          </span>
        </div>
      </div>
    </div>
  );
}

/* Node diagram visual for Project 2: Circle AI Customer Support Platform */
function CircleNodeDiagram() {
  return (
    <div className="relative flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1222]/85">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.2),transparent_70%)]"
      />
      <svg viewBox="0 0 160 150" className="relative z-10 h-full w-full p-2">
        <defs>
          <linearGradient id="nodeLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        {/* Connecting edges */}
        <path d="M80 75 L34 36" stroke="url(#nodeLine)" strokeWidth="2" strokeOpacity="0.8" />
        <path d="M80 75 L126 36" stroke="#a855f7" strokeWidth="2" strokeOpacity="0.8" />
        <path d="M80 75 L34 114" stroke="#2dd4bf" strokeWidth="2" strokeOpacity="0.8" />
        <path d="M80 75 L126 114" stroke="#fb7185" strokeWidth="2" strokeOpacity="0.8" />
        {/* Outer nodes */}
        <rect x="18" y="22" width="32" height="24" rx="7" fill="rgba(45,212,191,0.22)" stroke="#2dd4bf" strokeWidth="1.2" />
        <text x="34" y="37" textAnchor="middle" className="fill-teal-200 font-mono text-[8px]">BN</text>

        <rect x="110" y="22" width="32" height="24" rx="7" fill="rgba(168,85,247,0.24)" stroke="#a855f7" strokeWidth="1.2" />
        <text x="126" y="37" textAnchor="middle" className="fill-purple-200 font-mono text-[8px]">LLM</text>

        <rect x="18" y="102" width="32" height="24" rx="7" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="34" y="117" textAnchor="middle" className="fill-sky-200 font-mono text-[8px]">WS</text>

        <rect x="110" y="102" width="32" height="24" rx="7" fill="rgba(251,113,133,0.22)" stroke="#fb7185" strokeWidth="1.2" />
        <text x="126" y="117" textAnchor="middle" className="fill-rose-200 font-mono text-[8px]">DB</text>

        {/* Center hub */}
        <rect
          x="58"
          y="56"
          width="44"
          height="38"
          rx="11"
          fill="rgba(168,85,247,0.28)"
          stroke="#c084fc"
          strokeWidth="1.6"
        />
        <text x="80" y="79" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
          API
        </text>
      </svg>
    </div>
  );
}

/* Analytics sparkline & bar visual for Project 3: NetCare */
function NetCareAnalyticsVisual() {
  return (
    <div className="relative flex h-36 w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1222]/85 p-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,113,133,0.18),transparent_70%)]"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        {/* Mini Donut */}
        <svg viewBox="0 0 40 40" className="h-11 w-11">
          <circle cx="20" cy="20" r="14" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
          <circle
            cx="20"
            cy="20"
            r="14"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="5"
            strokeDasharray="54 90"
            transform="rotate(-90 20 20)"
          />
          <circle
            cx="20"
            cy="20"
            r="14"
            fill="none"
            stroke="#fb7185"
            strokeWidth="5"
            strokeDasharray="24 90"
            strokeDashoffset="-54"
            transform="rotate(-90 20 20)"
          />
        </svg>

        {/* Mini Bar Chart */}
        <div className="flex h-11 items-end gap-1">
          {['h-4 bg-teal-400', 'h-7 bg-purple-400', 'h-5 bg-sky-400', 'h-9 bg-rose-400', 'h-6 bg-teal-300'].map(
            (cls, i) => (
              <span key={i} className={`w-2 rounded-sm ${cls}`} />
            )
          )}
        </div>
      </div>

      {/* Sparkline area graph */}
      <svg viewBox="0 0 140 50" className="relative z-10 h-14 w-full">
        <defs>
          <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sparkStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="55%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>
        <path
          d="M0 38 Q22 28 38 32 T74 18 T108 22 T140 8 L140 50 L0 50 Z"
          fill="url(#sparkFill)"
        />
        <path
          d="M0 38 Q22 28 38 32 T74 18 T108 22 T140 8"
          fill="none"
          stroke="url(#sparkStroke)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const hoverClass =
    project.accent === 'purple'
      ? 'glass-card glass-card-purple'
      : project.accent === 'coral'
        ? 'glass-card glass-card-coral'
        : 'glass-card';

  if (project.featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className={`${hoverClass} relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-3`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-teal-400/12 blur-3xl"
        />
        <div className="relative z-10 grid gap-7 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-teal-200">
              {project.eyebrow}
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tech.map((pill) => (
                <span
                  key={pill}
                  className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                >
                  {pill}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.links.map((link) => {
                const isPrimary = link.variant === 'primary';
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isPrimary
                        ? 'btn-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold'
                        : 'inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white'
                    }
                  >
                    {!isPrimary && <Server className="h-3.5 w-3.5 text-teal-300" />}
                    {link.label}
                    {isPrimary && <ArrowUpRight className="h-3.5 w-3.5" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Dashboard UI Mockup */}
          <div className="lg:col-span-6">
            <AgcDashboardMockup />
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className={`${hoverClass} relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl p-5 sm:p-6`}
    >
      {project.id === 'circle-ai-support' ? (
        <CircleNodeDiagram />
      ) : project.id === 'netcare-isp-support' ? (
        <NetCareAnalyticsVisual />
      ) : (
        <SmsVerifyVisual />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400">
          {project.eyebrow}
        </span>
        <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-300/90">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((pill) => (
            <span
              key={pill}
              className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-200"
            >
              {pill}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
          {project.links.map((link) => {
            const isPrimary = link.variant === 'primary';
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  isPrimary
                    ? 'inline-flex items-center gap-1 rounded-lg border border-teal-400/35 bg-teal-400/15 px-3 py-1.5 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-400/25'
                    : 'inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white'
                }
              >
                {!isPrimary && <Code2 className="h-3.5 w-3.5 text-purple-300" />}
                {link.label}
                {isPrimary && <ArrowUpRight className="h-3.5 w-3.5" />}
              </a>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="relative px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          number={projects.sectionNumber}
          title={projects.sectionTitle}
          subtitle={projects.subtitle}
          accent="coral"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {projects.items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
