import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ContactProps {
  onPlaceholderNotice: (title: string, message: string, fieldHint: string) => void;
}

export function Contact({ onPlaceholderNotice }: ContactProps) {
  const { social } = portfolioData;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore gracefully
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleSocialLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platform: 'GitHub' | 'LinkedIn' | 'Email',
    isPlaceholder: boolean
  ) => {
    if (isPlaceholder) {
      e.preventDefault();
      onPlaceholderNotice(
        `${platform} Contact Placeholder`,
        `Update the ${platform} value inside src/data/portfolioData.ts so visitors and recruiters can reach you directly.`,
        `portfolioData.social.${platform.toLowerCase()} (and set is${platform}Placeholder: false)`
      );
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct contact & social placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              Get in Touch
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Open to software developer internships, engineering projects, and technical
              conversations. Reach out using the message form or connect through the links below.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-2xl p-4 glass-surface">
                <a
                  href={social.isEmailPlaceholder ? '#contact' : `mailto:${social.email}`}
                  onClick={(e) => handleSocialLink(e, 'Email', social.isEmailPlaceholder)}
                  className="flex min-w-0 items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-600 dark:text-pink-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email {social.isEmailPlaceholder ? '(Editable Placeholder)' : ''}
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {social.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', social.email)}
                  aria-label="Copy email placeholder"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white transition-colors"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-3 rounded-2xl p-4 glass-surface">
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleSocialLink(e, 'GitHub', social.isGithubPlaceholder)}
                  className="flex min-w-0 items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300">
                    <Github className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      GitHub {social.isGithubPlaceholder ? '(Editable Placeholder)' : ''}
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {social.github.replace(/^https?:\/\//, '')}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('github', social.github)}
                  aria-label="Copy GitHub URL"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white transition-colors"
                >
                  {copiedField === 'github' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-3 rounded-2xl p-4 glass-surface">
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleSocialLink(e, 'LinkedIn', social.isLinkedinPlaceholder)}
                  className="flex min-w-0 items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-700 dark:text-blue-300">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      LinkedIn {social.isLinkedinPlaceholder ? '(Editable Placeholder)' : ''}
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {social.linkedin.replace(/^https?:\/\//, '')}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('linkedin', social.linkedin)}
                  aria-label="Copy LinkedIn URL"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white transition-colors"
                >
                  {copiedField === 'linkedin' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl p-6 sm:p-8 glass-surface">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Message Ready
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Thank you for reaching out. Your inquiry has been validated and prepared.
                    {social.isEmailPlaceholder
                      ? ' Configure your live email address or form backend in src/data/portfolioData.ts to receive messages directly.'
                      : ''}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white gradient-button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-slate-800 dark:text-slate-100"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 block w-full rounded-xl border border-slate-200 dark:border-violet-500/25 bg-white/85 dark:bg-slate-950/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-slate-800 dark:text-slate-100"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 block w-full rounded-xl border border-slate-200 dark:border-violet-500/25 bg-white/85 dark:bg-slate-950/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-800 dark:text-slate-100"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share details about an internship, collaboration, or opportunity..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 block w-full resize-y rounded-xl border border-slate-200 dark:border-violet-500/25 bg-white/85 dark:bg-slate-950/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white gradient-button whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
