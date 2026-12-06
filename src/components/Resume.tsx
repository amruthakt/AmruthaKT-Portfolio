import { motion } from 'motion/react';
import { Download, Eye, FileText, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeProps {
  onDownloadResume: () => void;
  onOpenResume: () => void;
}

export function Resume({ onDownloadResume, onOpenResume }: ResumeProps) {
  const { resume } = portfolioData;

  return (
    <section id="resume" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl p-8 sm:p-10 lg:p-12 glass-surface"
        >
          {/* Decorative gradient accent glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br from-violet-500/20 via-blue-500/20 to-pink-500/20 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-violet-700 dark:text-violet-300">
                <FileText className="h-4 w-4" />
                <span>Curriculum Vitae</span>
              </div>

              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
                {resume.headline}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {resume.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-white gradient-button whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 glass-surface hover:border-violet-400/60 dark:hover:border-violet-400/50 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <Download className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/80 dark:border-violet-500/20 bg-white/60 dark:bg-slate-950/50 p-6">
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Resume Snapshot
                </h3>
                <ul className="mt-4 space-y-3">
                  {resume.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 dark:text-pink-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
