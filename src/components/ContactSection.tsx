import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Facebook, Github, Linkedin, Loader2, Mail, MapPin, Send, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import type { ToastState } from './Toast';

interface ContactSectionProps {
  onNotify: (toast: Omit<ToastState, 'id'>) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ onNotify }: ContactSectionProps) {
  const { contact, profile } = portfolioData;
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Please enter a short subject.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters in your message.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (values.botcheck) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      onNotify({
        type: 'error',
        title: 'Please check your input',
        message: 'Some required fields are missing or invalid.',
      });
      return;
    }

    setSubmitting(true);
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    const hasConfiguredKey =
      Boolean(accessKey) && accessKey !== 'your_web3forms_access_key_here';

    try {
      if (hasConfiguredKey) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: values.name.trim(),
            email: values.email.trim(),
            subject: `[Portfolio] ${values.subject.trim()}`,
            message: values.message.trim(),
            from_name: 'Portfolio Contact Form',
          }),
        });

        const result = (await response.json()) as { success?: boolean; message?: string };
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Unable to send message right now.');
        }

        onNotify({
          type: 'success',
          title: 'Message sent successfully!',
          message: `Thanks, ${values.name.trim()}. Your message has been delivered.`,
        });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650));
        onNotify({
          type: 'success',
          title: 'Message validated (Demo Mode)',
          message:
            'Form works smoothly! Add VITE_WEB3FORMS_ACCESS_KEY in .env or Vercel to enable live inbox delivery.',
        });
      }

      setValues(initialValues);
      setErrors({});
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Something went wrong while sending your message.';
      onNotify({
        type: 'error',
        title: 'Submission failed',
        message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          number={contact.sectionNumber}
          title={contact.sectionTitle}
          accent="purple"
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card glass-card-purple flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-bold leading-snug text-white">
                {contact.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                {contact.description}
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors hover:border-teal-400/35 hover:bg-teal-400/[0.06]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-400/10 text-teal-300">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="text-xs font-medium text-white">{profile.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="text-xs font-medium text-white">{profile.location}</p>
                  </div>
                </div>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors hover:border-teal-400/35 hover:bg-teal-400/[0.06]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-400/10 text-purple-300">
                    <Github className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      GitHub
                    </p>
                    <p className="text-xs font-medium text-white">github.com/saiful25301</p>
                  </div>
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors hover:border-rose-400/35 hover:bg-rose-400/[0.06]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-rose-400/25 bg-rose-400/10 text-rose-300">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-xs font-medium text-white">
                      linkedin.com/in/mdsaifulislamaust
                    </p>
                  </div>
                </a>

                <a
                  href={profile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors hover:border-cyan-400/35 hover:bg-cyan-400/[0.06]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <Facebook className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Facebook
                    </p>
                    <p className="text-xs font-medium text-white">facebook.com/Mdsaif20</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-[11px] text-slate-400">
              <ShieldCheck className="h-4 w-4 text-teal-300" />
              <span>Powered by Web3Forms API · Static SPA-ready for Vercel</span>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card rounded-3xl p-6 sm:p-7 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(values.botcheck)}
                onChange={(e) => handleChange('botcheck', e.target.checked ? '1' : '')}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    className={`w-full rounded-xl border bg-[#0b0e17]/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:ring-2 ${
                      errors.name
                        ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-500/20'
                        : 'border-white/10 focus:border-teal-400/60 focus:ring-teal-500/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-[#0b0e17]/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:ring-2 ${
                      errors.email
                        ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-500/20'
                        : 'border-white/10 focus:border-teal-400/60 focus:ring-teal-500/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="AI Automation Project / Collaboration"
                  className={`w-full rounded-xl border bg-[#0b0e17]/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:ring-2 ${
                    errors.subject
                      ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-500/20'
                      : 'border-white/10 focus:border-teal-400/60 focus:ring-teal-500/20'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-300">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about your project, goals, or timeline..."
                  className={`w-full resize-none rounded-xl border bg-[#0b0e17]/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:ring-2 ${
                    errors.message
                      ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-500/20'
                      : 'border-white/10 focus:border-teal-400/60 focus:ring-teal-500/20'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-300">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
