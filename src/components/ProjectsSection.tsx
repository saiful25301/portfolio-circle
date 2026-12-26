import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Server } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface BrowserFrameProps {
  image: string;
  alt: string;
  urlLabel: string;
  accent: ProjectItem['accent'];
  compact?: boolean;
}

const dotAccent = {
  teal: 'bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.9)]',
  purple: 'bg-purple-300 shadow-[0_0_8px_rgba(168,85,247,0.9)]',
  coral: 'bg-rose-300 shadow-[0_0_8px_rgba(251,113,133,0.9)]',
};

const frameHoverBorder = {
  teal: 'group-hover:border-teal-400/35',
  purple: 'group-hover:border-purple-400/35',
  coral: 'group-hover:border-rose-400/35',
};

/* Dark glassmorphic browser/laptop frame displaying the real project screenshot */
function BrowserFrame({ image, alt, urlLabel, accent, compact = false }: BrowserFrameProps) {
  return (
    <div className="relative">
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/12 bg-[#0b1020]/90 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 ${frameHoverBorder[accent]}`}
      >
        {/* Top Browser Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0f162a]/90 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-teal-400/80" />
          </div>
          <span className="max-w-[65%] truncate rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9px] text-slate-300/90">
            {urlLabel}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/[0.05] px-2 py-0.5 font-mono text-[8px] text-slate-300">
            <span className={`h-1.5 w-1.5 rounded-full ${dotAccent[accent]}`} />
            LIVE
          </span>
        </div>

        {/* Screenshot Container */}
        <div className={`relative w-full overflow-hidden bg-slate-950 ${compact ? 'aspect-[16/9]' : 'aspect-[16/9]'}`}>
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {/* Subtle glass edge vignette to blend cleanly with dark cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 bg-gradient-to-t from-[#0b0e17]/30 via-transparent to-transparent"
          />
        </div>
      </div>

      {/* Subtle laptop base lip on the featured full-width card */}
      {!compact && (
        <div
          aria-hidden="true"
          className="mx-auto mt-1 h-1.5 w-[92%] rounded-b-xl border-x border-b border-white/15 bg-gradient-to-b from-white/15 to-white/[0.03] shadow-[0_10px_24px_-6px_rgba(45,212,191,0.28)]"
        />
      )}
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
        className={`${hoverClass} group relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-3`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-teal-400/12 blur-3xl"
        />
        <div className="relative z-10 grid gap-7 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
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

          {/* Right Real Dashboard Screenshot inside Laptop Frame */}
          <div className="lg:col-span-7">
            <BrowserFrame
              image={project.image}
              alt={`${project.title} dashboard screenshot`}
              urlLabel={project.imageLabel}
              accent={project.accent}
            />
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
      className={`${hoverClass} group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl p-5 sm:p-6`}
    >
      {/* Real Dashboard Screenshot inside Browser Frame */}
      <BrowserFrame
        image={project.image}
        alt={`${project.title} interface screenshot`}
        urlLabel={project.imageLabel}
        accent={project.accent}
        compact
      />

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
                <ArrowUpRight className="h-3.5 w-3.5" />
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
