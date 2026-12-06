import { motion } from 'motion/react';
import { GraduationCap, Building2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
            Academic Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
            Education
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {portfolioData.education.map((item, idx) => {
            const isViolet = item.accent === 'violet';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-3xl p-7 sm:p-8 glass-surface transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Top colorful accent hairline */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                    isViolet
                      ? 'from-violet-600 via-purple-500 to-pink-500'
                      : 'from-blue-600 via-indigo-500 to-violet-500'
                  }`}
                />

                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      isViolet
                        ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                        : 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                    }`}
                  >
                    <GraduationCap className="h-6 w-6" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.degree}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                      <Building2 className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                      <span>{item.institution}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.fieldNote}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
