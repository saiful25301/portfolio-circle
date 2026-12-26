import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          number={about.sectionNumber}
          title={about.sectionTitle}
          subtitle={about.subtitle}
          accent="teal"
        />

        {/* 3-Column Asymmetric Bento Grid matching reference */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Column 1: My Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                {about.storyTitle}
              </h3>
              <div className="mt-3.5 space-y-3.5 text-sm leading-relaxed text-slate-300/90">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Column 2: Core Stack (Merged into About Me) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="glass-card glass-card-purple rounded-2xl p-6 lg:col-span-4"
          >
            <h3 className="font-display text-base font-semibold text-white">
              {about.coreStackTitle}
            </h3>
            <div className="mt-4 space-y-4">
              {about.coreStackGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-2 text-[11px] font-medium tracking-wide text-slate-400">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-teal-400/40 hover:bg-teal-400/10 hover:text-teal-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Column 3: Stacked Philosophy + Current Focus */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            {/* Top: Philosophy with geometric cube graphic */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="glass-card glass-card-coral relative flex-1 overflow-hidden rounded-2xl p-5"
            >
              <h3 className="font-display text-base font-semibold text-white">
                {about.philosophyTitle}
              </h3>
              <p className="relative z-10 mt-2.5 text-xs leading-relaxed text-slate-300/90">
                {about.philosophyText}
              </p>
              {/* Subtle glowing isometric cube SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 80"
                className="pointer-events-none absolute -right-2 -bottom-2 h-20 w-20 opacity-45"
              >
                <defs>
                  <linearGradient id="cubeGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2dd4bf" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#fb7185" />
                  </linearGradient>
                </defs>
                <polygon
                  points="40,8 70,24 70,56 40,72 10,56 10,24"
                  fill="url(#cubeGlow)"
                  fillOpacity="0.12"
                  stroke="url(#cubeGlow)"
                  strokeWidth="1.2"
                />
                <polyline
                  points="10,24 40,40 70,24"
                  fill="none"
                  stroke="url(#cubeGlow)"
                  strokeWidth="1.1"
                />
                <line x1="40" y1="40" x2="40" y2="72" stroke="url(#cubeGlow)" strokeWidth="1.1" />
              </svg>
            </motion.div>

            {/* Bottom: Current Focus */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="glass-card rounded-2xl p-5"
            >
              <h3 className="font-display text-base font-semibold text-white">
                {about.currentFocusTitle}
              </h3>
              <p className="mt-2.5 text-xs font-semibold text-teal-200">
                {about.currentFocusPrimary}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {about.currentFocusSecondary}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
