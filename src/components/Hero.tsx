import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Mail, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
  onPlaceholderNotice: (title: string, message: string, fieldHint: string) => void;
}

export function Hero({ onDownloadResume, onPlaceholderNotice }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const { personal, social } = portfolioData;

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platform: 'GitHub' | 'LinkedIn' | 'Email',
    isPlaceholder: boolean,
    url: string
  ) => {
    if (isPlaceholder) {
      e.preventDefault();
      onPlaceholderNotice(
        `${platform} Profile Link Placeholder`,
        `Replace the placeholder ${platform} link in the centralized data file with your real ${platform} ${
          platform === 'Email' ? 'address' : 'profile URL'
        } before sharing your portfolio.`,
        `portfolioData.social.${platform.toLowerCase()} (and set is${platform}Placeholder: false)`
      );
      return;
    }
    if (platform === 'Email' && !url.startsWith('mailto:')) {
      e.preventDefault();
      window.location.href = `mailto:${url}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Decorative soft gradient orbs behind content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-1/6 h-72 w-72 rounded-full bg-pink-500/15 blur-3xl dark:bg-pink-600/20"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic hierarchy & primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-semibold tracking-wide text-violet-700 dark:text-violet-300">
              {personal.title}
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl text-balance">
              <span className="gradient-text">{personal.name}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
              {personal.introduction}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white gradient-button whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 glass-surface hover:border-violet-400/60 dark:hover:border-violet-400/50 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Download className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-5 pt-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Connect
              </span>
              <div className="h-px w-8 bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    handleSocialClick(e, 'GitHub', social.isGithubPlaceholder, social.github)
                  }
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-surface text-slate-700 dark:text-slate-200 transition-all duration-150 hover:-translate-y-0.5 hover:text-violet-700 dark:hover:text-violet-300 hover:border-violet-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <Github className="h-5 w-5" />
                </a>

                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    handleSocialClick(e, 'LinkedIn', social.isLinkedinPlaceholder, social.linkedin)
                  }
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-surface text-slate-700 dark:text-slate-200 transition-all duration-150 hover:-translate-y-0.5 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <Linkedin className="h-5 w-5" />
                </a>

                <a
                  href={social.isEmailPlaceholder ? '#contact' : `mailto:${social.email}`}
                  onClick={(e) =>
                    handleSocialClick(e, 'Email', social.isEmailPlaceholder, social.email)
                  }
                  aria-label="Send email"
                  title="Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-surface text-slate-700 dark:text-slate-200 transition-all duration-150 hover:-translate-y-0.5 hover:text-pink-600 dark:hover:text-pink-400 hover:border-pink-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Circular Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Soft colorful backdrop glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-violet-600/35 via-blue-500/25 to-pink-500/35 blur-2xl"
              />

              <div className="relative rounded-full p-2.5 glass-surface">
                <div className="relative aspect-square w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  {!imgError ? (
                    <img
                      src={personal.profileImage}
                      alt={personal.profileImageAlt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      onError={() => setImgError(true)}
                      className="h-full w-full scale-[1.03] object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                        <User className="h-10 w-10" />
                      </div>
                      <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {personal.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Profile Image Unavailable
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-5 text-center text-xs font-medium text-slate-600 dark:text-slate-300">
              Computer Science and Engineering (AI &amp; ML) · Software Development
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
