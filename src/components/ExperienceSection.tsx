import { motion } from 'framer-motion';
import { Briefcase, Code2, Layout, Rocket } from 'lucide-react';
import { portfolioData, type ExperienceItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<ExperienceItem['icon'], typeof Rocket> = {
  rocket: Rocket,
  layout: Layout,
  briefcase: Briefcase,
  code: Code2,
};

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          number={experience.sectionNumber}
          title={experience.sectionTitle}
          subtitle={experience.subtitle}
          centered
        />

        <div className="relative mt-12">
          {/* Glowing Vertical Spine: Left-aligned on mobile, CENTERED on desktop */}
          <div
            aria-hidden="true"
            className="timeline-glow-line absolute top-2 bottom-2 left-4 w-[2px] -translate-x-1/2 rounded-full md:left-1/2"
          />

          <div className="space-y-8 md:space-y-6">
            {experience.items.map((role, index) => {
              const isLeft = index % 2 === 0;
              const Icon = iconMap[role.icon];
              const isTeal = role.accent === 'teal';

              return (
                <div
                  key={role.id}
                  className="relative grid grid-cols-1 items-center md:grid-cols-2"
                >
                  {/* Glowing Circular Node on the Line */}
                  <div
                    aria-hidden="true"
                    className="absolute top-7 left-4 z-20 flex h-6 w-6 -translate-x-1/2 items-center justify-center md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  >
                    {role.isCurrent && (
                      <span className="pulse-ring absolute h-4 w-4 rounded-full bg-teal-300/80" />
                    )}
                    <span
                      className={`relative h-3.5 w-3.5 rounded-full border-2 border-[#0b0e17] ${
                        isTeal
                          ? 'bg-teal-300 shadow-[0_0_16px_rgba(45,212,191,0.95)]'
                          : 'bg-purple-400 shadow-[0_0_16px_rgba(168,85,247,0.95)]'
                      }`}
                    />
                  </div>

                  {/* Card Container alternating Left / Right on desktop */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, x: isLeft ? -16 : 16 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: index * 0.06 }}
                    className={`relative pl-11 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-10'
                        : 'md:col-start-2 md:pl-10'
                    }`}
                  >
                    {/* Subtle horizontal connector tick on desktop */}
                    <div
                      aria-hidden="true"
                      className={`hidden md:block absolute top-1/2 h-px w-10 -translate-y-1/2 ${
                        isLeft
                          ? 'right-0 bg-gradient-to-r from-white/10 to-teal-400/55'
                          : 'left-0 bg-gradient-to-l from-white/10 to-purple-400/55'
                      }`}
                    />

                    <div
                      className={`glass-card ${
                        isTeal ? '' : 'glass-card-purple'
                      } rounded-2xl p-5 sm:p-6`}
                    >
                      <div className="flex items-start gap-3.5">
                        {/* Icon Badge inside Card */}
                        <div
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            isTeal
                              ? 'border-teal-400/30 bg-teal-400/10 text-teal-300'
                              : 'border-purple-400/30 bg-purple-400/10 text-purple-300'
                          }`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-bold text-white sm:text-lg">
                              {role.title}
                            </h3>
                            {role.isCurrent && (
                              <span className="rounded-full border border-teal-400/30 bg-teal-400/15 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-teal-200">
                                Current
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-xs font-medium text-slate-300">
                            {role.duration} · {role.company}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                            {role.location}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">
                            {role.description}
                          </p>

                          <div className="mt-3.5">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                                isTeal
                                  ? 'border-teal-400/25 bg-teal-400/10 text-teal-200'
                                  : 'border-purple-400/25 bg-purple-400/10 text-purple-200'
                              }`}
                            >
                              {role.tag}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
