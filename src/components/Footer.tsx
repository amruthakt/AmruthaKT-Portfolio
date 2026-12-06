import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onPlaceholderNotice: (title: string, message: string, fieldHint: string) => void;
}

export function Footer({ onPlaceholderNotice }: FooterProps) {
  const { social, footer } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platform: 'GitHub' | 'LinkedIn' | 'Email',
    isPlaceholder: boolean
  ) => {
    if (isPlaceholder) {
      e.preventDefault();
      onPlaceholderNotice(
        `${platform} Profile Link Placeholder`,
        `Replace the placeholder ${platform} link in src/data/portfolioData.ts with your actual ${platform} contact detail.`,
        `portfolioData.social.${platform.toLowerCase()} (and set is${platform}Placeholder: false)`
      );
    }
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-violet-500/20 bg-white/50 dark:bg-slate-950/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          {footer.credit}
        </p>

        <div className="flex items-center gap-3">
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handleSocialClick(e, 'GitHub', social.isGithubPlaceholder)}
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 dark:border-violet-500/25 bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 transition-colors hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handleSocialClick(e, 'LinkedIn', social.isLinkedinPlaceholder)}
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 dark:border-violet-500/25 bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 transition-colors hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={social.isEmailPlaceholder ? '#contact' : `mailto:${social.email}`}
            onClick={(e) => handleSocialClick(e, 'Email', social.isEmailPlaceholder)}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 dark:border-violet-500/25 bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 transition-colors hover:border-pink-400 hover:text-pink-600 dark:hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <Mail className="h-4 w-4" />
          </a>

          <div className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-violet-500/25 bg-white/70 dark:bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
