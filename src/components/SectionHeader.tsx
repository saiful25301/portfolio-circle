import { motion } from 'framer-motion';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  accent?: 'teal' | 'coral' | 'purple';
  centered?: boolean;
}

const numberColor = {
  teal: 'text-teal-300',
  coral: 'text-rose-300',
  purple: 'text-purple-300',
};

export function SectionHeader({
  number,
  title,
  subtitle,
  accent = 'teal',
  centered = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-9 ${centered ? 'text-center' : ''}`}
    >
      <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {!centered && (
          <span className={`mr-2 font-mono text-xl font-semibold sm:text-2xl ${numberColor[accent]}`}>
            {number}.
          </span>
        )}
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm ${
            centered ? 'mx-auto max-w-xl' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
